/* 体验版限时：打开后可用 10 分钟，到期锁定页面，输入激活码可永久解锁 */
(function () {
  'use strict';

  var LIMIT_MS = 3 * 24 * 60 * 60 * 1000;  /* 体验时长：3 天 */
  var CODE = 'QM88';                       /* 激活码：想换就改这一行（不区分大小写） */

  var K_START = 'qmTrialStart';            /* localStorage 键 */
  var K_UNLOCK = 'qmTrialUnlocked';
  var K_COOKIE = 'qm_trial_start';         /* cookie 备份，清缓存后仍能续上 */

  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) { } }

  function ckGet(k) {
    try {
      var m = document.cookie.match(new RegExp('(?:^|; )' + k + '=([^;]*)'));
      return m ? decodeURIComponent(m[1]) : '';
    } catch (e) { return ''; }
  }
  function ckSet(k, v) {
    try {
      document.cookie = k + '=' + encodeURIComponent(v) + ';path=/;max-age=' + (86400 * 30) + ';SameSite=Lax';
    } catch (e) { }
  }

  if (lsGet(K_UNLOCK) === '1') return;      /* 已激活，正常使用 */

  /* 起点取 localStorage 与 cookie 里更早的那个，避免"清缓存重来" */
  var sLs = parseInt(lsGet(K_START) || '0', 10) || 0;
  var sCk = parseInt(ckGet(K_COOKIE) || '0', 10) || 0;
  var start = (sLs && sCk) ? Math.min(sLs, sCk) : (sLs || sCk);
  if (!start) start = Date.now();
  lsSet(K_START, String(start));
  ckSet(K_COOKIE, String(start));

  var badge = null;
  var overlay = null;

  function fmt(ms) {
    var t = Math.max(0, Math.ceil(ms / 1000));
    var d = Math.floor(t / 86400);
    var m = Math.floor((t % 86400) / 60);
    var s = t % 60;
    if (d > 0) return d + '天' + m + ':' + (s < 10 ? '0' : '') + s;
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  function makeBadge() {
    badge = document.createElement('div');
    badge.id = 'qmTrialBadge';
    badge.style.cssText =
      'position:fixed;right:10px;bottom:calc(10px + env(safe-area-inset-bottom));z-index:2147483000;' +
      'background:rgba(13,17,23,.88);color:#0dc2b3;border:1px solid rgba(13,194,179,.45);border-radius:12px;' +
      'padding:3px 10px;font:12px/18px -apple-system,"PingFang SC",sans-serif;pointer-events:none;' +
      'box-shadow:0 2px 10px rgba(0,0,0,.4)';
    document.body.appendChild(badge);
  }

  function lock() {
    if (overlay) return;
    var d = document.createElement('div');
    d.id = 'qmTrialOverlay';
    d.style.cssText =
      'position:fixed;inset:0;z-index:2147483600;background:#0d1117;color:#e6edf3;' +
      'display:flex;flex-direction:column;align-items:center;justify-content:center;padding:28px;' +
      'font:15px/1.75 -apple-system,"PingFang SC",sans-serif;text-align:center;' +
      '-webkit-user-select:none;user-select:none';
    d.innerHTML =
      '<div style="font-size:20px;font-weight:700;color:#0dc2b3;margin-bottom:12px">3 天体验已结束</div>' +
      '<div style="color:#9aa4b2;max-width:330px;margin-bottom:22px">本体验版可免费试用 3 天，时间已用完。<br>如需长期使用，请向作者索取激活码。</div>' +
      '<input id="qmTrialCode" placeholder="输入激活码" autocomplete="off" ' +
      'style="width:220px;padding:11px 12px;border-radius:10px;border:1px solid #30363d;background:#161b22;' +
      'color:#e6edf3;font-size:16px;text-align:center;outline:none">' +
      '<button id="qmTrialGo" style="margin-top:12px;width:220px;padding:11px 12px;border-radius:10px;border:0;' +
      'background:#0dc2b3;color:#08110f;font-size:15px;font-weight:700">解锁</button>' +
      '<div id="qmTrialMsg" style="color:#f85149;font-size:13px;height:20px;margin-top:8px"></div>';
    document.body.appendChild(d);
    overlay = d;

    d.querySelector('#qmTrialGo').addEventListener('click', function () {
      var v = (d.querySelector('#qmTrialCode').value || '').trim().toUpperCase();
      if (v === CODE.toUpperCase()) {
        lsSet(K_UNLOCK, '1');
        if (badge) { badge.remove(); badge = null; }
        d.remove();
        overlay = null;
      } else {
        d.querySelector('#qmTrialMsg').textContent = '激活码不正确';
      }
    });
  }

  function tick() {
    var left = LIMIT_MS - (Date.now() - start);
    if (left <= 0) {
      if (badge) { badge.remove(); badge = null; }
      lock();
      return;
    }
    if (badge) badge.textContent = '体验剩余 ' + fmt(left);
    setTimeout(tick, 1000);
  }

  function boot() {
    makeBadge();
    tick();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
