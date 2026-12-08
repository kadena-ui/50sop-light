/* Cookie choice for kadenatate.com. Added December 8, 2026.
   Shows the first-visit notice, the preference center, and remembers the visitor's choice for 12 months.
   Optional scripts added to the site later must check window.ktConsent.allows('performance' | 'functional' | 'marketing')
   or listen for the "kt:consent" event before they load. Strictly necessary items never wait for consent. */
(function () {
  'use strict';
  var KEY = 'kt_cookie_prefs', YEAR = 365 * 24 * 60 * 60 * 1000, EMAIL = 'support@50shadesofpaid.com';
  var CATS = [
    ['performance', 'Performance &amp; Analytics Cookies', 'Help us understand how visitors interact with our websites so we can improve navigation, content, and functionality.'],
    ['functional', 'Functional Cookies', 'Allow us to remember optional preferences and provide a more personalized digital experience.'],
    ['marketing', 'Marketing Cookies', 'Help us measure the effectiveness of our marketing communications and campaigns.']
  ];
  var memory = null, lastFocus = null;

  function read() {
    try {
      var p = JSON.parse(localStorage.getItem(KEY));
      if (p && p.ts && Date.now() - p.ts < YEAR) return p;
    } catch (e) {}
    return memory;
  }
  function save(p) {
    p.v = 1; p.ts = Date.now(); memory = p;
    try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) {}
    try { document.dispatchEvent(new CustomEvent('kt:consent', { detail: p })); } catch (e) {}
  }
  window.ktConsent = {
    allows: function (cat) { var p = read(); return !!(p && p[cat]); },
    open: function () { openPrefs(); }
  };

  var css = '' +
    '.ktc,.ktc *{box-sizing:border-box}' +
    '.ktc{font-family:Inter,Arial,sans-serif;color:#101820;text-align:left}' +
    '.ktc-banner{position:fixed;z-index:2147483000;left:16px;right:16px;bottom:16px;margin:0 auto;max-width:760px;background:#F7F1E5;border:1px solid #DDD0B6;border-radius:14px;box-shadow:0 18px 50px rgba(11,27,49,.28);padding:28px 30px 22px}' +
    '.ktc-eyebrow{margin:0 0 10px;font:500 13px/1.4 Inter,Arial,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#795B23}' +
    '.ktc h2{margin:0 0 12px;font:700 26px/1.25 Inter,Arial,sans-serif;letter-spacing:0;text-transform:none;color:#101820}' +
    '.ktc p{margin:0 0 12px;font:400 16px/1.6 Inter,Arial,sans-serif;color:#101820;max-width:none}' +
    '.ktc-row{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:16px}' +
    '.ktc button{font:500 17px/1.2 Inter,Arial,sans-serif;border-radius:8px;padding:15px 18px;cursor:pointer;letter-spacing:0;text-transform:none;min-height:48px}' +
    '.ktc-solid{background:#0B1B31;color:#fff;border:1.5px solid #0B1B31}' +
    '.ktc-solid:hover{background:#13294A}' +
    '.ktc-line{background:transparent;color:#0B1B31;border:1.5px solid #0B1B31}' +
    '.ktc-line:hover{background:#EFE6D4}' +
    '.ktc button:focus-visible,.ktc a:focus-visible,.ktc input:focus-visible+span{outline:3px solid #795B23;outline-offset:2px}' +
    '.ktc-center{text-align:center;margin:16px 0 0}' +
    '.ktc button.ktc-linkbtn{background:none;border:0;border-bottom:1.5px solid #101820;border-radius:0;padding:2px 0;min-height:0;font:500 16px/1.4 Inter,Arial,sans-serif;color:#101820}' +
    '.ktc-small{font-size:15px;color:#56575D;text-align:center;margin:12px 0 0}' +
    '.ktc a{color:inherit;text-decoration:underline;text-underline-offset:3px}' +
    '.ktc-small a{text-decoration:none}.ktc-small a:hover{text-decoration:underline}' +
    '.ktc-veil{position:fixed;z-index:2147483001;inset:0;background:rgba(11,27,49,.55);display:flex;align-items:flex-start;justify-content:center;padding:24px 16px;overflow-y:auto}' +
    '.ktc-panel{background:#F7F1E5;border:1px solid #DDD0B6;border-radius:14px;max-width:720px;width:100%;padding:32px 32px 26px;margin:auto}' +
    '.ktc-cat{border-top:1px solid #DDD0B6;padding:22px 0;display:grid;grid-template-columns:1fr auto;gap:8px 24px;align-items:start}' +
    '.ktc-cat:last-of-type{border-bottom:1px solid #DDD0B6}' +
    '.ktc-cat h3{margin:0 0 6px;font:600 18px/1.3 Inter,Arial,sans-serif;letter-spacing:0;text-transform:none;color:#101820}' +
    '.ktc-cat p{margin:0;font-size:15px;line-height:1.5;color:#56575D}' +
    '.ktc-always{font:500 14.5px/1.4 Inter,Arial,sans-serif;color:#2F6B3A;white-space:nowrap}' +
    '.ktc-switch{position:relative;display:inline-block;width:48px;height:28px;cursor:pointer}' +
    '.ktc-switch input{position:absolute;opacity:0;width:48px;height:28px;margin:0;cursor:pointer}' +
    '.ktc-switch span{position:absolute;inset:0;border-radius:28px;background:#fff;border:1.5px solid #8A8174;transition:background .15s}' +
    '.ktc-switch span:after{content:"";position:absolute;top:3px;left:3px;width:19px;height:19px;border-radius:50%;background:#8A8174;transition:transform .15s,background .15s}' +
    '.ktc-switch input:checked+span{background:#0B1B31;border-color:#0B1B31}' +
    '.ktc-switch input:checked+span:after{transform:translateX(20px);background:#fff}' +
    '.ktc-panel .ktc-row button{border-radius:28px;font-size:16px;padding:12px 16px;border-color:#8A8174;color:#56575D}' +
    '.ktc-save{display:block;width:100%;margin-top:14px}' +
    '.ktc-note{font-size:15px;color:#56575D;margin:16px 0 0}' +
    '.ktc-toast{position:fixed;z-index:2147483002;left:16px;right:16px;bottom:16px;margin:0 auto;max-width:560px;background:#fff;border:1px solid #DDD0B6;border-radius:14px;box-shadow:0 18px 50px rgba(11,27,49,.28);padding:22px 26px}' +
    '.ktc-toast strong{display:block;font:700 17px/1.4 Inter,Arial,sans-serif;margin-bottom:8px}' +
    '.ktc-toast p{margin:0}' +
    '@media(max-width:560px){.ktc-row{grid-template-columns:1fr}.ktc-banner{padding:22px 20px 18px;max-height:88vh;overflow-y:auto}.ktc h2{font-size:22px}.ktc-panel{padding:24px 20px 20px}}' +
    '@media(prefers-reduced-motion:reduce){.ktc-switch span,.ktc-switch span:after{transition:none}}';

  function el(html) { var d = document.createElement('div'); d.innerHTML = html; return d.firstElementChild; }
  function remove(sel) { var n = document.querySelector(sel); if (n) n.parentNode.removeChild(n); }
  function ensureCss() {
    if (document.getElementById('ktc-css')) return;
    var s = document.createElement('style'); s.id = 'ktc-css'; s.textContent = css; document.head.appendChild(s);
  }

  function showBanner() {
    ensureCss(); remove('.ktc-banner');
    var b = el('<section class="ktc ktc-banner" role="region" aria-label="Cookie choices">' +
      '<p class="ktc-eyebrow">Your privacy</p>' +
      '<h2>Your experience. Your choice.</h2>' +
      '<p>We use essential cookies to keep our website secure and functional. With your permission, we also use optional cookies to understand how our website is used, personalize your experience, and improve our communications.</p>' +
      '<p>You may accept, decline, or customize your preferences at any time.</p>' +
      '<div class="ktc-row"><button type="button" class="ktc-line" data-k="reject">Reject Optional Cookies</button>' +
      '<button type="button" class="ktc-solid" data-k="accept">Accept All Cookies</button></div>' +
      '<p class="ktc-center"><button type="button" class="ktc-linkbtn" data-k="custom">Customize Preferences</button></p>' +
      '<p class="ktc-small"><a href="/legal#privacy">Privacy Policy</a> · <a href="/legal#cookies">Cookie Policy</a></p>' +
      '</section>');
    b.addEventListener('click', function (e) {
      var k = e.target.getAttribute && e.target.getAttribute('data-k');
      if (k === 'reject') { choose(false); } else if (k === 'accept') { choose(true); } else if (k === 'custom') { openPrefs(); }
    });
    document.body.appendChild(b);
  }

  function choose(all) {
    save({ performance: all, functional: all, marketing: all });
    remove('.ktc-banner'); closePrefs(true); toast();
  }

  function openPrefs() {
    ensureCss(); remove('.ktc-veil'); remove('.ktc-toast');
    lastFocus = document.activeElement;
    var p = read() || {};
    var cats = CATS.map(function (c) {
      return '<div class="ktc-cat"><div><h3 id="ktc-h-' + c[0] + '">' + c[1] + '</h3><p>' + c[2] + '</p></div>' +
        '<label class="ktc-switch"><input type="checkbox" role="switch" data-cat="' + c[0] + '" aria-labelledby="ktc-h-' + c[0] + '"' + (p[c[0]] ? ' checked' : '') + '><span aria-hidden="true"></span></label></div>';
    }).join('');
    var v = el('<div class="ktc ktc-veil"><div class="ktc-panel" role="dialog" aria-modal="true" aria-labelledby="ktc-title" tabindex="-1">' +
      '<p class="ktc-eyebrow">Privacy &amp; personalization</p>' +
      '<h2 id="ktc-title">Manage your cookie preferences.</h2>' +
      '<p>You decide how we use optional cookies. You can update or withdraw your preferences at any time.</p>' +
      '<div class="ktc-cat"><div><h3>Strictly Necessary Cookies</h3><p>These cookies support essential website functions, including security, account authentication, and transaction processing. They cannot be disabled through this preference center.</p></div><span class="ktc-always">Always active</span></div>' +
      cats +
      '<div class="ktc-row"><button type="button" class="ktc-line" data-k="reject">Reject Optional</button><button type="button" class="ktc-line" data-k="accept">Accept All</button></div>' +
      '<button type="button" class="ktc-solid ktc-save" data-k="save">Save My Preferences</button>' +
      '<p class="ktc-note">For additional information, please review our <a href="/legal#privacy">Privacy Policy</a> and <a href="/legal#cookies">Cookie Policy</a> or contact <a href="mailto:' + EMAIL + '">' + EMAIL + '</a>.</p>' +
      '</div></div>');
    v.addEventListener('click', function (e) {
      if (e.target === v) { closePrefs(); return; }
      var k = e.target.getAttribute && e.target.getAttribute('data-k');
      if (k === 'reject') { choose(false); } else if (k === 'accept') { choose(true); } else if (k === 'save') {
        var out = {};
        v.querySelectorAll('input[data-cat]').forEach(function (i) { out[i.getAttribute('data-cat')] = i.checked; });
        save(out); remove('.ktc-banner'); closePrefs(true); toast();
      }
    });
    v.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closePrefs(); return; }
      if (e.key !== 'Tab') return;
      var f = v.querySelectorAll('button,a[href],input'), first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    document.body.appendChild(v);
    v.querySelector('.ktc-panel').focus();
  }
  function closePrefs(quiet) {
    remove('.ktc-veil');
    if (!quiet && lastFocus && lastFocus.focus) { try { lastFocus.focus(); } catch (e) {} }
  }

  function toast() {
    ensureCss(); remove('.ktc-toast');
    var t = el('<div class="ktc ktc-toast" role="status" aria-live="polite"><strong>Your preferences have been saved.</strong>' +
      '<p>Thank you for letting us know how you would like us to handle your digital experience. You may update your choices at any time by selecting Cookie Preferences in our website footer.</p></div>');
    document.body.appendChild(t);
    setTimeout(function () { remove('.ktc-toast'); }, 9000);
  }

  function start() {
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('[data-cookie-prefs]');
      if (a) { e.preventDefault(); openPrefs(); }
    });
    if (!read()) showBanner();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
