"""Download crawled pages and assets into a folder that serves as a working copy.

Pages are saved as the server's HTML, not the rendered DOM, because that is what the site's
JavaScript hydrates. Assets keep their URL paths so root-relative references resolve unchanged.
"""
import hashlib
import html
import posixpath
import re
from pathlib import Path
from urllib.parse import parse_qs, unquote, urljoin, urlparse

from playwright.sync_api import sync_playwright

from .flight import has_flight
from .trackers import SIGNATURES
from .util import UA, host_of, text_files

REF = re.compile(
    r"""(?:src|poster|data-src)=["']([^"']+)["']"""
    r"""|url\(\s*["']?([^"')]+?)["']?\s*\)"""
    r"""|(?:srcset|srcSet|imagesrcset|data-srcset)=["']([^"']+)["']"""
    r"""|href=["']([^"']+)["']"""
)
SRCSET_SPLIT = re.compile(r"(?<=\d[wx]),\s*|,\s*(?=https?://|/|data:)")
# Pages link to each other with href too; those are left to the crawler so --max-pages and
# robots.txt still apply. From an href, only files that are clearly assets are mirrored.
ASSET_HREF = re.compile(
    r"\.(css|js|mjs|ico|png|jpe?g|gif|svg|webp|avif|woff2?|ttf|otf|json|webmanifest|xml|pdf|mp4|webm)(\?|$)", re.I)
# Lazy chunks and other files loaded at runtime appear only as string literals inside scripts.
# Bundlers leave node_modules source paths in strings too; those aren't served.
CHUNK = re.compile(
    r"""["'`](?:\./)?(/?(?!node_modules/)[\w-]+/[^"'`\s?]+?"""
    r"""\.(?:js|mjs|css|woff2?|ttf|otf|png|jpe?g|webp|avif|svg|gif|mp4|webm|json|wasm|riv|bin|glb|gltf)"""
    r"""(?:\?[^"'`\s]*)?)["'`]""")
ASSET_EXTS = (
    r"js|mjs|css|woff2?|ttf|otf|png|jpe?g|webp|avif|svg|gif|ico|mp4|webm|wav|mp3|ogg|pdf|json|wasm|riv|bin|glb|gltf|framercms"
)
EXT_ASSET_URL = re.compile(
    rf"""https?://[^\s"'`<>()\\,]+\.(?:{ASSET_EXTS})(?:\?[^\s"'`<>()\\,]*)?"""
    r"""|https?://fonts\.googleapis\.com/css[^\s"'`<>()\\,]*""",
    re.I,
)
REL_MODULE = re.compile(r"""["'`](\./[^"'`\s?]+\.(?:mjs|js)(?:\?[^"'`\s]*)?)["'`]""")
NEW_URL_PAIR = re.compile(r"""new URL\(\s*["'`](\./[^"'`\s]+)["'`]\s*,\s*["'`](https?://[^"'`\s]+)["'`]\s*\)""")
TEXT_TYPES = (".html", ".css", ".js", ".mjs", ".svg", ".json", ".xml", ".txt", ".webmanifest")
# Files a site often has that no page references directly (service workers are registered
# from script, browsers request icons and manifests on their own).
EXTRAS = ("/sw.js", "/service-worker.js", "/manifest.json", "/site.webmanifest", "/favicon.ico",
          "/apple-touch-icon.png", "/robots.txt")
# String literals that look like paths but are templates ("/static/${id}.js") or fragments.
BAD_URL = re.compile(r"[\s{}<>`$\\^|()*#]|%23")
# Third-party telemetry/editor/widget endpoints that should not be mirrored locally.
SKIP_EXTERNAL = re.compile(
    r"(?:^https?://(?:api|events)\.framer\.com/|^https?://framer\.com/edit/|"
    r"^https?://app\.framerstatic\.com/editorbar|^https?://embed\.laylo\.com/)",
    re.I,
)
CTYPE_EXT = {
    "text/css": ".css",
    "text/javascript": ".js",
    "application/javascript": ".js",
    "font/woff2": ".woff2",
    "font/woff": ".woff",
    "image/png": ".png",
    "image/jpeg": ".jpg",
    "image/webp": ".webp",
    "image/avif": ".avif",
    "image/svg+xml": ".svg",
    "application/json": ".json",
    "video/mp4": ".mp4",
    "audio/wav": ".wav",
    "audio/x-wav": ".wav",
    "application/pdf": ".pdf",
}


