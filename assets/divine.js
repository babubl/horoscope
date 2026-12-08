/* Suba Jathagam — page helpers: the phone menu's "more" sheet, the "light a lamp" diya,
   the "open now" badge on temple pages and the one-tap page feedback. No sound anywhere. */
(function () {
  var app = false;
  try { app = sessionStorage.getItem('jothidam.app') === '1' || /[?&]source=twa\b/.test(location.search); } catch (e) {}
  var tamil = document.documentElement.lang === 'ta';
  // forget the old music choice
  try { ['sj.music', 'sj.track'].forEach(function (k) { localStorage.removeItem(k); }); } catch (e) {}

  // ------------------------------------------------------------- phone menu: the "more" sheet
  var sheet = document.getElementById('msheet'), sheetFrom = null;
  function sheetOpen(o) {
    if (!sheet) return;
    if (o) { sheetFrom = document.activeElement; sheet.hidden = false; requestAnimationFrame(function () { sheet.classList.add('open'); }); document.body.classList.add('noscroll'); var c = sheet.querySelector('.mclose'); if (c) setTimeout(function () { c.focus(); }, 200); }
    else { sheet.classList.remove('open'); document.body.classList.remove('noscroll'); setTimeout(function () { if (!sheet.classList.contains('open')) sheet.hidden = true; }, 260); if (sheetFrom && sheetFrom.focus) sheetFrom.focus(); }
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-pick]');
    if (a) { try { localStorage.setItem('sj.langPick', a.getAttribute('data-pick')); localStorage.setItem('jothidam.lang', a.getAttribute('data-pick')); } catch (x) {} }
    if (!sheet) return;
    if (e.target.closest('[data-sheet]')) { sheetOpen(true); return; }
    if (sheet.classList.contains('open') && (e.target === sheet || e.target.closest('[data-sheet-close], .msheet a, .msheet [data-go]'))) sheetOpen(false);
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && sheet && sheet.classList.contains('open')) sheetOpen(false); });

  // ------------------------------------------------------------- light a lamp
  var lamp = document.getElementById('lamp');
  if (lamp) {
    var slug = lamp.getAttribute('data-temple'), lkey = 'sj.lamp.' + slug, msg = document.getElementById('lampMsg');
    var lit = function (when) {
      lamp.classList.add('lit');
      if (msg && when) msg.textContent = msg.getAttribute('data-done').replace('{d}', new Date(when).toLocaleDateString(tamil ? 'ta-IN' : 'en-IN', { day: 'numeric', month: 'long', year: 'numeric' }));
    };
    try { var prev = localStorage.getItem(lkey); if (prev && Date.now() - Number(prev) < 86400000) lit(Number(prev)); } catch (e) {}
    lamp.addEventListener('click', function () {
      var now = Date.now();
      lamp.classList.remove('lit'); void lamp.offsetWidth; lit(now);
      try { localStorage.setItem(lkey, String(now)); } catch (e) {}
    });
  }

  // ------------------------------------------------------------- open now / closed now (India time)
  document.querySelectorAll('[data-hours]').forEach(function (el) {
    var hrs; try { hrs = JSON.parse(el.getAttribute('data-hours')); } catch (e) { return; }
    var parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
    var h = 0, m = 0; parts.forEach(function (p) { if (p.type === 'hour') h = Number(p.value) % 24; if (p.type === 'minute') m = Number(p.value); });
    var now = h * 60 + m;
    var fmt = function (mins) { var hh = Math.floor(mins / 60), mm = mins % 60, ap = hh >= 12 ? 'pm' : 'am', h12 = ((hh + 11) % 12) + 1; return h12 + (mm ? ':' + String(mm).padStart(2, '0') : '') + ' ' + ap; };
    var open = null, next = null;
    hrs.forEach(function (r) { var a = r[0] * 60 + r[1], b = r[2] * 60 + r[3]; if (now >= a && now < b) open = b; else if (now < a && next === null) next = a; });
    var L = tamil ? { o: 'இப்போது திறந்திருக்கிறது', c: 'இப்போது மூடியிருக்கிறது', till: '{t} வரை', opens: '{t}-க்குத் திறக்கும்', tom: 'நாளை {t}-க்குத் திறக்கும்' }
                  : { o: 'Open now', c: 'Closed now', till: 'until {t}', opens: 'opens at {t}', tom: 'opens tomorrow at {t}' };
    if (open !== null) { el.className = 'opennow on'; el.innerHTML = '<b>' + L.o + '</b> · ' + L.till.replace('{t}', fmt(open)); }
    else { el.className = 'opennow off'; el.innerHTML = '<b>' + L.c + '</b> · ' + (next !== null ? L.opens.replace('{t}', fmt(next)) : L.tom.replace('{t}', fmt(hrs[0][0] * 60 + hrs[0][1]))); }
    el.hidden = false;
  });

  // ------------------------------------------------------------- "was this page useful?" (website only)
  var pf = document.getElementById('pagefb');
  if (pf && !app) {
    var pk = 'sj.pf.' + location.pathname, done = false;
    try { done = !!sessionStorage.getItem(pk); } catch (e) {}
    if (!done) pf.hidden = false;
    pf.addEventListener('click', function (e) {
      var b = e.target.closest('[data-vote]'); if (!b) return;
      var v = b.getAttribute('data-vote');
      try { sessionStorage.setItem(pk, v); } catch (x) {}
      try { window.goatcounter && window.goatcounter.count && window.goatcounter.count({ path: 'useful-' + v + ' ' + location.pathname, title: document.title, event: true }); } catch (x) {}
      pf.querySelector('.ask').hidden = true;
      pf.querySelector(v === 'yes' ? '.yes' : '.no').hidden = false;
    });
  }
})();
