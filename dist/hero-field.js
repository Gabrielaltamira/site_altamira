/* ==========================================================================
   Altamira Brasil: hero field, "from data to model" (design/05-animacao-capa.md)

   One 2D canvas covers the whole hero, between the photo and the text. The
   figures on the quote terminal of the photo come loose, line up into a
   ledger, fold into the layers of a model and settle into one calm volume.

     Act 1  raw data   loose figures drifting over the photo's own columns
     Act 2  order      the figures slide into the columns; one iris scan
     Act 3  training   the columns fold into curved layers; two passes of light
     Act 4  the model  the layers converge into a breathing sphere of points;
                       three hairlines lead to the three results

   Every element has precomputed targets for each act; a frame only blends
   them. The 7 labels are real HTML text, placed from here. Reduced motion and
   the "Pausar movimento" button show a still frame of act 4 with all labels.
   ========================================================================== */
(() => {
  'use strict';

  const hero = document.querySelector('.hero');
  const field = hero ? hero.querySelector('.hero-field') : null;
  const canvas = field ? field.querySelector('.field-canvas') : null;
  const ctx = canvas && canvas.getContext ? canvas.getContext('2d') : null;
  if (!ctx) return;

  const content = hero.querySelector('.hero-content');
  const sources = Array.from(field.querySelectorAll('.field-in'));
  const results = Array.from(field.querySelectorAll('.field-out'));
  const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const compactQuery = window.matchMedia('(max-width: 1180px)');
  const phoneQuery = window.matchMedia('(max-width: 640px)');

  // Palette family (design/04): calcário for data, íris for light, violeta at the end.
  const INK = '#F0EDE5';
  const IRIS = '#7B91FF';
  const VIOLET = '#A38BFF';

  // Timeline, in seconds of one cycle.
  const CYCLE = 16.8;
  const GRID = { at: 2.5, dur: 1.8, spread: 0.8 };
  const SCAN = { at: 4.7, dur: 1.5 };
  const LAYER = { at: 6.0, dur: 2.0, spread: 0.6 };
  const PULSES = [{ at: 7.9, dur: 1.9 }, { at: 9.3, dur: 1.9 }];
  const MODEL = { at: 10.8, dur: 1.9, spread: 0.5 };
  const TRACE = { at: 12.7, dur: 1.1 };
  const OUT_AT = 13.0;
  const RELEASE = 14.7;
  const DISSOLVE = { at: 14.8, dur: 1.5, spread: 0.45 };
  const STILL = 14.2; // still frame: the model, its three hairlines, every label

  // The quote terminal in hero-desk-2000.jpg (image pixels): the x of each value
  // column at the top edge, row pitch, and the perspective of the screen
  // (columns lean right going down, rows fall slightly to the right).
  const PHOTO = { w: 2000, h: 1333, posX: 0.62, posY: 0.40 };
  const COLUMNS = [785, 925, 1185, 1355, 1540, 1745, 1935];
  const ROW_PITCH = 51;
  const SLOPE = 0.1; // rows: dy/dx
  const lean = (x) => Math.max(0.03, 0.1 - 0.07 * (x - 780) / 1150); // columns: dx/dy

  const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
  const ease = (v) => (v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2);
  const smooth = (a, b, v) => { const x = clamp01((v - a) / (b - a)); return x * x * (3 - 2 * x); };
  const random = (seed) => () => {
    seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const gauss = (r) => Math.sqrt(-2 * Math.log(r() || 1e-6)) * Math.cos(2 * Math.PI * r());

  // ---------------------------------------------------------------- sprites
  // Glyphs are pre-rendered once (with the photo's perspective baked in) and
  // stamped with drawImage, which is far cheaper than fillText per figure.
  const CHARS = '0123456789.,-%–';
  let atlas = null;
  let dots = null;
  const sprite = { w: 0, h: 0, ox: 0, oy: 0, adv: [], dotSize: 0 };

  function buildSprites(size, dpr) {
    const family = getComputedStyle(document.body).fontFamily || 'sans-serif';
    const font = `500 ${size * dpr}px ${family}`;
    const slotW = Math.ceil(size * dpr * 1.05) + 4;
    const slotH = Math.ceil(size * dpr * 1.6) + 4;
    atlas = document.createElement('canvas');
    atlas.width = slotW * CHARS.length;
    atlas.height = slotH * 2;
    const g = atlas.getContext('2d');
    g.font = font;
    const widths = Array.from(CHARS, (ch) => g.measureText(ch).width / dpr);
    const digit = Math.max(...widths.slice(0, 10)); // tabular figures
    sprite.adv = widths.map((w, i) => (i < 10 ? digit : w + size * 0.06));
    [INK, IRIS].forEach((tint, row) => {
      g.fillStyle = tint;
      Array.from(CHARS).forEach((ch, i) => {
        const cellW = i < 10 ? digit * dpr : widths[i] * dpr;
        g.setTransform(1, SLOPE, lean(1300), 1, i * slotW + 2 + (cellW - widths[i] * dpr) / 2, row * slotH + slotH * 0.7);
        g.font = font;
        g.fillText(ch, 0, 0);
      });
    });
    sprite.w = slotW / dpr;
    sprite.h = slotH / dpr;
    sprite.ox = 2 / dpr;
    sprite.oy = (slotH * 0.7) / dpr;
    sprite.slotW = slotW;
    sprite.slotH = slotH;

    // Dots: calcário, íris, violeta. Small and sharp, with a soft edge.
    const d = Math.ceil(6 * dpr);
    dots = document.createElement('canvas');
    dots.width = d * 3;
    dots.height = d;
    const h = dots.getContext('2d');
    [INK, IRIS, VIOLET].forEach((tint, i) => {
      const gr = h.createRadialGradient(i * d + d / 2, d / 2, 0, i * d + d / 2, d / 2, d / 2);
      gr.addColorStop(0, tint);
      gr.addColorStop(0.34, tint);
      gr.addColorStop(0.62, 'rgba(0,0,0,0)');
      h.fillStyle = gr;
      h.fillRect(i * d, 0, d, d);
    });
    sprite.dot = d;
    sprite.dotSize = d / dpr;
  }

  // ---------------------------------------------------------------- state
  let W = 0;
  let H = 0;
  let dpr = 1;
  let compact = false;
  let N = 0;
  let L = 5;
  const geo = { fieldL: 0, fieldR: 0, top: 0, bottom: 0, cx: 0, cy: 0, R: 100, gridL: 0, gridR: 0, gridT: 0, gridB: 0 };
  let P = null; // per-element arrays
  let pairs = [];
  let labelBox = { sources: [], results: [] };
  let traces = [];

  function readFigure(r) {
    const k = r();
    const n = (count) => { let s = String(1 + Math.floor(r() * 9)); for (let i = 1; i < count; i += 1) s += Math.floor(r() * 10); return s; };
    if (k < 0.07) return '–';
    if (k < 0.36) return `${n(1)}.${n(3).slice(0)},${n(2)}`;
    if (k < 0.55) return `${r() < 0.5 ? '-' : ''}${n(1)}.${n(3)}`;
    if (k < 0.74) return `${n(1)},${n(2)}%`;
    if (k < 0.88) return `${n(2)}.${n(3)}`;
    return n(3);
  }

  function layout() {
    const rect = hero.getBoundingClientRect();
    W = Math.round(rect.width);
    H = Math.round(rect.height);
    if (!W || !H) return false;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    compact = compactQuery.matches;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    const fontSize = compact ? 9 : 10;
    buildSprites(fontSize, dpr);

    const style = getComputedStyle(hero);
    const padR = parseFloat(style.paddingRight) || 40;
    const headerH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 84;
    geo.top = headerH + 4;
    geo.bottom = H - (compact ? 40 : 76);

    // Composition. The core sits between the source labels and the results,
    // to the right of the text, over the columns of the photo.
    const measure = (els) => els.reduce((m, el) => Math.max(m, el.offsetWidth), 0);
    const labelH = sources[0] ? sources[0].offsetHeight : 16;
    if (!compact) {
      const textRight = content.getBoundingClientRect().right - rect.left;
      geo.fieldL = textRight + 56;
      geo.fieldR = W - padR;
      const srcW = measure(sources);
      const outW = measure(results);
      const left = geo.fieldL + srcW + 44;
      const right = geo.fieldR - outW - 72;
      geo.R = Math.max(68, Math.min(150, (right - left) / 2, (geo.bottom - geo.top) * 0.2));
      geo.cx = (left + right) / 2;
      geo.cy = geo.top + (geo.bottom - geo.top) * 0.5;
      const R = geo.R;
      labelBox.sources = sources.map((el, i) => {
        const y = geo.cy + R * [-0.86, -0.29, 0.29, 0.86][i];
        const x = left - 44 - el.offsetWidth + 0.06 * (y - geo.cy);
        return { el, x, y: y - labelH / 2, w: el.offsetWidth, h: labelH };
      });
      labelBox.results = results.map((el, i) => {
        const y = geo.cy + R * [-0.66, 0, 0.66][i];
        const x = geo.fieldR - outW + 0.06 * (y - geo.cy);
        return { el, x, y: y - labelH / 2, w: el.offsetWidth, h: labelH };
      });
      traces = labelBox.results.map((box, i) => {
        const ty = box.y + labelH / 2;
        const s = Math.max(-0.92, Math.min(0.92, (ty - geo.cy) / R));
        const sx = geo.cx + R * Math.sqrt(1 - s * s) * 1.06;
        const sy = geo.cy + R * s * 1.06;
        const ex = box.x - 12;
        const pts = [];
        for (let j = 0; j <= 40; j += 1) {
          const u = j / 40;
          const c1x = sx + (ex - sx) * 0.45;
          const c2x = sx + (ex - sx) * 0.55;
          const m = 1 - u;
          pts.push(m * m * m * sx + 3 * m * m * u * c1x + 3 * m * u * u * c2x + u * u * u * ex,
            m * m * m * sy + 3 * m * m * u * sy + 3 * m * u * u * ty + u * u * u * ty);
        }
        return { pts, delay: i * 0.16 };
      });
    } else {
      geo.fieldL = 0;
      geo.fieldR = W;
      const phone = phoneQuery.matches;
      geo.R = Math.max(54, Math.min(130, W * (phone ? 0.17 : 0.15), H * 0.16));
      geo.cx = W * (phone ? 0.83 : 0.8);
      geo.cy = geo.top + (geo.bottom - geo.top) * (phone ? 0.8 : 0.66);
      labelBox = { sources: [], results: [] };
      traces = [];
    }

    // A quiet pool of shade behind the core, so the model reads over the photo.
    field.style.setProperty('--core-x', `${geo.cx.toFixed(0)}px`);
    field.style.setProperty('--core-y', `${geo.cy.toFixed(0)}px`);
    field.style.setProperty('--core-r', `${(geo.R * 2.6).toFixed(0)}px`);

    // Grid (act 2): the value columns of the photo, mapped by the same
    // object-fit: cover / object-position the <img> uses.
    const s = Math.max(W / PHOTO.w, H / PHOTO.h);
    const ox = (W - PHOTO.w * s) * PHOTO.posX;
    const oy = (H - PHOTO.h * s) * PHOTO.posY;
    const subRows = compact ? 1 : 2;
    const pitch = ROW_PITCH / subRows;
    const r = random(20261116);
    const cells = [];
    COLUMNS.forEach((col, c) => {
      for (let yb = -260, row = 0; yb < PHOTO.h + 260; yb += pitch, row += 1) {
        const xi = col + lean(col) * yb;
        const yi = yb + SLOPE * (xi - 780);
        const x = ox + xi * s;
        const y = oy + yi * s;
        if (y < geo.top + 6 || y > geo.bottom) continue;
        if (x < geo.fieldL + (compact ? 30 : 10) || x > W - 14) continue;
        cells.push({ x, y, c, row, text: readFigure(r) });
      }
    });
    const cap = compact ? (phoneQuery.matches ? 220 : 450) : 900;
    let total = cells.reduce((sum, cell) => sum + cell.text.length, 0);
    // Thin out evenly (empty cells read as a real ledger) until under the cap.
    const order = cells.map((_, i) => i).sort(() => r() - 0.5);
    const dropped = new Set();
    for (let i = 0; i < order.length && total > cap; i += 1) { dropped.add(order[i]); total -= cells[order[i]].text.length; }
    const kept = cells.filter((_, i) => !dropped.has(i));

    const cols = Array.from(new Set(kept.map((cell) => cell.c))).sort((a, b) => a - b);
    L = Math.max(3, Math.min(5, cols.length));
    N = total;
    P = {
      ch: new Uint8Array(N), layer: new Uint8Array(N), tint: new Uint8Array(N),
      gx: new Float32Array(N), gy: new Float32Array(N),
      rx: new Float32Array(N), ry: new Float32Array(N), ra: new Float32Array(N), ga: new Float32Array(N),
      f1: new Float32Array(N), f2: new Float32Array(N), p1: new Float32Array(N), p2: new Float32Array(N),
      u: new Float32Array(N), v: new Float32Array(N),
      sx: new Float32Array(N), sy: new Float32Array(N), sz: new Float32Array(N),
      d1: new Float32Array(N), d2: new Float32Array(N), d3: new Float32Array(N), d4: new Float32Array(N),
      m1: new Uint8Array(N), m2: new Uint8Array(N),
      lx: new Float32Array(N), ly: new Float32Array(N),
    };
    geo.gridL = Infinity; geo.gridR = -Infinity; geo.gridT = Infinity; geo.gridB = -Infinity;
    const dir = 1 / Math.sqrt(1 + SLOPE * SLOPE);
    let i = 0;
    kept.forEach((cell) => {
      let back = 0;
      for (let j = cell.text.length - 1; j >= 0; j -= 1) {
        const ci = CHARS.indexOf(cell.text[j]);
        back += sprite.adv[ci];
        const x = cell.x - back * dir;
        const y = cell.y - back * dir * SLOPE;
        P.ch[i] = ci;
        P.gx[i] = x;
        P.gy[i] = y;
        P.layer[i] = Math.min(L - 1, Math.floor((cols.indexOf(cell.c) / cols.length) * L));
        P.ga[i] = 0.34 + r() * 0.18;
        geo.gridL = Math.min(geo.gridL, x); geo.gridR = Math.max(geo.gridR, x);
        geo.gridT = Math.min(geo.gridT, y); geo.gridB = Math.max(geo.gridB, y);
        i += 1;
      }
    });

    // Raw data (act 1): the same figures, come loose from their columns.
    const spanY = Math.max(1, geo.gridB - geo.gridT);
    for (let k = 0; k < N; k += 1) {
      const far = r() < 0.16 ? 2.6 : 1;
      P.rx[k] = P.gx[k] + gauss(r) * 30 * far;
      P.ry[k] = P.gy[k] + gauss(r) * 22 * far;
      P.ra[k] = 0.14 + r() * 0.22;
      P.f1[k] = 0.12 + r() * 0.26; P.f2[k] = 0.1 + r() * 0.22;
      P.p1[k] = r() * 6.283; P.p2[k] = r() * 6.283;
      P.d1[k] = GRID.spread * (0.7 * (P.gy[k] - geo.gridT) / spanY + 0.3 * r());
      P.d2[k] = LAYER.spread * (0.6 * P.layer[k] / Math.max(1, L - 1) + 0.4 * r());
      P.d3[k] = MODEL.spread * (0.6 * P.layer[k] / Math.max(1, L - 1) + 0.4 * r());
      P.d4[k] = DISSOLVE.spread * r();
      const t = r();
      P.tint[k] = t < 0.1 ? 1 : t < 0.14 ? 2 : 0;
    }

    // Layers (act 3): each column becomes one curved sheet; its figures fill a
    // regular lattice in reading order.
    for (let k = 0; k < L; k += 1) {
      const ids = [];
      for (let j = 0; j < N; j += 1) if (P.layer[j] === k) ids.push(j);
      ids.sort((a, b) => (P.gy[a] - P.gy[b]) || (P.gx[a] - P.gx[b]));
      const nu = Math.max(2, Math.round(Math.sqrt(ids.length * 0.42)));
      const nv = Math.max(2, Math.ceil(ids.length / nu));
      ids.forEach((id, n) => {
        P.u[id] = ((n % nu) / (nu - 1)) * 2 - 1;
        P.v[id] = (Math.floor(n / nu) / (nv - 1)) * 2 - 1;
        P.m1[id] = r() < 0.34 ? 1 : 0;
        P.m2[id] = Math.sin(P.u[id] * 2.4 + P.v[id] * 3.3 + k * 1.7) > 0.45 ? 1 : 0;
      });
    }
    // Sparse links between neighbouring sheets, only among active points.
    pairs = [];
    for (let k = 0; k < L - 1; k += 1) {
      [P.m1, P.m2].forEach((mask, pass) => {
        const a = []; const b = [];
        for (let j = 0; j < N; j += 1) {
          if (!mask[j]) continue;
          if (P.layer[j] === k) a.push(j); else if (P.layer[j] === k + 1) b.push(j);
        }
        for (let n = 0, tries = 0; n < 6 && tries < 400 && a.length && b.length; tries += 1) {
          const ia = a[Math.floor(r() * a.length)];
          const ib = b[Math.floor(r() * b.length)];
          if (Math.abs(P.v[ia] - P.v[ib]) > 0.22 || Math.abs(P.u[ia] - P.u[ib]) > 0.7) continue;
          pairs.push({ a: ia, b: ib, k, pass });
          n += 1;
        }
      });
    }

    // Model (act 4): a Fibonacci sphere, filled from the top in reading order,
    // so the convergence is mostly a calm horizontal gathering.
    const byHeight = Array.from({ length: N }, (_, j) => j).sort((a, b) => (P.v[a] - P.v[b]) || (P.layer[a] - P.layer[b]));
    byHeight.forEach((id, n) => {
      const y = 1 - (2 * (n + 0.5)) / N;
      const rr = Math.sqrt(1 - y * y);
      const phi = n * 2.399963;
      P.sx[id] = Math.cos(phi) * rr;
      P.sy[id] = y;
      P.sz[id] = Math.sin(phi) * rr;
    });
    return true;
  }

  // ---------------------------------------------------------------- frame
  const out = { x: 0, y: 0, a: 0, z: 0 };
  const view = { cy: 1, sy: 0, cp: 1, sp: 0, cr: 1, sr: 0 };

  function project(x, y, z, cx, cy, f) {
    // yaw (around y), then pitch (around x), then a slight roll, then perspective.
    const x1 = x * view.cy + z * view.sy;
    const z1 = -x * view.sy + z * view.cy;
    const y1 = y * view.cp - z1 * view.sp;
    const z2 = y * view.sp + z1 * view.cp;
    const x2 = x1 * view.cr - y1 * view.sr;
    const y2 = x1 * view.sr + y1 * view.cr;
    const k = f / (f + z2);
    out.x = cx + x2 * k;
    out.y = cy + y2 * k;
    out.z = z2;
  }

  function setView(yaw, pitch, roll) {
    view.cy = Math.cos(yaw); view.sy = Math.sin(yaw);
    view.cp = Math.cos(pitch); view.sp = Math.sin(pitch);
    view.cr = Math.cos(roll); view.sr = Math.sin(roll);
  }

  const progress = (t, phase, delay) => {
    const v = (t - phase.at - delay) / phase.dur;
    return v <= 0 ? 0 : v >= 1 ? 1 : ease(v);
  };

  function mask(x, y) {
    let m = smooth(geo.top - 24, geo.top + 46, y) * (1 - smooth(geo.bottom - 60, geo.bottom + 10, y));
    if (!compact) m *= smooth(geo.fieldL - 60, geo.fieldL + 110, x);
    else m *= 0.18 + 0.82 * smooth(W * 0.5, W * 0.9, x); // keep the text side quiet
    return m * (1 - smooth(W - 50, W - 6, x));
  }

  const labelState = new Map();
  function setLabel(box, opacity, ox, oy) {
    const prev = labelState.get(box.el) || { o: -1, x: NaN, y: NaN };
    const x = Math.round((box.x + ox) * 10) / 10;
    const y = Math.round((box.y + oy) * 10) / 10;
    if (Math.abs(prev.o - opacity) > 0.004 || opacity === 0 || opacity === 1) {
      if (prev.o !== opacity) box.el.style.opacity = opacity.toFixed(3);
      prev.o = opacity;
    }
    if (prev.x !== x || prev.y !== y) {
      box.el.style.transform = `translate3d(${x}px,${y}px,0)`;
      prev.x = x; prev.y = y;
    }
    labelState.set(box.el, prev);
  }

  const parallax = { x: 0, y: 0, tx: 0, ty: 0 };

  function draw(clock, still) {
    const t = still ? STILL : clock % CYCLE;
    const T = still ? STILL : clock;
    const px = still ? 0 : parallax.x;
    const py = still ? 0 : parallax.y;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.translate(px, py);
    const { cx, cy } = geo;
    const R = geo.R * (1 + 0.012 * Math.sin(T * 1.3));

    // Act 4 presence (halo, orbit, hairlines).
    const modelAmt = smooth(MODEL.at + 0.9, MODEL.at + MODEL.dur + MODEL.spread, t) * (1 - smooth(DISSOLVE.at, DISSOLVE.at + 0.9, t));
    if (modelAmt > 0.001) {
      const halo = ctx.createRadialGradient(cx, cy, R * 0.15, cx, cy, R * 1.25);
      halo.addColorStop(0, 'rgba(163,139,255,0.12)');
      halo.addColorStop(1, 'rgba(163,139,255,0)');
      ctx.globalAlpha = modelAmt;
      ctx.fillStyle = halo;
      ctx.fillRect(cx - R * 1.3, cy - R * 1.3, R * 2.6, R * 2.6);
      ctx.globalAlpha = 1;
    }

    // Act 3 view and pulses.
    const inLayers = t > LAYER.at && t < MODEL.at + MODEL.dur + MODEL.spread;
    const layerSpread = compact ? Math.min(W * 0.2, 190) : Math.max(80, (geo.fieldR - geo.fieldL) * 0.2);
    const sheetH = geo.R * (compact ? 2.4 : 2.6);
    const sheetW = geo.R * 1.25;
    const pulse = new Float32Array(L);
    const pulseB = new Float32Array(L);
    PULSES.forEach((p, n) => {
      const q = (t - p.at) / p.dur;
      if (q <= 0 || q >= 1) return;
      const pos = -0.8 + ease(q) * (L - 1 + 1.6);
      for (let k = 0; k < L; k += 1) {
        const v = Math.exp(-((pos - k) * (pos - k)) / 0.5);
        if (n === 0) pulse[k] = Math.max(pulse[k], v); else pulseB[k] = Math.max(pulseB[k], v);
      }
    });

    const lx = P.lx; const ly = P.ly;
    setView(-0.95 + 0.06 * Math.sin(T * 0.21), 0.26, -0.05);
    const scanY0 = geo.gridT - 40 + (geo.gridB - geo.gridT + 80) * clamp01((t - SCAN.at) / SCAN.dur);
    const scanOn = t > SCAN.at && t < SCAN.at + SCAN.dur;
    const sourceO = still ? 1 : smooth(0.3, 1.3, t) * (1 - smooth(3.4, 4.4, t));

    // Sphere orientation.
    const spin = T * 0.16;
    const cs = Math.cos(spin); const ss = Math.sin(spin);
    const tilt = 0.38; const ct = Math.cos(tilt); const st = Math.sin(tilt);

    const g = sprite;
    const lines = [];
    for (let i = 0; i < N; i += 1) {
      const k1 = progress(t, GRID, P.d1[i]);
      const k2 = progress(t, LAYER, P.d2[i]);
      const k3 = progress(t, MODEL, P.d3[i]);
      const k4 = progress(t, DISSOLVE, P.d4[i]);
      const rx = P.rx[i] + 7 * Math.sin(T * P.f1[i] + P.p1[i]);
      const ry = P.ry[i] + 5 * Math.sin(T * P.f2[i] + P.p2[i]);
      let x = rx; let y = ry; let a = P.ra[i];
      let dot = 0; let size = 1; let act = 0; let actTint = 0;
      if (k1 > 0) { x += (P.gx[i] - x) * k1; y += (P.gy[i] - y) * k1; a += (P.ga[i] - a) * k1; }
      if (k2 > 0 && k3 < 1) {
        const k = P.layer[i];
        const X = (k - (L - 1) / 2) * layerSpread / 0.6 + sheetW * 0.22 * (P.u[i] * P.u[i] - 0.4) + sheetW * 0.08 * P.v[i] * P.v[i];
        const Y = P.v[i] * sheetH / 2;
        const Z = P.u[i] * sheetW / 2;
        project(X, Y, Z, cx, cy, 1100);
        const la = 0.4 + 0.3 * clamp01(0.5 - out.z / (sheetW * 2.2));
        lx[i] = out.x; ly[i] = out.y;
        if (inLayers) {
          act = pulse[k] * P.m1[i] + pulseB[k] * P.m2[i];
          actTint = k / Math.max(1, L - 1);
        }
        if (k3 === 0) { x += (out.x - x) * k2; y += (out.y - y) * k2; a += (la - a) * k2; }
        else { x = out.x; y = out.y; a = la; }
        dot = k2;
      }
      if (k3 > 0) {
        // rotate the unit sphere: spin around y, then tilt around x.
        const sx0 = P.sx[i] * cs + P.sz[i] * ss;
        const sz0 = -P.sx[i] * ss + P.sz[i] * cs;
        const sy1 = P.sy[i] * ct - sz0 * st;
        const sz1 = P.sy[i] * st + sz0 * ct;
        const kk = 900 / (900 + sz1 * R);
        const qx = cx + sx0 * R * kk;
        const qy = cy - sy1 * R * kk;
        const front = 0.5 - sz1 * 0.5; // 1 = nearest
        const qa = 0.16 + 0.5 * front;
        x += (qx - x) * k3; y += (qy - y) * k3; a += (qa - a) * k3;
        size += (0.75 + 0.5 * front - size) * k3;
        dot = 1;
        if (P.tint[i] && k4 < 1) { act = Math.max(act, (0.35 + 0.5 * front) * k3 * (1 - k4)); actTint = P.tint[i] === 2 ? 1 : 0; }
      }
      if (k4 > 0) { x += (rx - x) * k4; y += (ry - y) * k4; a += (P.ra[i] - a) * k4; dot *= 1 - k4; size += (1 - size) * k4; }

      let m = mask(x, y);
      if (sourceO > 0 && dot < 1) {
        for (let b = 0; b < labelBox.sources.length; b += 1) {
          const box = labelBox.sources[b];
          const dx = Math.max(box.x - 10 - x, 0, x - (box.x + box.w + 10));
          const dy = Math.max(box.y - 6 - y, 0, y - (box.y + box.h + 6));
          if (dx < 18 && dy < 18) m *= 1 - sourceO * (1 - smooth(0, 18, Math.max(dx, dy)));
        }
      }
      a *= m;
      if (a < 0.01) continue;

      // Act 2 scan: the line verifies each row as it passes.
      let scan = 0;
      if (dot < 1 && k1 > 0.98) {
        const d = y - (scanY0 + SLOPE * (x - cx));
        if (scanOn) scan = Math.exp(-(d * d) / 120);
        if (t > SCAN.at && d < 0) a += 0.1 * (1 - k2) * m;
      }

      if (dot < 1) {
        ctx.globalAlpha = a * (1 - dot);
        ctx.drawImage(atlas, P.ch[i] * g.slotW, 0, g.slotW, g.slotH, x - g.ox, y - g.oy, g.w, g.h);
        if (scan > 0.02) {
          ctx.globalAlpha = Math.min(1, scan * 0.95 * m);
          ctx.drawImage(atlas, P.ch[i] * g.slotW, g.slotH, g.slotW, g.slotH, x - g.ox, y - g.oy, g.w, g.h);
        }
      }
      if (dot > 0) {
        const ds = g.dotSize * size;
        ctx.globalAlpha = a * dot;
        ctx.drawImage(dots, 0, 0, g.dot, g.dot, x - ds / 2, y - ds / 2, ds, ds);
        if (act > 0.02) {
          const ds2 = ds * 1.5;
          if (actTint < 1) {
            ctx.globalAlpha = Math.min(1, act * (1 - actTint) * m);
            ctx.drawImage(dots, g.dot, 0, g.dot, g.dot, x - ds2 / 2, y - ds2 / 2, ds2, ds2);
          }
          if (actTint > 0) {
            ctx.globalAlpha = Math.min(1, act * actTint * m);
            ctx.drawImage(dots, g.dot * 2, 0, g.dot, g.dot, x - ds2 / 2, y - ds2 / 2, ds2, ds2);
          }
        }
      }
    }

    // Act 3 links: only between points lit by the current pass; never a web.
    if (inLayers) {
      ctx.lineWidth = 0.75;
      for (let n = 0; n < pairs.length; n += 1) {
        const pr = pairs[n];
        const lit = pr.pass === 0 ? Math.sqrt(pulse[pr.k] * pulse[pr.k + 1]) : Math.sqrt(pulseB[pr.k] * pulseB[pr.k + 1]);
        if (lit < 0.05) continue;
        const ax = lx[pr.a]; const ay = ly[pr.a]; const bx = lx[pr.b]; const by = ly[pr.b];
        const gr = ctx.createLinearGradient(ax, ay, bx, by);
        gr.addColorStop(0, pr.k / (L - 1) < 0.5 ? IRIS : VIOLET);
        gr.addColorStop(1, (pr.k + 1) / (L - 1) < 0.5 ? IRIS : VIOLET);
        ctx.strokeStyle = gr;
        ctx.globalAlpha = Math.min(1, lit * 0.9) * mask(ax, ay);
        ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
      }
    }

    // Act 2 scan line, along the slope of the rows.
    if (scanOn) {
      const fade = Math.sin(Math.PI * clamp01((t - SCAN.at) / SCAN.dur));
      const x0 = Math.max(geo.gridL - 20, compact ? 0 : geo.fieldL); const x1 = geo.gridR + 20;
      const y0 = scanY0 + SLOPE * (x0 - cx); const y1 = scanY0 + SLOPE * (x1 - cx);
      const gr = ctx.createLinearGradient(x0, y0, x1, y1);
      gr.addColorStop(0, 'rgba(123,145,255,0)');
      gr.addColorStop(0.3, 'rgba(123,145,255,0.85)');
      gr.addColorStop(0.75, 'rgba(123,145,255,0.85)');
      gr.addColorStop(1, 'rgba(123,145,255,0)');
      ctx.globalAlpha = fade * mask((x0 + x1) / 2, (y0 + y1) / 2 + 1);
      ctx.strokeStyle = gr;
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
    }

    // Act 4 hairlines to the three results.
    traces.forEach((tr) => {
      const grow = still ? 1 : clamp01((t - TRACE.at - tr.delay) / TRACE.dur);
      const fade = still ? 1 : 1 - smooth(RELEASE, RELEASE + 0.6, t);
      if (grow <= 0 || fade <= 0) return;
      const e = ease(grow);
      const last = Math.max(1, Math.round(e * 40));
      const p = tr.pts;
      ctx.lineWidth = 0.85;
      ctx.strokeStyle = IRIS;
      ctx.globalAlpha = 0.7 * fade;
      ctx.beginPath();
      ctx.moveTo(p[0], p[1]);
      for (let j = 1; j <= last; j += 1) ctx.lineTo(p[j * 2], p[j * 2 + 1]);
      ctx.stroke();
      const ds = g.dotSize * 1.3;
      ctx.globalAlpha = fade;
      ctx.drawImage(dots, g.dot * 2, 0, g.dot, g.dot, p[0] - ds / 2, p[1] - ds / 2, ds, ds);
      if (grow > 0.97) ctx.drawImage(dots, g.dot, 0, g.dot, g.dot, p[80] - ds / 2, p[81] - ds / 2, ds, ds);
    });
    ctx.globalAlpha = 1;

    // Labels follow their act.
    labelBox.sources.forEach((box, i) => {
      const o = still ? 1 : smooth(0.3 + i * 0.22, 1.2 + i * 0.22, t) * (1 - smooth(3.4 + i * 0.08, 4.2 + i * 0.08, t));
      setLabel(box, o, px, py);
    });
    labelBox.results.forEach((box, i) => {
      const o = still ? 1 : smooth(OUT_AT + i * 0.2, OUT_AT + 0.7 + i * 0.2, t) * (1 - smooth(RELEASE, RELEASE + 0.5, t));
      setLabel(box, o, px, py);
    });
  }

  // ---------------------------------------------------------------- loop
  let clock = 0;
  let last = 0;
  let raf = 0;
  let visible = true;
  let ready = false;
  const stats = { frames: 0, total: 0, max: 0 };
  const paused = () => document.body.classList.contains('motion-paused');
  const still = () => reducedQuery.matches || paused();
  const running = () => ready && visible && !document.hidden && !still();

  function tick(now) {
    raf = 0;
    if (!running()) { last = 0; return; }
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
    last = now;
    clock += dt;
    parallax.x += (parallax.tx - parallax.x) * 0.05;
    parallax.y += (parallax.ty - parallax.y) * 0.05;
    const t0 = performance.now();
    draw(clock, false);
    const cost = performance.now() - t0;
    stats.frames += 1; stats.total += cost; stats.max = Math.max(stats.max, cost);
    raf = requestAnimationFrame(tick);
  }

  let wasStill = false;
  function update() {
    if (!ready) return;
    if (still()) {
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
      draw(clock, true);
      wasStill = true;
      return;
    }
    if (wasStill) {
      // Resume from the still image: continue the cycle from the model.
      clock = Math.floor(clock / CYCLE) * CYCLE + STILL;
      wasStill = false;
    }
    if (running() && !raf) { last = 0; raf = requestAnimationFrame(tick); }
  }

  function rebuild() {
    labelState.clear();
    if (!layout()) return;
    if (still() || !raf) draw(clock, still());
  }

  async function start() {
    try { if (document.fonts && document.fonts.load) await document.fonts.load('500 10px Manrope'); } catch (error) { /* system fallback */ }
    if (!layout()) return;
    ready = true;
    field.classList.add('is-ready');
    draw(clock, still());
    wasStill = still();
    update();

    let timer = 0;
    const onResize = () => { clearTimeout(timer); timer = setTimeout(rebuild, 180); };
    if ('ResizeObserver' in window) {
      let first = true;
      new ResizeObserver(() => { if (first) { first = false; return; } onResize(); }).observe(hero);
    } else {
      window.addEventListener('resize', onResize);
    }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        visible = entries[entries.length - 1].isIntersecting;
        update();
      }).observe(hero);
    }
    document.addEventListener('visibilitychange', update);
    reducedQuery.addEventListener('change', update);
    new MutationObserver(update).observe(document.body, { attributes: true, attributeFilter: ['class'] });
    hero.addEventListener('pointermove', (event) => {
      if (event.pointerType !== 'mouse') return;
      const rect = hero.getBoundingClientRect();
      parallax.tx = -((event.clientX - rect.left) / rect.width - 0.5) * 16;
      parallax.ty = -((event.clientY - rect.top) / rect.height - 0.5) * 10;
    });
    hero.addEventListener('pointerleave', () => { parallax.tx = 0; parallax.ty = 0; });
  }

  // Inspection hook for visual review (?field-debug): seek a moment, read costs.
  if (/[?&]field-debug\b/.test(window.location.search)) {
    window.altamiraField = {
      seek(seconds) { if (raf) cancelAnimationFrame(raf); raf = 0; clock = seconds; ready = false; draw(clock, false); },
      play() { ready = true; update(); },
      stats() { return { frames: stats.frames, avg: stats.total / Math.max(1, stats.frames), max: stats.max, elements: N, layers: L }; },
      reset() { stats.frames = 0; stats.total = 0; stats.max = 0; },
      bench(n) { const t0 = performance.now(); for (let k = 0; k < n; k += 1) draw(k * 0.0167 * 17 % CYCLE + 0.01, false); return (performance.now() - t0) / n; },
    };
  }

  start();
})();
