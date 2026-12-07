// "Get the Android app" prompt for people playing the browser version on a phone.
// Android: a popup with a direct APK download from the latest GitHub release. Other phones (iPhone/iPad): a slim banner.
// Never shown inside the app itself, nor on desktop. "Play in browser" / ✕ hides it for 3 days. Add ?install to force it.
(function () {
  var REPO = 'https://github.com/abhiramgcos/first-android-game-space-gta';
  var APK = REPO + '/releases/latest/download/OrbitDash.apk';
  var RELEASES = REPO + '/releases/latest';
  var KEY = 'od_install_hide', HIDE_MS = 3 * 24 * 3600 * 1000;

  var inApp = location.hostname === 'appassets.androidplatform.net' || !!window.OrbitApp;
  var ua = navigator.userAgent || '';
  var android = /Android/i.test(ua);
  var ios = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var mobile = android || ios || /Mobile|Tablet/i.test(ua) || !!(navigator.userAgentData && navigator.userAgentData.mobile);
  var force = /[?&]install\b/.test(location.search);
  if (!force && (inApp || !mobile)) return;
  try { if (!force && Date.now() - (+localStorage.getItem(KEY) || 0) < HIDE_MS) return; } catch (e) {}
  function hide(el) { try { localStorage.setItem(KEY, String(Date.now())); } catch (e) {} el.remove(); }

  var css = document.createElement('style');
  css.textContent =
    '.odi-back{position:fixed;inset:0;z-index:50;display:flex;align-items:flex-end;justify-content:center;padding:16px;box-sizing:border-box;' +
    'background:rgba(2,3,10,.62);backdrop-filter:blur(3px);font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#fff}' +
    '.odi-card{width:min(440px,100%);border-radius:20px;padding:20px 20px 16px;box-sizing:border-box;' +
    'background:linear-gradient(160deg,#142040,#0a0f22);border:1px solid rgba(95,227,255,.45);box-shadow:0 12px 40px rgba(0,0,0,.6)}' +
    '.odi-h{font-weight:900;font-size:20px;letter-spacing:.04em;margin:0 0 6px}.odi-h span{color:#5fe3ff}' +
    '.odi-p{font-size:14px;line-height:1.45;opacity:.85;margin:0 0 14px}' +
    '.odi-row{display:flex;gap:10px;flex-wrap:wrap}' +
    '.odi-btn{flex:1;min-width:130px;text-align:center;text-decoration:none;font-weight:800;letter-spacing:.06em;font-size:14px;' +
    'padding:13px 14px;border-radius:12px;color:#fff;border:1px solid rgba(255,255,255,.22);background:rgba(255,255,255,.08);cursor:pointer}' +
    '.odi-main{background:linear-gradient(135deg,#1fc27a,#1a8cff);border-color:transparent}' +
    '.odi-note{font-size:11.5px;opacity:.6;margin:12px 0 0;line-height:1.4}.odi-note a{color:#9fe6ff}' +
    '.odi-bar{position:fixed;left:8px;right:8px;bottom:8px;z-index:50;display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:14px;' +
    'background:rgba(10,16,34,.94);border:1px solid rgba(95,227,255,.4);font:600 13px system-ui,-apple-system,sans-serif;color:#fff}' +
    '.odi-bar a{color:#5fe3ff;font-weight:800;text-decoration:none;white-space:nowrap}' +
    '.odi-x{all:unset;cursor:pointer;margin-left:auto;padding:4px 8px;opacity:.7;font-size:16px}';
  document.head.appendChild(css);

  function show() {
    if (android || force && !ios) {
      var back = document.createElement('div');
      back.className = 'odi-back';
      back.innerHTML =
        '<div class="odi-card" role="dialog" aria-label="Install the Orbit Dash app">' +
        '<div class="odi-h">GET THE <span>ANDROID APP</span></div>' +
        '<p class="odi-p">Orbit Dash plays best as an app: full screen, smoother frame rate, and Frontier, Voyage and Classic work offline. ' +
        'Free download from GitHub Releases.</p>' +
        '<div class="odi-row"><a class="odi-btn odi-main" href="' + APK + '">⬇ DOWNLOAD APK</a>' +
        '<button class="odi-btn" type="button" data-x>PLAY IN BROWSER</button></div>' +
        '<p class="odi-note">Android will ask you to allow installs from your browser: that is normal for apps outside the Play Store. ' +
        '<a href="' + RELEASES + '" target="_blank" rel="noopener">Release notes and all versions</a></p></div>';
      back.addEventListener('click', function (e) { if (e.target === back || e.target.hasAttribute('data-x')) hide(back); });
      document.body.appendChild(back);
    } else {
      var bar = document.createElement('div');
      bar.className = 'odi-bar';
      bar.innerHTML = '<span>📱 Orbit Dash has an Android app</span><a href="' + RELEASES + '" target="_blank" rel="noopener">GET THE APK</a>' +
        '<button class="odi-x" type="button" aria-label="Close">✕</button>';
      bar.querySelector('.odi-x').onclick = function () { hide(bar); };
      document.body.appendChild(bar);
    }
  }
  if (document.body) show(); else document.addEventListener('DOMContentLoaded', show);
})();
