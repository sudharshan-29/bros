(function () {
  var WA_NUMBER = '919962947115';
  var EMAIL = 'brosproductionn@gmail.com';
  var CONTACT_HTML = [
    '<section id="bros-contact" aria-label="Contact BROS Productions">',
    '  <div class="bc-glow"></div>',
    '  <div class="bc-shell">',
    '    <p class="bc-label bc-eyebrow">Contact</p>',
    '    <h2 class="bc-title">Let\u2019s Create <em>Something</em><br>Together</h2>',
    '    <p class="bc-sub">Have a project in mind? Let\u2019s talk. Whether you\u2019re a brand looking to grow or a creator with a story to tell \u2014 we\u2019re here for it.</p>',
    '    <div class="bc-grid">',
    '      <form class="bc-form" id="bc-form">',
    '        <div class="bc-row2">',
    '          <div><label class="bc-label" for="bc-name">Name *</label><input class="bc-field" id="bc-name" name="name" type="text" required placeholder="Your name"></div>',
    '          <div><label class="bc-label" for="bc-email">Email *</label><input class="bc-field" id="bc-email" name="email" type="email" required placeholder="your@email.com"></div>',
    '        </div>',
    '        <div><label class="bc-label" for="bc-phone">Phone</label><input class="bc-field" id="bc-phone" name="phone" type="tel" placeholder="+91 99999 99999"></div>',
    '        <div class="bc-row2">',
    '          <div><label class="bc-label" for="bc-service">Service *</label>',
    '            <select class="bc-field" id="bc-service" name="service" required>',
    '              <option value="">Select service</option>',
    '              <option>Bros Clothing</option><option>Bros Printora</option><option>Brand Identity</option>',
    '              <option>Digital Marketing</option><option>Event Promotion</option><option>Poster &amp; Graphic Design</option>',
    '              <option>Social Media Management</option><option>Short Film Production</option><option>Video Production</option><option>Other</option>',
    '            </select>',
    '          </div>',
    '        </div>',
    '        <div><label class="bc-label" for="bc-message">Message *</label><textarea class="bc-field" id="bc-message" name="message" required placeholder="Tell us about your project..."></textarea></div>',
    '        <div class="bc-submit-row">',
    '          <button class="bc-btn" type="submit">Send Message \u2192</button>',
    '          <span class="bc-status" id="bc-status">Opening WhatsApp with your message\u2026</span>',
    '        </div>',
    '      </form>',
    '      <div class="bc-side">',
    '        <div class="bc-card">',
    '          <p class="bc-label">Direct Contact</p>',
    '          <div class="bc-info-list">',
    '            <div class="bc-info-row">',
    '              <a class="bc-info-link" href="https://wa.me/' + WA_NUMBER + '" target="_blank" rel="noopener noreferrer">',
    '                <div class="bc-icon-box"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.85 9.85 0 0 0 12.04 2zm5.79 14.12c-.24.67-1.4 1.29-1.94 1.37-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.19-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1.01-2.41.27-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.14.07.15.12.31.02.5-.1.2-.15.31-.29.48-.15.17-.31.38-.44.51-.15.14-.3.3-.13.59.17.29.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.35 1.46.29.14.46.12.63-.07.17-.2.73-.85.92-1.14.2-.29.39-.24.66-.14.27.1 1.7.8 1.99.95.29.15.48.22.56.34.07.12.07.7-.17 1.37z"/></svg></div>',
    '                <div><p class="bc-info-title">WhatsApp</p><p class="bc-info-val">+91 99629 47115</p></div>',
    '              </a>',
    '              <button class="bc-copy-btn" type="button" data-copy="+91 9962947115" aria-label="Copy phone number" title="Copy phone number"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg></button>',
    '            </div>',
    '            <div class="bc-info-row">',
    '              <a class="bc-info-link" href="mailto:' + EMAIL + '">',
    '                <div class="bc-icon-box"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg></div>',
    '                <div><p class="bc-info-title">Email</p><p class="bc-info-val">' + EMAIL + '</p></div>',
    '              </a>',
    '              <button class="bc-copy-btn" type="button" data-copy="' + EMAIL + '" aria-label="Copy email" title="Copy email"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg></button>',
    '            </div>',
    '            <div class="bc-info-row">',
    '              <div class="bc-info-link">',
    '                <div class="bc-icon-box" style="border-color:#202e4e;color:#8a99b0"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg></div>',
    '                <div><p class="bc-info-title">Location</p><p class="bc-info-val">Chennai, Tamil Nadu, India</p></div>',
    '              </div>',
    '            </div>',
    '          </div>',
    '        </div>',
    '        <div class="bc-card">',
    '          <p class="bc-label">Follow Our Journey</p>',
    '          <div class="bc-socials">',
    '            <a class="bc-soc" href="https://www.instagram.com/_bros_production" target="_blank" rel="noopener noreferrer">Instagram</a>',
    '            <a class="bc-soc" href="https://www.youtube.com/@brosproductionn" target="_blank" rel="noopener noreferrer">YouTube</a>',
    '            <a class="bc-soc" href="https://wa.me/' + WA_NUMBER + '" target="_blank" rel="noopener noreferrer">WhatsApp</a>',
    '            <a class="bc-soc" href="https://www.linkedin.com/in/bros-production-310aa93b3?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noopener noreferrer">LinkedIn</a>',
    '          </div>',
    '        </div>',
    '        <div class="bc-quote">',
    '          <p class="bc-quote-text">\u201cYour vision is waiting to become reality.\u201d</p>',
    '          <p class="bc-quote-sub">Let\u2019s build something extraordinary together.</p>',
    '          <p class="bc-quote-sig">\u2014 BROS PRODUCTIONS</p>',
    '        </div>',
    '      </div>',
    '    </div>',
    '  </div>',
    '</section>'
  ].join('\n');

  var toastEl = null, toastTimer = null;
  function showToast(msg) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.id = 'bc-toast';
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2400);
  }

  function wireContact(section) {
    var form = section.querySelector('#bc-form');
    var status = section.querySelector('#bc-status');
    if (form && !form.dataset.wired) {
      form.dataset.wired = '1';
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var lines = [
          'Hello Bros Productions!', '',
          form.name.value.trim() && ('*Name:* ' + form.name.value.trim()),
          form.email.value.trim() && ('*Email:* ' + form.email.value.trim()),
          form.phone.value.trim() && ('*Phone:* ' + form.phone.value.trim()),
          form.service.value.trim() && ('*Service:* ' + form.service.value.trim()),
          form.message.value.trim() && ('*Message:* ' + form.message.value.trim())
        ].filter(function (l) { return typeof l === 'string'; }).join('\n');
        window.open('https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(lines), '_blank', 'noopener');
        if (status) { status.classList.add('show'); setTimeout(function () { status.classList.remove('show'); }, 4000); }
        form.reset();
      });
    }
    section.querySelectorAll('.bc-copy-btn').forEach(function (btn) {
      if (btn.dataset.wired) return;
      btn.dataset.wired = '1';
      btn.addEventListener('click', function () {
        var val = btn.getAttribute('data-copy');
        if (navigator.clipboard && val) navigator.clipboard.writeText(val).then(function () { showToast('Copied: ' + val); }).catch(function () {});
      });
    });
  }

  function mountMarquee() {
    var divider = document.querySelector('.framer-q7cl0v');
    if (!divider || !divider.parentNode || document.getElementById('bros-marquee-strip')) return;
    var words = ['Production', 'Storytelling', 'Digital Marketing', 'Clothing', 'Short Films', 'Ad Films', 'Design'];
    var items = words.concat(words).map(function (w) {
      return '<span class="bm-item">' + w + '<span class="bm-star">\u2726</span></span>';
    }).join('');
    var el = document.createElement('div');
    el.id = 'bros-marquee-strip';
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<div class="bm-track"><div class="bm-group">' + items + '</div><div class="bm-group">' + items + '</div></div>';
    divider.parentNode.insertBefore(el, divider);
  }

  function mountStats(beforeEl) {
    if (!beforeEl || !beforeEl.parentNode) return;
    var el = document.getElementById('bros-stats');
    if (!el) {
      var stats = [[50, '+', 'Projects Delivered'], [35, '+', 'Happy Clients'], [5, '+', 'Short Films'], [1, '+', 'Years of Excellence']];
      var cells = stats.map(function (s) {
        return '<div class="bs-item"><p class="bs-num" data-target="' + s[0] + '" data-suffix="' + s[1] + '">0' + s[1] + '</p><p class="bs-label">' + s[2] + '</p></div>';
      }).join('');
      var sw = document.createElement('div');
      sw.innerHTML = '<section id="bros-stats" aria-label="BROS Milestones"><div class="bs-shell">' + cells + '</div></section>';
      el = sw.firstElementChild;
      beforeEl.parentNode.insertBefore(el, beforeEl);
    }
    if (el.dataset.brosCountWired) return;
    el.dataset.brosCountWired = '1';
    var targets = [50, 35, 5, 1];
    var nums = Array.prototype.slice.call(el.querySelectorAll('.bs-num'));
    nums.forEach(function (n, idx) {
      if (!n.getAttribute('data-target')) n.setAttribute('data-target', String(targets[idx] || 0));
      if (!n.getAttribute('data-suffix')) n.setAttribute('data-suffix', '+');
      n.textContent = '0' + (n.getAttribute('data-suffix') || '+');
    });
    var rafId = 0;
    function resetZero() {
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      nums.forEach(function (n) {
        n.textContent = '0' + (n.getAttribute('data-suffix') || '+');
      });
    }
    function runCount() {
      if (rafId) cancelAnimationFrame(rafId);
      var duration = 1600, startTs = performance.now();
      function step(now) {
        var p = Math.min(1, (now - startTs) / duration), ease = 1 - Math.pow(1 - p, 3);
        nums.forEach(function (n) {
          var tVal = parseInt(n.getAttribute('data-target'), 10) || 0;
          n.textContent = Math.round(tVal * ease) + (n.getAttribute('data-suffix') || '+');
        });
        if (p < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          rafId = 0;
        }
      }
      rafId = requestAnimationFrame(step);
    }
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        var entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          runCount();
        } else {
          resetZero();
        }
      }, { threshold: 0.3 });
      io.observe(el);
    } else { runCount(); }
  }

  function mountTeam(beforeEl) {
    if (!beforeEl || !beforeEl.parentNode || document.getElementById('bros-team')) return;
    var MEMBERS = [
      ['SL SANTHOSH', 'Business Development Executive', 'tm_01_santhosh.jpg', 'https://www.instagram.com/s.l.santhosh.official/'],
      ['KRITHIKA', 'Chief Executive Manager', 'tm_02_krithika.jpg', 'https://www.instagram.com/kae.here/'],
      ['JAYAPRADHA', 'Social Media Manager', 'tm_03_jayapradha.jpg', 'https://www.instagram.com/ft.jayyaa/'],
      ['LOKESH S', 'Social Media Manager', 'tm_04_lokesh.jpg', 'https://www.instagram.com/lokeshsaraladevi/'],
      ['JOEL JEBAKUMAR P', 'Editor', 'tm_05_joel.jpg', 'https://www.instagram.com/jooee__5490'],
      ['MATHAN KUMAR', 'Editor', 'tm_06_mathan.jpg', 'https://www.instagram.com/ft_maddy_75'],
      ['ABDUL KANI', 'Chief Camera Man / Designer', 'tm_07_abdul.jpg', 'https://www.instagram.com/shotby.abdul/'],
      ['KARTHIHEYAN NIRMAL', 'DOP & Executive Producer', 'tm_08_karthiheyan.jpg', 'https://www.instagram.com/_bros_production'],
      ['Raehan PB', 'Camera Man', 'tm_09_raehan.jpg', 'https://www.instagram.com/_bros_production'],
      ['Sujith B', 'Production Manager', 'tm_10_sujith.jpg', 'https://www.instagram.com/_bros_production'],
      ['B AARITBALA', 'Audio & Sound Director', 'tm_11_aaritbala.jpg', 'https://www.instagram.com/aarit.official/'],
      ['SELVIN JUSTUS', 'Intern', 'tm_12_selvin.jpg', 'https://www.instagram.com/selvinjustus__/'],
      ['SHRIYHA V', 'Graphic Designer', 'tm_13_shriyha.jpg', 'https://www.instagram.com/_bros_production'],
      ['ASHWIN BALAJI', 'Cameraman', 'tm_14_ashwin.jpg', 'https://www.instagram.com/_bros_production'],
      ['RAGUL', 'Content Creator', 'tm_15_ragul.jpg', 'https://www.instagram.com/_bros_production'],
      ['KAYALVIZHI RAGHAVAN', 'Executive Manager', 'tm_16_kayalvizhi.jpg', 'https://www.instagram.com/_bros_production'],
      ['KAUSHIK ELUMALAI', 'General Manager', 'tm_17_kaushik.jpg', 'https://www.instagram.com/_bros_production'],
      ['SUDHARSHAN', 'Executive Web Developer', 'tm_18_sudharshan.jpg', 'https://www.instagram.com/_bros_production'],
      ['AKAS PRABHU', 'Executive Web Developer', 'tm_19_akas.jpg', 'https://www.instagram.com/_bros_production']
    ];
    var igSvg = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>';
    var cards = MEMBERS.map(function (m) {
      return '<a class="bt-card" href="' + m[3] + '" target="_blank" rel="noopener noreferrer" aria-label="Open ' + m[0] + ' on Instagram">' +
        '<img src="/assets/bros/team/' + m[2] + '" alt="' + m[0] + ' — ' + m[1] + '" loading="lazy">' +
        '<div class="bt-scrim"></div><span class="bt-ig" aria-hidden="true">' + igSvg + '</span>' +
        '<div class="bt-meta"><h3 class="bt-name">' + m[0] + '</h3><p class="bt-role">' + m[1] + '</p></div></a>';
    }).join('');
    var wrap = document.createElement('div');
    wrap.innerHTML = '<section id="bros-team" aria-label="BROS Team"><div class="bt-shell"><p class="bt-eyebrow">The Team</p><h2 class="bt-title">Meet The <em>Creators</em></h2><p class="bt-sub">19 creators behind BROS Productions, Digital Marketing, Clothing &amp; Printora. Tap any card to connect on Instagram.</p><div class="bt-grid">' + cards + '</div></div></section>';
    beforeEl.parentNode.insertBefore(wrap.firstElementChild, beforeEl);
  }

  function mountAboutPara() {
    var col = document.querySelector('.framer-3c5uib .framer-1tlk7z3');
    if (!col || document.getElementById('bros-about-para')) return;
    var wrap = document.createElement('div');
    wrap.id = 'bros-about-para';
    wrap.innerHTML =
      '<p class="bap-lead">One creative house. Four complementary disciplines. A shared belief that great work begins with a vision.</p>' +
      '<p class="bap-body">Led by Lakshith Anand, BROS Companies brings creativity and commerce together in Chennai. We combine authentic storytelling, brand growth, design and production to help ideas become work that people remember.</p>' +
      '<a class="bap-link" href="#bros-team">Meet the people behind BROS \u2192</a>';
    var headingWrap = col.firstElementChild;
    if (headingWrap && headingWrap.nextSibling) {
      col.insertBefore(wrap, headingWrap.nextSibling);
    } else {
      col.appendChild(wrap);
    }
    var link = wrap.querySelector('.bap-link');
    if (link) {
      link.addEventListener('click', function (e) {
        var team = document.getElementById('bros-team');
        if (team) {
          e.preventDefault();
          team.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    }
  }

  function mountAll() {
    mountMarquee();
    mountAboutPara();
    var dmCard = document.querySelector('.framer-6um5jc-container');
    var filmStage = document.querySelector('.framer-3x26x9');
    if (dmCard && filmStage && dmCard.parentNode !== filmStage) {
      filmStage.appendChild(dmCard);
    }
    var footerWrap = document.querySelector('.framer-novsyp');
    if (footerWrap && footerWrap.parentNode) {
      var contactEl = document.getElementById('bros-contact');
      if (!contactEl) {
        var temp = document.createElement('div');
        temp.innerHTML = CONTACT_HTML;
        contactEl = temp.firstElementChild;
        footerWrap.parentNode.insertBefore(contactEl, footerWrap);
      }
      wireContact(contactEl);
      mountTeam(contactEl);
      var teamEl = document.getElementById('bros-team');
      if (teamEl) mountStats(teamEl);
    }
    var oldFab = document.getElementById('bc-wa-fab');
    if (oldFab) oldFab.remove();
    var IG_SVG = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f0ece3" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="display:block;width:18px;height:18px;"><rect x="2.5" y="2.5" width="19" height="19" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.5" cy="6.5" r="1.1" fill="#f0ece3" stroke="none"/></svg>';
    var WA_SVG = '<svg width="18" height="18" viewBox="0 0 24 24" fill="#f0ece3" style="display:block;width:18px;height:18px;"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.85 9.85 0 0 0 12.04 2zm5.79 14.12c-.24.67-1.4 1.29-1.94 1.37-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.19-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1.01-2.41.27-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.14.07.15.12.31.02.5-.1.2-.15.31-.29.48-.15.17-.31.38-.44.51-.15.14-.3.3-.13.59.17.29.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.35 1.46.29.14.46.12.63-.07.17-.2.73-.85.92-1.14.2-.29.39-.24.66-.14.27.1 1.7.8 1.99.95.29.15.48.22.56.34.07.12.07.7-.17 1.37z"/></svg>';
    document.querySelectorAll('[data-framer-name="Platforms"]').forEach(function (plat) {
      var links = plat.querySelectorAll('a');
      links.forEach(function (a, idx) {
        if (idx > 1) {
          a.style.display = 'none';
          return;
        }
        var isWa = idx === 1;
        a.href = isWa ? ('https://wa.me/' + WA_NUMBER) : 'https://www.instagram.com/_bros_production';
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.setAttribute('aria-label', isWa ? 'WhatsApp' : 'Instagram');
        var svgBox = a.querySelector('.svgContainer') || a.querySelector('[data-framer-component-type="SVG"]');
        if (svgBox && svgBox.dataset.brosIcon !== (isWa ? 'wa' : 'ig')) {
          svgBox.dataset.brosIcon = isWa ? 'wa' : 'ig';
          svgBox.style.display = 'grid';
          svgBox.style.placeItems = 'center';
          svgBox.innerHTML = isWa ? WA_SVG : IG_SVG;
        }
      });
    });

    document.querySelectorAll('.framer-w9GQE .framer-16u57oa-container iframe').forEach(function (ifr) {
      function patchIframe() {
        try {
          var doc = ifr.contentDocument || (ifr.contentWindow && ifr.contentWindow.document);
          if (!doc || !doc.head || doc.getElementById('bros-card-contrast')) return;
          var st = doc.createElement('style');
          st.id = 'bros-card-contrast';
          st.textContent = [
            'body * { color: #0b0f1a !important; border-color: rgba(11, 15, 26, 0.22) !important; }',
            'body div[style*="rgba(255,255,255,0.05)"] { background: rgba(11, 15, 26, 0.04) !important; }',
            'body div[style*="rgba(255,255,255,0.68)"] { color: rgba(11, 15, 26, 0.65) !important; }',
            'body a[style*="background:#ffffff"], body a[style*="background: #ffffff"] { background: #0b0f1a !important; color: #f0ece3 !important; border-color: #0b0f1a !important; }'
          ].join('\n');
          doc.head.appendChild(st);
        } catch (err) {}
      }
      patchIframe();
      if (!ifr.dataset.brosHooked) {
        ifr.dataset.brosHooked = '1';
        ifr.addEventListener('load', patchIframe);
      }
    });

    // Wire PRODUCTION. MARKETING. CLOTHING. PRINTORA. on footer card to forward to their sections/services
    var footerCard = document.querySelector('.framer-w9GQE .framer-16u57oa-container');
    if (footerCard) {
      footerCard.querySelectorAll('span, p, h2').forEach(function (el) {
        if (el.dataset.brosForward) return;
        var t = (el.innerText || '').trim().toUpperCase();
        if (t === 'PRODUCTION.' || t === 'MARKETING.' || t === 'CLOTHING.' || t === 'PRINTORA.') {
          el.dataset.brosForward = t;
          el.style.cursor = 'pointer';
          el.setAttribute('role', 'link');
          el.setAttribute('tabindex', '0');
          var go = function (e) {
            e.preventDefault();
            e.stopPropagation();
            if (t === 'PRODUCTION.') {
              var films = document.querySelector('.framer-3x26x9');
              if (films) films.scrollIntoView({ behavior: 'smooth', block: 'start' });
              return;
            }
            var contact = document.getElementById('bros-contact');
            var sel = document.getElementById('bc-service');
            var map = { 'MARKETING.': 'Digital Marketing', 'CLOTHING.': 'Bros Clothing', 'PRINTORA.': 'Bros Printora' };
            if (sel && map[t]) sel.value = map[t];
            if (contact) contact.scrollIntoView({ behavior: 'smooth', block: 'start' });
          };
          el.addEventListener('click', go);
          el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') go(e); });
        }
      });
    }

    var scrollBtn = document.getElementById('orch-scroll-btn');
    if (scrollBtn && !scrollBtn.dataset.brosWired) {
      scrollBtn.dataset.brosWired = '1';
      scrollBtn.setAttribute('aria-label', 'Scroll to explore');
      scrollBtn.innerHTML = '<span class="bros-scroll-label">SCROLL TO EXPLORE</span><span class="bros-scroll-arrow" aria-hidden="true"><svg width="16" height="22" viewBox="0 0 16 22" fill="none"><line x1="8" y1="0" x2="8" y2="19" stroke="currentColor" stroke-width="1.2" stroke-opacity="0.7"/><path d="M3 14.5L8 19.5L13 14.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';
      scrollBtn.addEventListener('click', function () {
        var intro = document.getElementById('orch-intro-section');
        var y = intro ? intro.offsetHeight : window.innerHeight;
        window.scrollTo({ top: y, behavior: 'smooth' });
      });
    }
  }

  var _lastPtrSend = 0;
  function sendIntroPointer(clientX, clientY) {
    if (window.scrollY > window.innerHeight) return;
    var now = performance.now();
    if (now - _lastPtrSend < 12) return;
    _lastPtrSend = now;
    var frame = document.getElementById('orch-intro-frame');
    if (!frame || !frame.contentWindow) return;
    var rect = frame.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    var nx = ((clientX - rect.left) / rect.width) * 2 - 1;
    var ny = -((clientY - rect.top) / rect.height) * 2 + 1;
    frame.contentWindow.postMessage({ type: 'bros-pointer', nx: nx, ny: ny }, '*');
  }
  window.addEventListener('mousemove', function (e) { sendIntroPointer(e.clientX, e.clientY); }, { passive: true });
  window.addEventListener('touchmove', function (e) {
    if (e.touches && e.touches[0]) sendIntroPointer(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });
  document.addEventListener('mouseleave', function () {
    var frame = document.getElementById('orch-intro-frame');
    if (frame && frame.contentWindow) frame.contentWindow.postMessage({ type: 'bros-pointer-leave' }, '*');
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountAll);
  } else {
    mountAll();
  }
  var _retries = 0;
  var _timer = setInterval(function () {
    _retries++;
    mountAll();
    if (_retries >= 24) clearInterval(_timer);
  }, 500);

  document.addEventListener('click', function (e) {
    var el = e.target && e.target.closest && e.target.closest('a, button, [role="button"], [data-framer-name]');
    if (!el || el.closest('#bros-contact')) return;
    var label = (el.innerText || el.textContent || '').replace(/\s+/g, ' ').trim().toUpperCase();
    var isWorkWithUs = label.indexOf('WORK WITH US') !== -1 && label.length <= 24;
    var isContactNav = label === 'CONTACT' && !!el.closest('.framer-Wfagy');
    if (isWorkWithUs || isContactNav) {
      var target = document.getElementById('bros-contact');
      if (target) {
        e.preventDefault();
        e.stopPropagation();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, true);
})();
