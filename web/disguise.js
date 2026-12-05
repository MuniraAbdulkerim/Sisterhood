/* Disguise gate for Sisterhood. Plain-JS port of the React DisguiseGate (no build step needed).
   - First time: "Get the app" opens a setup screen (pick a disguise + PIN), then the install step.
   - After that, this browser / installed app opens as a working Calculator, Weather or Notes app.
   - The real app opens only with the PIN. It locks again after 60 s idle, when hidden, or via the Lock button.
   A screen lock only: it does not encrypt the app's data. */
(function () {
  'use strict';
  var KEY = 'dg-setup', NOTES = 'dg-notes';
  var KINDS = {
    calculator: { label: 'Calculator', theme: '#121212' },
    weather: { label: 'Weather', theme: '#3f7fbf' },
    notes: { label: 'Notes', theme: '#f4c430' }
  };
  var S = {
    en: {
      lock: 'Lock', setupTitle: 'Make the app look like another app',
      setupSub: 'On your phone it gets a plain name and icon, and opens only with your PIN. Your PIN stays on this phone and is never sent to us.',
      pinOnlyTitle: 'Choose a PIN for this app', choose: 'Choose a disguise',
      k_calculator: 'Calculator', k_weather: 'Weather', k_notes: 'Notes',
      h_calculator: 'Open it: type your PIN, then press =', h_weather: 'Open it: type your PIN in the city search', h_notes: 'Open it: save a note that is only your PIN',
      pin: 'PIN (4 to 8 digits)', pin2: 'Type the PIN again',
      errDigits: 'Use 4 to 8 digits.', errMatch: 'The two PINs don’t match.',
      errSecure: 'This browser can’t keep a PIN safely here. Open the page over https.', errStore: 'This browser can’t save settings (private mode?).',
      create: 'Create my app', save: 'Save', cancel: 'Cancel', saved: 'Saved', savedSub: 'Your new disguise and PIN are active.', cont: 'Continue',
      doneTitle: 'Your app is ready', doneAs: 'On your phone it appears as “{n}”.', install: 'Install as “{n}”',
      iosHow: 'On iPhone: tap Share, then “Add to Home Screen”.', hideNow: 'Hide it now', stay: 'Back to the site',
      hist: 'Your browser history may still show that you visited Sisterhood. Clear it if someone checks your phone.',
      confirmRemove: 'Remove the disguise and PIN? The app will open without a PIN.'
    },
    am: {
      lock: 'ቆልፍ', setupTitle: 'መተግበሪያውን እንደ ሌላ መተግበሪያ ያስመስሉት',
      setupSub: 'በስልክዎ ላይ ተራ ስምና አዶ ይኖረዋል፣ የሚከፈተውም በእርስዎ ፒን ብቻ ነው። ፒንዎ በዚህ ስልክ ላይ ብቻ ይቀራል፣ ወደ እኛ አይላክም።',
      pinOnlyTitle: 'ለዚህ መተግበሪያ ፒን ይምረጡ', choose: 'አስመሳይ ይምረጡ',
      k_calculator: 'ካልኩሌተር', k_weather: 'የአየር ሁኔታ', k_notes: 'ማስታወሻ',
      h_calculator: 'ለመክፈት፡ ፒንዎን ይጻፉ፣ ከዚያ = ይጫኑ', h_weather: 'ለመክፈት፡ ፒንዎን በከተማ መፈለጊያ ውስጥ ይጻፉ', h_notes: 'ለመክፈት፡ ፒንዎን ብቻ የያዘ ማስታወሻ ያስቀምጡ',
      pin: 'ፒን (ከ4 እስከ 8 አሃዝ)', pin2: 'ፒኑን እንደገና ይጻፉ',
      errDigits: 'ከ4 እስከ 8 አሃዝ ይጠቀሙ።', errMatch: 'ሁለቱ ፒኖች አይመሳሰሉም።',
      errSecure: 'ይህ አሳሽ እዚህ ፒኑን በደህና ማቆየት አይችልም። ገጹን በhttps ይክፈቱ።', errStore: 'ይህ አሳሽ ቅንብሮችን ማስቀመጥ አይችልም።',
      create: 'መተግበሪያዬን ፍጠር', save: 'አስቀምጥ', cancel: 'ተው', saved: 'ተቀምጧል', savedSub: 'አዲሱ አስመሳይና ፒን ስራ ላይ ናቸው።', cont: 'ቀጥል',
      doneTitle: 'መተግበሪያዎ ዝግጁ ነው', doneAs: 'በስልክዎ ላይ እንደ “{n}” ይታያል።', install: 'እንደ “{n}” ጫን',
      iosHow: 'በአይፎን፡ አጋራ የሚለውን ይንኩ፣ ከዚያ “ወደ መነሻ ማያ ገጽ አክል”።', hideNow: 'አሁን ደብቀው', stay: 'ወደ ገጹ ተመለስ',
      hist: 'የአሳሽዎ ታሪክ አሁንም Sisterhoodን እንደጎበኙ ሊያሳይ ይችላል። ሰው ስልክዎን የሚፈትሽ ከሆነ ታሪኩን ያጽዱ።',
      confirmRemove: 'አስመሳዩንና ፒኑን ልሰርዝ? መተግበሪያው ያለ ፒን ይከፈታል።'
    }
  };
  var cfg = {
    lang: function () { return 'en' }, busy: function () { return false },
    onLock: function () {}, onUnlock: function () {}, onChange: function () {}, install: function () {}
  };
  var root = document.documentElement, el = null, locked = false, stopIdle = null;

  function t(k, n) {
    var l = cfg.lang(), s = (S[l] && S[l][k]) || S.en[k] || k;
    return n ? s.replace('{n}', n) : s;
  }
  function get() {
    try { var s = JSON.parse(localStorage.getItem(KEY) || 'null'); return s && KINDS[s.kind] && s.salt && s.hash ? s : null } catch (e) { return null }
  }

  /* ---- PIN: salted PBKDF2 (same scheme as pin.js) ---- */
  var enc = new TextEncoder();
  function b64(buf) { var a = new Uint8Array(buf), s = ''; for (var i = 0; i < a.length; i++) s += String.fromCharCode(a[i]); return btoa(s) }
  function unb64(s) { var b = atob(s), a = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a }
  async function hashPin(pin, salt) {
    if (!(window.crypto && crypto.subtle)) throw new Error('nosubtle');
    salt = salt || b64(crypto.getRandomValues(new Uint8Array(16)));
    var key = await crypto.subtle.importKey('raw', enc.encode(pin), 'PBKDF2', false, ['deriveBits']);
    var bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: unb64(salt), iterations: 200000 }, key, 256);
    return { salt: salt, hash: b64(bits) };
  }

  /* ---- name, icon and install manifest follow the chosen disguise ---- */
  function setLink(rel, href) {
    var l = document.head.querySelector('link[rel="' + rel + '"]');
    if (!l) { l = document.createElement('link'); l.rel = rel; document.head.appendChild(l) }
    l.href = href;
  }
  function applyIdentity(kind) {
    var k = KINDS[kind]; document.title = k.label;
    setLink('icon', 'icons/' + kind + '-192.png'); setLink('apple-touch-icon', 'icons/' + kind + '-192.png');
    setLink('manifest', 'manifest-' + kind + '.webmanifest');
    var m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = k.theme;
  }
  function clearIdentity() {
    document.title = 'Sisterhood';
    setLink('icon', 'icons/icon-192.png'); setLink('apple-touch-icon', 'icons/icon-192.png');
    var l = document.head.querySelector('link[rel="manifest"]'); if (l) l.remove();
    var m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = '#6f4a9a';
  }

  /* ---- decoys: each one really works ---- */
  function calcExpr(expr) {
    var tk = expr.match(/\d+\.?\d*|[+\-×÷]/g) || [], terms = [Number(tk[0]) || 0];
    for (var i = 1; i < tk.length; i += 2) {
      var op = tk[i], n = Number(tk[i + 1] !== undefined ? tk[i + 1] : (op === '×' || op === '÷' ? 1 : 0));
      if (op === '×') terms.push(terms.pop() * n);
      else if (op === '÷') terms.push(terms.pop() / n);
      else terms.push(op === '-' ? -n : n);
    }
    return String(+terms.reduce(function (a, b) { return a + b }, 0).toFixed(8));
  }
  var DECOYS = {
    calculator: function (host, tryPin) {
      var s = '', keys = ['7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '-', 'C', '0', '.', '+', '='];
      host.innerHTML = '<main class="util calc"><div class="screen">0</div><div class="keys">' +
        keys.map(function (k) { return '<button' + ('÷×-+='.indexOf(k) >= 0 ? ' class="op"' : '') + '>' + k + '</button>' }).join('') + '</div></main>';
      var scr = host.querySelector('.screen');
      host.querySelector('.keys').addEventListener('click', async function (e) {
        var b = e.target.closest('button'); if (!b) return;
        var k = b.textContent;
        if (k === 'C') s = '';
        else if (k !== '=') s += k;
        else { if (/^\d{4,8}$/.test(s) && await tryPin(s)) return; s = calcExpr(s) }
        scr.textContent = s || '0';
      });
    },
    notes: function (host, tryPin) {
      var notes = [];
      try { notes = JSON.parse(localStorage.getItem(NOTES) || '[]') } catch (e) {}
      host.innerHTML = '<main class="util notes"><h2>Notes</h2><textarea rows="5" placeholder="Write a note…" aria-label="Note"></textarea><button>Save</button><div class="list"></div></main>';
      var ta = host.querySelector('textarea'), list = host.querySelector('.list');
      function draw() {
        list.innerHTML = '';
        if (!notes.length) { var p = document.createElement('p'); p.className = 'empty'; p.textContent = 'No notes yet'; list.appendChild(p) }
        notes.forEach(function (n) { var p = document.createElement('p'); p.textContent = n; list.appendChild(p) });
      }
      draw();
      host.querySelector('button').addEventListener('click', async function () {
        if (await tryPin(ta.value.trim())) return;
        if (ta.value) { notes.unshift(ta.value); try { localStorage.setItem(NOTES, JSON.stringify(notes.slice(0, 50))) } catch (e) {} }
        ta.value = ''; draw();
      });
    },
    weather: function (host, tryPin) {
      var shown = 'Addis Ababa';
      host.innerHTML = '<main class="util weather"><h2></h2><p style="font-size:3rem;margin:0"></p><p>Sample forecast (offline)</p><form><input placeholder="City" aria-label="City"><button>Search</button></form></main>';
      var h = host.querySelector('h2'), tp = host.querySelector('p'), inp = host.querySelector('input');
      function draw() { h.textContent = shown; tp.textContent = (15 + (shown.length % 10)) + '°C' }
      draw();
      host.querySelector('form').addEventListener('submit', async function (e) {
        e.preventDefault();
        if (await tryPin(inp.value.trim())) return;
        if (inp.value) shown = inp.value;
        inp.value = ''; draw();
      });
    }
  };

  /* ---- lock / unlock ---- */
  function showDecoy(s) {
    locked = true; root.classList.add('dg-locked');
    el.hidden = false; el.className = 'dg'; el.innerHTML = ''; el.scrollTop = 0;
    DECOYS[s.kind](el, async function (value) {
      if (!/^\d{4,8}$/.test(value)) return false;
      var ok;
      try { ok = (await hashPin(value, s.salt)).hash === s.hash } catch (e) { return false }
      if (ok) unlock();
      return ok;
    });
  }
  function unlock() {
    locked = false; root.classList.remove('dg-locked');
    el.hidden = true; el.className = ''; el.innerHTML = '';
    startIdle(); cfg.onUnlock();
  }
  function lock(force) {
    var s = get(); if (!s || locked) return;
    if (!force && cfg.busy()) return;
    if (stopIdle) stopIdle();
    cfg.onLock(); showDecoy(s);
  }
  function startIdle() {
    if (stopIdle) stopIdle();
    var timer, events = ['pointerdown', 'keydown'];
    function reset() { clearTimeout(timer); timer = setTimeout(function () { lock(false) }, 60000) }
    function hidden() { if (document.hidden) lock(false) }
    events.forEach(function (n) { addEventListener(n, reset) });
    document.addEventListener('visibilitychange', hidden);
    reset();
    stopIdle = function () {
      clearTimeout(timer);
      events.forEach(function (n) { removeEventListener(n, reset) });
      document.removeEventListener('visibilitychange', hidden);
      stopIdle = null;
    };
  }

  /* ---- setup screen ---- */
  function closeSetup() { el.hidden = true; el.className = ''; el.innerHTML = '' }
  function openSetup(o) {
    o = o || {};
    var cur = get(), kind = o.kind || (cur && cur.kind) || 'calculator';
    if (!KINDS[kind]) kind = 'calculator';
    var fixed = !!o.fixedKind;
    el.hidden = false; el.className = 'dg-setup'; el.scrollTop = 0;
    var opts = Object.keys(KINDS).map(function (k) {
      return '<label class="dgs-opt"><input type="radio" name="dgk" value="' + k + '"' + (k === kind ? ' checked' : '') + '><img src="icons/' + k + '-192.png" alt="" width="44" height="44"><span><strong>' + t('k_' + k) + '</strong><small>' + t('h_' + k) + '</small></span></label>';
    }).join('');
    el.innerHTML = '<div class="dgs-box"><h2>' + (fixed ? t('pinOnlyTitle') : t('setupTitle')) + '</h2><p class="mute">' + t('setupSub') + '</p>' +
      '<form class="fm" id="dgf" autocomplete="off">' + (fixed ? '' : '<label>' + t('choose') + '</label>' + opts) +
      '<label for="dgp1">' + t('pin') + '</label><input id="dgp1" type="password" inputmode="numeric" maxlength="8" autocomplete="new-password">' +
      '<label for="dgp2">' + t('pin2') + '</label><input id="dgp2" type="password" inputmode="numeric" maxlength="8" autocomplete="new-password">' +
      '<p class="dgs-err" id="dgerr" role="alert"></p>' +
      '<button class="btn pri" id="dgok">' + t(o.changing || fixed ? 'save' : 'create') + '</button>' +
      (fixed ? '' : '<button type="button" class="btn" data-a="close">' + t('cancel') + '</button>') + '</form></div>';
    var err = el.querySelector('#dgerr');
    el.querySelector('#dgf').addEventListener('submit', async function (e) {
      e.preventDefault();
      var p1 = el.querySelector('#dgp1').value, p2 = el.querySelector('#dgp2').value, ok = el.querySelector('#dgok');
      var chosen = fixed ? kind : el.querySelector('input[name=dgk]:checked').value;
      if (!/^\d{4,8}$/.test(p1)) { err.textContent = t('errDigits'); return }
      if (p1 !== p2) { err.textContent = t('errMatch'); return }
      ok.disabled = true; err.textContent = '';
      var h;
      try { h = await hashPin(p1) } catch (x) { err.textContent = t('errSecure'); ok.disabled = false; return }
      try { localStorage.setItem(KEY, JSON.stringify({ kind: chosen, salt: h.salt, hash: h.hash })) } catch (x) { err.textContent = t('errStore'); ok.disabled = false; return }
      applyIdentity(chosen); startIdle(); cfg.onChange();
      renderDone(chosen, !!(o.changing || fixed));
    });
  }
  function renderDone(kind, short) {
    var label = KINDS[kind].label, ios = /iphone|ipad/i.test(navigator.userAgent);
    el.scrollTop = 0;
    if (short) {
      el.innerHTML = '<div class="dgs-box"><h2>' + t('saved') + '</h2><p class="mute">' + t('savedSub') + '</p><button class="btn pri" data-a="close">' + t('cont') + '</button></div>';
      return;
    }
    el.innerHTML = '<div class="dgs-box"><h2>' + t('doneTitle') + '</h2><p>' + t('doneAs', label) + '</p><p class="mute">' + t('h_' + kind) + '</p>' +
      '<button class="btn pri" data-a="install">⬇ ' + t('install', label) + '</button>' + (ios ? '<p class="mute">' + t('iosHow') + '</p>' : '') +
      '<p class="note mute" style="font-size:.88rem">' + t('hist') + '</p>' +
      '<button class="btn" data-a="hide">' + t('hideNow') + '</button><button class="btn" data-a="close">' + t('stay') + '</button></div>';
  }

  /* ---- actions ---- */
  function act(name) {
    if (name === 'setup') openSetup();
    else if (name === 'change') openSetup({ changing: true });
    else if (name === 'lock') lock(true);
    else if (name === 'remove') {
      if (!confirm(t('confirmRemove'))) return;
      try { localStorage.removeItem(KEY); localStorage.removeItem(NOTES) } catch (e) {}
      if (stopIdle) stopIdle();
      clearIdentity(); cfg.onChange();
    }
  }
  function init(opts) {
    for (var k in opts) cfg[k] = opts[k];
    el = document.getElementById('dg');
    el.addEventListener('click', function (e) {
      var b = e.target.closest('[data-a]'); if (!b) return;
      if (b.dataset.a === 'close') closeSetup();
      else if (b.dataset.a === 'install') cfg.install();
      else if (b.dataset.a === 'hide') { closeSetup(); lock(true) }
    });
    var s = get();
    if (s) { applyIdentity(s.kind); showDecoy(s); return }
    /* Installed app opened with no PIN yet (iPhone keeps separate storage for the home-screen app): ask for one. */
    var standalone = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone;
    if (standalone) {
      var d = new URLSearchParams(location.search).get('d');
      openSetup({ kind: d, fixedKind: !!(d && KINDS[d]) });
    }
  }
  window.DG = { init: init, get: get, isLocked: function () { return locked }, openSetup: openSetup, lock: lock, act: act, t: t,
    label: function () { var s = get(); return s ? KINDS[s.kind].label : '' } };
})();
