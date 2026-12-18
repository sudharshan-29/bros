from perfectclone.mirror import _rewrite_external_urls, asset_path, ext_asset_path, page_path, refs

BASE = "https://acme.com/"


def test_encoded_dot_segments_cannot_escape_output(tmp_path):
    site = tmp_path / "site"
    site.mkdir()
    assert asset_path(site, "https://acme.com/%2e%2e/%2e%2e/evil.js") is None
    assert page_path(site, "https://acme.com/..%2f..%2fevil") is None
    assert asset_path(site, "https://acme.com/_next/static/app.js") == (site / "_next/static/app.js").resolve()


def test_pages_are_saved_as_folders_with_index_html(tmp_path):
    assert page_path(tmp_path, "https://acme.com/blog/post") == (tmp_path / "blog/post/index.html").resolve()
    assert page_path(tmp_path, "https://acme.com/about.html") == (tmp_path / "about.html").resolve()


def test_refs_finds_assets_but_leaves_page_links_to_the_crawler():
    html = ('<a href="/pricing">Pricing</a><a href="/essay.html">Essay</a>'
            '<link rel="stylesheet" href="/app.css"><link rel="icon" href="/favicon.ico?v=2">'
            '<img src="/logo.png" srcset="/logo@2x.png 2x, /logo@3x.png 3x">'
            '<div style="background:url(&quot;/bg.webp&quot;)"></div>')
    assert refs(html, BASE, "acme.com") == {
        "https://acme.com/app.css", "https://acme.com/favicon.ico?v=2", "https://acme.com/logo.png",
        "https://acme.com/logo@2x.png", "https://acme.com/logo@3x.png", "https://acme.com/bg.webp",
    }


def test_refs_ignores_data_uris_templates_and_other_hosts():
    html = ('<img srcset="data:image/png;base64,iVBOR,w0KGgo 1x">'
            '<img src="https://cdn.other.com/x.png">'
            '<script>const u="/_next/static/chunks/${id}.js", r="/static/(.*?).js"</script>')
    assert refs(html, BASE, "acme.com") == set()


def test_next_image_urls_map_to_the_original():
    html = ('<img src="/_next/image?url=%2Fhero.png&w=1920&q=75">'
            '<img src="/_next/image?url=https%3A%2F%2Fcdn.cms.io%2Fa.jpg&w=640">')
    assert refs(html, BASE, "acme.com") == {"https://acme.com/hero.png"}


def test_lazy_chunks_are_found_inside_bundles():
    js = 'e.u=function(e){return"static/chunks/"+e};var a="/_next/static/chunks/942-abc.js";'
    assert refs(js, "https://acme.com/_next/static/chunks/main.js", "acme.com") == {"https://acme.com/_next/static/chunks/942-abc.js"}


def test_runtime_assets_with_relative_paths_and_queries_are_found():
    js = ("window.__riveSrc={js:'vendor/rive/rive.js?v=e1856181',wasm:'vendor/rive/rive.wasm?v=ee9b7e35',"
          "riv:'assets/s02/read.riv?v=f5168dfe',heroimg:'assets/s01/hero-painting.webp?v=a1034a8d'};"
          "bfbin:'assets/shared/butterfly.bin?v=ae64facc';import(new URL('shaders/tear.js?v=e8e5ab2e',document.baseURI));"
          "var cdn='cdn.other.com/x.js',mod='node_modules/@acme/media/player.js';"
          '{"imports":{"./shaders/glass.js":"./shaders/glass.js?v=b45f0a07"}}')
    assert refs(js, BASE, "acme.com") == {
        "https://acme.com/vendor/rive/rive.js?v=e1856181", "https://acme.com/vendor/rive/rive.wasm?v=ee9b7e35",
        "https://acme.com/assets/s02/read.riv?v=f5168dfe", "https://acme.com/assets/s01/hero-painting.webp?v=a1034a8d",
        "https://acme.com/shaders/tear.js?v=e8e5ab2e", "https://acme.com/assets/shared/butterfly.bin?v=ae64facc",
        "https://acme.com/shaders/glass.js", "https://acme.com/shaders/glass.js?v=b45f0a07",
    }


def test_srcset_without_space_after_comma_is_parsed():
    html = '<img srcset="https://acme.com/a.jpg?w=512 512w,https://acme.com/b.jpg?w=1024 1024w">'
    assert refs(html, BASE, "acme.com") == {"https://acme.com/a.jpg?w=512", "https://acme.com/b.jpg?w=1024"}


def test_external_asset_path_and_refs(tmp_path):
    site = tmp_path / "site"
    site.mkdir()
    p1, u1 = ext_asset_path(site, "https://cdn.example.com/images/hero.jpg?width=800")
    p2, u2 = ext_asset_path(site, "https://cdn.example.com/images/hero.jpg?width=1440")
    p3, u3 = ext_asset_path(site, "https://fonts.googleapis.com/css2?family=Inter", "text/css; charset=utf-8")
    assert p1 != p2 and u1.startswith("/_ext/cdn.example.com/images/hero__q_") and u1.endswith(".jpg")
    assert u2.endswith(".jpg") and u3.endswith(".css")
    assert ext_asset_path(site, "https://cdn.example.com/%2e%2e/evil.js") == (None, None)

    js = ('import "./chunk.mjs";'
          'const imgs="https://cdn.example.com/a.jpg?w=1,https://cdn.example.com/b.jpg?w=2";'
          'const cms=new URL("./x-chunk.framercms","https://cdn.example.com/modules/a/b/x.js").href.replace("/modules/","/cms/");'
          'const tr="https://www.googletagmanager.com/gtm.js";')
    found = refs(js, "https://cdn.example.com/sites/main.mjs", "acme.com", external=True)
    assert found == {
        "https://cdn.example.com/sites/chunk.mjs",
        "https://cdn.example.com/a.jpg?w=1",
        "https://cdn.example.com/b.jpg?w=2",
        "https://cdn.example.com/modules/a/b/x.js",
        "https://cdn.example.com/cms/a/b/x-chunk.framercms",
    }


def test_rewrite_external_urls_preserves_query_variants(tmp_path):
    site = tmp_path / "site"
    site.mkdir()
    html_file = site / "index.html"
    html_file.write_text(
        '<img src="https://cdn.example.com/a.jpg?w=1&amp;h=2" '
        'srcset="https://cdn.example.com/a.jpg?w=1&amp;h=2 1x,https://cdn.example.com/a.jpg 2x">'
        '<a href="https://open.spotify.com/artist/123">Listen</a>'
    )
    js_file = site / "app.mjs"
    js_file.write_text('const u=new URL("./c.framercms","https://cdn.example.com/modules/x/y.js").href;')
    _rewrite_external_urls(site, {
        "https://cdn.example.com/a.jpg?w=1&h=2": "/_ext/cdn.example.com/a__q_111.jpg",
        "https://cdn.example.com/a.jpg": "/_ext/cdn.example.com/a.jpg",
        "https://cdn.example.com/modules/x/y.js": "/_ext/cdn.example.com/modules/x/y.js",
    })
    out = html_file.read_text()
    assert "/_ext/cdn.example.com/a__q_111.jpg" in out
    assert "/_ext/cdn.example.com/a.jpg 2x" in out
    assert "https://open.spotify.com/artist/123" in out
    assert 'globalThis.location?.href||"http://localhost"' in js_file.read_text()