def contained(site, out):
    """out, if it stays inside site once resolved; percent-encoded ../ must not escape."""
    out = out.resolve()
    return out if out.is_relative_to(site.resolve()) else None


def page_path(site, url):
    path = unquote(urlparse(url).path)
    if Path(path).suffix in (".html", ".htm"):
        return contained(site, site / path.lstrip("/"))
    return contained(site, site / path.strip("/") / "index.html")


def asset_path(site, url):
    path = unquote(urlparse(url).path)
    if path.endswith("/"):
        path += "index.html"
    return contained(site, site / path.lstrip("/"))


def ext_asset_path(site, url, content_type=""):
    """Map an external CDN URL to a deterministic local path under _ext/<host>/."""
    p = urlparse(url)
    host_dir = p.netloc.lower().replace(":", "_")
    if not host_dir or host_dir in (".", "..") or "/" in host_dir:
        return None, None
    rel = unquote(p.path).lstrip("/")
    if not rel or rel.endswith("/"):
        rel += "index"
    if p.query:
        qhash = hashlib.sha256(p.query.encode()).hexdigest()[:10]
        stem, suffix = posixpath.splitext(rel)
        if not suffix:
            ctype = content_type.split(";", 1)[0].strip().lower()
            suffix = CTYPE_EXT.get(ctype, "")
        rel = f"{stem}__q_{qhash}{suffix}"
    base = site / "_ext" / host_dir
    out = contained(base, base / rel)
    if out is None:
        return None, None
    return out, "/" + out.relative_to(site.resolve()).as_posix()


def _skip_external(url):
    return bool(SIGNATURES.search(url) or SKIP_EXTERNAL.search(url) or BAD_URL.search(url))


def refs(text, base, host, external=False):
    """Asset URLs referenced from HTML, CSS or JS (same-site only unless external=True)."""
    out = set()
    for m in REF.finditer(text):
        val = html.unescape(next(g for g in m.groups() if g)).strip().strip("\"'")
        if val.startswith("data:"):
            continue
        if m.group(4) and not ASSET_HREF.search(urlparse(val).path + ("?" if urlparse(val).query else "")):
            continue
        # Only srcset is a comma list; a data: URL or query string may contain commas too.
        for part in SRCSET_SPLIT.split(val) if m.group(3) else [val]:
            u = part.strip().split(" ")[0]
            if u and not u.startswith(("data:", "#", "mailto:", "tel:", "javascript:", "blob:")):
                out.add(urljoin(base, u))
    for m in CHUNK.finditer(text):
        out.add(urljoin(base, "/" + m.group(1).lstrip("/")))
    if external:
        for m in EXT_ASSET_URL.finditer(text):
            out.add(html.unescape(m.group(0)))
        if urlparse(base).path.endswith((".js", ".mjs")) and host_of(base) != host:
            for m in REL_MODULE.finditer(text):
                out.add(urljoin(base, m.group(1)))
            for m in NEW_URL_PAIR.finditer(text):
                u = urljoin(m.group(2), m.group(1))
                if "/modules/" in u and u.endswith(".framercms"):
                    out.add(u.replace("/modules/", "/cms/", 1))
                else:
                    out.add(u)
    # /_next/image responses are keyed by query string and often refused to direct requests, so
    # mirror the original image instead; `serve` maps the optimizer URL back to it.
    for u in [u for u in out if urlparse(u).path == "/_next/image"]:
        out.discard(u)
        src = parse_qs(urlparse(u).query).get("url", [""])[0]
        if src.startswith("/"):
            out.add(urljoin(base, src))
    return {
        u for u in out
        if u.startswith("http") and not BAD_URL.search(u)
        and (host_of(u) == host or (external and not _skip_external(u)))
    }


