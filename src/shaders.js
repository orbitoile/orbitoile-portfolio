/* Orbitoile, voyage dans le globe : shaders. Les couleurs sont écrites directement en sRGB. */
export const COMMON = /* glsl */`
  #define PI 3.14159265
  uniform float uTime, uCurl, uG, uTh, uAmp, uDelta, uFL, uDpr, uPush, uAspect, uFocus, uAper, uMask, uInside;
  uniform vec3 uOff, uAxis; uniform vec2 uS, uMouse; uniform mat3 uRot; uniform vec4 uPulse;
  float eio(float t){ return t < .5 ? 4.*t*t*t : 1. - pow(-2.*t + 2., 3.)/2.; }
  vec3 rotA(vec3 v, vec3 k, float a){ float c = cos(a), s = sin(a); return v*c + cross(k, v)*s + k*dot(k, v)*(1. - c); }
  /* un point du globe, de la toile ouverte (uCurl = 0) au globe fermé (uCurl = 1) */
  vec3 net(vec3 p, vec2 lp, out float e, out float h){
    float del = abs(lp.x)/PI; e = eio(clamp((uCurl - del*.3)/.7, 0., 1.)); h = 0.;
    vec3 g = uRot*p; if (e > .9995) return g;
    float su = lp.x*mix(uS.x, 1., e), sv = lp.y*mix(uS.y, 1., e); vec3 q;
    if (e < .002) q = vec3(su, sv, 1.);
    else { float rho = 1./e, a = su/rho, b = sv/rho; q = vec3(rho*cos(b)*sin(a), rho*sin(b), rho*cos(b)*cos(a) - rho + 1.); }
    h = sin(su*1.35 + uTime*.45)*cos(sv*1.25 + uTime*.32) + .5*sin(su*2.4 - uTime*.38 + sv*1.9) + .22*sin(su*4.6 + sv*3.4 + uTime*.7);
    q.z += uAmp*(1. - e)*h;
    if (e > 0.) q = rotA(q, uAxis, uDelta*e*e*e*e);
    q.z -= 1.; q *= uG;
    float c = cos(uTh), s = sin(uTh);
    return vec3(q.x, q.y*c - q.z*s, q.y*s + q.z*c + 1.) + uOff;
  }
  /* la souris écarte la matière, un clic envoie une onde */
  vec4 push(vec4 clip){
    if (clip.w < .02) return clip;
    vec2 n = clip.xy/clip.w, d = (n - uMouse)*vec2(uAspect, 1.); float l = length(d) + 1e-4;
    float f = exp(-l*l*14.)*uPush*.11;
    vec2 d2 = (n - uPulse.xy)*vec2(uAspect, 1.); float l2 = length(d2) + 1e-4;
    float w = exp(-pow((l2 - uPulse.z)*7., 2.))*uPulse.w*.07;
    n += (d/l*f + d2/l2*w)/vec2(uAspect, 1.);
    clip.xy = n*clip.w; return clip;
  }
  float edgeFade(vec2 lp, float e){ return mix((1. - smoothstep(1.05, 1.5, abs(lp.y)))*(1. - smoothstep(2.4, 3.1, abs(lp.x))), 1., smoothstep(.3, .95, e)); }
  float textMask(vec4 clip){ vec2 n = clip.xy/max(clip.w, .02); return mix(1., smoothstep(-.34, .3, n.y - .1*step(1., uAspect)), uMask); }
`;

