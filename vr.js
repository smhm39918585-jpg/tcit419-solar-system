/* محطة الفضاء: نشاط المسار 1. A-Frame 1.8.0 (MIT), self-hosted. No network calls, no storage. */
(function () {
'use strict';

/* ---------- 1. Content ---------- */
// `look` is added to wrong-answer feedback only when the 3D scene is running.
const STATIONS = [
  { name: 'مصدر الضوء', badge: 'خبير الضوء', icon: '💡', mode: null,
    tip: 'انظر إلى الأجسام الثلاثة أمام النافذة: مرآة ومصباح وكتاب.',
    tipFlat: 'تخيّل ثلاثة أجسام أمامك: مرآة ومصباح مضيء وكتاب.',
    q: 'أيّ جسم منها مصدر للضوء؟',
    opts: ['المرآة', 'المصباح المضيء', 'الكتاب'], answer: 1,
    ok: 'أحسنت! المصباح يُصدر ضوءه بنفسه، والشمس كذلك. أمّا القمر فيعكس ضوء الشمس.',
    no: { 0: 'فكرة قريبة! المرآة تعكس ضوءاً يأتيها من جسم آخر، ولا تُصدره بنفسها.',
          2: 'نرى الكتاب لأن الضوء يسقط عليه، لكنه لا يُصدر ضوءاً.' },
    look: 'ابحث عن الجسم المتوهّج.',
    fact: 'مصدر الضوء يُصدر ضوءه بنفسه، مثل الشمس والمصباح.' },
  { name: 'كوكب الأرض', badge: 'صديق الكوكب', icon: '🌍', mode: 'year',
    tip: 'الكوكب جرم كروي كبير يدور حول نجم. اضغط «سنة» وراقب الأرض.',
    tipFlat: 'الكوكب جرم كروي كبير يدور حول نجم. والأرض تدور حول الشمس.',
    q: 'الأرض جرم سماوي. ما نوعه؟',
    opts: ['كوكب', 'نجم', 'قمر'], answer: 0,
    ok: 'صحيح! الأرض كوكب: جرم كروي كبير يدور حول نجم هو الشمس.',
    no: { 1: 'النجم يُصدر ضوءه بنفسه مثل الشمس، والأرض ليست كذلك.',
          2: 'القمر يدور حول كوكب، أمّا الأرض فتدور حول الشمس.' },
    look: 'اضغط «سنة» وانظر حول ماذا تدور الأرض.',
    fact: 'الأرض كوكب.' },
  { name: 'رحلة القمر', badge: 'مراقب القمر', icon: '🌙', mode: 'month',
    tip: 'اضغط «شهر» وتابع القمر خلف النافذة.',
    tipFlat: 'تذكّر: القمر جرم يدور حول كوكب.',
    q: 'حول أيّ جرم يدور القمر؟',
    opts: ['حول المريخ', 'لا يدور، فهو ثابت', 'حول الأرض'], answer: 2,
    ok: 'ممتاز! القمر يدور حول الأرض، ويُكمل دورته في نحو شهر.',
    no: { 0: 'للمريخ قمران غير قمرنا. قمرنا أقرب إلينا.',
          1: 'القمر يتحرك دائماً، لذلك يتغيّر مكانه في السماء.' },
    look: 'اضغط «شهر» وتتبّع مساره.',
    fact: 'القمر يدور حول الأرض.' },
  { name: 'الليل والنهار', badge: 'حارس الليل والنهار', icon: '🌗', mode: 'day',
    tip: 'اضغط «يوم» وراقب الدبوس البرتقالي: متى يكون في الضوء؟ ومتى يكون في الظلام؟',
    tipFlat: 'تخيّل كرة تدور أمام مصباح: نصفها مضيء ونصفها مظلم.',
    q: 'لماذا يتعاقب الليل والنهار؟',
    opts: ['لأن الشمس تدور حول الأرض', 'لأن الأرض تدور حول محورها', 'لأن القمر يحجب الشمس كل ليلة'], answer: 1,
    ok: 'رائع! الأرض تدور حول محورها، فيدخل مكاننا في ضوء الشمس ثم يخرج منه.',
    no: { 0: 'تبدو الشمس متحركة في سمائنا، لكن الأرض هي التي تدور حول محورها.',
          2: 'القمر لا يصنع الليل. الليل يكون في نصف الأرض البعيد عن الشمس.' },
    look: 'اضغط «يوم» ولاحظ أن الشمس تبقى في مكانها.',
    fact: 'الليل والنهار سببهما دوران الأرض حول محورها.' },
  { name: 'سنة كاملة', badge: 'قبطان المدار', icon: '🚀', mode: 'year',
    tip: 'اضغط «سنة» وعُدّ الأشهر حتى تعود الأرض إلى مكانها.',
    tipFlat: 'فكّر: كم شهراً يمرّ حتى تعود الأرض إلى مكانها حول الشمس؟',
    q: 'كم تستغرق الأرض لتدور دورة كاملة حول الشمس؟',
    opts: ['يوماً واحداً', 'شهراً واحداً', 'سنةً واحدة'], answer: 2,
    ok: 'أحسنت! تدور الأرض حول الشمس دورة كاملة في سنة واحدة.',
    no: { 0: 'في اليوم الواحد تدور الأرض حول محورها، لا حول الشمس.',
          1: 'الشهر هو تقريباً مدة دوران القمر حول الأرض.' },
    look: 'اضغط «سنة» وعُدّ الأشهر معنا.',
    fact: 'تدور الأرض حول الشمس في سنة واحدة.' }
];
const INTRO = { title: 'أهلاً بك في محطة الفضاء!',
  text: 'أنا المحقق سُهيل. انطفأت أجهزة المحطة الخمسة، وكل إجابة صحيحة تُعيد تشغيل جهاز وتمنحك شارة. هل أنت مستعد؟',
  how: 'اسحب بإصبعك أو بالفأرة لتنظر حولك.' };
const FINISH = { title: 'عادت المحطة إلى العمل!',
  text: 'جمعت الشارات الخمس يا محقق. هذه أدلتك:',
  end: 'عُد الآن إلى الكتاب وأكمل التحقيق.' };
const DONE_MSG = {
  day: 'مرّ يوم: دارت الأرض حول محورها دورة كاملة',
  month: 'مرّ شهر تقريباً: أكمل القمر دورة حول الأرض',
  year: 'مرّت سنة: أكملت الأرض دورة حول الشمس' };

/* ---------- 2. State and HTML panel ---------- */
const $ = id => document.getElementById(id);
const el = (tag, props, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const S = { screen: 'intro', st: 0, done: new Set(), tried: new Set(), solved: false, fb: '', mode: null, status: '' };
let world = null;                         // set when the 3D scene is running

function render(focus) {
  const st = STATIONS[S.st], card = $('card'), nav = $('nav'), fb = $('fb');
  $('badges').replaceChildren(...STATIONS.map((s, i) => {
    const done = S.done.has(i);
    const b = el('button', { type: 'button', textContent: done ? s.icon : i + 1, className: done ? 'done' : '', onclick: () => openStation(i) });
    b.setAttribute('aria-label', `المحطة ${i + 1}: ${s.name}${done ? '، اكتملت' : ''}`);
    if (S.screen === 'station' && i === S.st) b.setAttribute('aria-current', 'step');
    return el('li', {}, b);
  }));
  card.replaceChildren(); nav.replaceChildren();
  fb.className = ''; fb.textContent = '';
  let head;
  if (S.screen === 'intro') {
    head = el('h1', { textContent: INTRO.title });
    card.append(head, el('p', { textContent: INTRO.text }));
    if (world) card.append(el('p', { className: 'tip', textContent: INTRO.how }));
    nav.append(el('button', { type: 'button', className: 'go', textContent: 'ابدأ المهمة', onclick: next }));
  } else if (S.screen === 'finish') {
    head = el('h1', { textContent: FINISH.title });
    const facts = el('ul', { id: 'facts' }, ...STATIONS.map(s => el('li', { textContent: `${s.icon} ${s.fact}` })));
    card.append(head, el('p', { textContent: FINISH.text }), facts, el('p', { className: 'tip', textContent: FINISH.end }));
    nav.append(el('button', { type: 'button', className: 'go alt', textContent: 'العب مرة أخرى', onclick: restart }));
  } else {
    head = el('h2', { textContent: st.q });
    const opts = el('div', { id: 'opts' }, ...st.opts.map((o, i) => {
      const good = S.solved && i === st.answer, bad = S.tried.has(i);
      return el('button', { type: 'button', textContent: (good ? '✔ ' : bad ? '✖ ' : '') + o,
        className: good ? 'good' : bad ? 'bad' : '', disabled: S.solved || bad, onclick: () => answer(i) });
    }));
    card.append(el('p', { className: 'name', textContent: `المحطة ${S.st + 1}: ${st.name}` }),
      el('p', { className: 'tip', textContent: world ? st.tip : st.tipFlat }), head, opts);
    if (S.fb) { fb.className = S.solved ? 'good' : 'bad'; fb.textContent = S.fb; }
    if (S.solved) nav.append(el('button', { type: 'button', className: 'go', textContent: nextLabel(), onclick: next }));
  }
  if (focus) {
    if (world) $('notice').hidden = true;
    head.tabIndex = -1; head.focus({ preventScroll: true }); $('panel').scrollTop = 0;
  } else if (S.solved) {
    nav.firstChild.focus({ preventScroll: true }); nav.scrollIntoView({ block: 'nearest' });
  } else if (S.fb) {
    (card.querySelector('#opts button:enabled') || head).focus({ preventScroll: true }); fb.scrollIntoView({ block: 'nearest' });
  }
  renderTime();
  if (world) world.sync();
}
function renderTime() {
  const want = S.screen === 'station' && !S.solved && !S.mode ? STATIONS[S.st].mode : null;
  document.querySelectorAll('#time button').forEach(b => {
    b.setAttribute('aria-pressed', b.dataset.mode === S.mode);
    b.classList.toggle('hint', b.dataset.mode === want);
  });
}
const nextLabel = () => S.done.size === STATIONS.length ? 'شاهد النتيجة' : 'المحطة التالية';

function openStation(i) {
  if (i < 0 || i >= STATIONS.length) return;
  beep('click');
  Object.assign(S, { screen: 'station', st: i, tried: new Set(), solved: S.done.has(i), fb: S.done.has(i) ? STATIONS[i].ok : '' });
  if (world) world.stop();
  render(true);
}
function next() {
  if (S.done.size === STATIONS.length) {
    S.screen = 'finish'; S.fb = ''; S.solved = false;
    beep('finish'); if (world) { world.stop(); world.party(); }
    return render(true);
  }
  let i = S.screen === 'intro' ? 0 : S.st;
  while (S.done.has(i)) i = (i + 1) % STATIONS.length;
  openStation(i);
}
function answer(i) {
  const st = STATIONS[S.st];
  if (S.screen !== 'station' || S.solved || S.tried.has(i)) return;
  if (i === st.answer) {
    S.solved = true; S.done.add(S.st);
    S.fb = `${st.ok} حصلت على شارة «${st.badge}» ${st.icon}`;
    beep('ok'); if (world) world.cheer(S.st);
  } else {
    S.tried.add(i);
    S.fb = `${st.no[i]} ${world ? st.look : 'جرّب مرة أخرى.'}`;
    beep('no');
  }
  render();
}
function restart() {
  Object.assign(S, { screen: 'intro', st: 0, done: new Set(), tried: new Set(), solved: false, fb: '' });
  if (world) world.stop();
  render(true);
}
function setStatus(t) {
  if (t === S.status) return;
  S.status = t; $('status').textContent = t; $('status').hidden = !t;
  if (world) world.drawStatus();
}

/* ---------- 3. Sound: made in the browser, only after a tap ---------- */
let ac = null, muted = false;
function beep(kind) {
  if (muted) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    if (ac.state === 'suspended') ac.resume();
    const seq = { click: [520], ok: [523, 659, 784], no: [330, 294], go: [392, 523], finish: [523, 659, 784, 1047, 784, 1047] }[kind];
    seq.forEach((f, i) => {
      const t = ac.currentTime + i * 0.12, o = ac.createOscillator(), g = ac.createGain();
      o.type = 'triangle'; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.16, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.24);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + 0.26);
    });
  } catch (e) { /* sound is optional */ }
}
$('mute').onclick = e => {
  muted = !muted; e.currentTarget.textContent = muted ? '🔇' : '🔊';
  e.currentTarget.setAttribute('aria-pressed', muted);
};