def _rewrite_external_urls(site, url_map):
    """Rewrite mirrored external URLs across all cloned text files to their local /_ext paths."""
    if not url_map:
        return
    raw_rx = re.compile("|".join(re.escape(k) for k in sorted(url_map, key=len, reverse=True)) + r"(?![?&#\w./=-])")
    html_map = dict(url_map)
    for k, v in url_map.items():
        if "&" in k:
            html_map[html.escape(k, quote=False)] = v
    html_rx = re.compile("|".join(re.escape(k) for k in sorted(html_map, key=len, reverse=True)) + r"(?![?&#\w./=-])")
    new_url_rx = re.compile(r"""new URL\(\s*([^,]+?)\s*,\s*(["'`])(/_ext/[^"'`]+)\2\s*\)""")

    for p in text_files(site):
        text = p.read_text(errors="surrogateescape")
        suffix = p.suffix.lower()
        if suffix in (".html", ".htm"):
            new = html_rx.sub(lambda m: html_map[m.group(0)], text)
        else:
            new = raw_rx.sub(lambda m: url_map[m.group(0)], text)
            if suffix in (".js", ".mjs"):
                new = new_url_rx.sub(
                    lambda m: (
                        f"new URL({m.group(1)},new URL({m.group(2)}{m.group(3)}{m.group(2)},"
                        f'globalThis.location?.href||"http://localhost"))'
                    ),
                    new,
                )
        if new != text:
            p.write_text(new, errors="surrogateescape")


def mirror(pages, assets, out_dir, log=print, all_assets=False):
    """Fetch pages and assets into out_dir. Returns (saved_pages, urls_tried, failures)."""
    site = Path(out_dir)
    site.mkdir(parents=True, exist_ok=True)
    host = host_of(pages[0]["url"])
    page_paths = {urlparse(p["url"]).path.rstrip("/") or "/" for p in pages}
    todo = {u for u in assets if host_of(u) == host or (all_assets and not _skip_external(u))}
    done, failures, url_map = set(), [], {}
    saved_pages = 0

    with sync_playwright() as pw:
        req = pw.request.new_context(user_agent=UA)

        def fetch(url, headers=None, quiet=False):
            try:
                r = req.get(url, headers=headers, timeout=120000)
            except Exception as e:
                if not quiet:
                    failures.append({"url": url, "error": str(e).splitlines()[0]})
                return None
            if not r.ok:
                if not quiet:
                    failures.append({"url": url, "status": r.status})
                return None
            return r

        for p in pages:
            r = fetch(p["url"])
            if r is None:
                continue
            body = r.text()
            out = page_path(site, p["url"])
            if out is None:
                failures.append({"url": p["url"], "error": "path escapes the output folder"})
                continue
            out.parent.mkdir(parents=True, exist_ok=True)
            out.write_text(body)
            saved_pages += 1
            todo |= refs(body, p["url"], host, external=all_assets)
            if has_flight(body) and out.name == "index.html":
                # Next.js navigates between pages by fetching this payload (?_rsc=...) instead
                # of HTML; without it every client-side link 404s and falls back to a reload.
                rsc = fetch(p["url"], headers={"RSC": "1"}, quiet=True)
                if rsc and "text/x-component" in rsc.headers.get("content-type", ""):
                    out.with_name("index.rsc").write_bytes(rsc.body())

        for path in EXTRAS:
            r = fetch(urljoin(pages[0]["url"], path), quiet=True)
            out = asset_path(site, urljoin(pages[0]["url"], path))
            if r and out and not out.exists() and "text/html" not in r.headers.get("content-type", ""):
                out.parent.mkdir(parents=True, exist_ok=True)
                out.write_bytes(r.body())
                done.add(urljoin(pages[0]["url"], path))

        while todo:
            url = todo.pop()
            parsed = urlparse(url)
            key = parsed._replace(fragment="").geturl()
            is_ext = host_of(key) != host
            if key in done or (not is_ext and (parsed.path.rstrip("/") or "/") in page_paths):
                continue
            done.add(key)
            if "/cdn-cgi/" in parsed.path or (is_ext and _skip_external(key)):
                continue
            r = fetch(key, quiet=is_ext and key.endswith(".framercms"))
            if r is None:
                continue
            ctype = r.headers.get("content-type", "")
            if "text/html" in ctype and not Path(parsed.path).suffix:
                continue                                       # a page the crawl didn't reach
            if is_ext:
                out, local_url = ext_asset_path(site, key, ctype)
                if out is not None:
                    url_map[key] = local_url
            else:
                out = asset_path(site, key)
            if out is None:
                failures.append({"url": key, "error": "path escapes the output folder"})
                continue
            if out.is_dir():
                out = out / "index"
            out.parent.mkdir(parents=True, exist_ok=True)
            body = r.body()
            out.write_bytes(body)
            if out.suffix in TEXT_TYPES:
                todo |= refs(body.decode("utf-8", "ignore"), key, host, external=all_assets) - done
        req.dispose()

    _rewrite_external_urls(site, url_map)
    log(f"  mirrored {saved_pages} pages, {len(done) - len(failures)} assets")
    return saved_pages, len(done), failures