export const DUST_V = COMMON + /* glsl */`
  attribute vec2 aLP; attribute vec4 aM, aW12, aW3R;
  uniform vec3 uHP, uHX, uHY; uniform float uHS, uSpin, uSolid, uFrom, uTo, uMix, uIntro, uWZ, uSizeW, uSize, uRingA; uniform mat3 uRM[3]; uniform vec3 uRR;
  varying vec3 vC; varying float vA, vSoft;
  vec3 ringPos(){
    int i = int(aW3R.z + .5); float a = aW3R.w + uSpin*(i == 1 ? -.045 : .06), r = i == 0 ? uRR.x : i == 1 ? uRR.y : uRR.z;
    float k = aM.z - .5, j = aM.y - .5; r *= 1. + k*k*k*.9;
    vec3 p = vec3(cos(a)*r, j*j*j*.55, sin(a)*r);
    return i == 0 ? uRM[0]*p : i == 1 ? uRM[1]*p : uRM[2]*p;
  }
  vec3 ambient(){ float a = aM.y*6.2831 + uTime*.05, z = aM.z*2. - 1., r = sqrt(1. - z*z)*(.62 + .34*fract(aM.x*7.)); return vec3(cos(a)*r, z*.8, sin(a)*r); }
  void state(float s, out vec3 p, out float size, out float al, out vec3 col){
    if (s < .5) {
      /* un tissu fin : chaque point est sur un fil de chaîne ou de trame, plus sombre dans les creux */
      float e, h, h2, e2; p = net(position, aLP, e, h); float hx = sin(aLP.x*uS.x*1.35 + .5 + uTime*.45)*cos(aLP.y*uS.y*1.25 + uTime*.32) + .5*sin(aLP.x*uS.x*2.4 + .9 - uTime*.38 + aLP.y*uS.y*1.9);
      float sl = clamp((h - hx)*.75 + .5, 0., 1.);
      size = uSize*(.95 + .55*(1. - sl)); al = (.30 + .66*(1. - sl))*mix(1., .55, e)*edgeFade(aLP, e);
      col = mix(vec3(.02, .17, .58), vec3(.30, .64, 1.), sl); col = mix(col, vec3(.09, .42, .92), e);
    } else if (s < 1.5) { p = ringPos(); size = uSize*(.5 + .7*aM.y); al = (.25 + .6*aM.x)*uRingA; col = mix(vec3(.12, .45, .95), vec3(.4, .7, 1.), aM.z); }
    else if (s < 4.5) {
      vec2 w = s < 2.5 ? aW12.xy : s < 3.5 ? aW12.zw : aW3R.xy;
      p = vec3(w, uWZ + (aM.y - .5)*.012 + sin(uTime*1.3 + aM.z*30.)*.0015); size = uSizeW*(.85 + .5*aM.y); al = 1. - uSolid;
      col = mix(vec3(.004, .137, .376), vec3(.09, .38, .9), smoothstep(.45, 1., aM.z));
    } else if (s > 5.5) {   /* le nom du visiteur, écrit au-dessus de la toile */
      p = uHP + aW3R.x*uHX + aW3R.y*uHY + vec3(0., 0., (aM.y - .5)*.05 + sin(uTime*1.2 + aM.z*30.)*.006); size = uSizeW*uHS*(.85 + .5*aM.y); al = 1.;
      col = mix(vec3(.004, .137, .376), vec3(.09, .38, .9), smoothstep(.45, 1., aM.z));
    } else { p = ambient(); size = uSize*(.25 + .5*aM.y); al = step(.9, aM.x)*(.25 + .5*aM.y); col = vec3(.12, .47, .96); }
  }
  void main(){
    vec3 p0, p1, c0, c1; float s0, s1, a0, a1;
    state(uFrom, p0, s0, a0, c0); vec3 p = p0, col = c0; float size = s0, al = a0;
    if (uMix > 0.) {
      state(uTo, p1, s1, a1, c1);
      float u = eio(clamp((uMix - aM.y*.38)/.62, 0., 1.)), k = sin(u*PI);
      p = mix(p0, p1, u); size = mix(s0, s1, u); al = mix(a0, a1, u); col = mix(c0, c1, u);
      p += k*.13*vec3(sin(aM.z*40. + p.y*5.), cos(aM.x*50. + p.x*5.), sin(aM.y*60.));
    }
    /* ouverture : la poussière arrive du fond en spirale et se tisse */
    if (uIntro < 1.) {
      float u = clamp((uIntro - aM.z*.45)/.55, 0., 1.), v = 1. - pow(1. - u, 4.), an = aM.x*6.2831 + (1. - v)*4., r = 1.2 + aM.y*7.;
      p = mix(vec3(cos(an)*r, sin(an)*r*.6, -26. + aM.z*30.), p, v); al *= smoothstep(0., .25, u);
    }
    vec4 mv = modelViewMatrix*vec4(p, 1.); float z = -mv.z;
    gl_Position = push(projectionMatrix*mv);
    float px = size*uFL/max(z, .02), coc = uAper*uFL*abs(1./max(z, .05) - 1./uFocus)*.01;
    float tot = min(px + coc, 26.*uDpr); vSoft = clamp(coc/(tot + .001), 0., 1.);
    vA = al*min(1., px*px/(tot*tot)*1.6 + .02)*smoothstep(.04, .22, z)*(1. - .8*smoothstep(8., 20., z))*textMask(gl_Position);
    if (px < .6*uDpr) { vA *= px/(.6*uDpr); tot = max(tot, .6*uDpr); }
    gl_PointSize = tot*2. + 1.; vC = col; if (z < .03 || vA < .004) gl_Position = vec4(2., 2., 2., 1.);
  }`;
