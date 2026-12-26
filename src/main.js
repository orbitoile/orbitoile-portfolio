/* Orbitoile, voyage dans le globe, version Three.js. Par Alexandre Mizzi.
   Une seule scène WebGL pilotée par le défilement (c va de 0 à 9,1) :
   0 la poussière se tisse en toile, 1 survol de la toile, 2 la toile s'enroule en globe, 3 les trois orbites,
   4 plongée dans le globe et mots, 5 à 8 tour complet à l'intérieur : la réalisation Sentinelle et trois démonstrations, 8,5 sortie vers le O d'ORBITOILE.
   Le satellite orange guide le visiteur du début à la fin et se pose sur le bouton de contact. */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, Points, BufferGeometry, InstancedBufferGeometry, InstancedBufferAttribute, BufferAttribute,
  ShaderMaterial, MeshBasicMaterial, SphereGeometry, PlaneGeometry, TorusGeometry, ExtrudeGeometry, Shape, TextureLoader, CanvasTexture, Matrix3, Matrix4,
  Vector2, Vector3, Vector4, DoubleSide, LinearSRGBColorSpace, LinearFilter
} from 'three';
import * as S from './shaders.js';
import './page.js';

const BASE = new URL('../img/', document.currentScript.src).href;   /* images, que la page soit en français ou en anglais */
const de = document.documentElement, cv = document.getElementById('scene'), CEND = 9.1;
const STATIC = de.classList.contains('static'), PI = Math.PI, TAU = PI * 2;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, t) => { t = clamp((t - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const eOut3 = t => 1 - Math.pow(1 - t, 3), eIO3 = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const wrapPi = a => { a = (a + PI) % TAU; if (a < 0) a += TAU; return a - PI; };
const $$ = s => [...document.querySelectorAll(s)];

let renderer = null;
const MOBILE = Math.min(innerWidth, innerHeight) < 600 || matchMedia('(pointer: coarse)').matches;
try { renderer = new WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' }); } catch (e) { /* pas de WebGL */ }
if (!renderer) { de.classList.remove('live'); de.classList.add('static', 'nogl'); } else run();

function run() {
  renderer.outputColorSpace = LinearSRGBColorSpace;   /* les shaders écrivent déjà les couleurs finales */
  const scene = new Scene(), cam = new PerspectiveCamera(30, 1, .01, 80), G = new Group(); scene.add(G);
  let W = 1, H = 1, dpr = 1, dprMax = Math.min(devicePixelRatio || 1, MOBILE ? 1.5 : 2), FL = 1;

  /* ---------- Points du globe validé, vus avec y vers le haut ---------- */
  const N = MOBILE ? 650 : 1150, ND = MOBILE ? 15000 : 58000, AY0 = .9;
  const A4 = new Matrix4().makeRotationZ(.12).multiply(new Matrix4().makeRotationX(-.38)), axis = new Vector3(0, 1, 0).applyMatrix4(A4);
  const P = new Float32Array(N * 3), LP = new Float32Array(N * 2);
  { const g = PI * (3 - Math.sqrt(5)), M = A4.clone().multiply(new Matrix4().makeRotationY(AY0)), v = new Vector3();
    for (let i = 0; i < N; i++) { const y = 1 - i / (N - 1) * 2, r = Math.sqrt(Math.max(0, 1 - y * y)), t = g * i;
      P[i * 3] = Math.cos(t) * r; P[i * 3 + 1] = -y; P[i * 3 + 2] = Math.sin(t) * r; v.set(P[i * 3], -y, P[i * 3 + 2]).applyMatrix4(M);
      LP[i * 2] = Math.atan2(v.x, v.z); LP[i * 2 + 1] = Math.asin(clamp(v.y, -1, 1)); } }
  /* fils : trois plus proches voisins */
  const E = []; { const seen = new Set();
    for (let i = 0; i < N; i++) { const b = [[9, -1], [9, -1], [9, -1]];
      for (let j = 0; j < N; j++) { if (j === i) continue; const d = (P[j * 3] - P[i * 3]) ** 2 + (P[j * 3 + 1] - P[i * 3 + 1]) ** 2 + (P[j * 3 + 2] - P[i * 3 + 2]) ** 2;
        if (d < b[2][0]) { b[2] = [d, j]; if (b[2][0] < b[1][0]) b.splice(1, 2, b[2], b[1]); if (b[1][0] < b[0][0]) b.splice(0, 2, b[1], b[0]); } }
      for (const [, j] of b) { const k = Math.min(i, j) * N + Math.max(i, j); if (!seen.has(k)) { seen.add(k); E.push([Math.min(i, j), Math.max(i, j)]); } } } }
  const okEdge = ([a, b]) => Math.abs(LP[a * 2] - LP[b * 2]) < .9 ? 1 : 0;

  /* ---------- Uniformes partagés ---------- */
  const u = v => ({ value: v }), U = {
    uTime: u(0), uCurl: u(0), uG: u(1), uTh: u(0), uAmp: u(0), uDelta: u(0), uFL: u(1), uDpr: u(1), uPush: u(0), uAspect: u(1), uFocus: u(5), uAper: u(0), uMask: u(0), uInside: u(0),
    uOff: u(new Vector3()), uAxis: u(axis), uS: u(new Vector2(1, 1)), uMouse: u(new Vector2(9, 9)), uRot: u(new Matrix3()), uPulse: u(new Vector4(9, 9, 0, 0)),
    uIntro: u(0), uRev: u(0), uRes: u(new Vector2(1, 1)), uFlash: u(0), uSc: u(1), uLight: u(new Vector2())
  };
  const mat = (vertexShader, fragmentShader, extra, opt) => new ShaderMaterial(Object.assign({ vertexShader, fragmentShader, uniforms: Object.assign({}, U, extra), transparent: true, depthWrite: false }, opt));
  const add = (o, order, parent) => { o.frustumCulled = false; o.renderOrder = order; (parent || scene).add(o); return o; };

  /* fond clair avec une lumière douce, légèrement tramé pour éviter les bandes */
  add(new Mesh(new PlaneGeometry(2, 2), mat('varying vec2 v; void main(){ v = position.xy; gl_Position = vec4(position.xy, 1., 1.); }', `
    varying vec2 v; uniform vec2 uLight; uniform float uAspect;
    void main(){ vec3 c = mix(vec3(.898, .935, .992), vec3(.965, .98, 1.), smoothstep(-1., .7, v.y)); float d = length((v - vec2(-.25, .45) - uLight*vec2(.12, -.08))*vec2(uAspect, 1.));
      c = mix(c, vec3(1.), .75*exp(-d*d*.9)); c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.99, 78.2)))*43758.5) - .5)/200.; gl_FragColor = vec4(c, 1.); }`, {}, { depthTest: false, transparent: false })), 0);

  /* tissu */
  const M0 = new Matrix3().setFromMatrix4(new Matrix4().copy(A4).multiply(new Matrix4().makeRotationY(AY0)).invert()), uCA = u(0);
  { const nx = MOBILE ? 96 : 200, ny = MOBILE ? 60 : 110, a = [], l = [], ix = [], v = new Vector3();
    for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const lam = (i / nx - .5) * TAU * .9995, phi = (j / ny - .5) * PI * .985; v.set(Math.cos(phi) * Math.sin(lam), Math.sin(phi), Math.cos(phi) * Math.cos(lam)).applyMatrix3(M0); a.push(v.x, v.y, v.z); l.push(lam, phi); if (i < nx && j < ny) { const q = j * (nx + 1) + i; ix.push(q, q + 1, q + nx + 1, q + 1, q + nx + 2, q + nx + 1); } }
    const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(a), 3)); g.setAttribute('aLP', new BufferAttribute(new Float32Array(l), 2)); g.setIndex(ix);
    var clothM = add(new Mesh(g, mat(S.CLOTH_V, S.CLOTH_F, { uM0: u(M0), uCA }, { side: DoubleSide, depthWrite: true })), 1.5, G); }

  /* halo */
  const halo = add(new Mesh(new PlaneGeometry(2, 2), mat('varying vec2 v; void main(){ v = position.xy; gl_Position = projectionMatrix*(modelViewMatrix*vec4(0.,0.,0.,1.) + vec4(position.xy*2.35*length(modelMatrix[0].xyz), 0., 0.)); }',
    'varying vec2 v; uniform float uA; void main(){ float r = length(v); gl_FragColor = vec4(.18, .55, 1., uA*pow(max(0., 1. - r), 1.6)); }', { uA: u(0) }, { depthTest: false })), 1, G);

  /* globe */
  const uPortal = u(0), globe = add(new Mesh(new SphereGeometry(1, MOBILE ? 64 : 112, MOBILE ? 48 : 80), mat(S.GLOBE_V, S.GLOBE_F, { uPortal }, { side: DoubleSide, transparent: false, depthWrite: true })), 2, G);

  /* fils */
  { const g = new InstancedBufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array([0, -1, 0, 1, -1, 0, 1, 1, 0, 0, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    const a = [], b = [], l = [], m = []; for (const e of E) { const [i, j] = e; a.push(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]); b.push(P[j * 3], P[j * 3 + 1], P[j * 3 + 2]); l.push(LP[i * 2], LP[i * 2 + 1], LP[j * 2], LP[j * 2 + 1]); m.push(Math.random(), okEdge(e)); }
    [['aA', a, 3], ['aB', b, 3], ['aLP', l, 4], ['aM', m, 2]].forEach(([n, d, k]) => g.setAttribute(n, new InstancedBufferAttribute(new Float32Array(d), k))); g.instanceCount = E.length;
    var threads = add(new Mesh(g, mat(S.THREAD_V, S.THREAD_F, { uLineA: u(1) }, { side: DoubleSide })), 4, G); }

  /* perles */
  { const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(P, 3)); g.setAttribute('aLP', new BufferAttribute(LP, 2)); g.setAttribute('aR', new BufferAttribute(new Float32Array(N).map(Math.random), 1));
    var nodes = add(new Points(g, mat(S.NODE_V, S.NODE_F, { uNodeA: u(1) })), 4.5, G); }

  /* anneaux */
  const RR = [1.62, 1.95, 2.3], TILT = [[.42, -.5], [.9, .3], [-.25, .85]], RA = [.95, .75, .6], RM = [new Matrix3(), new Matrix3(), new Matrix3()], RM4 = [new Matrix4(), new Matrix4(), new Matrix4()];
  const rings = RR.map((r, k) => { const g = new TorusGeometry(r, [.0072, .0058, .005][k], 10, MOBILE ? 180 : 320), n = g.attributes.uv.count, a = new Float32Array(n); for (let i = 0; i < n; i++) a[i] = g.attributes.uv.getX(i);
    g.rotateX(PI / 2); g.setAttribute('aU', new BufferAttribute(a, 1));
    const m = add(new Mesh(g, mat(S.RING_V, S.RING_F, { uProg: u(0), uA: u(RA[k]), uSat: u(0), uHasSat: u(k ? 0 : 1), uH: u(0), uGrow: u(0) })), 3, G); m.matrixAutoUpdate = false; m.h = 0; return m; });
  const uSatA = u(0), uSz = u(.2), satG = new BufferGeometry(); satG.setAttribute('position', new BufferAttribute(new Float32Array(3), 3));
  const sat = add(new Points(satG, mat('uniform float uFL, uSz; void main(){ vec4 m = modelViewMatrix*vec4(position,1.); gl_Position = projectionMatrix*m; gl_PointSize = clamp(uSz*uFL/max(.05, -m.z), 6., 400.); }',
    'uniform float uSatA; void main(){ float r = length(gl_PointCoord - .5)*2.; float g = pow(max(0., 1. - r), 2.4), k = 1. - smoothstep(.15, .19, r); gl_FragColor = vec4(mix(vec3(1., .45, .06), vec3(1., .97, .92), k), max(g, k)*uSatA); }', { uSatA, uSz }, { depthTest: true })), 11);

  /* poussière : elle tisse la toile, puis les orbites, puis les mots */
  const D = { uHP: u(new Vector3()), uHX: u(new Vector3()), uHY: u(new Vector3()), uHS: u(1), uSpin: u(0), uSolid: u(0), uFrom: u(0), uTo: u(1), uMix: u(0), uWZ: u(-.8), uSizeW: u(.001), uSize: u(MOBILE ? .0052 : .0042), uRingA: u(1), uRM: u(RM), uRR: u(new Vector3(...RR)) };
  const dg = new BufferGeometry(), W12 = new BufferAttribute(new Float32Array(ND * 4), 4), W3R = new BufferAttribute(new Float32Array(ND * 4), 4);
  { const a = new Float32Array(ND * 3), l = new Float32Array(ND * 2), m = new Float32Array(ND * 4), M = A4.clone().multiply(new Matrix4().makeRotationY(AY0)).invert(), v = new Vector3(), nh = MOBILE ? 74 : 128, nl = Math.ceil(ND / nh), pm = MOBILE ? 7919 : 22769;
    for (let i = 0; i < ND; i++) { const q = (i * pm) % ND, y = (Math.floor(q / nl) + .5) / nh, x = (q % nl + (Math.floor(q / nl) % 2) * .5) / nl;   /* rangs réguliers, mélangés pour l'allègement */
      const lam = (x - .5) * TAU * .998, phi = (y - .5) * PI * .97; v.set(Math.cos(phi) * Math.sin(lam), Math.sin(phi), Math.cos(phi) * Math.cos(lam)).applyMatrix4(M); v.toArray(a, i * 3);
      l.set([lam, phi], i * 2); m.set([Math.random(), Math.random(), Math.random(), 1], i * 4);
      const r = Math.random(); W3R.array[i * 4 + 2] = r < .42 ? 0 : r < .74 ? 1 : 2; W3R.array[i * 4 + 3] = Math.random() * TAU; }
    dg.setAttribute('position', new BufferAttribute(a, 3)); dg.setAttribute('aLP', new BufferAttribute(l, 2)); dg.setAttribute('aM', new BufferAttribute(m, 4)); dg.setAttribute('aW12', W12); dg.setAttribute('aW3R', W3R); }
  const dust = add(new Points(dg, mat(S.DUST_V, S.DUST_F, D)), 5, G);

  /* le mot plein, posé sur la poussière quand elle est en place : bords parfaitement nets */
  const WM = [0, 1, 2].map(() => { const m = add(new Mesh(new PlaneGeometry(1, 1), mat('varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }', 'varying vec2 v; uniform sampler2D uT; uniform float uA; void main(){ float a = texture2D(uT, v).a; gl_FragColor = vec4(mix(vec3(.004, .137, .376), vec3(.03, .22, .58), v.x), a*uA); }', { uT: u(null), uA: u(0) }, { depthTest: false })), 5.5); m.visible = false; return m; });
  /* la réalisation : un écran en relief à l'intérieur du globe */
  const SW = 1, SH = .561, YAWS = [0, 125, 190, 315, 360].map(a => a * PI / 180), YAW = k => { const i = Math.min(3, Math.floor(k)); return lerp(YAWS[i], YAWS[i + 1], k - i); }, ALT = y => Math.sin(y * 2) * .10, STOP = [5.62, 6.32, 6.98, 7.64];
  const shows = ['realisation-sentinelle', 'demo-artisan', 'demo-plombier', 'demo-restaurant'].map((file, kk) => {
    const hold = new Group(), show = new Group(); hold.add(show); scene.add(hold); const uShow = u(0), uTex = u(null), uOf = u(0), uWin = u(1); const s = new Shape(), w = SW / 2 + .012, h = SH / 2 + .012, r = .03; s.moveTo(-w + r, -h); s.lineTo(w - r, -h); s.quadraticCurveTo(w, -h, w, -h + r); s.lineTo(w, h - r); s.quadraticCurveTo(w, h, w - r, h); s.lineTo(-w + r, h); s.quadraticCurveTo(-w, h, -w, h - r); s.lineTo(-w, -h + r); s.quadraticCurveTo(-w, -h, -w + r, -h);
    const g = new ExtrudeGeometry(s, { depth: .02, bevelEnabled: true, bevelThickness: .006, bevelSize: .006, bevelSegments: 4, curveSegments: 14 }); g.translate(0, 0, -.027);
    add(new Mesh(new PlaneGeometry(1.7, 1.25), mat('varying vec2 v; void main(){ v = uv*2. - 1.; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }', 'varying vec2 v; uniform float uShow; void main(){ vec2 d = max(abs(v) - vec2(.42, .32), 0.); gl_FragColor = vec4(.0, .16, .5, .42*uShow*pow(max(0., 1. - length(d)*1.85), 2.2)); }', { uShow })), 8, show).position.set(.03, -.075, -.1);
    add(new Mesh(g, mat('varying vec3 n, v; void main(){ n = normalize(normalMatrix*normal); vec4 m = modelViewMatrix*vec4(position,1.); v = -m.xyz; gl_Position = projectionMatrix*m; }',
      'varying vec3 n, v; uniform float uShow; void main(){ vec3 N = normalize(n); float l = max(dot(N, normalize(vec3(-.5, .8, .5))), 0.), f = pow(1. - max(dot(N, normalize(v)), 0.), 3.); vec3 c = mix(vec3(.03, .1, .27), vec3(.3, .56, .95), l*l) + f*vec3(.5, .7, .9); gl_FragColor = vec4(c, uShow); }', { uShow }, { depthWrite: true })), 9, show);
    add(new Mesh(new PlaneGeometry(SW, SH), mat('varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }', `
      varying vec2 v; uniform sampler2D uTex; uniform float uShow, uOf, uWin; uniform vec2 uLight;
      void main(){ vec2 p = (v - .5)*vec2(1., .561), d = abs(p) - vec2(.5, .2805) + .022; float r = length(max(d, 0.)) - .022, a = 1. - smoothstep(-.001, .001, r); if (a < .01) discard;
        vec3 c = texture2D(uTex, vec2(v.x, 1. - uOf - (1. - v.y)*uWin)).rgb; float s = p.x + p.y*.6 - uLight.x*.35 - .12; c += vec3(.55, .75, 1.)*(.10*(1. - smoothstep(.0, .13, abs(s))) + .05*(1. - smoothstep(0., .03, abs(s - .2)))); gl_FragColor = vec4(c, a*uShow); }`, { uTex, uShow, uOf, uWin })), 10, show).position.z = .002;
    /* reflet au sol */
    add(new Mesh(new PlaneGeometry(SW, SH), mat('varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }', 'varying vec2 v; uniform sampler2D uTex; uniform float uShow, uOf, uWin; void main(){ float a = pow(max(0., v.y - .35)/.65, 2.)*.30*smoothstep(0., .03, v.x)*smoothstep(1., .97, v.x); gl_FragColor = vec4(mix(texture2D(uTex, vec2(v.x, 1. - uOf - v.y*uWin)).rgb, vec3(.62, .80, 1.), .35), a*uShow); }', { uTex, uShow, uOf, uWin })), 8.5, show).position.set(0, -SH - .055, -.01);
    return { file, hold, show, uShow, uTex, uOf, uWin, t: 0 }; });
  const loadShots = () => { if (!STATIC) shows.forEach(s => new TextureLoader().load(BASE + s.file + '.webp', t => { t.minFilter = LinearFilter; t.generateMipmaps = false; t.anisotropy = 8; t.colorSpace = ''; s.uTex.value = t; s.uWin.value = Math.min(1, SH * t.image.width / t.image.height); })); };

  /* ---------- Rythme : combien d'écrans de défilement pour chaque passage ----------
     Les textes et les réalisations prennent leur temps, les passages sans texte sont courts. */
  const SEG = [[.5, .55], [1, .3], [1.85, 1], [2.7, 1], [3.2, .95], [3.9, 1.15], [4.42, .6], [5.15, 1.15], [5.4, .3], [5.9, .95], [6.12, .35], [6.6, .85], [6.78, .3], [7.26, .85], [7.44, .3], [7.92, .85], [8.22, .8], [8.7, .5], [9.1, .45]], STOT = SEG.reduce((a, s) => a + s[1], 0);
  const toC = s => { let a = 0, p = 0; for (const [b, n] of SEG) { if (s <= n) return a + (b - a) * s / n; s -= n; a = b; p += n; } return CEND; };
  const toS = v => { let a = 0, p = 0; for (const [b, n] of SEG) { if (v <= b) return p + (v - a) / (b - a) * n; a = b; p += n; } return p; };

  /* ---------- Caméra ---------- */
  const KEYS = [
    [0, [0, .5, 6.4], [0, .1, 0], 1], [.45, [0, .42, 6.0], [0, 0, 0], .98], [1.05, [.1, .1, 3.9], [0, -.55, -2], .8], [1.75, [.35, -.2, 1.3], [0, -.55, -5], .74], [2.4, [-.9, .7, 6.6], [-.6, 0, 0], .95], [3.0, [0, 0, 7], [0, 0, 0], 1],
    [3.55, [4.3, 1.7, 4.6], [0, 0, 0], 1], [3.98, [1.95, .55, 1.75], [0, 0, 0], .84], [4.42, [0, 0, .05], [0, 0, -1], .62], [5.12, [0, 0, .05], [0, 0, -1], .62], [5.42, [0, 0, .4], [0, 0, -1], .62], [8.08, [0, 0, .4], [0, 0, -1], .62], [8.52, [0, 0, 7], [0, 0, 0], 1], [9.1, [0, 0, 7], [0, 0, 0], 1]];
  const same = (a, b) => a[0] === b[0] && a[1] === b[1] && a[2] === b[2]; let TAN;
  const tangents = () => { TAN = KEYS.map((k, i) => [1, 2].map(f => { const p = KEYS[i - 1], n = KEYS[i + 1]; if (!p || !n || same(p[f], k[f]) || same(n[f], k[f]) || k[0] === 8.52 || k[0] === 8.08) return [0, 0, 0]; return [0, 1, 2].map(j => (n[f][j] - p[f][j]) / (n[0] - p[0])); })); };
  const herm = (i, t, f) => { const a = KEYS[i], b = KEYS[i + 1], h = b[0] - a[0], A = TAN[i][f - 1], B = TAN[i + 1][f - 1], t2 = t * t, t3 = t2 * t; return [0, 1, 2].map(k => (2 * t3 - 3 * t2 + 1) * a[f][k] + (t3 - 2 * t2 + t) * A[k] * h + (3 * t2 - 2 * t3) * b[f][k] + (t3 - t2) * B[k] * h); };
  const tg = new Vector3(), rt = new Vector3(), up = new Vector3(), fw = new Vector3();
  let FLk = 1, yaw = 0;
  function camera(c, mx, my, par) {
    let i = 0; while (i < KEYS.length - 2 && c > KEYS[i + 1][0]) i++;
    const t = clamp((c - KEYS[i][0]) / (KEYS[i + 1][0] - KEYS[i][0]), 0, 1); cam.position.fromArray(herm(i, t, 1)); tg.fromArray(herm(i, t, 2)); 
    /* à l'intérieur : un tour complet, une réalisation à chaque quart, avec un léger changement d'altitude */
    yaw = c < 5.86 || c > 8.08 ? 0 : YAW(smooth(5.86, 6.16, c) + smooth(6.52, 6.82, c) + smooth(7.18, 7.48, c) + smooth(7.84, 8.08, c));
    if (yaw) { const yy = ALT(yaw); cam.position.applyAxisAngle(up.set(0, 1, 0), -yaw); tg.applyAxisAngle(up, -yaw); cam.position.y += yy; tg.y -= yy * 1.5; }
    FLk = lerp(KEYS[i][3], KEYS[i + 1][3], t * t * (3 - 2 * t));
    fw.subVectors(tg, cam.position).normalize(); rt.crossVectors(fw, up.set(0, 1, 0)).normalize(); up.crossVectors(rt, fw);
    const far = smooth(2.5, 4.5, cam.position.length()) * par; cam.position.addScaledVector(rt, mx * .22 * far).addScaledVector(up, -my * .13 * far);
    fw.addScaledVector(rt, mx * .03 * par).addScaledVector(up, -my * .02 * par); tg.copy(cam.position).add(fw); cam.up.set(0, 1, 0); cam.lookAt(tg);
    cam.fov = 2 * Math.atan(H / (2 * FL * FLk)) * 180 / PI; cam.aspect = W / H; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  }

  /* ---------- Mesures ---------- */
  const track = document.querySelector('.track'), slot = document.querySelector('.o-slot'); let slotP = [0, 0], slotS = .3, slotDirty = true;
  function measure() {
    W = Math.max(2, cv.clientWidth); H = Math.max(2, cv.clientHeight); FL = Math.min(H, W * 1.45) / (2 * Math.tan(PI / 12)); setDpr(dprMax);
    const por = H > W, off = STATIC ? [0, 0, 0] : por ? [0, -.95, 0] : [-1.45, 0, 0]; KEYS[5][2] = off; KEYS[6][2] = STATIC ? [0, 0, 0] : por ? [0, -1.0, 0] : [-1.03, 0, .96]; tangents();
    U.uS.value.set(por ? .62 : 1.02, por ? 1.15 : 1.0); layout();
    if (!STATIC) track.style.height = Math.round(H * (1 + STOT)) + 'px';
    words(); slotDirty = true;
  }
  function setDpr(v) { dpr = v; renderer.setPixelRatio(v); renderer.setSize(W, H, false); U.uDpr.value = v; U.uRes.value.set(W * v / 2, H * v / 2); U.uAspect.value = W / H; }
  function measureSlot() { const r = slot.getBoundingClientRect(), q = cv.getBoundingClientRect(); if (!r.width) return; slotP = [(r.left - q.left + r.width / 2 - W / 2) * 7 / FL, -(r.top - q.top + r.height / 2 - H / 2) * 7 / FL]; slotS = r.height / 2 * 1.04 * 7 / FL; slotDirty = false; }

  /* place des écrans dans le globe : l'écart entre deux sites dépend de la forme de la fenêtre, ils ne se touchent jamais */
  const LAY = { w: 1, off: 0, hw: 1, hh: 1 };
  function layout() {
    const por = H > W, d = .92, hw = W / 2 / (FL * .62) * d, hh = H / 2 / (FL * .62) * d, w = por ? hw * 1.72 : Math.min(hw * .98, hh * 2.1), off = por ? 0 : Math.min(hw, hh * 1.95) * .36, r = .56, h = w / 2 + .02;
    Object.assign(LAY, { w, off, hw, hh }); const edge = Math.atan2(off + h * Math.cos(r), Math.max(.12, .52 - h * Math.sin(r))) * 180 / PI, D = clamp(2 * edge + 6, 120, 150), rest = 360 - 2 * D;
    (DEBUG && window.__old ? [0, 125, 190, 315, 360] : [0, D, D + rest * .6, 2 * D + rest * .6, 360]).forEach((a, i) => { YAWS[i] = a * PI / 180; }); shows.forEach((s, i) => { s.hold.rotation.y = -YAWS[i]; });
  }

  /* mots écrits par la poussière */
  const TXT = (document.body.dataset.words || 'sur mesure|sans abonnement|à Lyon').split('|'), sizes = [.001, .001, .001]; let named = '';
  const cut = (t, max) => { if (t.length <= max || !t.includes(' ')) return [t]; const m = t.length / 2, sp = [...t.matchAll(/ /g)].map(x => x.index).sort((a, b) => Math.abs(a - m) - Math.abs(b - m))[0]; return [t.slice(0, sp), t.slice(sp + 1)]; };
  function words(only) {
    const por = H > W, zw = .85, fl = FL * .62, oc = document.createElement('canvas'), sc = Math.min(2, 1600 / W), ow = Math.round(W * sc), oh = Math.round(H * sc); oc.width = ow; oc.height = oh;
    const o = oc.getContext('2d', { willReadFrequently: true });
    [TXT[0], TXT[1], named || TXT[2]].forEach((t, w) => { if (only !== undefined && w !== only) return;
      const L = cut(t, por ? 11 : 20); o.clearRect(0, 0, ow, oh); let fs = 200; o.font = `italic 400 ${fs}px "Instrument Serif", Georgia, serif`; const mw = Math.max(...L.map(l => o.measureText(l).width));
      fs = Math.min(fs * ow * (por ? .86 : .78) / mw, oh * (por ? .24 : .44)); o.font = `italic 400 ${fs}px "Instrument Serif", Georgia, serif`; o.textAlign = 'center'; o.textBaseline = 'middle';
      try { o.letterSpacing = (-fs * .015) + 'px'; } catch (e) { /* ancien navigateur */ }
      L.forEach((l, k) => o.fillText(l, ow / 2, oh / 2 + (k - (L.length - 1) / 2) * fs * .86));
      const k2 = document.createElement('canvas'); k2.width = ow; k2.height = oh; k2.getContext('2d').drawImage(oc, 0, 0); const q2 = WM[w].material.uniforms.uT; if (q2.value) q2.value.dispose(); q2.value = new CanvasTexture(k2); q2.value.generateMipmaps = false; q2.value.minFilter = LinearFilter; q2.value.premultiplyAlpha = false;
      const d = o.getImageData(0, 0, ow, oh).data, pts = []; for (let i = 0, n = ow * oh; i < n; i++) if (d[i * 4 + 3] > 140) pts.push(i);
      sizes[w] = clamp(Math.sqrt(pts.length / sc / sc / ND) * .84, .7, 1.7) * zw / fl; const T = w < 2 ? W12 : W3R, of = w === 1 ? 2 : 0, st = pts.length / ND, sh = (i) => (i * 7919 + w * 131) % ND;
      for (let i = 0; i < ND; i++) { const q = pts[Math.min(pts.length - 1, ((sh(i) + Math.random()) * st) | 0)] || 0; T.array[i * 4 + of] = ((q % ow) + Math.random() - ow / 2) / sc * zw / fl; T.array[i * 4 + of + 1] = -(((q / ow) | 0) + Math.random() - oh / 2) / sc * zw / fl; }
    });
    WM.forEach(m => { m.scale.set(W * zw / fl, H * zw / fl, 1); m.position.set(0, 0, .05 - zw); });
    W12.needsUpdate = W3R.needsUpdate = true; D.uWZ.value = .05 - zw;
  }

  /* ---------- État et textes ---------- */
  let wdone = false, vel = 0, spin2 = 0, dark = false, c = 0, cT = 0, ay = AY0, boost = 0, satA = 2.25, time = 0, intro = STATIC ? 1 : 0, flash = 0, formedB = false, mx = 0, my = 0, tmx = 0, tmy = 0, push = 0, tpush = 0, HI = -1;
  const panels = $$('.panel[data-in]').map(el => ({ el, a: +el.dataset.in, b: +el.dataset.out, f: +el.dataset.f || .14, box: el.querySelector('.box'), v: -1 }));
  const tags = $$('.tag'), lead = $$('.leads line'), leadD = $$('.leads circle');
  tags.forEach((el, k) => { const on = () => { HI = k; }, off = () => { if (HI === k) HI = -1; }; el.addEventListener('pointerenter', on); el.addEventListener('pointerleave', off); el.addEventListener('focus', on); el.addEventListener('blur', off); });
  const letters = $$('.mark .l'), finals = $$('.final-txt, .final-cta, .foot'), opSat = document.querySelector('.op-sat'), opW = document.querySelector('.orbit-prog'), leads = document.querySelector('.leads');
  const SPOT = [[.52, .13, 1], [.45, .5, -1], [.37, .74, -1]], anch = [{}, {}, {}]; let hooked = null;
  const MAP = [1, 0, 2];   /* chaque formule va vers l'orbite la plus proche, sans croiser les traits */
  const DK = [[2.92, 3.3, 0, 1], [4.26, 4.52, 1, 2], [4.62, 4.74, 2, 3], [4.85, 4.98, 3, 4], [5.1, 5.3, 4, 5], [8.08, 8.46, 5, 1]];
  const v3 = new Vector3(), rot4 = new Matrix4(), T4 = new Matrix4();

  /* le visiteur donne le nom de son entreprise : la poussière l'écrit, puis il revient dans le globe et à la fin */
  let nk = 0; const nf = document.getElementById('nf');
  if (nf) nf.addEventListener('submit', e => {
    e.preventDefault(); const t = nf.nom.value.replace(/\s+/g, ' ').trim().slice(0, 32); named = t; words(2); nk = Math.min(nk, .35);
    document.querySelectorAll('[data-you]').forEach(el => { if (el.dataset.def === undefined) el.dataset.def = el.textContent; el.textContent = t || el.dataset.def; });
    nf.classList.toggle('done', !!t); nf.nom.blur();
  });

  function frame(dt) {
    const k = clamp(dt / 16.667, .25, 3); time += dt / 1000; if (STATIC) c = cT = 3.45; if (intro < 1) intro = Math.min(1, intro + dt / 2900 * (c > .05 ? 3 : 1));
    c += (cT - c) * (1 - Math.exp(-dt / 150)); if (Math.abs(cT - c) < .0003) c = cT;
    const sm = 1 - Math.pow(.93, k); mx += (tmx - mx) * sm; my += (tmy - my) * sm; push += (tpush - push) * sm;
    const formed = smooth(2.74, 2.98, c); if (formed > .5 && !formedB) { boost = 2.6; flash = STATIC ? 0 : 1; } formedB = formed > .5; boost *= Math.pow(.96, k); flash *= Math.pow(.95, k);
    if (c > 1.9) ay += (.0022 + boost * .02) * k; satA += (.011 + boost * .03) * k;
    /* plus on défile vite, plus le globe et les orbites s'emballent */
    vel += (Math.min(1, Math.abs(cT - c) * 2.2) - vel) * (1 - Math.pow(.9, k)); if (c > 1.9) ay += vel * .045 * k; satA += vel * .05 * k; spin2 += dt / 1000 * (1 + vel * 16); D.uSpin.value = spin2;

    camera(c, STATIC ? 0 : mx, STATIC ? 0 : my, 1 - smooth(8.3, 8.6, c));
    /* toile */
    const fl = 1 - smooth(1.72, 2.6, c), sk = smooth(.2, 1.1, c), por = H > W;
    U.uTime.value = time; U.uIntro.value = intro; U.uCurl.value = clamp((c - 1.95) / .85, 0, 1); U.uTh.value = -lerp(por ? .95 : 1.02, 1.42, sk) * fl; U.uG.value = 1 + lerp(1.1, 1.55, sk) * fl;
    U.uOff.value.set(0, lerp(por ? .55 : .42, -1.05, sk) * fl, lerp(-.6, -1.4, sk) * fl); U.uAmp.value = lerp(.3, .17, sk) * (.35 + .65 * fl);
    U.uDelta.value = wrapPi(ay - AY0); rot4.copy(A4).multiply(T4.makeRotationY(ay)); U.uRot.value.setFromMatrix4(rot4);
    U.uFL.value = FL * FLk * dpr; U.uMask.value = STATIC ? 0 : 1 - smooth(.35, .8, c); U.uMouse.value.set(mx, -my); U.uLight.value.set(mx, my);
    const camD = cam.position.length(), inside = 1 - smooth(1.0, 1.25, camD); U.uInside.value = inside; U.uRev.value = STATIC ? 1 : smooth(2.72, 3.02, c); U.uFlash.value = flash;
    U.uPush.value = push * (c < 1.9 ? 1 : c > 4.25 && c < 5.2 ? .45 : 0); const pu = U.uPulse.value; if (pu.w > .001) { pu.z += dt / 1000 * 1.5; pu.w *= Math.pow(.965, k); }
    U.uFocus.value = c < 2.6 ? lerp(5.6, 2.6, sk) : c > 4.25 && c < 5.3 ? .85 : c >= 5.3 && c < 8.1 ? .95 : camD; U.uAper.value = (c < 3 ? 1.5 * fl : 0) + .10 * smooth(4.3, 4.45, c) * (1 - smooth(8.08, 8.2, c));

    /* globe à sa place dans le O */
    const gT = eIO3(clamp((c - 8.54) / .4, 0, 1)); if (slotDirty && gT > 0) measureSlot(); const gs = lerp(1, slotS, gT); G.position.set(slotP[0] * gT, slotP[1] * gT, 0); G.scale.setScalar(gs); G.updateMatrixWorld(); U.uSc.value = gs;
    const cs = camD - 1; uPortal.value = c > 3.9 && c < 8.52 && cs < 1.3 ? Math.max(0, cs) + .62 * Math.pow(clamp((1.3 - cs) / 1.2, 0, 1), 1.3) : 0; globe.visible = c > 2.7 || STATIC;
    halo.visible = formed > 0 && inside < 1; halo.material.uniforms.uA.value = (STATIC ? .3 : .34 * formed) * (1 - inside) * (1 + 1.3 * flash);
    threads.material.uniforms.uLineA.value = lerp(1, lerp(.42, .24, smooth(5.2, 5.4, c)), inside); nodes.material.uniforms.uNodeA.value = lerp(1, lerp(.5, .26, smooth(5.2, 5.4, c)), inside);

    /* anneaux et satellite */
    const spin = ay * .35;
    rings.forEach((r, i) => { const m = RM4[i].makeRotationZ(-TILT[i][1]).multiply(T4.makeRotationX(-TILT[i][0])).multiply(T4.makeRotationY(spin * (i % 2 ? -1 : 1))); RM[i].setFromMatrix4(m); r.matrix.copy(m); r.matrixWorldNeedsUpdate = true;
      const q = r.material.uniforms; q.uProg.value = STATIC ? 1 : eIO3(clamp((c - (2.98 + i * .09)) / .4, 0, 1)); r.visible = q.uProg.value > 0; r.h += ((HI >= 0 && i === MAP[HI] ? 1 : 0) - r.h) * .12 * k; q.uH.value = r.h; q.uGrow.value = r.h * .009 + (gs < .9 ? (1 - gs) * .004 : 0); q.uSat.value = 1 - (satA / TAU) % 1; });
    v3.set(Math.cos(satA) * RR[0], 0, Math.sin(satA) * RR[0]).applyMatrix3(RM[0]); guide(gs);

    /* poussière */
    nk = clamp(nk + dt / 1300 * (named && c < .16 && intro >= 1 ? 1 : -1.6), 0, 1); if (c > .9) nk = 0;
    if (nk > 0) { const q = 5, s = .62 * q / (.85 * FLk) * (por ? 1 : .84); cam.getWorldDirection(fw); rt.crossVectors(fw, up.set(0, 1, 0)).normalize(); up.crossVectors(rt, fw); D.uHX.value.copy(rt).multiplyScalar(s); D.uHY.value.copy(up).multiplyScalar(s); D.uHS.value = s; D.uHP.value.copy(cam.position).addScaledVector(fw, q).addScaledVector(up, H * (por ? .2 : .2) * q / (FL * FLk)); U.uMask.value *= 1 - nk; }
    uCA.value = STATIC ? 0 : smooth(.55, .95, intro) * (1 - smooth(2.78, 3.0, c)) * (1 - .82 * nk); clothM.visible = uCA.value > .003; threads.material.uniforms.uLineA.value *= 1 - .8 * nk; nodes.material.uniforms.uNodeA.value *= 1 - .85 * nk;
    let a = 0, b = 0, m = 0; for (const s of DK) if (c >= s[0]) { if (c < s[1]) { a = s[2]; b = s[3]; m = (c - s[0]) / (s[1] - s[0]); } else { a = s[3]; b = a; m = 0; } } if (STATIC) { a = 1; m = 0; }
    if (c < 1 && nk > 0) { a = 0; b = 6; m = nk; }
    D.uFrom.value = a; D.uTo.value = b; D.uMix.value = m; D.uRingA.value = lerp(1, .3, gT);

    let solid = 0; WM.forEach((w, i) => { const s = smooth(DK[i + 1][1] - .03, DK[i + 1][1] + .015, c) * (1 - smooth(DK[i + 2][0] - .005, DK[i + 2][0] + .03, c)); w.visible = s > .004; w.material.uniforms.uA.value = s; solid = Math.max(solid, s); }); D.uSizeW.value = sizes[c < 1 ? 2 : clamp(Math.max(a, b) - 2, 0, 2)]; D.uSolid.value = smooth(.35, 1, solid);

    /* réalisation */
    shows.forEach((s, i) => { const t0 = i ? STOP[i] - (i === 2 ? .44 : .6) : 5.18, out = i === 3 ? (c < 8.07 ? 1 : 0) : 1 - smooth(STOP[i] + .5, STOP[i] + .56, c), sh = smooth(t0, t0 + .08, c) * out, show = s.show; show.visible = sh > .002 && !!s.uTex.value; s.uShow.value = sh; if (!show.visible) { s.t = 0; return; }
      /* la page défile dans l'écran */
      if (Math.abs(c - STOP[i]) < .34) s.t += dt / 1000; { const D1 = 1.1, D2 = 7, q = Math.max(0, s.t - D1) % (2 * D2 + 2.4), r = q < D2 ? q / D2 : q < D2 + 1.2 ? 1 : q < 2 * D2 + 1.2 ? 1 - (q - D2 - 1.2) / D2 : 0; s.uOf.value = (1 - s.uWin.value) * (r < .5 ? 2 * r * r : 1 - 2 * (1 - r) * (1 - r)); } const sd = i % 2 ? -1 : 1, yo = -1.3 * ALT(YAWS[i]); const z = -.52, { w, off: ox, hw, hh } = LAY, e = eOut3(clamp((c - t0) / (i ? .42 : .34), 0, 1)), dr = clamp(c - STOP[i], -.6, .6);
      show.scale.setScalar(w); /* le dernier écran glisse hors de la vue avant la sortie du globe */
      const off = i === 3 ? smooth(7.88, 8.06, c) * hw * .75 : i === 1 ? smooth(6.54, 6.78, c) * hw * 1.1 : 0; show.position.set(sd * ox - off, yo + (por ? hh * .2 : 0) - (1 - e) * .5, z - (1 - e) * .3); show.rotation.set(.04 + my * .07 + (1 - e) * .9, sd * (por ? -.16 : -.36) + mx * .12 - dr * .22 + sd * (1 - e) * -.7, .012 * sd); });

    if (DEBUG && window.__dry) scene.updateMatrixWorld(); else renderer.render(scene, cam); if (!STATIC) dom(gs);
  }

  /* le satellite orange : posé sur la toile, puis en orbite, puis autour de la vue, enfin sur le bouton */
  const g1 = new Vector3(), g2 = new Vector3(), ctaBtn = document.querySelector('.final-cta .btn');
  function guide(gs) {
    const cloth = () => { const th = U.uTh.value, sk = smooth(.2, 1.3, c), s = U.uS.value, x = lerp(.62, .25, sk) * s.x * (H > W ? .5 : 1) + Math.sin(time * .35) * .35, y = lerp(-.05, .75, sk) * s.y + Math.sin(time * .23) * .18;
      const h = Math.sin(x * 1.35 + time * .45) * Math.cos(y * 1.25 + time * .32) + .5 * Math.sin(x * 2.4 - time * .38 + y * 1.9) + .22 * Math.sin(x * 4.6 + y * 3.4 + time * .7), z = (U.uAmp.value * h + .03) * U.uG.value, X = x * U.uG.value, Y = y * U.uG.value;
      return g1.set(X, Y * Math.cos(th) - z * Math.sin(th), Y * Math.sin(th) + z * Math.cos(th) + 1).add(U.uOff.value); };
    const ring = () => G.localToWorld(g2.copy(v3)), view = o => { cam.getWorldDirection(fw); rt.crossVectors(fw, up.set(0, 1, 0)).normalize(); up.crossVectors(rt, fw); const q = .8 / (FL * .62), a = time * .55 + c * 1.6; return o.copy(cam.position).addScaledVector(fw, .8).addScaledVector(rt, Math.cos(a) * W * .44 * q).addScaledVector(up, (.32 + Math.sin(a * 2) * .05) * H * q); };
    let p, z = .2; const t1 = eIO3(clamp((c - 1.85) / .85, 0, 1)), t2 = eIO3(clamp((c - 4.0) / .4, 0, 1)), t3 = eIO3(clamp((c - 8.08) / .4, 0, 1)), t4 = eIO3(clamp((c - 8.86) / .2, 0, 1)), zi = .062;
    if (STATIC) { p = ring(); z = .2; }
    else if (t1 < 1) { p = ring(); const q = cloth(); p.lerpVectors(q, p.clone(), t1); z = .2; }
    else if (t2 <= 0 || t3 >= 1) { p = ring(); z = .2 * Math.max(gs, .4); if (t4 > 0 && ctaBtn) { const r = ctaBtn.getBoundingClientRect(); g1.set((r.left + 26 - W / 2) * 7 / FL, -(r.top + r.height / 2 - H / 2) * 7 / FL, .3); p.lerp(g1, t4); } }
    else { const o = view(g1.clone()); p = ring(); if (t3 > 0) { p.lerp(o, 1 - t3); z = lerp(zi, .2, t3); } else { p.lerp(o, t2); z = lerp(.2, zi, t2); } }
    satG.attributes.position.setXYZ(0, p.x, p.y, p.z); satG.attributes.position.needsUpdate = true; uSz.value = z; uSatA.value = STATIC ? 1 : smooth(.7, .95, intro) * (1 - smooth(.8, 1, t4));
    rings[0].material.uniforms.uHasSat.value = STATIC ? 1 : smooth(.9, 1, t1) * (1 - t2 + t3) * (1 - smooth(0, .3, t4)); de.classList.toggle('lit', t4 > .85);
  }

  /* titre d'ouverture : mot par mot */
  const split = h1 => { const wds = []; [...h1.childNodes].forEach(n => { const box = n.nodeType === 3 ? n : n.firstChild; const f = document.createDocumentFragment(); box.textContent.split(/(\s+)/).forEach(w => { if (!w.trim()) { f.append(w); return; } const s = document.createElement('span'), i = document.createElement('span'); s.className = 'wd'; i.textContent = w; s.append(i); f.append(s); wds.push(i); }); box.replaceWith(f); }); return wds; };
  const wds = STATIC ? [] : split(document.querySelector('h1')); if (!STATIC) panels.forEach(p => { const t = p.a < 0 ? null : p.el.querySelector('.say, h2:not(.final-title)'); p.w = t ? split(t) : []; });
  const ringsP = panels.find(p => p.el.classList.contains('p-rings')), nav = $$('.menu [data-c]');
  const pr = new Vector3(), set = (el, a) => { for (const n in a) el.setAttribute(n, a[n]); };
  function dom() {
    for (const p of panels) { let v = smooth(p.a, p.a + p.f, c) * (1 - smooth(p.b - p.f, p.b, c)); if (p.a < 0) v = (1 - smooth(p.b - .2, p.b, c)) * smooth(.42, .5, intro); if (Math.abs(v - p.v) < .002) continue; p.v = v; p.el.style.opacity = v.toFixed(3); p.el.style.visibility = v > .01 ? 'visible' : 'hidden'; if (p.box) p.box.style.transform = `translateY(${((1 - v) * 14).toFixed(1)}px)`; const n = p.w.length, up2 = c > (p.a + p.b) / 2 ? -1 : 1; for (let i = 0; i < n; i++) p.w[i].style.transform = `translateY(${(up2 * (1 - eOut3(clamp(v * (1 + n * .09) - i * .09, 0, 1))) * 112).toFixed(1)}%)`; }
    for (const a of nav) { const on = c >= +a.dataset.a && c < +a.dataset.b; if (a.on !== on) { a.on = on; on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); } }
    if (intro < 1 || !wdone) { wds.forEach((w, i) => { w.style.transform = `translateY(${((1 - eOut3(clamp((intro - .45 - i * .06) / .28, 0, 1))) * 115).toFixed(1)}%)`; }); wdone = intro >= 1; }
    for (const l of letters) { const d = +l.style.getPropertyValue('--d'); l.style.setProperty('--lp', eOut3(smooth(8.62 + d * .03, 8.8 + d * .03, c)).toFixed(3)); }
    const fo = smooth(8.76, 8.9, c).toFixed(3); for (const f of finals) f.style.setProperty('--fo', fo);
    opSat.style.transform = `rotate(${(c / CEND * 360).toFixed(1)}deg)`; opW.style.opacity = (smooth(.45, .7, c) * (1 - smooth(8.5, 8.65, c))).toFixed(3);
    const dk = (c > 3.93 && c < 4.1) || (c > 8.2 && c < 8.28); if (dk !== dark) { dark = dk; de.classList.toggle('on-dark', dk); }
    /* traits entre chaque formule et son orbite */
    const wide = W > 1100 && W > H * 1.2; if (wide !== hooked) { hooked = wide; de.classList.toggle('hooked', wide); if (!wide) tags.forEach(t => { t.parentNode.style.transform = ''; }); }
    const vr = wide ? ringsP.v : 0; leads.style.opacity = Math.max(0, vr).toFixed(3); if (vr < .02) return;
    pr.set(0, 0, 0).project(cam); const gx = (pr.x + 1) * W / 2, gy = (1 - pr.y) * H / 2, dc = cam.position.length(), rp = FL * FLk / Math.sqrt(dc * dc - 1);
    /* chaque étiquette est accrochée à un point de son anneau : elle suit la caméra et grandit avec la proximité */
    for (let i = 0; i < 3; i++) { const o = MAP[i], [ax, ay2, side] = SPOT[i], tx = ax * W, ty = ay2 * H; let bd = 1e12, bx = 0, by = 0, bz = 5;
      for (let j = 0; j < 240; j++) { const t = j / 240 * TAU; v3.set(Math.cos(t) * RR[o], 0, Math.sin(t) * RR[o]).applyMatrix3(RM[o]); const dz = v3.distanceTo(cam.position), hid = dz > dc; pr.copy(v3).project(cam); const x = (pr.x + 1) * W / 2, y = (1 - pr.y) * H / 2; if (pr.z > 1 || x < 8 || x > W - 8 || y < 118 || y > H - 40 || (hid && Math.hypot(x - gx, y - gy) < rp * 1.02)) continue; const d = (x - tx) ** 2 + (y - ty) ** 2; if (d < bd) { bd = d; bx = x; by = y; bz = dz; } }
      if (bd > 1e11) { bx = tx; by = ty; } const A = anch[i]; if (vr < .06 || !A.on) { A.x = bx; A.y = by; A.on = 1; } A.x += (bx - A.x) * .25; A.y += (by - A.y) * .25;
      const h = rings[o].h, sc = clamp(5.6 / bz, .9, 1.12) * lerp(.7, 1, vr), gap = 30, tw = tags[i].offsetWidth, X = side > 0 ? A.x + gap : Math.max(20, A.x - gap - tw * sc);
      tags[i].parentNode.style.transform = `translate(${X.toFixed(1)}px,${(A.y - 24 * sc).toFixed(1)}px) scale(${sc.toFixed(3)})`;
      set(lead[i], { x1: A.x, y1: A.y, x2: A.x + side * gap, y2: A.y }); lead[i].style.opacity = .7 + .3 * h; leadD[i].style.opacity = 1; set(leadD[i], { cx: A.x, cy: A.y, r: 4.5 + h * 2 }); }
  }

  /* ---------- Défilement, souris, qualité ---------- */
  const maxS = () => Math.max(1, de.scrollHeight - innerHeight), onScroll = () => { cT = toC(clamp(scrollY / maxS(), 0, 1) * STOT); };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; tmx = (e.clientX / innerWidth - .5) * 2; tmy = (e.clientY / innerHeight - .5) * 2; tpush = 1; }, { passive: true });
  document.addEventListener('pointerleave', () => { tpush = 0; });
  addEventListener('click', e => { if (e.target.closest('a, summary, details, form, button')) return; U.uPulse.value.set((e.clientX / innerWidth - .5) * 2, -(e.clientY / innerHeight - .5) * 2, 0, 1); });
  $$('.js-contact').forEach(a => a.addEventListener('click', e => { e.preventDefault(); if (STATIC) { document.getElementById('contact').scrollIntoView(); return; } scrollTo({ top: maxS(), behavior: 'smooth' }); const b = document.querySelector('.final-cta .btn'); if (b) setTimeout(() => b.focus({ preventScroll: true }), 1800); }));
  $$('.menu [data-c]').forEach(a => a.addEventListener('click', e => { if (STATIC) return; e.preventDefault(); scrollTo({ top: toS(+a.dataset.c) / STOT * maxS(), behavior: 'smooth' }); }));
  $$('.js-top').forEach(a => a.addEventListener('click', e => { e.preventDefault(); scrollTo({ top: 0, behavior: STATIC ? 'auto' : 'smooth' }); }));
  let rz = 0, lw = innerWidth, lh = innerHeight;
  addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if (MOBILE && document.activeElement && document.activeElement.id === 'nom') return; if (MOBILE && innerWidth === lw && Math.abs(innerHeight - lh) < 130) return; lw = innerWidth; lh = innerHeight; measure(); onScroll(); if (STATIC) frame(16); }, 140); });

  /* si l'appareil peine, la scène s'allège toute seule */
  let last = 0, acc = 0, cnt = 0, level = 0, lost = false;
  function quality(raw) { if (raw > 250) return; acc += raw; if (++cnt < 50) return; const ms = acc / cnt; acc = cnt = 0; if (ms > 24 && level < 3 && intro >= 1) { level++; setDpr([dprMax, Math.max(1, dprMax * .75), 1, .8][level]); if (level > 1) dg.setDrawRange(0, Math.round(ND * (level > 2 ? .4 : .65))); } }
  function loop(now) { if (lost) return; const raw = last ? now - last : 16; last = now; quality(raw); frame(Math.min(raw, 60)); requestAnimationFrame(loop); }
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); lost = true; });
  cv.addEventListener('webglcontextrestored', () => { lost = false; last = 0; requestAnimationFrame(loop); });
  function start() { loadShots(); measure(); onScroll(); c = cT; if (STATIC) { frame(16); return; } if (scrollY > 4) intro = 1;
    if (DEBUG && location.search === '?test') { window.__seek = (v, t, i) => { cT = c = v; time = t || 3; intro = i === undefined ? 1 : i; formedB = v > 2.86; flash = 0; frame(.001); }; window.__name = t => { nf.nom.value = t; nf.requestSubmit(); nk = 1; for (let i = 0; i < 2; i++) frame(.001); nk = 1; frame(.001); }; window.__quads = () => shows.filter(s => s.show.visible).map(s => ({ n: s.file, a: s.uShow.value, q: [[-.52, -.3], [.52, -.3], [.52, .3], [-.52, .3]].map(([x, y]) => { const p = new Vector3(x, y, 0).applyMatrix4(s.show.matrixWorld), d = p.clone().applyMatrix4(cam.matrixWorldInverse).z; p.project(cam); return [p.x, p.y, d]; }) })); window.__mouse = (x, y) => { mx = tmx = x; my = tmy = y; push = tpush = 1; }; return; }
    requestAnimationFrame(loop); }
  if (window.ResizeObserver) { const ro = new ResizeObserver(() => { slotDirty = true; }); ro.observe(document.querySelector('.final')); }   /* le globe reste dans le O si la mise en page bouge */
  scrollTo(0, 0); let go = false; const once = () => { if (!go) { go = true; start(); } };
  if (document.fonts && document.fonts.load) { Promise.all([document.fonts.load('700 100px Inter'), document.fonts.load('italic 400 100px "Instrument Serif"')]).then(once, once); setTimeout(once, 1500); } else once();
}
