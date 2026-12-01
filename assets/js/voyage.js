/* Orbitoile, voyage dans le globe.
   Une seule scène 3D, dessinée en canvas, pilotée par le défilement.
   Le globe garde exactement les réglages validés d'orbitoile.fr : sphère de Fibonacci (1150 points,
   650 sur téléphone), inclinaison 0.38, roulis -0.12, trois anneaux fins, satellite, halo bleu,
   sphère en dégradé #1f63d8 > #0d2f78 > #071a45.
   Étapes (c de 0 à 6) : 0 pluie d'étoiles et toile, 1 survol de la toile, 2 la toile se referme en globe,
   3 la caméra passe entre les anneaux, 4 plongée dans le globe et mots en points, 5 sortie vers le O d'ORBITOILE. */
(function () {
  'use strict';

  var de = document.documentElement;
  var cv = document.getElementById('scene');
  if (!cv || !cv.getContext) { de.classList.remove('live'); de.classList.add('static'); return; }
  var ctx = cv.getContext('2d');
  var STATIC = de.classList.contains('static');
  var TAU = Math.PI * 2, FOV = 30 * Math.PI / 180, CAMR = 7;

  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function smooth(a, b, t) { t = clamp((t - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }
  function eOut3(t) { return 1 - Math.pow(1 - t, 3); }
  function eIO3(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function wrapPi(a) { a = (a + Math.PI) % TAU; if (a < 0) a += TAU; return a - Math.PI; }

  /* ---------- Matrices 3x3 (lignes) ---------- */
  function Ry(a) { var c = Math.cos(a), s = Math.sin(a); return [c, 0, s, 0, 1, 0, -s, 0, c]; }
  function Rx(a) { var c = Math.cos(a), s = Math.sin(a); return [1, 0, 0, 0, c, -s, 0, s, c]; }
  function Rz(a) { var c = Math.cos(a), s = Math.sin(a); return [c, -s, 0, s, c, 0, 0, 0, 1]; }
  function mul(A, B) {
    var o = new Array(9);
    for (var r = 0; r < 3; r++) for (var c = 0; c < 3; c++) o[r * 3 + c] = A[r * 3] * B[c] + A[r * 3 + 1] * B[3 + c] + A[r * 3 + 2] * B[6 + c];
    return o;
  }
  function tr(A) { return [A[0], A[3], A[6], A[1], A[4], A[7], A[2], A[5], A[8]]; }
  var A = mul(Rz(-.12), Rx(.38)), AT = tr(A);       /* inclinaison et roulis du globe validé */
  var AY0 = .9;                                      /* rotation de départ */

  /* ---------- Points du globe ---------- */
  var MOBILE = Math.min(window.innerWidth, window.innerHeight) < 600;
  var N = MOBILE ? 650 : 1150;
  var P = new Float64Array(N * 3);
  (function () {
    var g = Math.PI * (3 - Math.sqrt(5));
    for (var i = 0; i < N; i++) { var y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), th = g * i; P[i * 3] = Math.cos(th) * r; P[i * 3 + 1] = y; P[i * 3 + 2] = Math.sin(th) * r; }
  })();
  /* fils de la toile : 3 plus proches voisins */
  var E = (function () {
    var out = [], seen = {}, k = 3, bi = new Int32Array(k), bd = new Float64Array(k);
    for (var i = 0; i < N; i++) {
      for (var q = 0; q < k; q++) { bd[q] = 1e9; bi[q] = -1; }
      for (var j = 0; j < N; j++) {
        if (j === i) continue;
        var dx = P[j * 3] - P[i * 3], dy = P[j * 3 + 1] - P[i * 3 + 1], dz = P[j * 3 + 2] - P[i * 3 + 2], d = dx * dx + dy * dy + dz * dz;
        if (d < bd[k - 1]) { var p = k - 1; while (p > 0 && bd[p - 1] > d) { bd[p] = bd[p - 1]; bi[p] = bi[p - 1]; p--; } bd[p] = d; bi[p] = j; }
      }
      for (q = 0; q < k; q++) { var a = Math.min(i, bi[q]), b = Math.max(i, bi[q]), key = a * N + b; if (!seen[key]) { seen[key] = 1; out.push(a, b); } }
    }
    return new Int32Array(out);
  })();

  /* coordonnées de la toile = carte dépliée du globe dans sa position de départ */
  var LAM = new Float64Array(N), PHI = new Float64Array(N), DEL = new Float64Array(N), RND = new Float64Array(N), FALL = new Float64Array(N), T0 = new Float64Array(N);
  (function () {
    var M0 = mul(A, Ry(AY0));
    for (var i = 0; i < N; i++) {
      var x = P[i * 3], y = P[i * 3 + 1], z = P[i * 3 + 2];
      var vx = M0[0] * x + M0[1] * y + M0[2] * z, vy = M0[3] * x + M0[4] * y + M0[5] * z, vz = M0[6] * x + M0[7] * y + M0[8] * z;
      LAM[i] = Math.atan2(vx, vz); PHI[i] = Math.asin(clamp(vy, -1, 1)); DEL[i] = Math.abs(LAM[i]) / Math.PI;
      RND[i] = Math.random(); FALL[i] = .75 + Math.random() * .6; T0[i] = 80 + Math.random() * 650;
    }
  })();
  var EOK = new Uint8Array(E.length / 2);
  for (var q0 = 0; q0 < E.length; q0 += 2) EOK[q0 >> 1] = Math.abs(LAM[E[q0]] - LAM[E[q0 + 1]]) < .9 ? 1 : 0;
  var PERM = new Int32Array(N);
  (function () { for (var i = 0; i < N; i++) PERM[i] = i; for (i = N - 1; i > 0; i--) { var j = (Math.random() * (i + 1)) | 0, t = PERM[i]; PERM[i] = PERM[j]; PERM[j] = t; } })();

  /* ---------- Anneaux ---------- */
  var RINGS = [{ r: 1.62, tilt: [.42, -.5], w: 1.3, a: .9, h: 0 }, { r: 1.95, tilt: [.9, .3], w: 1, a: .55, h: 0 }, { r: 2.3, tilt: [-.25, .85], w: .8, a: .35, h: 0 }];
  var RS = 160;
  RINGS.forEach(function (rg) { rg.sx = new Float64Array(RS + 1); rg.sy = new Float64Array(RS + 1); rg.zc = new Float64Array(RS + 1); });

  /* ---------- Caméra : points clés (c, position, cible) ---------- */
  var KEYS = [
    [0, [0, 0, 7], [0, 0, 0]],
    [.95, [0, .2, 5.4], [0, -.95, -2]],
    [1.6, [.25, -.45, 1.0], [0, -1.0, -5]],
    [2.3, [0, .15, 6.4], [0, 0, 0]],
    [3.0, [0, 0, 7], [0, 0, 0]],
    [3.5, [4.3, 1.7, 4.6], [0, 0, 0]],
    [4.02, [1.95, .5, 1.5], [0, 0, 0]],
    [4.26, [0, 0, .05], [0, 0, -1]],
    [4.95, [0, 0, .05], [0, 0, -1]],
    [5.38, [0, 0, 7], [0, 0, 0]],
    [6.0, [0, 0, 7], [0, 0, 0]]
  ];
  /* tangentes : nulles aux extrémités et autour des arrêts, sinon différence centrée */
  var TAN = null;
  function same(a, b) { return a[0] === b[0] && a[1] === b[1] && a[2] === b[2]; }
  function tangents() {
    TAN = KEYS.map(function (k, i) {
      return [1, 2].map(function (f) {
        var pa = KEYS[i - 1], nb = KEYS[i + 1];
        if (!pa || !nb || same(pa[f], k[f]) || same(nb[f], k[f])) return [0, 0, 0];
        return [0, 1, 2].map(function (j) { return (nb[f][j] - pa[f][j]) / (nb[0] - pa[0]); });
      });
    });
  }
  function hermite(i, u, f) {
    var a = KEYS[i], b = KEYS[i + 1], h = b[0] - a[0], ta = TAN[i][f - 1], tb = TAN[i + 1][f - 1], out = [0, 0, 0];
    var u2 = u * u, u3 = u2 * u, h00 = 2 * u3 - 3 * u2 + 1, h10 = u3 - 2 * u2 + u, h01 = -2 * u3 + 3 * u2, h11 = u3 - u2;
    for (var k = 0; k < 3; k++) out[k] = h00 * a[f][k] + h10 * ta[k] * h + h01 * b[f][k] + h11 * tb[k] * h;
    return out;
  }
  var cam = { p: [0, 0, 7], t: [0, 0, 0], R: [1, 0, 0], U: [0, 1, 0], F: [0, 0, -1] };
  function camera(c, mx, my, par) {
    var i = 0; while (i < KEYS.length - 2 && c > KEYS[i + 1][0]) i++;
    var u = clamp((c - KEYS[i][0]) / (KEYS[i + 1][0] - KEYS[i][0]), 0, 1);
    var p = hermite(i, u, 1), t = hermite(i, u, 2);
    var F = [t[0] - p[0], t[1] - p[1], t[2] - p[2]], fl = Math.hypot(F[0], F[1], F[2]) || 1; F = [F[0] / fl, F[1] / fl, F[2] / fl];
    var R = [-F[2], 0, F[0]], rl = Math.hypot(R[0], R[2]) || 1; R = [R[0] / rl, 0, R[2] / rl];
    var U = [R[1] * F[2] - R[2] * F[1], R[2] * F[0] - R[0] * F[2], R[0] * F[1] - R[1] * F[0]];
    /* parallaxe à la souris : un léger regard autour (même décalage près et loin),
       plus un petit déplacement seulement quand la caméra est loin du globe */
    var far = smooth(2.5, 4.5, Math.hypot(p[0], p[1], p[2])) * par, k;
    for (k = 0; k < 3; k++) p[k] += (R[k] * mx * .14 + U[k] * -my * .09) * far;
    for (k = 0; k < 3; k++) F[k] += (R[k] * mx * .018 + U[k] * -my * .012) * par;
    fl = Math.hypot(F[0], F[1], F[2]); F = [F[0] / fl, F[1] / fl, F[2] / fl];
    R = [-F[2], 0, F[0]]; rl = Math.hypot(R[0], R[2]) || 1; R = [R[0] / rl, 0, R[2] / rl];
    U = [R[1] * F[2] - R[2] * F[1], R[2] * F[0] - R[0] * F[2], R[0] * F[1] - R[1] * F[0]];
    cam.p = p; cam.F = F; cam.R = R; cam.U = U;
  }
  var W = 0, H = 0, DPR = 1, FL = 1;
  var PX = 0, PY = 0, PZ = 0;
  function proj(x, y, z) {
    var dx = x - cam.p[0], dy = y - cam.p[1], dz = z - cam.p[2];
    PZ = dx * cam.F[0] + dy * cam.F[1] + dz * cam.F[2];
    var xc = dx * cam.R[0] + dy * cam.R[1] + dz * cam.R[2], yc = dx * cam.U[0] + dy * cam.U[1] + dz * cam.U[2];
    if (PZ < .02) return false;
    PX = W / 2 + xc * FL / PZ; PY = H / 2 - yc * FL / PZ;
    return true;
  }

  /* ---------- Mesures dépendant de l'écran ---------- */
  var SX0 = 1, SY0 = 1, YUP = 0, GSLOT = [0, 0, 0], GSS = .3;
  var WORDS = [null, null, null];
  var track = document.querySelector('.track'), slot = document.querySelector('.o-slot');
  function measure() {
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    FL = Math.min(H, W * 1.45) / (2 * Math.tan(FOV / 2));   /* sur téléphone, le globe garde de la marge sur les côtés */
    var dist = CAMR - 1, portrait = H > W;
    var hf = portrait ? .52 : .58;
    SX0 = .92 * W * dist / (TAU * FL);
    SY0 = hf * H * dist / (Math.PI * FL);
    var centreY = portrait ? .36 : .37;                 /* la toile laisse la place au titre en bas */
    YUP = (H / 2 - centreY * H) * dist / FL;
    /* le globe se décale pour laisser la place aux textes : à droite sur ordinateur, vers le haut sur téléphone */
    var off = STATIC ? [0, 0, 0] : portrait ? [0, -1.0, 0] : [-1.45, 0, 0];
    KEYS[3][2] = off.slice(); KEYS[4][2] = off.slice();
    KEYS[5][2] = STATIC ? [0, 0, 0] : portrait ? [0, -1.0, 0] : [-1.03, 0, .96];
    tangents();
    if (!STATIC) track.style.height = Math.round(H * (1 + 6 * 1.15)) + 'px';
    measureSlot();
    buildWords();
  }
  function measureSlot() {
    if (!slot) return;
    var r = slot.getBoundingClientRect(), cr = cv.getBoundingClientRect();
    if (!r.width) return;
    var sx = r.left - cr.left + r.width / 2, sy = r.top - cr.top + r.height / 2, rad = r.height / 2 * 1.04;
    GSLOT = [(sx - W / 2) * CAMR / FL, -(sy - H / 2) * CAMR / FL, 0];
    GSS = rad * CAMR / FL;
  }

  /* Mots écrits avec les points du globe, dans un plan devant la caméra placée au centre */
  var WTXT = [['sur mesure'], ['sans', 'abonnement'], ['à Lyon']];
  function buildWords() {
    var portrait = H > W, zw = .85;
    var oc = document.createElement('canvas'), ow = Math.max(2, Math.round(W)), oh = Math.max(2, Math.round(H));
    oc.width = ow; oc.height = oh;
    var o = oc.getContext('2d', { willReadFrequently: true });
    for (var w = 0; w < 3; w++) {
      var lines = WTXT[w];
      if (!portrait) lines = [lines.join(' ')];
      o.clearRect(0, 0, ow, oh);
      var fs = 200; o.font = '700 ' + fs + 'px Inter, system-ui, sans-serif';
      var maxw = 0; lines.forEach(function (l) { maxw = Math.max(maxw, o.measureText(l).width); });
      fs = Math.min(fs * (ow * (portrait ? .86 : .78)) / maxw, oh * (portrait ? .2 : .3));
      o.font = '700 ' + fs + 'px Inter, system-ui, sans-serif';
      o.textAlign = 'center'; o.textBaseline = 'middle'; o.fillStyle = '#000';
      var lh = fs * 1.02, y0 = oh / 2 - (lines.length - 1) * lh / 2;
      lines.forEach(function (l, k) { o.fillText(l, ow / 2, y0 + k * lh); });
      var data = o.getImageData(0, 0, ow, oh).data, pts = [], step = 2;
      for (var tries = 0; tries < 6; tries++) {
        pts.length = 0;
        for (var y = 0; y < oh; y += step) for (var x = 0; x < ow; x += step) if (data[(y * ow + x) * 4 + 3] > 140) pts.push(x, y);
        if (pts.length / 2 <= N * 2.2) break;
        step++;
      }
      var cnt = pts.length / 2, out = new Float64Array(N * 3);
      for (var i = 0; i < N; i++) {
        var s = cnt ? Math.floor((i + .5) * cnt / N) : 0, sx = cnt ? pts[s * 2] : ow / 2, sy = cnt ? pts[s * 2 + 1] : oh / 2;
        sx += (Math.random() - .5) * step * .6; sy += (Math.random() - .5) * step * .6;
        /* caméra au centre, regard vers -z : x à droite, y en haut */
        out[i * 3] = (sx - ow / 2) * zw / FL;
        out[i * 3 + 1] = -(sy - oh / 2) * zw / FL;
        out[i * 3 + 2] = .05 - zw;
      }
      WORDS[w] = out;
    }
  }

  /* ---------- Teintes des points : un seul remplissage par teinte ---------- */
  var COL = {};
  function colorFor(key) {
    var c = COL[key]; if (c) return c;
    var aq = key % 65, rest = (key - aq) / 65, dq = rest % 49, m = ((rest - dq) / 49) / 8, d = dq / 48, a = aq / 64;
    var r = lerp(40 - 30 * d, 90 + 90 * d, m) | 0, g = lerp(120 - 20 * d, 170 + 60 * d, m) | 0, b = lerp(240 - 20 * d, 255, m) | 0;
    return (COL[key] = 'rgba(' + r + ',' + g + ',' + b + ',' + lerp(a * .85, a, m).toFixed(3) + ')');
  }
  var SXA = new Float64Array(N), SYA = new Float64Array(N), SSA = new Float64Array(N), PK = new Int32Array(N), PO = new Int32Array(N);
  var EA = new Float64Array(N), LA = new Float64Array(N), VIS = new Uint8Array(N), KC = new Int32Array(9 * 49 * 65);

  /* ---------- État ---------- */
  var DONE = 1e6, c = 0, cT = 0, ay = AY0, boost = 0, sat = 2.25, trail = [], time = 0, rainT = STATIC ? DONE : 0, flash = 0, wasFormed = false;
  var mx = 0, my = 0, tmx = 0, tmy = 0;
  var panels = [].slice.call(document.querySelectorAll('.panel[data-in]')).map(function (el) {
    return { el: el, a: parseFloat(el.getAttribute('data-in')), b: parseFloat(el.getAttribute('data-out')), box: el.querySelector('.box'), v: -1 };
  });
  var tags = [].slice.call(document.querySelectorAll('.tag')), tagDots = tags.map(function (el) { return el.querySelector('i'); });
  var ringsPanel = document.querySelector('.p-rings'), HI = -1;
  tags.forEach(function (el, k) {
    function on() { HI = k; } function off() { if (HI === k) HI = -1; }
    el.addEventListener('pointerenter', on); el.addEventListener('pointerleave', off); el.addEventListener('focus', on); el.addEventListener('blur', off);
  });
  var letters = [].slice.call(document.querySelectorAll('.mark .l'));
  var finals = [].slice.call(document.querySelectorAll('.final-title, .final-sub, .final-cta'));
  var finalPanel = document.querySelector('.p-final');
  var opSat = document.querySelector('.op-sat'), opWrap = document.querySelector('.orbit-prog');

  /* Position d'un point du globe (repère du globe validé, y vers le bas) */
  function wordPos(i, cc, out) {
    /* coquille > mot 1 > mot 2 > mot 3 > coquille */
    var seg = [[4.24, 4.4, 0, 1], [4.4, 4.5, 1, 1], [4.5, 4.63, 1, 2], [4.63, 4.72, 2, 2], [4.72, 4.85, 2, 3], [4.85, 4.92, 3, 3], [4.92, 5.08, 3, 0]];
    if (cc <= 4.24 || cc >= 5.08) return -1;
    for (var s = 0; s < seg.length; s++) {
      var g = seg[s];
      if (cc < g[1] || s === seg.length - 1) {
        var span = g[1] - g[0], u = clamp((cc - g[0] - RND[i] * .3 * span) / (span * .7), 0, 1);
        out[0] = g[2]; out[1] = g[3]; out[2] = g[2] === g[3] ? 1 : eIO3(u);
        return 1;
      }
    }
    return -1;
  }
  var WP = [0, 0, 0];

  /* ---------- Dessin ---------- */
  function frame(now, dt) {
    var k = clamp(dt / 16.667, .25, 3);
    time += dt / 1000;
    if (rainT < 5000) rainT += dt * (c > .04 ? 4 : 1);
    if (STATIC) c = cT = 3.0;
    c += (cT - c) * (1 - Math.exp(-dt / 140));
    if (Math.abs(cT - c) < .0004) c = cT;
    mx += (tmx - mx) * (1 - Math.pow(.94, k)); my += (tmy - my) * (1 - Math.pow(.94, k));

    var formed = smooth(2.86, 3.0, c);
    if (formed > .5 && !wasFormed) { boost = 2.6; flash = 1; }
    wasFormed = formed > .5;
    boost *= Math.pow(.96, k); flash *= Math.pow(.93, k);
    if (formed > 0) ay += (.0022 + boost * .02) * k;
    sat += (.011 + boost * .03) * k;
    var delta = wrapPi(ay - AY0);

    /* globe : position finale dans le O (la parallaxe s'efface pour qu'il tombe juste) */
    var gT = eIO3(clamp((c - 5.42) / .42, 0, 1));
    camera(c, STATIC ? 0 : mx, STATIC ? 0 : my, 1 - smooth(5.3, 5.6, c));
    measureSlotLazy(gT);
    var gc = [GSLOT[0] * gT, GSLOT[1] * gT, 0], gs = lerp(1, GSS, gT);

    /* paramètres de la toile */
    var floorK = smooth(.12, .95, c) * (1 - smooth(1.7, 2.25, c));
    var th = -1.45 * floorK, G = 1 + 2.3 * floorK, offY = -1.15 * floorK + YUP * (1 - smooth(.05, .75, c)), offZ = -1.6 * floorK;
    var cth = Math.cos(th), sth = Math.sin(th);
    var curlM = clamp((c - 2.2) / .72, 0, 1);
    var amp = (.025 + .05 * floorK);
    var camD = Math.hypot(cam.p[0] - gc[0], cam.p[1] - gc[1], cam.p[2] - gc[2]) / gs;
    var rev = smooth(2.86, 3.04, c), vis = smooth(1.9, 2.6, camD);   /* encre qui remplit la sphère, trou qui s'ouvre quand on entre */
    var lineA = .32 * smooth(300, 900, rainT) * (1 - smooth(2.55, 2.9, c));
    var MS = mul(A, Ry(ay));
    var inside = 1 - smooth(.95, 1.35, camD);

    /* fond */
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    var bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, inside > 0 ? mixHex('#f3f7ff', '#e6efff', inside) : '#f3f7ff');
    bg.addColorStop(1, inside > 0 ? mixHex('#e7effd', '#d6e6ff', inside) : '#e9f1fe');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

    /* centre du globe à l'écran */
    var hasC = proj(gc[0], gc[1], gc[2]), ccx = PX, ccy = PY, ccz = PZ;
    var rProj = hasC && ccz > gs * 1.05 ? FL * gs / Math.sqrt(ccz * ccz - gs * gs) : 0;
    var rpf = clamp(rProj / 205, .7, 2.6);
    if (STATIC) { rev = 1; vis = 1; }
    var disc = rev > 0 && vis > 0 && rProj > 0, rcx = ccx - rProj * .35, rcy = ccy - rProj * .4, revR = rev * rProj * 2.4, holeR = (1 - vis) * Math.hypot(W, H) * .62;
    var rR2 = revR * revR, hR2 = holeR * holeR, dR2 = rProj * rProj * 1.04;

    /* points */
    KC.fill(0);
    var smax = MOBILE ? 3.4 : 4.4;
    for (var i = 0; i < N; i++) {
      var x0 = P[i * 3], y0 = P[i * 3 + 1], z0 = P[i * 3 + 2];
      /* globe (repère validé) */
      var sxv = MS[0] * x0 + MS[1] * y0 + MS[2] * z0, syv = MS[3] * x0 + MS[4] * y0 + MS[5] * z0, szv = MS[6] * x0 + MS[7] * y0 + MS[8] * z0;
      var swx = gc[0] + sxv * gs, swy = gc[1] - syv * gs, swz = gc[2] + szv * gs;
      var wx = swx, wy = swy, wz = swz, e = 1, land = 1;
      if (curlM < 1) {
        e = eIO3(clamp((curlM - DEL[i] * .3) / .7, 0, 1));
        if (e < 1) {
          var su = LAM[i] * lerp(SX0, 1, e), sv = PHI[i] * lerp(SY0, 1, e), X, Y, Z;
          if (e < 1e-4) { X = su; Y = sv; Z = 1; }
          else { var rho = 1 / e, a1 = su / rho, a2 = sv / rho, cp = Math.cos(a2); X = rho * cp * Math.sin(a1); Y = rho * Math.sin(a2); Z = rho * cp * Math.cos(a1) - rho + 1; }
          Z += amp * (1 - e) * Math.sin(su * 2.2 + time * 1.3) * Math.cos(sv * 2.0 + time * .8);
          if (e > 0) {
            /* la toile suit la rotation du globe à mesure qu'elle se referme */
            var ang = delta * e * e * e * e, ca = Math.cos(ang), sa = Math.sin(ang);
            var bx = AT[0] * X + AT[1] * Y + AT[2] * Z, by = AT[3] * X + AT[4] * Y + AT[5] * Z, bz = AT[6] * X + AT[7] * Y + AT[8] * Z;
            var rx = bx * ca + bz * sa, rz = -bx * sa + bz * ca;
            X = A[0] * rx + A[1] * by + A[2] * rz; Y = A[3] * rx + A[4] * by + A[5] * rz; Z = A[6] * rx + A[7] * by + A[8] * rz;
          }
          /* repère du monde (y vers le haut), puis bascule de la toile autour de son centre */
          var lx = X * G, ly = -Y * G, lz = (Z - 1) * G;
          wx = lx; wy = ly * cth - lz * sth + offY; wz = ly * sth + lz * cth + 1 + offZ;
          if (rainT < 1800) {
            var rp = clamp((rainT - T0[i]) / 950, 0, 1); land = rp;
            if (rp < 1) wy += (1 - eOut3(rp)) * FALL[i] * 3.6;
          }
        }
      }
      /* mots */
      if (wordPos(i, c, WP) > 0) {
        var a0 = WP[0], b0 = WP[1], u0 = WP[2], j = PERM[i];
        var ax_ = a0 ? WORDS[a0 - 1][j * 3] : swx, ay_ = a0 ? WORDS[a0 - 1][j * 3 + 1] : swy, az_ = a0 ? WORDS[a0 - 1][j * 3 + 2] : swz;
        var bx_ = b0 ? WORDS[b0 - 1][j * 3] : swx, by_ = b0 ? WORDS[b0 - 1][j * 3 + 1] : swy, bz_ = b0 ? WORDS[b0 - 1][j * 3 + 2] : swz;
        var sw = Math.sin(u0 * Math.PI) * .12;
        wx = lerp(ax_, bx_, u0) + sw * Math.cos(RND[i] * TAU); wy = lerp(ay_, by_, u0) + sw * Math.sin(RND[i] * TAU); wz = lerp(az_, bz_, u0);
      }
      EA[i] = e; LA[i] = land;
      if (!proj(wx, wy, wz)) { VIS[i] = 0; continue; }
      VIS[i] = 1;
      /* éclairage : face au visiteur = point clair et grand, comme le globe validé */
      var nx = sxv, ny = -syv, nz = szv, tx = cam.p[0] - swx, ty = cam.p[1] - swy, tz = cam.p[2] - swz, tl = Math.hypot(tx, ty, tz) || 1;
      var dS = ((nx * tx + ny * ty + nz * tz) / tl + 1) / 2;
      var m = 0;
      if (disc) { var qx = PX - rcx, qy = PY - rcy, ox = PX - ccx, oy = PY - ccy, hx = PX - W / 2, hy = PY - H / 2;
        if (qx * qx + qy * qy < rR2 && ox * ox + oy * oy < dR2 && hx * hx + hy * hy > hR2) m = 1; }
      var d = lerp(1, dS, m);
      var s = (.55 + 1.5 * d) * FL / (200 * PZ), al = .12 + .88 * d * d;
      if (s > smax) s = smax;
      if (s < .35) s = .35;
      al *= smooth(.12, .45, PZ) * (1 - .75 * smooth(9, 17, PZ));
      if (land < 1) al *= smooth(0, .12, land);
      var key = (m * 8 * 49 + Math.round(d * 48)) * 65 + Math.round(clamp(al, 0, 1) * 64);
      SXA[i] = PX; SYA[i] = PY; SSA[i] = s; PK[i] = key; KC[key]++;
    }

    /* traînées de la pluie */
    if (rainT < 1800 && curlM <= 0) {
      ctx.beginPath();
      for (i = 0; i < N; i++) {
        if (!VIS[i]) continue;
        var lp = LA[i]; if (lp <= 0 || lp >= 1) continue;
        var len = Math.min(180, 3 * (1 - lp) * (1 - lp) * FALL[i] * 3.6 / 950 * 70 * FL / 6);
        if (len < 2) continue;
        ctx.moveTo(SXA[i], SYA[i] - len); ctx.lineTo(SXA[i], SYA[i]);
      }
      ctx.strokeStyle = 'rgba(23,111,229,.28)'; ctx.lineWidth = 1; ctx.stroke();
    }

    /* fils de la toile */
    if (lineA > .004) {
      for (var lv = 1; lv <= 6; lv++) {
        var lo = (lv - 1) / 6, hi = lv / 6, started = false;
        for (var q = 0; q < E.length; q += 2) {
          if (!EOK[q >> 1]) continue;
          var ea = E[q], eb = E[q + 1];
          if (!VIS[ea] || !VIS[eb]) continue;
          var aa = (1 - .5 * Math.max(EA[ea], EA[eb])) * Math.pow(Math.min(LA[ea], LA[eb]), 6);
          if (aa <= lo || aa > hi) continue;
          var ddx = SXA[ea] - SXA[eb], ddy = SYA[ea] - SYA[eb];
          if (ddx * ddx + ddy * ddy > 90000) continue;
          if (!started) { ctx.beginPath(); started = true; }
          ctx.moveTo(SXA[ea], SYA[ea]); ctx.lineTo(SXA[eb], SYA[eb]);
        }
        if (started) { ctx.strokeStyle = 'rgba(23,111,229,' + (lineA * (lo + hi) / 2).toFixed(3) + ')'; ctx.lineWidth = MOBILE ? .7 : .9; ctx.stroke(); }
      }
    }

    /* halo */
    var haloA = .22 * formed * Math.max(vis, .35 * (1 - inside)) * (1 + 2.4 * flash);
    if (rProj > 0 && haloA > .003) {
      var hr = rProj * 2.1, hg = ctx.createRadialGradient(ccx, ccy, 0, ccx, ccy, hr);
      hg.addColorStop(0, 'rgba(47,140,255,' + Math.min(.8, haloA).toFixed(3) + ')'); hg.addColorStop(1, 'rgba(47,140,255,0)');
      ctx.fillStyle = hg; ctx.beginPath(); ctx.arc(ccx, ccy, hr, 0, TAU); ctx.fill();
    }

    /* anneaux : préparation */
    var spin = ay * .35;
    var ringP = [0, 0, 0];
    for (var rk = 0; rk < 3; rk++) {
      ringP[rk] = eIO3(clamp((c - (2.98 + rk * .09)) / .4, 0, 1));
      if (STATIC) ringP[rk] = 1;
      prepRing(RINGS[rk], spin * (rk % 2 ? -1 : 1), gc, gs);
    }
    for (rk = 0; rk < 3; rk++) drawRing(RINGS[rk], true, ringP[rk], ccz, rpf);

    /* sphère sombre */
    if (disc) {
      var g = ctx.createRadialGradient(rcx, rcy, rProj * .1, ccx, ccy, rProj * 1.05);
      g.addColorStop(0, '#1f63d8'); g.addColorStop(.6, '#0d2f78'); g.addColorStop(1, '#071a45');
      ctx.save();
      if (rev < 1) { ctx.beginPath(); ctx.arc(rcx, rcy, revR, 0, TAU); ctx.clip(); }
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(ccx, ccy, rProj * 1.02, 0, TAU);
      if (holeR > .5) { ctx.moveTo(W / 2 + holeR, H / 2); ctx.arc(W / 2, H / 2, holeR, 0, TAU); }
      ctx.fill('evenodd');
      ctx.restore();
    }

    /* points, groupés par teinte */
    var acc = 0, cnt, kk, cur = -1;
    for (kk = 0; kk < KC.length; kk++) { cnt = KC[kk]; KC[kk] = acc; acc += cnt; }
    var nv = 0;
    for (i = 0; i < N; i++) if (VIS[i]) { PO[KC[PK[i]]++] = i; nv++; }
    for (var jj = 0; jj < nv; jj++) {
      var qn = PO[jj]; kk = PK[qn];
      if (kk !== cur) { if (cur >= 0) ctx.fill(); cur = kk; ctx.fillStyle = colorFor(kk); ctx.beginPath(); }
      ctx.moveTo(SXA[qn] + SSA[qn], SYA[qn]); ctx.arc(SXA[qn], SYA[qn], SSA[qn], 0, TAU);
    }
    if (cur >= 0) ctx.fill();

    if (disc && rev >= 1 && vis >= 1) {
      ctx.strokeStyle = 'rgba(120,190,255,.35)'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(ccx, ccy, rProj * 1.005, 0, TAU); ctx.stroke();
    }

    /* anneaux de devant, satellite */
    for (rk = 0; rk < 3; rk++) drawRing(RINGS[rk], false, ringP[rk], ccz, rpf);
    if (!STATIC) leaders(ccx, ccy, ccz, rProj);
    var satK = STATIC ? 1 : smooth(3.08, 3.25, c);
    if (satK > 0) {
      ringWorld(RINGS[0], sat, spin, gc, gs);
      if (proj(RW[0], RW[1], RW[2])) {
        var ssx = PX, ssy = PY; trail.push([ssx, ssy]); if (trail.length > 26) trail.shift();
        for (i = 0; i < trail.length; i++) {
          var ti = i / trail.length; ctx.fillStyle = 'rgba(47,140,255,' + (ti * .35 * satK).toFixed(3) + ')';
          ctx.beginPath(); ctx.arc(trail[i][0], trail[i][1], (1 + ti * 2.2) * Math.min(rpf, 1.6), 0, TAU); ctx.fill();
        }
        var gr = 20 * clamp(rpf, .6, 1.8), sg = ctx.createRadialGradient(ssx, ssy, 0, ssx, ssy, gr);
        sg.addColorStop(0, 'rgba(190,225,255,' + (.95 * satK) + ')'); sg.addColorStop(.3, 'rgba(80,160,255,' + (.45 * satK) + ')'); sg.addColorStop(1, 'rgba(40,120,255,0)');
        ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(ssx, ssy, gr, 0, TAU); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,' + satK + ')'; ctx.beginPath(); ctx.arc(ssx, ssy, 3.2 * Math.min(rpf, 1.5), 0, TAU); ctx.fill();
      } else trail.length = 0;
    } else trail.length = 0;

    if (!STATIC) dom(spin, gc, gs, ccz, ccx, ccy, rProj);
  }

  function mixHex(a, b, t) {
    var pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
    var r = lerp(pa >> 16, pb >> 16, t) | 0, g = lerp((pa >> 8) & 255, (pb >> 8) & 255, t) | 0, bl = lerp(pa & 255, pb & 255, t) | 0;
    return 'rgb(' + r + ',' + g + ',' + bl + ')';
  }

  var RW = [0, 0, 0];
  function ringWorld(rg, a, spin, gc, gs) {
    var M = mul(mul(Rz(rg.tilt[1]), Rx(rg.tilt[0])), Ry(spin));
    var x = Math.cos(a) * rg.r, z = Math.sin(a) * rg.r;
    var vx = M[0] * x + M[2] * z, vy = M[3] * x + M[5] * z, vz = M[6] * x + M[8] * z;
    RW[0] = gc[0] + vx * gs; RW[1] = gc[1] - vy * gs; RW[2] = gc[2] + vz * gs;
  }
  function prepRing(rg, spin, gc, gs) {
    var M = mul(mul(Rz(rg.tilt[1]), Rx(rg.tilt[0])), Ry(spin));
    for (var i = 0; i <= RS; i++) {
      var a = i / RS * TAU, x = Math.cos(a) * rg.r, z = Math.sin(a) * rg.r;
      var vx = M[0] * x + M[2] * z, vy = M[3] * x + M[5] * z, vz = M[6] * x + M[8] * z;
      if (proj(gc[0] + vx * gs, gc[1] - vy * gs, gc[2] + vz * gs)) { rg.sx[i] = PX; rg.sy[i] = PY; rg.zc[i] = PZ; }
      else { rg.sx[i] = NaN; rg.zc[i] = -1; }
    }
  }
  /* traits qui relient chaque formule à son anneau */
  function leaders(ccx, ccy, ccz, rProj) {
    var v = ringsPanel ? +ringsPanel.style.opacity || 0 : 0;
    for (var k = 0; k < 3; k++) {
      var rg = RINGS[k];
      rg.h += ((k === HI ? 1 : 0) - rg.h) * .12;
      if (v < .02 || !tagDots[k]) continue;
      var r = tagDots[k].getBoundingClientRect(), tx = r.left + r.width / 2, ty = r.top + r.height / 2;
      var best = -1, bd = 1e12;
      for (var i = 0; i < RS; i++) {
        var x = rg.sx[i], y = rg.sy[i];
        if (x !== x || x < 8 || x > W - 8 || y < 8 || y > H - 8) continue;
        if (rg.zc[i] > ccz && Math.hypot(x - ccx, y - ccy) < rProj * 1.02) continue;
        var dd = (x - tx) * (x - tx) + (y - ty) * (y - ty);
        if (dd < bd) { bd = dd; best = i; }
      }
      if (best < 0) continue;
      var bx = rg.sx[best], by = rg.sy[best], a = v * (.45 + .45 * rg.h);
      ctx.strokeStyle = 'rgba(23,111,229,' + a.toFixed(3) + ')'; ctx.lineWidth = 1 + rg.h;
      ctx.beginPath(); ctx.moveTo(tx + 9, ty); ctx.lineTo(bx, by); ctx.stroke();
      var gr = ctx.createRadialGradient(bx, by, 0, bx, by, 14);
      gr.addColorStop(0, 'rgba(120,190,255,' + (a * 1.2).toFixed(3) + ')'); gr.addColorStop(1, 'rgba(47,140,255,0)');
      ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(bx, by, 14, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,' + v.toFixed(3) + ')'; ctx.beginPath(); ctx.arc(bx, by, 3, 0, TAU); ctx.fill();
    }
  }
  function drawRing(rg, back, prog, ccz, rpf) {
    var n = Math.round(clamp(prog, 0, 1) * RS); if (n < 1) return;
    var X = rg.sx, Y = rg.sy, Z = rg.zc, on = false, al = rg.a * (back ? .45 : 1), h = rg.h || 0;
    al += ((back ? .7 : 1) - al) * h;
    ctx.beginPath();
    for (var i = 1; i <= n; i++) {
      if (X[i] !== X[i] || X[i - 1] !== X[i - 1]) { on = false; continue; }
      var isBack = (Z[i] + Z[i - 1]) / 2 > ccz;
      if (isBack === back) { if (!on) { ctx.moveTo(X[i - 1], Y[i - 1]); on = true; } ctx.lineTo(X[i], Y[i]); } else on = false;
    }
    var w = rg.w * rpf * (1 + 1.3 * h);
    ctx.strokeStyle = 'rgba(47,140,255,' + (al * (.22 + .2 * h)).toFixed(3) + ')'; ctx.lineWidth = w * 5; ctx.stroke();
    ctx.strokeStyle = 'rgba(47,140,255,' + al.toFixed(3) + ')'; ctx.lineWidth = w; ctx.stroke();
  }

  /* ---------- Textes au-dessus de la scène ---------- */
  var slotDirty = true;
  function measureSlotLazy(gT) { if (slotDirty && gT > 0) { measureSlot(); slotDirty = false; } }
  function dom(spin, gc, gs, ccz, ccx, ccy, rProj) {
    for (var p = 0; p < panels.length; p++) {
      var pn = panels[p], v = smooth(pn.a, pn.a + .16, c) * (1 - smooth(pn.b - .16, pn.b, c));
      if (pn.a < 0) v = (1 - smooth(pn.b - .2, pn.b, c)) * smooth(1250, 1900, rainT);
      if (Math.abs(v - pn.v) < .002) continue;
      pn.v = v;
      pn.el.style.opacity = v.toFixed(3);
      pn.el.style.visibility = v > .01 ? 'visible' : 'hidden';
      if (pn.box) pn.box.style.transform = 'translateY(' + ((1 - v) * 26).toFixed(1) + 'px)';
    }
    /* lettres du nom et contact */
    for (var l = 0; l < letters.length; l++) {
      var d = +letters[l].style.getPropertyValue('--d');
      letters[l].style.setProperty('--lp', eOut3(smooth(5.55 + d * .035, 5.78 + d * .035, c)).toFixed(3));
    }
    var fo = smooth(5.74, 5.92, c).toFixed(3);
    for (var f = 0; f < finals.length; f++) finals[f].style.setProperty('--fo', fo);
    if (opSat) opSat.style.transform = 'rotate(' + (c / 6 * 360).toFixed(1) + 'deg)';
    if (opWrap) opWrap.style.opacity = (1 - smooth(5.45, 5.65, c)).toFixed(3);
  }

  /* ---------- Défilement et gestes ---------- */
  function maxScroll() { return Math.max(1, document.documentElement.scrollHeight - window.innerHeight); }
  function onScroll() { cT = clamp(window.scrollY / maxScroll(), 0, 1) * 6; }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse') return;
    tmx = (e.clientX / window.innerWidth - .5) * 2; tmy = (e.clientY / window.innerHeight - .5) * 2;
  }, { passive: true });
  [].slice.call(document.querySelectorAll('.js-contact')).forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      if (STATIC) { document.getElementById('contact').scrollIntoView(); return; }
      window.scrollTo({ top: maxScroll(), behavior: 'smooth' });
      var btn = document.querySelector('.final-cta .btn');
      if (btn) setTimeout(function () { btn.focus({ preventScroll: true }); }, 1800);
    });
  });
  [].slice.call(document.querySelectorAll('.js-top')).forEach(function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); window.scrollTo({ top: 0, behavior: STATIC ? 'auto' : 'smooth' }); });
  });

  var rz = 0;
  window.addEventListener('resize', function () {
    clearTimeout(rz);
    rz = setTimeout(function () { measure(); slotDirty = true; onScroll(); if (STATIC) frame(performance.now(), 16); }, 120);
  });

  /* ---------- Démarrage ---------- */
  var last = 0;
  function loop(now) {
    var dt = last ? Math.min(now - last, 60) : 16; last = now;
    frame(now, dt);
    requestAnimationFrame(loop);
  }
  function start() {
    measure(); onScroll(); c = cT;
    if (STATIC) { frame(performance.now(), 16); return; }
    if (window.scrollY > 4) rainT = DONE;
    requestAnimationFrame(loop);
  }
  window.scrollTo(0, 0);
  if (document.fonts && document.fonts.load) {
    var go = false, once = function () { if (!go) { go = true; start(); } };
    document.fonts.load('700 100px Inter').then(once, once);
    setTimeout(once, 900);
  } else start();
})();