export const DUST_F = /* glsl */`
  varying vec3 vC; varying float vA, vSoft;
  void main(){ float r = length(gl_PointCoord - .5)*2.; float a = 1. - smoothstep(mix(.55, .1, vSoft), 1., r); if (a*vA < .004) discard; gl_FragColor = vec4(vC, a*vA); }`;

/* noeuds de la toile : petites perles éclairées */
export const NODE_V = COMMON + /* glsl */`
  attribute vec2 aLP; attribute float aR; uniform float uRev, uIntro, uNodeA; varying float vA, vM, vD, vSoft, vH;
  void main(){
    float e, h; vec3 p = net(position, aLP, e, h); vec3 g = uRot*position;
    if (uIntro < 1.) { float u = clamp((uIntro - .35 - aR*.3)/.35, 0., 1.); p.y += pow(1. - u, 3.)*2.5; vA = u; } else vA = 1.;
    p = mix(p, p*mix(1.006, .975, uInside), e);
    vec4 wp = modelMatrix*vec4(p, 1.), mv = viewMatrix*wp; float z = -mv.z;
    vec3 n = normalize(mat3(modelMatrix)*g), v = normalize(cameraPosition - wp.xyz);
    float d = (dot(n, v) + 1.)/2.; vM = uRev*(1. - uInside)*step(.9, e); vD = mix(1., d, vM); vH = clamp(h*.42 + .5, 0., 1.);
    float sc = length(modelMatrix[0].xyz);
    float px = mix(.0080, (.55 + 1.5*vD)/200., smoothstep(.5, 1., e))*sc*uFL/max(z, .02);
    float coc = uAper*uFL*abs(1./max(z, .05) - 1./uFocus)*.01*(1. - vM); float tot = min(px + coc, 34.*uDpr); vSoft = clamp(coc/(tot + .001), 0., 1.);
    gl_Position = push(projectionMatrix*mv); gl_Position.z -= .0012*gl_Position.w*vM;
    vA *= min(1., px*px/(tot*tot)*1.5 + .03)*mix(1., .12 + .88*vD*vD, vM)*smoothstep(.08, .4, z)*(1. - .8*smoothstep(8., 18., z))*textMask(gl_Position)*uNodeA*edgeFade(aLP, e);
    gl_PointSize = max(tot, .7*uDpr)*2. + 1.; if (z < .05) gl_Position = vec4(2., 2., 2., 1.);
  }`;
export const NODE_F = /* glsl */`
  varying float vA, vM, vD, vSoft, vH;
  void main(){
    vec2 q = (gl_PointCoord - .5)*2.; float r = length(q); if (r > 1.) discard;
    vec3 n = vec3(q.x, -q.y, sqrt(1. - r*r)); float l = dot(n, normalize(vec3(-.5, .65, .6)));
    vec3 net = mix(vec3(.02, .16, .52), mix(vec3(.13, .46, .98), vec3(.3, .64, 1.), vH), .5 + .5*l) + pow(max(l, 0.), 22.)*.75;
    vec3 glo = mix(vec3(.35, .66, 1.), vec3(.76, .91, 1.), vD)*(vec3(.80, .86, .97) + vec3(.26, .20, .08)*l) + pow(max(l, 0.), 18.)*.4;
    float a = 1. - smoothstep(mix(.8, .15, vSoft), 1., r);
    gl_FragColor = vec4(mix(net, glo, vM), a*vA);
  }`;