/* ---------- 4. 3D scene ---------- */
function notice(text) { $('notice').textContent = text; $('notice').hidden = false; }
function goFlat() {
  world = null;
  document.body.classList.add('flat');
  notice('جهازك لا يعرض المشهد ثلاثي الأبعاد الآن. لا بأس! يمكنك إكمال المحطات الخمس هنا.');
  render();
}
function hasWebGL() {
  if (/[?&]nowebgl\b/.test(location.search)) return false;      // for testing the message
  try { return !!document.createElement('canvas').getContext('webgl2'); } catch (e) { return false; }
}

function buildWorld() {
  const T = AFRAME.THREE, FONT = 'Tajawal,"Noto Sans Arabic","Segoe UI",Tahoma,sans-serif';
  const C = { white: 0xFFFFFF, sky: 0xBFEAF2, turq: 0x22B8CF, teal: 0x0B7285, indigo: 0x3D3BB3, orange: 0xF28C28, yellow: 0xFFD23F, grey: 0xB9C2D6 };

  /* helpers */
  const lam = (color, extra) => new T.MeshLambertMaterial(Object.assign({ color }, extra));
  const flat = (color, extra) => new T.MeshBasicMaterial(Object.assign({ color }, extra));
  const mesh = (geo, mat, x = 0, y = 0, z = 0) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); return m; };
  const group = (...kids) => { const g = new T.Group(); if (kids.length) g.add(...kids); return g; };
  function canvasTex(w, h, draw) {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const x = c.getContext('2d'); draw(x, w, h);
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; t.ctx = x;
    return t;
  }
  function arabic(x, text, px, bold) { x.direction = 'rtl'; x.textBaseline = 'middle'; x.font = `${bold ? 700 : 400} ${px}px ${FONT}`; return text; }
  function lines(x, text, max) {
    const out = []; let line = '';
    for (const w of text.split(' ')) {
      const t = line ? line + ' ' + w : w;
      if (line && x.measureText(t).width > max) { out.push(line); line = w; } else line = t;
    }
    out.push(line); return out;
  }
  function rr(x, a, b, w, h, r) { x.beginPath(); x.roundRect(a, b, w, h, r); }
  const hex = n => '#' + n.toString(16).padStart(6, '0');

  /* scene element */
  const scene = document.createElement('a-scene');
  const attrs = {
    embedded: '', 'xr-mode-ui': 'enabled: false', 'loading-screen': 'enabled: false', 'keyboard-shortcuts': 'enterVR: false',
    light: 'defaultLightsEnabled: false', renderer: 'antialias: true; maxCanvasWidth: 1920; maxCanvasHeight: 1920', inspector: 'url: ',
    'device-orientation-permission-ui': 'deviceMotionMessage: اسمح باستخدام حركة الهاتف لتنظر حولك في المحطة.; httpsMessage: افتح الصفحة برابط يبدأ بـ https لتعمل حركة الهاتف.; denyButtonText: لا; allowButtonText: أسمح; cancelButtonText: حسناً'
  };
  for (const k in attrs) scene.setAttribute(k, attrs[k]);
  const add = (attr, parent) => { const e = document.createElement('a-entity'); for (const k in attr) e.setAttribute(k, attr[k]); (parent || scene).appendChild(e); return e; };

  const cam = add({ camera: 'fov: 70; far: 200', 'look-controls': 'reverseMouseDrag: true; reverseTouchDrag: false', position: '0 1.6 0' });
  const gaze = add({ position: '0 0 -1', visible: false, cursor: 'rayOrigin: entity; fuse: true; fuseTimeout: 1500', raycaster: 'objects: .tap; enabled: false; far: 30' }, cam);
  const mouse = add({ cursor: 'rayOrigin: mouse; fuse: false', raycaster: 'objects: .tap; far: 30' });
  const ring = mesh(new T.RingGeometry(0.014, 0.022, 32), flat(C.orange, { depthTest: false, transparent: true }));
  const fuse = mesh(new T.CircleGeometry(0.014, 32), flat(C.white, { depthTest: false, transparent: true }));
  ring.renderOrder = 20; fuse.renderOrder = 21; fuse.scale.setScalar(0.001);
  gaze.setObject3D('ring', ring); gaze.setObject3D('fuse', fuse);

  // a tap that was really a drag must not press anything
  let down = null, dragged = false;
  const stage = $('stage');
  const pt = e => e.touches ? e.touches[0] : e;
  const onDown = e => { const p = pt(e); if (p.clientX === undefined) return; /* A-Frame's own copy of the event */ down = [p.clientX, p.clientY]; dragged = false; aim(e); };
  // point the ray at this very spot first: a quick click can arrive before the next frame does it
  function aim(e) {
    const c = mouse.components && mouse.components.cursor, rc = c && mouse.components.raycaster;
    if (!c || !rc.data.enabled || e.target !== scene.canvas) return;
    c.canvasBounds = scene.canvas.getBoundingClientRect();
    if (e.type === 'mousedown') { c.onMouseMove(e); rc.checkIntersections(); }
  }
  const onMove = e => { const p = pt(e); if (down && Math.hypot(p.clientX - down[0], p.clientY - down[1]) > 12) dragged = true; };
  for (const n of ['mousedown', 'touchstart']) stage.addEventListener(n, onDown, { capture: true, passive: true });
  for (const n of ['mousemove', 'touchmove']) addEventListener(n, onMove, { capture: true, passive: true });

  function tappable(obj, fn, parent) {
    const e = document.createElement('a-entity'); e.classList.add('tap');
    e.setObject3D('mesh', obj);
    e.addEventListener('click', ev => { if (!(dragged && !scene.xrSession)) fn(ev); });
    e.addEventListener('mouseenter', () => e.object3D.scale.setScalar(1.06));
    e.addEventListener('mouseleave', () => e.object3D.scale.setScalar(1));
    (parent || scene).appendChild(e); return e;
  }
  function setTap(e, on) { e.object3D.visible = on; if (e.classList.contains('tap') !== on) { e.classList.toggle('tap', on); for (const c of [gaze, mouse]) if (c.components && c.components.raycaster) c.components.raycaster.dirty = true; } }

  const root = group();                   // everything that needs no tapping
  scene.object3D.add(root);

  /* lights for the room */
  root.add(new T.HemisphereLight(0xFFFFFF, 0xC5E9F2, 2.6));
  const key = new T.DirectionalLight(0xFFF3D6, 1.5); key.position.set(-3, 6, -2); root.add(key);

  /* space outside: bright indigo, not black */
  root.add(mesh(new T.SphereGeometry(80, 32, 20), flat(C.white, { side: T.BackSide, map: canvasTex(2048, 1024, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0.1, '#3D3BB3'); g.addColorStop(0.45, '#6F69E3'); g.addColorStop(0.7, '#B39DF2');
    x.fillStyle = g; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) { x.globalAlpha = 0.45 + Math.random() * 0.55; x.fillStyle = i % 5 ? '#fff' : '#FFE08A'; x.beginPath(); x.arc(Math.random() * w, Math.random() * h, 0.6 + Math.random() * 1.3, 0, 7); x.fill(); }
  }) })));

  /* ---- room ---- */
  const R = 6, TOP = 5, SILL = 0.75, HALF = 1.22;               // the window covers 140 degrees in front (-z)
  const wallMat = lam(0xEAF8FB, { side: T.DoubleSide });
  const arc = (r, h, y, start, len, mat) => mesh(new T.CylinderGeometry(r, r, h, 48, 1, true, start, len), mat, 0, y, 0);
  root.add(arc(R, SILL, SILL / 2, 0, Math.PI * 2, lam(C.turq, { side: T.DoubleSide })));
  root.add(arc(R, 0.9, TOP + 0.45, 0, Math.PI * 2, wallMat));
  root.add(arc(R, TOP - SILL, (TOP + SILL) / 2, Math.PI + HALF, Math.PI * 2 - HALF * 2, wallMat));
  const bar = (y, r, color, len, start) => { const m = mesh(new T.TorusGeometry(R - 0.05, r, 10, 80, len), lam(color), 0, y, 0); m.rotation.set(Math.PI / 2, 0, start); return m; };
  root.add(bar(SILL, 0.1, C.white, Math.PI * 2, 0), bar(TOP, 0.14, C.white, Math.PI * 2, 0), bar(TOP + 0.35, 0.05, C.orange, Math.PI * 2, 0), bar(0.3, 0.05, C.yellow, Math.PI * 2, 0));
  for (const a of [-HALF, HALF]) root.add(mesh(new T.CylinderGeometry(0.16, 0.16, TOP - SILL, 12), lam(C.white), Math.sin(a) * (R - 0.05), (TOP + SILL) / 2, -Math.cos(a) * (R - 0.05)));
  const ceil = mesh(new T.CircleGeometry(R, 48), lam(0xF6FCFE), 0, TOP + 0.9, 0); ceil.rotation.x = Math.PI / 2; root.add(ceil);
  const lampRing = mesh(new T.TorusGeometry(2.6, 0.12, 10, 60), flat(0xFFF4C2), 0, TOP + 0.75, 0); lampRing.rotation.x = Math.PI / 2; root.add(lampRing);
  const floor = mesh(new T.CircleGeometry(R, 48), lam(C.white, { map: canvasTex(512, 512, (x, w) => {
    x.fillStyle = '#D5F1F6'; x.fillRect(0, 0, w, w);
    [[250, '#BCE6EF'], [190, '#D5F1F6'], [128, '#FFE9B8'], [112, '#EAF8FB'], [46, '#22B8CF'], [36, '#fff']].forEach(([r, c]) => { x.fillStyle = c; x.beginPath(); x.arc(w / 2, w / 2, r, 0, 7); x.fill(); });
    x.strokeStyle = '#fff'; x.lineWidth = 3;
    for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; x.beginPath(); x.moveTo(w / 2 + Math.cos(a) * 130, w / 2 + Math.sin(a) * 130); x.lineTo(w / 2 + Math.cos(a) * 256, w / 2 + Math.sin(a) * 256); x.stroke(); }
  }) })); floor.rotation.x = -Math.PI / 2; root.add(floor);

  // things to find when the pupil looks around
  const onWall = (obj, deg, y, r = R - 0.12) => { const a = deg * Math.PI / 180; obj.position.set(Math.sin(a) * r, y, -Math.cos(a) * r); obj.rotation.y = -a; root.add(obj); return obj; };
  const sign = (w, h, bg, fg, rows) => mesh(new T.PlaneGeometry(w, h), flat(C.white, { transparent: true, map: canvasTex(Math.round(w * 256), Math.round(h * 256), (x, W, H) => {
    x.fillStyle = bg; rr(x, 4, 4, W - 8, H - 8, 36); x.fill(); x.fillStyle = fg; x.textAlign = 'center';
    rows.forEach(([t, px, y]) => { arabic(x, t, px, true); x.fillText(t, W / 2, H * y); });
  }) }));
  onWall(sign(3.6, 1.1, '#3D3BB3', '#fff', [['وكالة التحقيقات الفضائية', 78, 0.36], ['محطة الأدلة', 56, 0.74]]), 180, 2.9, 5.5);
  for (const d of [-135, 135]) {
    onWall(mesh(new T.CircleGeometry(0.85, 40), flat(0x7B73E8)), d, 2.7);
    onWall(mesh(new T.TorusGeometry(0.88, 0.12, 10, 48), lam(C.orange)), d, 2.7);
    onWall(mesh(new T.SphereGeometry(0.22, 20, 14), flat(d < 0 ? C.yellow : 0x9BE7C4)), d + 2, 2.8);
  }
  for (const [d, c] of [[-98, C.turq], [-108, C.yellow], [98, C.yellow], [108, C.turq]]) {
    onWall(group(mesh(new T.BoxGeometry(0.95, 2.2, 0.5), lam(c)), mesh(new T.BoxGeometry(0.08, 0.35, 0.06), lam(C.white), 0.3, 0, 0.28)), d, 1.1, R - 0.4);
  }

  /* ---- Sun, Earth, Moon ---- */
  const RS = 1.7, RE = 0.8, RM = 0.28, MOON_D = 1.75;
  const sys = group(); root.add(sys);
  const sunPos = { value: new T.Vector3() };
  function planetMat(map) {               // day on the Sun's side, soft blue night on the other
    return new T.ShaderMaterial({ uniforms: { map: { value: map }, sun: sunPos },
      vertexShader: 'varying vec2 u;varying vec3 n,p;void main(){u=uv;n=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
      fragmentShader: 'uniform sampler2D map;uniform vec3 sun;varying vec2 u;varying vec3 n,p;void main(){vec3 c=texture2D(map,u).rgb;float d=dot(normalize(n),normalize(sun-p));float k=smoothstep(-.05,.07,d);vec3 day=c*(.95+.25*max(d,0.));vec3 night=c*vec3(.05,.07,.2)+vec3(.006,.008,.05);gl_FragColor=vec4(mix(night,day,k),1.);\n#include <colorspace_fragment>\n}' });
  }
  const LAND = [
    [[-17,15],[-10,30],[0,36],[10,37],[20,32],[32,31],[43,12],[51,11],[40,-5],[40,-16],[32,-28],[20,-35],[15,-25],[12,-8],[8,4],[-8,5]],
    [[-9,43],[-9,37],[0,38],[12,44],[16,38],[22,37],[28,41],[36,36],[34,30],[43,13],[55,17],[59,23],[51,25],[48,30],[57,26],[66,25],[72,20],[77,8],[81,15],[90,22],[97,16],[103,1],[106,10],[109,20],[120,24],[122,31],[120,38],[128,36],[130,43],[142,53],[160,60],[178,66],[140,73],[105,77],[70,72],[40,67],[25,71],[5,61],[8,55],[-2,48]],
    [[-165,65],[-125,70],[-95,72],[-80,65],[-60,55],[-66,45],[-80,32],[-81,26],[-90,30],[-97,26],[-96,19],[-88,20],[-84,10],[-78,8],[-95,15],[-107,23],[-115,31],[-124,40],[-125,50],[-145,60]],
    [[-78,8],[-62,10],[-50,0],[-35,-7],[-40,-22],[-55,-35],[-68,-54],[-74,-50],[-71,-20],[-81,-5]],
    [[114,-22],[130,-12],[142,-11],[153,-27],[148,-38],[130,-32],[115,-34]], [[47,-25],[44,-17],[50,-14]], [[-5,50],[1,52],[-4,58]], [[131,32],[140,36],[143,44],[138,37]], [[97,4],[106,-6],[118,-3],[140,-6],[135,-2],[115,4]]
  ];
  const earthTex = canvasTex(1024, 512, (x, w, h) => {
    const P = ([lo, la]) => [(lo + 180) / 360 * w, (90 - la) / 180 * h];
    x.fillStyle = '#2F9BE8'; x.fillRect(0, 0, w, h);
    const shape = (pts, f, s) => { x.beginPath(); pts.forEach(p => x.lineTo(...P(p))); x.closePath(); x.fillStyle = x.strokeStyle = f; x.lineWidth = s; x.lineJoin = 'round'; x.stroke(); x.fill(); };
    LAND.forEach(p => shape(p, '#A8E6F5', 14)); LAND.forEach(p => shape(p, '#4CBF6B', 4));
    shape([[-12,19],[-8,29],[10,31],[30,29],[34,20],[20,17]], '#EBCB7A', 6); shape([[37,29],[46,28],[54,20],[45,15]], '#EBCB7A', 4);
    shape([[-55,61],[-22,70],[-25,82],[-60,81]], '#FFFFFF', 6);
    x.fillStyle = '#fff'; x.fillRect(0, 0, w, h * 0.045); x.fillRect(0, h * 0.91, w, h * 0.09);
  });
  const moonTex = canvasTex(256, 128, (x, w, h) => {
    x.fillStyle = '#E6E3DA'; x.fillRect(0, 0, w, h);
    [[40, 50, 12], [90, 80, 16], [130, 40, 10], [170, 70, 14], [215, 45, 9], [70, 25, 7], [200, 98, 10]].forEach(([a, b, r]) => { x.fillStyle = '#C3BFB2'; x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); });
  });
  const glow = (color, size) => { const s = new T.Sprite(new T.SpriteMaterial({ transparent: true, depthWrite: false, map: canvasTex(256, 256, (x) => {
    const g = x.createRadialGradient(128, 128, 30, 128, 128, 128); g.addColorStop(0, color); g.addColorStop(1, color.slice(0, 7) + '00'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); }) })); s.scale.setScalar(size); return s; };
  const tags = [];
  function tag(text, dy, hides) {              // Arabic label that always faces the pupil
    const s = new T.Sprite(new T.SpriteMaterial({ transparent: true, depthTest: !!hides, map: canvasTex(256, 96, (x, w, h) => {
      x.fillStyle = '#ffffffee'; rr(x, 30, 10, w - 60, h - 20, 36); x.fill(); x.fillStyle = '#1C1E3A'; x.textAlign = 'center'; arabic(x, text, 46, true); x.fillText(text, w / 2, h / 2 + 5); }) }));
    s.renderOrder = 5; s.dy = dy; tags.push(s); return s;
  }
  const sunTex = canvasTex(256, 128, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#FFE366'); g.addColorStop(0.5, '#FFC933'); g.addColorStop(1, '#FFA826'); x.fillStyle = g; x.fillRect(0, 0, w, h); });
  const sun = group(glow('#FFE48Acc', RS * 4.2), mesh(new T.SphereGeometry(RS, 40, 28), flat(C.white, { map: sunTex })), tag('الشمس', RS));
  const orbit = mesh(new T.TorusGeometry(1, 0.005, 6, 120), flat(C.white, { transparent: true, opacity: 0.75 })); orbit.rotation.x = Math.PI / 2;
  const moonOrbit = mesh(new T.TorusGeometry(MOON_D, 0.012, 6, 90), flat(0xFFE9B8, { transparent: true, opacity: 0.85 })); moonOrbit.rotation.x = Math.PI / 2;
  const globe = mesh(new T.SphereGeometry(RE, 48, 32), planetMat(earthTex));
  const spin = group(globe), tilt = group(spin, mesh(new T.CylinderGeometry(0.018, 0.018, RE * 2.5, 8), flat(C.white)));
  tilt.rotation.x = 0.41;
  const pin = group(mesh(new T.ConeGeometry(0.05, 0.16, 12).rotateX(Math.PI), flat(C.orange), 0, 0.08, 0), mesh(new T.SphereGeometry(0.075, 16, 12), flat(C.orange), 0, 0.19, 0), mesh(new T.SphereGeometry(0.032, 12, 8), flat(C.white), 0, 0.25, 0));
  { const lo = 0.87, la = 0.45; pin.position.set(Math.cos(la) * Math.cos(lo), Math.sin(la), -Math.cos(la) * Math.sin(lo)).multiplyScalar(RE); pin.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), pin.position.clone().normalize()); }
  spin.add(pin);
  const earth = group(tilt, moonOrbit, tag('الأرض', RE, true)), moon = group(mesh(new T.SphereGeometry(RM, 24, 18), planetMat(moonTex)), tag('القمر', -RM, true));
  sys.add(sun, orbit, earth, moon);

  // Suhail waves from outside the window
  const hero = group(
    mesh(new T.CapsuleGeometry(0.34, 0.4, 6, 16), lam(C.indigo)), mesh(new T.SphereGeometry(0.44, 28, 20), lam(C.white), 0, 0.78, 0),
    mesh(new T.SphereGeometry(0.36, 28, 20), lam(0xF3C79B), 0, 0.78, 0.14), mesh(new T.SphereGeometry(0.37, 24, 10, 0, Math.PI * 2, 0, 1.1), lam(0x4A2C1A), 0, 0.82, 0.12),
    mesh(new T.SphereGeometry(0.045, 12, 8), flat(0x1C1E3A), -0.12, 0.76, 0.48), mesh(new T.SphereGeometry(0.045, 12, 8), flat(0x1C1E3A), 0.12, 0.76, 0.48),
    mesh(new T.TorusGeometry(0.1, 0.018, 8, 20, Math.PI).rotateZ(Math.PI), flat(0xB0472F), 0, 0.66, 0.47), mesh(new T.BoxGeometry(0.7, 0.75, 0.25), lam(C.grey), 0, 0.12, -0.36),
    mesh(new T.CapsuleGeometry(0.12, 0.35, 4, 10), lam(C.indigo), -0.17, -0.62, 0), mesh(new T.CapsuleGeometry(0.12, 0.35, 4, 10), lam(C.indigo), 0.17, -0.62, 0), mesh(new T.BoxGeometry(0.3, 0.16, 0.06), lam(C.orange), 0, 0.12, 0.34));
  const armL = group(mesh(new T.CapsuleGeometry(0.1, 0.4, 4, 10), lam(C.indigo), 0, 0.25, 0), mesh(new T.SphereGeometry(0.12, 12, 10), lam(C.white), 0, 0.55, 0)); armL.position.set(-0.34, 0.25, 0); armL.rotation.z = 0.7;
  const armR = group(mesh(new T.CapsuleGeometry(0.1, 0.35, 4, 10), lam(C.indigo), 0, 0.2, 0), mesh(new T.TorusGeometry(0.2, 0.045, 10, 28), lam(C.orange), 0, 0.82, 0), mesh(new T.CircleGeometry(0.19, 24), flat(0xCFF3FA, { transparent: true, opacity: 0.75 }), 0, 0.82, 0), mesh(new T.CylinderGeometry(0.035, 0.035, 0.25, 8), lam(C.orange), 0, 0.52, 0)); armR.position.set(0.34, 0.2, 0); armR.rotation.z = -0.8;
  hero.add(armL, armR); hero.position.set(5.2, 7.6, -12.5); hero.rotation.set(0.2, -0.35, -0.12); root.add(hero);

  /* ---- five consoles, the first on the right ---- */
  const bob = [];
  const icons = [
    () => group(mesh(new T.SphereGeometry(0.15, 20, 14), flat(0xFFE36B), 0, 0.05, 0), mesh(new T.CylinderGeometry(0.07, 0.07, 0.12, 12), lam(C.grey), 0, -0.14, 0)),
    () => mesh(new T.SphereGeometry(0.19, 24, 16), flat(C.white, { map: earthTex })),
    () => group(mesh(new T.SphereGeometry(0.13, 20, 14), flat(C.white, { map: moonTex })), mesh(new T.TorusGeometry(0.22, 0.012, 8, 40), lam(C.orange))),
    () => group(mesh(new T.SphereGeometry(0.18, 20, 14, Math.PI / 2, Math.PI), flat(C.indigo)), mesh(new T.SphereGeometry(0.18, 20, 14, -Math.PI / 2, Math.PI), flat(C.yellow))),
    () => group(mesh(new T.SphereGeometry(0.1, 20, 14), flat(C.yellow)), mesh(new T.TorusGeometry(0.21, 0.01, 8, 40).rotateX(1.2), lam(C.white)), mesh(new T.SphereGeometry(0.05, 14, 10), flat(0x2F9BE8), 0.21, 0, 0))
  ];
  const consoles = STATIONS.map((s, i) => {
    const a = (32 - i * 16) * Math.PI / 180, g = group();
    const lightMat = flat(C.grey), face = canvasTex(128, 128, () => {});
    const icon = icons[i](); icon.position.y = 1.22; bob.push(icon);
    const plate = mesh(new T.CircleGeometry(0.2, 32), flat(C.white, { map: face, transparent: true }), 0, 0.62, 0.36);
    const halo = mesh(new T.TorusGeometry(0.46, 0.035, 8, 40).rotateX(Math.PI / 2), flat(C.orange), 0, 0.04, 0);
    g.add(mesh(new T.CylinderGeometry(0.3, 0.42, 0.85, 24), lam(C.white), 0, 0.425, 0), mesh(new T.CylinderGeometry(0.38, 0.3, 0.12, 24), lam(C.turq), 0, 0.9, 0), mesh(new T.TorusGeometry(0.38, 0.035, 8, 40).rotateX(Math.PI / 2), lightMat, 0, 0.96, 0), plate, halo, icon);
    const e = tappable(g, () => openStation(i));
    e.object3D.position.set(Math.sin(a) * 4.2, 0, -Math.cos(a) * 4.2); e.object3D.rotation.y = -a;
    return { e, lightMat, face, halo, icon, pop: 0 };
  });

  /* ---- station 1: mirror, lamp, book (index 0 on the right) ---- */
  const mirror = group(mesh(new T.CylinderGeometry(0.27, 0.27, 0.04, 36).rotateX(Math.PI / 2), lam(C.orange)), mesh(new T.CircleGeometry(0.235, 36), flat(C.white, { map: canvasTex(128, 128, (x) => { const g = x.createLinearGradient(0, 0, 128, 128); g.addColorStop(0, '#E9F7FB'); g.addColorStop(0.45, '#A9D3E2'); g.addColorStop(0.5, '#fff'); g.addColorStop(0.58, '#A9D3E2'); g.addColorStop(1, '#D3ECF4'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); }) }), 0, 0, 0.025), mesh(new T.CylinderGeometry(0.035, 0.045, 0.32, 12), lam(C.orange), 0, -0.4, 0));
  const lamp = group(glow('#FFF1A8ee', 1.15), mesh(new T.SphereGeometry(0.16, 24, 18), flat(0xFFF6C9), 0, 0, 0), mesh(new T.CylinderGeometry(0.1, 0.27, 0.22, 24, 1, true), lam(C.turq, { side: T.DoubleSide }), 0, 0.17, 0), mesh(new T.CylinderGeometry(0.025, 0.025, 0.4, 8), lam(C.indigo), 0, -0.32, 0), mesh(new T.CylinderGeometry(0.2, 0.22, 0.05, 24), lam(C.indigo), 0, -0.53, 0));
  const book = group(mesh(new T.BoxGeometry(0.42, 0.56, 0.1), lam(C.indigo)), mesh(new T.BoxGeometry(0.4, 0.52, 0.085), lam(C.white), -0.02, 0, 0), mesh(new T.BoxGeometry(0.22, 0.08, 0.104), lam(C.yellow), 0.02, 0.12, 0)); book.rotation.y = -0.35;
  const tray = [mirror, lamp, book].map((o, i) => {
    const e = tappable(group(o, mesh(new T.SphereGeometry(0.42, 10, 8), new T.MeshBasicMaterial({ visible: false }))), () => answer(i));
    e.object3D.position.set(0.95 - i * 0.95, 1.95, -3.3); return e;
  });

  /* ---- question board for headset / full-screen mode ---- */
  const board = document.createElement('a-entity'); scene.appendChild(board);
  board.object3D.position.set(0, 1.02, -2.6); board.object3D.rotation.x = -0.2;
  const PX = 512;                         // pixels per metre
  function panel(w, h) { const t = canvasTex(w * PX | 0, h * PX | 0, () => {}); return { t, m: mesh(new T.PlaneGeometry(w, h), flat(C.white, { map: t, transparent: true })) }; }
  function paint(t, bg, border, fn) { const x = t.ctx, w = x.canvas.width, h = x.canvas.height; x.clearRect(0, 0, w, h); x.fillStyle = bg; rr(x, 5, 5, w - 10, h - 10, 30); x.fill(); if (border) { x.strokeStyle = border; x.lineWidth = 8; x.stroke(); } fn(x, w, h); t.needsUpdate = true; }
  function label(t, text, bg, fg, border, px = 40) { paint(t, bg, border, (x, w, h) => { arabic(x, text, px, true); x.fillStyle = fg; x.textAlign = 'center'; const L = lines(x, text, w - 50); L.forEach((s, i) => x.fillText(s, w / 2, h / 2 + 4 + (i - (L.length - 1) / 2) * px * 1.2)); }); }
  const back = panel(2.6, 1.3); board.setObject3D('mesh', back.m);
  const btn = (w, h, x, y, fn) => { const p = panel(w, h), e = tappable(p.m, fn, board); e.object3D.position.set(x, y, 0.03); return { t: p.t, e }; };
  const vOpts = [0, 1, 2].map(i => btn(0.8, 0.27, 0.84 - i * 0.84, -0.17, () => answer(i)));
  const vTime = [['day', 'يوم'], ['month', 'شهر'], ['year', 'سنة']].map(([m, t], i) => { const b = btn(0.38, 0.2, 1.05 - i * 0.42, -0.48, () => api.play(m)); b.mode = m; b.text = t; return b; });
  const vNext = btn(0.95, 0.2, -0.76, -0.48, () => S.screen === 'finish' ? restart() : next());
  const vStatus = panel(2, 0.16); vStatus.m.position.set(0, 1.78, -2.75); vStatus.m.visible = false; root.add(vStatus.m);
  function drawBoard() {
    const on = scene.is('vr-mode'), q = S.screen === 'station', st = STATIONS[S.st];
    setTap(board, on);                    // it also stops the ray from reaching the consoles behind it
    const title = q ? `المحطة ${S.st + 1}: ${st.name}` : (S.screen === 'intro' ? INTRO : FINISH).title;
    const body = q ? (S.fb || st.tip) : S.screen === 'intro' ? INTRO.text : `جمعت الشارات الخمس: ${STATIONS.map(s => s.icon).join(' ')} ${FINISH.end}`;
    if (on) paint(back.t, '#FFFFFF', '#22B8CF', (x, w) => {
      x.textAlign = 'right'; let y = 58;
      const put = (t, px, color, bold) => { arabic(x, t, px, bold); x.fillStyle = color; for (const l of lines(x, t, w - 100)) { x.fillText(l, w - 50, y); y += px * 1.35; } };
      put(title, 42, '#0B7285', true);
      if (q) put(st.q, 50, '#1C1E3A', true);
      put(body, q ? 38 : 46, q && S.fb ? (S.solved ? '#187A50' : '#A63A12') : '#1C1E3A', q);
      if (!S.fb) put('الأحجام والمسافات والسرعات للتوضيح، وليست حقيقية', 26, '#5C5F7A', false);
    });
    vOpts.forEach((b, i) => {
      setTap(b.e, on && q); if (!on || !q) return;
      const good = S.solved && i === st.answer, bad = S.tried.has(i);
      label(b.t, (good ? '✔ ' : bad ? '✖ ' : '') + st.opts[i], good ? '#DFF5E8' : bad ? '#F4F5FC' : '#E3F6FA', good ? '#187A50' : bad ? '#5C5F7A' : '#1C1E3A', good ? '#187A50' : bad ? '#D9DBE8' : '#22B8CF');
    });
    vTime.forEach(b => { setTap(b.e, on); if (on) label(b.t, b.text, S.mode === b.mode ? '#FFE08A' : '#F28C28', '#1C1E3A', q && !S.solved && st.mode === b.mode ? '#3D3BB3' : null, 46); });
    const showNext = on && (!q || S.solved); setTap(vNext.e, showNext);
    if (showNext) label(vNext.t, q ? nextLabel() : S.screen === 'intro' ? 'ابدأ المهمة' : 'العب مرة أخرى', '#3D3BB3', '#fff', null, 44);
    drawStatus();
  }
  function drawStatus() { const on = scene.is('vr-mode') && !!S.status; vStatus.m.visible = on; if (on) label(vStatus.t, S.status, '#FFFFFF', '#1C1E3A', '#F28C28', 40); }

  /* ---- confetti ---- */
  const N = 90, conf = new T.InstancedMesh(new T.PlaneGeometry(0.09, 0.14), flat(C.white, { side: T.DoubleSide }), N), bits = [];
  conf.visible = false; conf.frustumCulled = false; root.add(conf);
  for (let i = 0; i < N; i++) { conf.setColorAt(i, new T.Color([C.orange, C.yellow, C.turq, C.indigo, 0x4CBF6B][i % 5])); bits.push({}); }
  let confT = 99;

  /* ---- time machine ---- */
  // Where the model sits behind the window: s = scale, d = Sun-Earth distance, ex = Earth's place, tiltX = seen from above
  const VIEW = { year: { s: 1.15, d: 5.2, ex: 5.98, tiltX: 0.6, y: 4.6, z: -17 }, month: { s: 1.7, d: 5, ex: 2, tiltX: 0.4, y: 4.3, z: -14.5 }, day: { s: 2.1, d: 3.8, ex: 2, tiltX: 0.12, y: 4, z: -13 } };
  const SECS = { day: 9, month: 9, year: 15 }, TAU = Math.PI * 2, SPIN0 = 2.6, MOON0 = -0.6;
  const v = Object.assign({}, VIEW.year), from = {};
  let boost = 1;                          // bigger labels on small screens
  const A = { e: 0, m: MOON0, s: SPIN0 };          // angles: Earth's orbit, Moon's orbit, Earth's spin
  let run = null, view = 'year', ease = 1;
  const toRest = (a, rest) => rest + Math.round((a - rest) / TAU) * TAU;
  function go(name) { view = name; ease = 0; Object.assign(from, v, { ae: A.e, am: A.m, as: A.s }); }
  const tmp = new T.Vector3(), tmp2 = new T.Vector3(), M = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler(), ONE = new T.Vector3(1, 1, 1);

  function place() {
    sys.position.set(v.ex - v.s * v.d, v.y, v.z); sys.scale.setScalar(v.s); sys.rotation.x = v.tiltX;
    earth.position.set(Math.cos(A.e) * v.d, 0, -Math.sin(A.e) * v.d); orbit.scale.setScalar(v.d);
    orbit.material.opacity = 0.75 * Math.min(1, Math.max(0, (v.tiltX - 0.15) / 0.2)); orbit.visible = orbit.material.opacity > 0.01;
    spin.rotation.y = A.s;
    moon.position.set(earth.position.x + Math.cos(A.m) * MOON_D, 0, earth.position.z - Math.sin(A.m) * MOON_D); moon.rotation.y = A.m;
    sys.updateMatrixWorld(true); sunPos.value.setFromMatrixPosition(sun.matrixWorld);
    const k = boost / v.s;                // labels keep one readable size
    for (const t of tags) { t.scale.set(1.9 * k, 0.71 * k, 1); const h = t.dy + Math.sign(t.dy) * 0.42 * k; t.position.set(0, h * Math.cos(v.tiltX), -h * Math.sin(v.tiltX)); }
  }
  const pinIsDay = () => { earth.getWorldPosition(tmp); pin.getWorldPosition(tmp2).sub(tmp); return tmp2.dot(tmp.subVectors(sunPos.value, tmp)) > 0; };

  function tick(t, dt) {
    dt = Math.min(dt, 100) / 1000; t /= 1000;
    if (ease < 1) {
      ease = Math.min(1, ease + dt / 0.9); const k = ease * ease * (3 - 2 * ease), to = VIEW[view];
      for (const p in to) v[p] = from[p] + (to[p] - from[p]) * k;
      A.e = from.ae + (toRest(from.ae, 0) - from.ae) * k; A.m = from.am + (toRest(from.am, MOON0) - from.am) * k; A.s = from.as + (toRest(from.as, SPIN0) - from.as) * k;
      if (ease === 1) { A.e = 0; A.m = MOON0; A.s = SPIN0; }
    } else if (run) {
      run.p = Math.min(1, run.p + dt / SECS[run.mode]); const p = run.p;
      if (run.mode === 'day') A.s = SPIN0 + TAU * p;
      if (run.mode === 'month') { A.m = MOON0 + TAU * p; A.s = SPIN0 + TAU * 4 * p; }
      if (run.mode === 'year') { A.e = TAU * p; A.m = MOON0 + TAU * 12 * p; A.s = SPIN0 + TAU * 12 * p; }
    }
    place();
    if (run && ease === 1) {
      if (run.p === 1) { const m = run.mode; run = null; S.mode = null; setStatus('✔ ' + DONE_MSG[m]); beep('go'); renderTime(); api.sync(); }
      else if (run.mode === 'day') setStatus(pinIsDay() ? '☀️ الدبوس في الضوء: نهار' : '🌙 الدبوس في الظلام: ليل');
      else if (run.mode === 'month') setStatus('القمر يدور حول الأرض');
      else setStatus(`الشهر ${Math.min(12, Math.floor(run.p * 12) + 1)} من 12`);
    }
    if (!calm) {
      bob.forEach((o, i) => { o.position.y = 1.22 + Math.sin(t * 1.6 + i) * 0.03; o.rotation.y = t * 0.5; });
      hero.position.y = 7.6 + Math.sin(t * 0.8) * 0.15; armL.rotation.z = 0.7 + Math.sin(t * 3) * 0.25;
    }
    consoles.forEach(c => { if (c.pop > 0) { c.pop = Math.max(0, c.pop - dt); c.icon.scale.setScalar(1 + Math.sin(c.pop * Math.PI) * 0.8); } });
    if (confT < 6) {
      confT += dt; conf.visible = confT < 6;
      bits.forEach((b, i) => { M.compose(tmp.set(b.x, b.y - confT * b.v, b.z), Q.setFromEuler(E.set(confT * b.r, confT * b.r * 0.7, i)), ONE); conf.setMatrixAt(i, M); });
      conf.instanceMatrix.needsUpdate = true;
    }
  }
  AFRAME.registerComponent('time-machine', { tick });
  scene.setAttribute('time-machine', '');

  const api = {
    play(mode) { beep('go'); run = { mode, p: 0 }; S.mode = mode; go(mode); setStatus(''); renderTime(); api.sync(); },
    stop() { run = null; S.mode = null; if (view !== 'year' || ease < 1 || A.e) go('year'); setStatus(''); },
    cheer(i) { consoles[i].pop = 1; },
    party() { if (calm) return; confT = 0; bits.forEach(b => Object.assign(b, { x: (Math.random() - 0.5) * 6, y: 4.5 + Math.random() * 3, z: -2 - Math.random() * 3, v: 0.7 + Math.random() * 0.8, r: 2 + Math.random() * 4 })); },
    drawStatus,
    sync() {
      consoles.forEach((c, i) => {
        const done = S.done.has(i), now = S.screen === 'station' && S.st === i;
        c.lightMat.color.setHex(done ? 0x3BD17F : C.grey); c.halo.visible = now;
        c.face.ctx.clearRect(0, 0, 128, 128); c.face.ctx.fillStyle = done ? '#187A50' : hex(C.indigo); c.face.ctx.beginPath(); c.face.ctx.arc(64, 64, 62, 0, 7); c.face.ctx.fill();
        arabic(c.face.ctx, '', 76, true); c.face.ctx.textAlign = 'center'; c.face.ctx.fillStyle = '#fff'; c.face.ctx.fillText(done ? '✔' : i + 1, 64, 70); c.face.needsUpdate = true;
      });
      const showTray = S.screen === 'station' && S.st === 0 && !S.mode;
      tray.forEach(e => setTap(e, showTray));
      drawBoard();
    },
    recenter() {
      const lc = cam.components['look-controls'], r = cam.object3D.rotation;
      lc.yawObject.rotation.y -= r.y; lc.pitchObject.rotation.x = Math.max(-1.5, Math.min(1.5, lc.pitchObject.rotation.x - r.x + 0.06));
    }
  };

  /* ---- size, headset, start ---- */
  function fit() {
    const a = (stage.clientWidth || 1) / (stage.clientHeight || 1), full = scene.is('vr-mode');
    const w = full ? innerWidth / innerHeight : a;
    const fov = Math.min(95, Math.max(62, 2 * Math.atan(0.76 / w) * 180 / Math.PI));
    cam.setAttribute('camera', 'fov', fov);
    const ppu = (full ? innerHeight : stage.clientHeight) / (2 * Math.tan(fov * Math.PI / 360)) / 16;      // pixels per metre at the Sun
    boost = scene.xrSession ? 1.2 : Math.min(2, Math.max(1, 14 / (0.34 * ppu)));
    VIEW.year.s = w < 1 ? 1.45 : 1.15; VIEW.year.ex = VIEW.year.s * VIEW.year.d;
    if (ease === 1) Object.assign(v, VIEW[view]);
  }
  new ResizeObserver(() => { fit(); if (scene.hasLoaded) scene.resize(); }).observe(stage);
  addEventListener('resize', fit);

  function headset(on) {
    gaze.object3D.visible = on; gaze.setAttribute('raycaster', 'enabled', on); mouse.setAttribute('raycaster', 'enabled', !on);
  }
  gaze.addEventListener('fusing', () => { fuse.userData.t = gaze.components.cursor.intersectedEl === board ? 0 : performance.now(); });
  for (const n of ['click', 'mouseleave']) gaze.addEventListener(n, () => { fuse.userData.t = 0; });
  AFRAME.registerComponent('fuse-dot', { tick() { const s = fuse.userData.t; fuse.scale.setScalar(s ? Math.min(1, (performance.now() - s) / 1500) : 0.001); } });
  gaze.setAttribute('fuse-dot', '');
  scene.addEventListener('enter-vr', () => {
    const xr = scene.xrSession;
    headset(!!xr); vrUi(true);
    if (xr) xr.addEventListener('select', () => { const t = gaze.components.cursor.intersectedEl; if (t) t.emit('click'); });   // trigger or screen tap
    fit(); api.sync();
  });
  scene.addEventListener('exit-vr', () => { headset(false); vrUi(false); api.recenter(); fit(); api.sync(); });
  const vrUi = on => { document.body.classList.toggle('vr-on', on); $('vr').textContent = on ? '✕ خروج' : '🥽 VR'; $('vr').setAttribute('aria-label', on ? 'الخروج من وضع الواقع الافتراضي' : 'الدخول بنظارة الواقع الافتراضي'); };
  $('vr').onclick = async () => {
    beep('click');
    if (scene.is('vr-mode')) return scene.exitVR();
    try { await scene.enterVR(); }
    catch (e) { notice('لم نجد نظارة واقع افتراضي جاهزة. أكمل المهمة هنا باللمس، فهي كاملة.'); $('notice').scrollIntoView({ block: 'nearest' }); }
  };
  $('recenter').onclick = () => api.recenter();
  document.querySelectorAll('#time button').forEach(b => { b.onclick = () => api.play(b.dataset.mode); });
  scene.addEventListener('loaded', () => {
    scene.canvas.addEventListener('webglcontextlost', () => { scene.remove(); goFlat(); });
    fit(); api.recenter(); api.sync();
  });

  stage.prepend(scene); place();
  return api;
}

/* ---------- 5. Start ---------- */
if (!window.AFRAME || !hasWebGL()) goFlat();
else {
  // canvas text needs the fonts first; do not wait more than 2.5 s
  const fonts = document.fonts ? Promise.all(['400 20px Tajawal', '700 20px Tajawal'].map(f => document.fonts.load(f, 'ابت'))) : Promise.resolve();
  Promise.race([fonts.catch(() => {}), new Promise(r => setTimeout(r, 2500))]).then(() => {
    try { world = buildWorld(); } catch (e) { console.error(e); return goFlat(); }
    render();
  });
  render();
}
})();
