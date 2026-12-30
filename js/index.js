class Component extends DCLogic {
  // Jak pracujeme: krok, čára, další krok... a po chvíli znovu dokola; texty po prvním průchodu zůstávají čitelné
  startSteps() {
    const ol = document.querySelector('#postup .steps'); if (!ol || !window.IntersectionObserver) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const li = [...ol.children]; let i = 0, far = -1, timer = 0, vis = false, first = true;
    ol.classList.add('seq');
    const plan = (f, ms) => { clearTimeout(timer); timer = setTimeout(f, ms); };
    const next = () => {
      timer = 0; if (first ? i > far : !vis) return;
      li[i].classList.add('on'); i++;
      if (i < li.length) return plan(next, 850);
      plan(again, 3200);
    };
    const again = () => { if (!vis) { timer = 0; return; } first = false; ol.classList.add('loop', 'wipe'); li.forEach((l) => l.classList.remove('on')); i = 0; plan(() => { ol.classList.remove('wipe'); plan(next, 60); }, 620); };
    const wake = () => { if (!timer) { if (i >= li.length) again(); else next(); } };
    const io = new IntersectionObserver((es) => { es.forEach((e) => { if (e.isIntersecting || e.boundingClientRect.top < 0) far = Math.max(far, li.indexOf(e.target)); }); wake(); }, { threshold: .25, rootMargin: '0px 0px -8% 0px' });
    li.forEach((l) => io.observe(l));
    const io2 = new IntersectionObserver((e) => { vis = e[0].isIntersecting; if (vis) wake(); }); io2.observe(ol);
    this.offSteps = () => { io.disconnect(); io2.disconnect(); clearTimeout(timer); };
  }
  // Logo jako lupa na fotce řemesla: samo pomalu putuje, pod myší nebo prstem jde za ní
  startLoupe() {
    const box = document.querySelector('.craft-i'), lp = box && box.querySelector('.lp'); if (!lp) return;
    const img = lp.querySelector('img'), calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0, x = 0, y = 0, px = 0, py = 0, hot = 0, t = 0;
    const draw = (now) => {
      const W = box.clientWidth, H = box.clientHeight, mob = window.innerWidth < 700, d = mob ? 84 : 116; t = now / 1000;
      const auto = now > hot, tx = auto ? W * .5 + Math.sin(t * .4) * W * .3 : px, ty = auto ? H * .5 + Math.sin(t * .63) * H * .2 : py;
      if (!x) { x = tx; y = ty; } const k = auto ? .03 : .16; x += (tx - x) * k; y += (ty - y) * k;
      lp.style.setProperty('--ms', d + 'px'); lp.style.setProperty('--mx', (x - d / 2) + 'px'); lp.style.setProperty('--my', (y - d / 2) + 'px');
      img.style.transformOrigin = x + 'px ' + y + 'px'; img.style.transform = 'scale(1.7)';
      if (raf && !calm) raf = requestAnimationFrame(draw);
    };
    const mv = (e) => { const r = box.getBoundingClientRect(); px = e.clientX - r.left; py = e.clientY - r.top; hot = performance.now() + 1600; };
    box.addEventListener('pointermove', mv); draw(0);
    const io = new IntersectionObserver((e) => { cancelAnimationFrame(raf); raf = 0; if (e[0].isIntersecting && !calm) raf = requestAnimationFrame(draw); }); io.observe(box);
    this.offLoupe = () => { io.disconnect(); cancelAnimationFrame(raf); box.removeEventListener('pointermove', mv); };
  }
  // Služby: nejdřív se odkryje fotka, pak box, název a popis; menší služby naskakují jedna po druhé
  startServices() {
    const L = [...document.querySelectorAll('.svc, .ex')]; if (!L.length || !window.IntersectionObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    L.forEach((l) => l.classList.add('pre'));
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .3 });
    L.forEach((l) => io.observe(l)); this.offServices = () => io.disconnect();
  }
  // Vybrané realizace: po najetí na materiál se u kurzoru ukáže, co to je. Oblasti jsou v procentech fotky, aby seděly při každém ořezu.
  startMaterials() {
    const R = (a, b, c, d) => [[a, b], [c, b], [c, d], [a, d]];
    const DATA = [
      [ // koupelna v šedém kameni
        ['Umyvadlová baterie, matná černá', [63, 66], R(54, 60, 72, 75)],
        ['Kulaté zrcadlo s LED podsvícením', [51, 23], [[51, 2], [71, 8], [80, 23], [71, 38], [51, 45], [31, 38], [22, 23], [31, 8]]],
        ['Vypínač a zásuvka, matná černá', [17, 51], R(12, 45, 23, 58)],
        ['Keramické umyvadlo, odstín šalvěj', [45, 86], R(20, 74, 72, 98)],
        ['Bílá deska pod umyvadlo', [86, 94], R(0, 86, 100, 100)],
        ['Velkoformátový obklad v imitaci kamene', [40, 61], R(0, 0, 88, 86)]],
      [ // schodiště s nikami
        ['Podsvícené niky', [73, 55], R(53, 49, 94, 61)], ['Podsvícené niky', null, R(57, 21, 68, 43)], ['Podsvícené niky', null, R(77, 29, 100, 47)],
        ['Dřevěné schodiště', [22, 60], [[0, 72], [5, 60], [23, 43], [41, 43], [41, 49], [0, 90]]],
        ['Zábradlí z lanek', [17, 32], R(0, 0, 41, 62)],
        ['Podlaha v dekoru dubu', [72, 95], [[10, 100], [42, 83], [100, 90], [100, 100]]]],
      [ // koupelna s terazzem
        ['Vanová baterie, matná černá', [24, 58], R(18, 48, 31, 62)],
        ['Volně stojící vana', [32, 80], R(18, 62, 46, 92)],
        ['Cihlově růžový obklad', [12, 17], [[0, 0], [16, 0], [28, 20], [28, 44], [0, 33]]],
        ['Terazzo na stěně', [7, 52], [[0, 33], [31, 46], [31, 64], [18, 66], [18, 82], [0, 82]]],
        ['Deska v terazzu', [86, 60], [[63, 56], [100, 51], [100, 66], [63, 64]]],
        ['Skříňka v dekoru dřeva', [80, 80], [[57, 63], [75, 65], [100, 72], [100, 100], [92, 100], [57, 74]]],
        ['Terazzo na podlaze', [55, 88], [[46, 70], [57, 70], [91, 100], [18, 100], [18, 92], [46, 92]]]],
      [ // kuchyň v dubovém dekoru
        ['Horní skříňky v dekoru dubu', [38, 16], [[0, 0], [30, 5], [74, 13], [74, 30], [0, 29]]],
        ['Pracovní deska v imitaci kamene', [52, 60], [[0, 64], [50, 55], [83, 49], [100, 50], [100, 56], [0, 77]]],
        ['Spodní skříňky, antracit', [52, 82], [[0, 77], [100, 56], [100, 86], [68, 100], [0, 100]]]],
      [ // sprcha za luxferami
        ['Stěna z luxfer', [84, 45], R(68, 18, 100, 80)],
        ['Radiátor', [51, 46], R(48, 38, 56, 67)],
        ['Velkoformátový obklad', [41, 40], R(31, 30, 68, 67)],
        ['Velkoformátová dlažba', [50, 86], [[38, 67], [68, 67], [68, 100], [28, 100]]]]];
    const inside = (x, y, p) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > y) !== (p[j][1] > y) && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };
    const off = [];
    [...document.querySelectorAll('.proj .tile')].forEach((tile, n) => {
      const box = tile.querySelector('div'), img = box && box.querySelector('img'), Z = DATA[n]; if (!img || !Z) return;
      const mk = (c) => { const e = document.createElement('span'); e.className = c; e.setAttribute('aria-hidden', 'true'); box.appendChild(e); return e; };
      const dots = Z.map((z) => z[1] ? mk('mdot') : null), tag = mk('mtag'); let cur = '';
      const geo = () => { const W = box.clientWidth, H = box.clientHeight, w = img.naturalWidth || 1, h = img.naturalHeight || 1, k = Math.max(W / w, H / h), p = getComputedStyle(img).objectPosition.split(' ').map((v) => parseFloat(v) / 100); return { W, H, w: w * k, h: h * k, x: (W - w * k) * p[0], y: (H - h * k) * p[1] }; };
      const lay = () => { const g = geo(); dots.forEach((d, i) => { if (!d) return; const x = g.x + Z[i][1][0] / 100 * g.w, y = g.y + Z[i][1][1] / 100 * g.h; d.style.left = x + 'px'; d.style.top = y + 'px'; d.hidden = x < 14 || y < 14 || x > g.W - 14 || y > g.H - 14; }); };
      const hide = () => { cur = ''; tag.classList.remove('on'); dots.forEach((d) => d && d.classList.remove('on')); };
      const show = (e) => {
        const r = box.getBoundingClientRect(), g = geo(), mx = e.clientX - r.left, my = e.clientY - r.top, x = (mx - g.x) / g.w * 100, y = (my - g.y) / g.h * 100, i = Z.findIndex((z) => inside(x, y, z[2]));
        if (i < 0) { hide(); return false; }
        if (cur !== Z[i][0]) { cur = Z[i][0]; tag.textContent = cur.replace(/ ([vszaiouk]) /g, ' $1\u00a0'); dots.forEach((d, j) => d && d.classList.toggle('on', Z[j][0] === cur)); }
        const tw = tag.offsetWidth, th = tag.offsetHeight; tag.style.left = Math.max(8, Math.min(g.W - tw - 8, mx - tw / 2)) + 'px'; tag.style.top = (my - th - 18 < 8 ? my + 26 : my - th - 18) + 'px'; tag.classList.add('on'); return true;
      };
      let touch = false; const mv = (e) => { if (e.pointerType === 'mouse') show(e); }, dn = (e) => { touch = e.pointerType !== 'mouse'; };
      const ck = (e) => { if (!touch) return; const was = cur; if (show(e) && cur !== was) e.preventDefault(); }; // na mobilu první klepnutí ukáže materiál, druhé otevře odkaz
      box.addEventListener('pointermove', mv); box.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') hide(); }); box.addEventListener('pointerdown', dn); tile.addEventListener('click', ck, true);
      const ro = new ResizeObserver(lay); ro.observe(box); img.addEventListener('load', lay); lay(); off.push(() => ro.disconnect());
    });
    this.offMaterials = () => off.forEach((f) => f());
  }
  // Úvodní animace: neviditelná ruka kreslí skicu, štětec ji vybarví, pak vizualizace, hotová koupelna a další realizace
  componentDidMount() {
    this.startSteps(); this.startLoupe(); this.startServices(); this.startMaterials();
    const box = document.querySelector('.hero-img'); const cv = box && box.querySelector('.skc');
    if (!cv || !cv.getContext) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const q = (s) => box.querySelector(s), src = [1, 2, 3].map((i) => q('.src' + i)), shots = [5, 6, 7, 8].map((i) => q('.f' + i));
    const hs = box.closest('.hs') || document, caps = ['s2', 'c1', 's3', 's4'].map((c) => hs.querySelector('.hcs .' + c));
    const DATA = '353 0 229 341 2 6 0 77 -5 7 -27 0 -17 -15 -4 -1 -15 -17 -398 -380 -16 -18|195 0 4 7 235 259 147 159|552 432 5 232 -14 1 -6 -245|584 348 5 3 13 19 387 -6|1051 257 -61 108 0 119 2 2 -2 4 0 53 3 3 -3 3 -2 200|1054 752 3 -503|1151 559 25 -7 422 -151|1260 703 0 -10 -7 -1 -1 -43 -3 -9 -13 -12 -6 -17 4 -17 8 -7 12 -2 11 3 10 12 4 12 0 12 -3 8 -7 6 -2 8 -2 46 -4 1 -8 12 1 7 5 5 0 7 -2 2 -2 25 -8 40|1292 808 5 8 -1 4 -12 5 -3 4 -38 6 -48 3 -68 0 -106 -7 -64 -9 -35 -9 -41 -45 -2 -8|693 806 -1 -18 -14 -5 -2 11 7 10 0 26 -2 3 2 13 -37 49 -9 8 -32 0 -2 -2 -4 2 -44 47 -5 1 -11 13 -13 9 -1 4 -216 221|329 1198 198 -213 -5 -147 4 -14 -3 -5 -11 1 -13 9 -499 235|0 1087 507 -254 7 0 4 -4 6 -1|521 837 -7 0 -12 9 -118 63 -3 5 -16 2 -304 163 -10 3 -2 10 7 106|51 1093 12 -4 297 -163 2 -4 9 -2 3 -5|360 635 148 15 3 82 -510 89|0 920 329 -103 11 0 14 -7 165 -47 107 1 6 5 5 -5 35 -16 4 -4 4 0 2 2 0 30 -3 6|354 633 -2 -56 8 -5 18 -1 12 -5 5 -8 13 -9 8 -17 0 -19 -13 -22 -21 -21 -27 -16 -28 -8 -17 0 -18 7 -9 9 -5 13 0 21 4 10 0 13 13 21 24 21 24 10 9 1 6 6 1 56 -358 -34 -1 -2|1101 757 -52 -5 -83 -2 -57 3 -35 6 -4 8 8 78 14 62 19 57 30 74 10 16 9 9 32 20 51 17 52 7 52 -2 32 -8 21 -11 29 -30 26 -37 15 -4 8 -5 0 -15 3 -3 3 -16 -1 -16 6 -8 2 -21 13 -55 6 -46 0 -14 -11 -9 -8 0 -17 -8 -12 -1 -15 -6 -11 -1 -134 -34 2 -179 46 -18 3 -314 192 -246|1597 984 -98 1 -107 7 -43 9 -22 11 -5 5 -5 12 2 17 -2 15 4 19 19 60 29 58|754 165 28 4 18 14 2 5 -1 23 -8 11 -14 6 -23 2 -18 -4 -17 -12 -2 -8 1 -24 8 -8 11 -6 14 -2|753 184 23 2 24 13|779 332 21 2 5 4 0 4 -10 6 -19 0 -10 -5 0 -4 4 -4 8 -2|923 319 0 61 3 3 1 7 20 3 6 4 0 6 -13 6 -13 2 -22 -1 -13 -6 0 -5 11 -6 23 -3|1006 473 -2 3 2 1 -1 53 -6 3 -1 13 16 9 6 20 4 4 0 6 7 1 1 25 -3 49 -6 29 -7 13 -1 7 1 41|1017 699 -4 -2 -2 -40 5 -5 0 -8 -7 -1|991 608 10 -2 9 2 6 6 2 -2 -1 -7 3 -3 0 -15 3 -2 3 -9 -9 -34 -11 -12|1006 552 -1 35 11 17 -2 4 -3 0|1104 712 11 3 8 -9 4 -1 45 -1 3 6 5 0 4 -7 -1 -8 -4 -5 -3 0|1201 704 1 5 17 18 8 1 6 -5 5 -13 -1 -24 -9 -14 -6 -1|1217 673 -7 9 -3 19|1218 703 -21 1 -3 3 1 9 26 2 3 -3 0 -8 -5 -5 1 -4|1260 717 4 -4 9 0 11 9 6 0 5 -5 3 -8 -1 -16 -7 -10 -4 -1|1278 692 9 2 2 11 -3 7 -13 4 0 10 -4 4 3 16 -3 3 -2 15 4 6 0 7 4 2 -1 7 -4 1 0 7 3 4|1289 954 2 2 0 11 -4 22 -3 3 0 6 -12 10 -4 15 40 33 8 4|1318 1047 4 1 23 25 43 28 35 17 78 29 96 24|1251 1027 2 0 5 -16 20 -43 4 -3|1165 697 -37 0|1250 640 9 0 7 -3 5 -13 0 -9 -4 -12 -14 -16|1152 246 -32 0|1119 247 -49 0|530 415 5 249 -25 -2|557 666 31 2 2 2 1 73 -58 15 -5 4|511 819 -168 -2|329 816 -2 -50|409 752 2 40|514 836 0 -2 19 -5 25 -13 12 -13 14 -4 4 -6 38 -19 4 0 1 -4|632 774 3 3 0 90 2 2 2 30|634 867 -31 33|684 845 193 0|921 813 -5 1 -11 -6 -26 -32 -7 -5|673 744 -81 -1|578 792 -6 4 -2 6 -9 8 -6 -1 -29 14|394 558 -24 1 -28 -7 -24 -13 -28 -27 -7 -3|171 519 27 0 8 3 10 11 3 12 -6 3 -5 -1 -13 -15 -49 2 -5 6 -1 24 3 48|125 610 -1 -32|113 557 1 10 -3 6 -18 -1 -7 -9 1 -6 9 -6 17 5 10 0 1 -19 8 -12';
    const strokes = DATA.split('|').map((s) => {
      const n = s.split(' ').map(Number), p = [[n[0], n[1]]];
      for (let i = 2; i < n.length; i += 2) p.push([p[p.length - 1][0] + n[i], p[p.length - 1][1] + n[i + 1]]);
      const c = [0]; for (let i = 1; i < p.length; i++) c.push(c[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
      return { p, c, len: c[c.length - 1], x: p.reduce((a, b) => a + b[0], 0) / p.length };
    });
    const zig = (rows, step, amp, y0, dy) => { // plynulé tahy tam a zpět
      const p = []; for (let r = 0; r < rows; r++) for (let k = 0; k * step <= 1760; k++) { const x = r % 2 ? 1680 - k * step : -80 + k * step; p.push([x + (k % 2 ? amp * .45 : 0), y0 + r * dy + (k % 2 ? -amp / 2 : amp / 2)]); }
      const c = [0]; for (let i = 1; i < p.length; i++) c.push(c[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); return { p, c, len: c[c.length - 1] };
    };
    const shade = zig(6, 26, 240, 90, 205), paint = [];
    for (let r = 0; r < 9; r++) { const y = 30 + r * 142, p = []; for (let k = 0; k <= 24; k++) { const x = -90 + k * 74; p.push([x, y + Math.sin(k * .8 + r * 2.1) * 16 + (k - 12) * -2.2]); } if (r % 2) p.reverse(); const c = [0]; for (let i = 1; i < p.length; i++) c.push(c[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); paint.push({ p, c, len: c[c.length - 1] }); }
    const mk = () => document.createElement('canvas'), M = mk(), M2 = mk(), T = mk(), g = cv.getContext('2d'), m = M.getContext('2d'), m2 = M2.getContext('2d'), tt = T.getContext('2d');
    let W = 0, H = 0, S = 1, ox = 0, oy = 0, plan = [], t = 0, last = 0, raf = 0, seen = true, ready = false, done = {}, still = '';
    const ease = (u) => u < 0 ? 0 : u > 1 ? 1 : u * u * (3 - 2 * u);
    // časy v sekundách: zhruba za 4,5 s je hotová fotka, pak přijede box s textem; D = délky jednotlivých proměn
    const A = { draw: .6, shade: 1.4, color: 1.55, viz: 3.1, photo: 3.6, s2: 9.2, s3: 12.8, s4: 16.4, back: 20, end: 20.8 };
    const D = { shade: .1, color: 1.15, viz: .48, photo: .65 }, FIN = A.photo + D.photo;
    const schedule = (list, from, to) => { // delší tah trvá déle, mezi tahy se ruka zvedne
      const w = list.map((s) => 130 + s.len), sum = w.reduce((a, b) => a + b, 0); let x = from;
      list.forEach((s, i) => { const d = w[i] / sum * (to - from); plan.push({ s, a: x + d * .1, b: x + d }); x += d; });
    };
    const resize = () => {
      const r = box.getBoundingClientRect(), cw = box.clientWidth, ch = box.clientHeight; if (!cw || !ch) return;
      const k = Math.min(2, Math.max(1, window.devicePixelRatio || 1), 2000 / cw); W = Math.round(cw * k); H = Math.round(ch * k);
      [cv, M, M2, T].forEach((c) => { c.width = W; c.height = H; });
      S = Math.max(W / 1600, H / 1200); const pos = (getComputedStyle(src[0]).objectPosition || '50% 50%').split(' ').map((v) => parseFloat(v) / 100);
      ox = (W - 1600 * S) * (isNaN(pos[0]) ? .5 : pos[0]); oy = (H - 1200 * S) * (isNaN(pos[1]) ? .5 : pos[1]);
      plan = [];
      if (cw > 600) { schedule(strokes.filter((s) => s.x > 600), A.draw, A.shade); schedule(strokes.filter((s) => s.x <= 600), A.draw, A.shade); } else schedule(strokes, A.draw, A.shade);
      reset();
    };
    const reset = () => { m.clearRect(0, 0, W, H); m2.clearRect(0, 0, W, H); done = {}; still = ''; };
    const trace = (c, s, from, to, width) => { // dokreslí úsek tahu
      if (to <= from) return; c.beginPath(); let on = false;
      const at = (l) => { let i = 1; while (i < s.c.length - 1 && s.c[i] < l) i++; const u = (l - s.c[i - 1]) / (s.c[i] - s.c[i - 1] || 1); return [s.p[i - 1][0] + (s.p[i][0] - s.p[i - 1][0]) * u, s.p[i - 1][1] + (s.p[i][1] - s.p[i - 1][1]) * u, i]; };
      const a = at(from), z = at(to), P = (p) => { const x = ox + p[0] * S, y = oy + p[1] * S; if (on) c.lineTo(x, y); else { c.moveTo(x, y); on = true; } };
      P(a); for (let i = a[2]; i < z[2]; i++) P(s.p[i]); P(z); c.lineWidth = width * S; c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = '#000'; c.stroke();
    };
    const adv = (key, c, s, u, width) => { const to = s.len * u, from = done[key] || 0; if (to > from) { trace(c, s, from, to, width); done[key] = to; } };
    const put = (c, img) => c.drawImage(img, ox, oy, 1600 * S, 1200 * S);
    const masked = (img, mask) => { tt.globalCompositeOperation = 'source-over'; tt.clearRect(0, 0, W, H); tt.drawImage(mask, 0, 0); tt.globalCompositeOperation = 'source-in'; put(tt, img); g.drawImage(T, 0, 0); };
    const sweep = (img, u) => { // měkký přechod bez viditelné hrany
      if (u >= 1) return put(g, img); const w = W * .9, x = -w + (W + w) * u, l = tt.createLinearGradient(x, 0, x + w, H * .25);
      for (let i = 0; i <= 8; i++) l.addColorStop(i / 8, 'rgba(0,0,0,' + (1 - ease(i / 8)) + ')');
      tt.globalCompositeOperation = 'source-over'; tt.clearRect(0, 0, W, H); tt.fillStyle = l; tt.fillRect(0, 0, W, H); tt.globalCompositeOperation = 'source-in'; put(tt, img); g.drawImage(T, 0, 0);
    };
    const frame = () => {
      const key = t < A.draw ? 'p' : t > A.color + D.color + .1 && t < A.viz ? 'c' : t > A.viz + D.viz + .02 && t < A.photo ? 'v' : t > FIN && t < A.back ? 'f' : '';
      const back = t >= A.back;
      cv.style.opacity = back ? ease((t - A.back) / .7) : t > FIN ? 0 : 1;
      const cap = t < A.s2 || back ? 0 : t < A.s3 ? 1 : t < A.s4 ? 2 : 3;
      caps.forEach((c, i) => { if (c) c.style.opacity = i === cap ? 1 : 0; });
      shots.forEach((f, i) => { if (i) f.style.opacity = ease((t - [0, A.s2, A.s3, A.s4][i]) / 1); });
      if (key && key === still) return; still = key;
      g.globalCompositeOperation = 'source-over'; g.fillStyle = '#F8F6F2'; g.fillRect(0, 0, W, H);
      if (back || t < A.draw) return;
      if (t < A.color + D.color + .09) {
        plan.forEach((e, i) => { if (t > e.a) adv('s' + i, m, e.s, ease((t - e.a) / (e.b - e.a)), 13); });
        if (t > A.shade) adv('sh', m, shade, Math.min(1, (t - A.shade) / D.shade), 62);
        if (t > A.shade + D.shade + .02) put(g, src[0]); else masked(src[0], M);
        if (t > A.color) {
          const d = D.color / paint.length;
          paint.forEach((s, r) => { const u = ease((t - A.color - r * d) / d); if (u > 0) for (let b = 0; b < 9; b++) { const k = 'c' + r + b, off = { p: s.p.map((p) => [p[0], p[1] + (b - 4) * 21]), c: s.c, len: s.len }; adv(k, m2, off, Math.min(1, Math.max(0, u * 1.12 - ((b * 7 + r * 3) % 9) * .013)), 30 + (b * 5) % 9); } });
          if (t > A.color + D.color + .03) put(g, src[1]); else masked(src[1], M2);
        }
        return;
      }
      put(g, src[1]); if (t > A.viz) sweep(src[2], (t - A.viz) / D.viz); if (t > A.photo) sweep(shots[0].querySelector('img') || src[2], (t - A.photo) / D.photo);
    };
    // průzor: pohyb myši nebo prstu po hotové koupelně odkryje ve tvaru loga barevnou skicu, ze které vznikla
    const xr = q('.xr'), hero = box.parentElement; let hot = 0, lx = 0, ly = 0, gx = 0, gy = 0, ls = 0;
    const move = (e) => { const r = box.getBoundingClientRect(); gx = e.clientX - r.left; gy = e.clientY - r.top; if (!ls) { lx = gx; ly = gy; } hot = performance.now() + (e.pointerType === 'mouse' ? 1500 : 900); };
    hero.addEventListener('pointermove', move); hero.addEventListener('pointerleave', () => { hot = 0; });
    const lens = (now) => {
      const on = now < hot && t > FIN && t < A.s2, max = box.clientWidth < 700 ? 160 : 300;
      ls += ((on ? max : 0) - ls) * .14; if (ls < 1) ls = 0; lx += (gx - lx) * .18; ly += (gy - ly) * .18;
      xr.style.setProperty('--ms', ls + 'px'); xr.style.setProperty('--mx', (lx - ls / 2) + 'px'); xr.style.setProperty('--my', (ly - ls / 2) + 'px'); return on;
    };
    // box s textem počká na hotovou fotku a pak přijede z boku; pojistka ho ukáže i při pomalém načítání, pozastavení nebo ovládání klávesnicí
    const area = box.closest('.hs') || hero; let shown = false, guard = 0;
    const reveal = () => { if (shown) return; shown = true; clearTimeout(guard); area.classList.add('ready'); };
    if (!mq.matches && !location.hash) { area.classList.add('intro'); guard = setTimeout(reveal, 7500); area.addEventListener('focusin', reveal); window.addEventListener('scroll', reveal, { once: true, passive: true }); } else shown = true;
    const loop = (now) => {
      raf = requestAnimationFrame(loop); const dt = Math.min(.1, (now - last) / 1000 || 0); last = now;
      if (!ready || !seen || (this.state && this.state.stop)) return;
      if (!lens(now)) t += dt;
      if (t > FIN - .1) reveal();
      if (t >= A.end) { t = A.draw; reset(); }
      frame();
    };
    const start = () => { if (raf) return; resize(); cv.style.display = 'block'; last = performance.now(); raf = requestAnimationFrame(loop); };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; cv.style.display = 'none'; shots.forEach((f, i) => { f.style.opacity = i ? 0 : 1; }); caps.forEach((c, i) => { if (c) c.style.opacity = i ? 0 : 1; }); };
    const go = () => { if (mq.matches) stop(); else start(); };
    this.seek = (v) => { t = v; reset(); frame(); };
    const ro = new ResizeObserver(() => { if (raf && (Math.abs(cv.clientWidth - box.clientWidth) > 0 || !W || Math.abs(W / H - box.clientWidth / box.clientHeight) > .01)) resize(); }); ro.observe(box);
    const io = new IntersectionObserver((e) => { seen = e[0].isIntersecting; }); io.observe(box);
    mq.addEventListener('change', go);
    this.off = () => { cancelAnimationFrame(raf); clearTimeout(guard); window.removeEventListener('scroll', reveal); ro.disconnect(); io.disconnect(); mq.removeEventListener('change', go); };
    Promise.all([...src, shots[0].querySelector('img')].map((i) => i.decode ? i.decode().catch(() => {}) : 0)).then(() => { ready = src.every((i) => i.naturalWidth); if (ready) go(); else reveal(); });
  }
  componentWillUnmount() { if (this.off) this.off(); if (this.offSteps) this.offSteps(); if (this.offLoupe) this.offLoupe(); if (this.offServices) this.offServices(); if (this.offMaterials) this.offMaterials(); }
  renderVals() {
    const s = this.state || {};
    const accent = this.props.accent ?? '#06827E';
    const open = !!s.menuOpen;
    const close = () => { this.setState({ menuOpen: false }); setTimeout(() => { const t = document.querySelector('[aria-controls="menu"]'); if (t) t.focus(); }, 0); };
    const f = s.filter || 'V';
    const flips = {};
    [0, 1, 2, 3, 4].forEach((i) => {
      const on = !!s['m' + i];
      flips['c' + i] = on ? 'on' : '';
      flips['p' + i] = on ? 'true' : 'false';
      flips['t' + i] = () => this.setState({ ['m' + i]: !on });
    });
    return {
      accent,
      deep: accent.toUpperCase() === '#06827E' ? '#045B61' : accent,
      menuOpen: open,
      menuExpanded: open ? 'true' : 'false',
      openMenu: () => { this.setState({ menuOpen: true }); setTimeout(() => { const c = document.querySelector('#menu button'); if (c) c.focus(); }, 0); },
      closeMenu: close,
      navClose: () => this.setState({ menuOpen: false }),
      menuKey: (e) => { if (e.key === 'Escape') close(); },
      ...flips,
      hc: s.stop ? 'stop' : '',
      hl: s.stop ? 'Spustit střídání fotek' : 'Pozastavit střídání fotek',
      hd: s.stop ? 'M2 0 L13 7 L2 14 Z' : 'M1 0 H5 V14 H1 Z M9 0 H13 V14 H9 Z',
      hTog: () => this.setState({ stop: !s.stop }),
      dK: f === 'I' ? 'none' : 'flex',
      dI: f === 'K' ? 'none' : 'flex',
      fV: f === 'V' ? 'true' : 'false',
      fK: f === 'K' ? 'true' : 'false',
      fI: f === 'I' ? 'true' : 'false',
      sV: () => this.setState({ filter: 'V' }),
      sK: () => this.setState({ filter: 'K' }),
      sI: () => this.setState({ filter: 'I' })
    };
  }
}

mount(Component);