/* fils de la toile, parcourus par des impulsions de lumière */
export const THREAD_V = COMMON + /* glsl */`
  attribute vec3 aA, aB; attribute vec4 aLP; attribute vec2 aM; uniform float uIntro, uRev, uLineA; uniform vec2 uRes;
  varying float vT, vS, vA, vM, vR, vLen;
  void main(){
    float ea, eb, ha, hb; vec3 a = net(aA, aLP.xy, ea, ha), b = net(aB, aLP.zw, eb, hb); float e = max(ea, eb);
    vec4 wa = modelMatrix*vec4(a*mix(1., mix(1.004, .975, uInside), ea), 1.), wb = modelMatrix*vec4(b*mix(1., mix(1.004, .975, uInside), eb), 1.);
    vec4 ca = projectionMatrix*viewMatrix*wa, cb = projectionMatrix*viewMatrix*wb;
    vT = position.x; vS = position.y; vR = aM.x; vLen = distance(a, b); vM = uRev*(1. - uInside)*step(.9, e);
    if (ca.w < .03 || cb.w < .03) { gl_Position = vec4(2., 2., 2., 1.); return; }
    ca = push(ca); cb = push(cb);
    vec2 na = ca.xy/ca.w*uRes, nb = cb.xy/cb.w*uRes, dir = normalize(nb - na + 1e-5); vec4 c = position.x < .5 ? ca : cb;
    float w = clamp(mix(.0013, .0028, e)*length(modelMatrix[0].xyz)*uFL/c.w, .3*uDpr, 2.4*uDpr);
    c.xy += vec2(-dir.y, dir.x)*position.y*(w + .8)/uRes*2.*c.w*.5*2.; c.z -= .0006*c.w*vM; gl_Position = c;
    vec3 n = normalize(mat3(modelMatrix)*(uRot*aA)), v = normalize(cameraPosition - wa.xyz);
    vA = uLineA*mix(aM.y, 1., smoothstep(.75, .95, e))*smoothstep(.7, 1., uIntro)*smoothstep(.1, .5, c.w)*(1. - .85*smoothstep(7., 17., c.w))*textMask(c)*edgeFade(aLP.xy, e)*mix(1., smoothstep(-.1, .7, dot(n, v)), vM);
  }`;
export const THREAD_F = /* glsl */`
  uniform float uTime; varying float vT, vS, vA, vM, vR, vLen;
  void main(){
    float f = fract(vT*.35 - uTime*(.12 + .1*vR) + vR*9.), p = smoothstep(.86, .98, f)*(1. - smoothstep(.98, 1., f))*step(.45, vR);
    float s = 1. - smoothstep(.35, 1., abs(vS)); vec3 net = mix(vec3(.09, .42, .92), vec3(.15, .62, 1.), p), glo = mix(vec3(.42, .72, 1.), vec3(.88, .97, 1.), p);
    float a = vA*s*mix(.17 + .7*p, .07 + .8*p, vM); if (a < .004) discard; gl_FragColor = vec4(mix(net, glo, vM), a);
  }`;

/* globe : le dégradé validé, avec matière vernie, reflets de studio, ouverture et intérieur lumineux */
export const GLOBE_V = /* glsl */`
  varying vec3 vN, vV, vP, vW; varying vec4 vClip;
  void main(){ vec4 w = modelMatrix*vec4(position, 1.), mv = viewMatrix*w; vP = position; vW = w.xyz; vN = normalize(normalMatrix*normal); vV = -mv.xyz; gl_Position = projectionMatrix*mv; vClip = gl_Position; }`;
export const GLOBE_F = /* glsl */`
  uniform float uRev, uPortal, uTime, uAspect, uFlash, uSc; uniform vec2 uLight; varying vec3 vN, vV, vP, vW; varying vec4 vClip;
  float hash(vec3 p){ p = fract(p*.3183 + .1); p *= 17.; return fract(p.x*p.y*p.z*(p.x + p.y + p.z)); }
  float noise(vec3 x){ vec3 i = floor(x), f = fract(x); f = f*f*(3. - 2.*f);
    return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y), mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z); }
  float box(vec2 p, vec2 c, vec2 h, float s){ vec2 d = abs(p - c) - h; return (1. - smoothstep(0., s, d.x))*(1. - smoothstep(0., s, d.y)); }
  void main(){
    float nz = noise(vP*7.) *.65 + noise(vP*19.)*.35;
    vec3 rim = vec3(0.); 
    if (uPortal > 0.) { float d = distance(vW, cameraPosition)/uSc - uPortal + (nz - .5)*.16; if (d < 0.) discard; rim = vec3(.35, .68, 1.)*(1. - smoothstep(0., .05, d)) + vec3(.5, .3, .1)*(1. - smoothstep(0., .012, d)); }
    vec3 v = normalize(vV), n = normalize(vN);
    if (!gl_FrontFacing) {
      if (uRev < .5) discard;
      /* intérieur : lumière qui tombe d'en haut, reflets d'eau sur la paroi, bleu plus profond en bas */
      vec2 s = vClip.xy/vClip.w*vec2(max(uAspect, .75), 1.); float r = length(s*vec2(.72, 1.) - vec2(0., .10));
      vec3 c = mix(vec3(.995, 1., 1.), vec3(.76, .875, 1.), smoothstep(.10, .95, r)); c = mix(c, vec3(.30, .58, .97), smoothstep(.75, 1.75, r)); c = mix(c, vec3(.16, .42, .88), .55*smoothstep(-.35, -1.15, s.y));
      vec2 p = vec2(vP.x*3.1 + vP.z*2.2, vP.y*3.6 - vP.z*1.7), i = p; float t = uTime*.22; 
      for (int q = 0; q < 4; q++) { float w = t*(1. - 3./float(q + 1)); i = p + vec2(cos(w - i.x) + sin(w + i.y), sin(w - i.y) + cos(w + i.x)); }
      float ca = abs(sin(i.x*.9 + i.y*.6))*abs(cos(i.y*.8 - i.x*.5)); ca = pow(ca, 3.5); c = mix(c, vec3(.93, .975, 1.), ca*smoothstep(.25, 1.0, r)*.62);
      float sh = pow(max(0., sin(s.x*3.1 + s.y*1.1 + uTime*.05)*.5 + .5), 5.)*smoothstep(-.9, 1., s.y); c = mix(c, vec3(1.), sh*.38);
      gl_FragColor = vec4(c, 1.); return;
    }
    vec2 q = n.xy - vec2(-.35, .4); float g = length(q)/1.05;
    float ink = g*1.05 + (nz - .5)*.35 - uRev*2.7; if (ink > 0.) discard;
    float edge = (1. - smoothstep(0., .16, -ink))*step(uRev, .999);
    vec3 c = g < .6 ? mix(vec3(.122, .388, .847), vec3(.051, .184, .471), clamp((g - .06)/.54, 0., 1.)) : mix(vec3(.051, .184, .471), vec3(.027, .102, .271), clamp((g - .6)/.4, 0., 1.));
    float nv = max(dot(n, v), 0.), fr = pow(1. - nv, 4.); vec3 R = reflect(-v, n); vec2 rp = R.xy - uLight*.10;
    /* grande fenêtre en haut à gauche, bande à droite, sol clair en bas */
    vec2 w = (n.xy - uLight*.03)/max(n.z, .2) - vec2(-.60, .66); w = vec2(w.x*.94 - w.y*.34, w.x*.34 + w.y*.94);
    float b1 = box(w, vec2(0.), vec2(.17, .15), .03)*(1. - .8*(1. - smoothstep(.006, .016, abs(w.x))))*(1. - .8*(1. - smoothstep(.006, .016, abs(w.y))));
    c += vec3(.62, .82, 1.)*b1*(.26 + .9*(w.y + .15));
    c += vec3(.42, .72, 1.)*smoothstep(.45, .95, n.x*.93 + n.y*.1)*smoothstep(.62, .42, nv)*smoothstep(.12, .3, nv)*.42;
    c += vec3(.35, .62, 1.)*smoothstep(-.15, -1., R.y)*(.06 + .75*fr);
    c = mix(c, vec3(.60, .81, 1.), fr*.62);
    c += vec3(.35, .7, 1.)*edge*1.2 + vec3(.3, .55, 1.)*uFlash*.4*(1. - g*.6) + rim;
    gl_FragColor = vec4(c, 1.);
  }`;

export const RING_V = /* glsl */`
  attribute float aU; uniform float uGrow, uSc; varying float vU; varying vec3 vN, vV;
  void main(){ vU = aU; vN = normalize(normalMatrix*normal); vec4 mv = modelViewMatrix*vec4(position + normal*uGrow, 1.); vV = -mv.xyz; gl_Position = projectionMatrix*mv; }`;
export const RING_F = /* glsl */`
  uniform float uProg, uA, uSat, uHasSat, uH; varying float vU; varying vec3 vN, vV;
  void main(){
    if (vU > uProg) discard; vec3 n = normalize(vN), v = normalize(vV); float l = dot(n, normalize(vec3(-.4, .8, .5)));
    vec3 c = mix(vec3(.08, .36, .88), vec3(.36, .68, 1.), .5 + .5*l) + pow(max(dot(reflect(-v, n), normalize(vec3(-.4, .8, .5))), 0.), 24.)*.8;
    float t = fract(uSat - vU), tr = uHasSat*pow(max(0., 1. - t/.2), 2.); c = mix(c, vec3(1., .52, .12), min(1., tr*1.25));
    float head = 1. - smoothstep(0., .05, uProg - vU); head *= step(uProg, .999); c = mix(c, vec3(1.), head*.7);
    gl_FragColor = vec4(c, clamp(uA + tr*.4 + uH*.4, 0., 1.));
  }`;

/* la toile elle-même : un tissu satiné, éclairé, qui se referme en globe */
export const CLOTH_V = COMMON + /* glsl */`
  attribute vec2 aLP; uniform mat3 uM0; varying vec3 vN, vV; varying float vA, vE, vH;
  vec3 sp(vec2 l){ return uM0*vec3(cos(l.y)*sin(l.x), sin(l.y), cos(l.y)*cos(l.x)); }
  void main(){
    float e, h, e2, h2; vec3 p = net(position, aLP, e, h); vec2 d = vec2(.03, 0.);
    vec3 a = net(sp(aLP + d.xy), aLP + d.xy, e2, h2), b = net(sp(aLP + d.yx), aLP + d.yx, e2, h2);
    vN = normalize(cross(a - p, b - p)); vec4 w = modelMatrix*vec4(p, 1.); vV = cameraPosition - w.xyz; vE = e; vH = h;
    gl_Position = push(projectionMatrix*viewMatrix*w); vA = edgeFade(aLP, e)*textMask(gl_Position)*(1. - .75*smoothstep(7., 15., gl_Position.w)); gl_Position.z += .0022*gl_Position.w;
  }`;
export const CLOTH_F = /* glsl */`
  uniform float uCA; uniform vec2 uLight; varying vec3 vN, vV; varying float vA, vE, vH;
  void main(){
    vec3 v = normalize(vV), n = normalize(vN); if (dot(n, v) < 0.) n = -n;
    vec3 L = normalize(vec3(-.45 + uLight.x*.35, .75, .55 - uLight.y*.2)); float l = dot(n, L)*.5 + .5, f = pow(1. - abs(dot(n, v)), 2.2), s = pow(max(dot(reflect(-L, n), v), 0.), 26.), s2 = pow(max(dot(reflect(-L, n), v), 0.), 5.);
    vec3 c = mix(vec3(.10, .34, .86), vec3(.42, .68, 1.), smoothstep(.30, .68, l)); c = mix(c, vec3(.93, .97, 1.), smoothstep(.62, .90, l)); c = mix(c, vec3(.22, .50, .97), f*.5); c += vec3(.55, .42, .25)*s + vec3(.14, .11, .05)*s2;
    float a = uCA*vA*mix(.88, .55, vE); if (a < .015) discard; gl_FragColor = vec4(min(c, 1.), a);
  }`;
