/* The Bunting: WebGL cloth (logo flag + food-photo pennants). Three.js r160, vendored. */
import * as THREE from './vendor/three.module.min.js';

const FLAG_VS = /* glsl */`
uniform float uTime, uWind, uGust, uGustX;
varying vec2 vUv; varying vec3 vPos;
void main(){
  vUv = uv; vec3 pos = position;
  float pin = smoothstep(0.0, 0.18, uv.x);
  float w1 = sin(uv.x*7.0 - uTime*3.1 + uv.y*1.7);
  float w2 = sin(uv.x*13.0 - uTime*5.3 + uv.y*3.1)*0.35;
  pos.z += pin*(w1 + w2)*uWind*0.22;
  pos.y += pin*sin(uv.x*5.0 - uTime*2.2)*uWind*0.04;
  pos.z += pin*uGust*exp(-pow((uv.x*4.0 - uGustX), 2.0))*0.3;
  vec4 mv = modelViewMatrix*vec4(pos, 1.0); vPos = mv.xyz;
  gl_Position = projectionMatrix*mv;
}`;
const LIGHT = /* glsl */`
vec3 shade(vec3 c, vec3 vPos){
  vec3 n = normalize(cross(dFdx(vPos), dFdy(vPos)));
  if (n.z < 0.0) n = -n;
  vec3 L = normalize(vec3(-0.45, 0.63, 0.63));
  float diff = max(dot(n, L), 0.0);
  vec3 V = normalize(-vPos); vec3 H = normalize(L + V);
  float sp = pow(max(dot(n, H), 0.0), 32.0)*0.04;
  return min(c*(0.78 + 0.35*diff) + sp, vec3(1.0));
}`;
const FLAG_FS = LIGHT + /* glsl */`
uniform sampler2D uTex; uniform float uAlpha;
varying vec2 vUv; varying vec3 vPos;
void main(){ vec3 c = texture2D(uTex, vUv).rgb; gl_FragColor = vec4(shade(c, vPos), uAlpha); }`;
const PEN_VS = /* glsl */`
uniform float uTime, uWind, uPhase, uStiff, uFlat, uGust;
varying vec2 vUv; varying vec3 vPos;
void main(){
  vUv = uv; vec3 pos = position;
  float hang = 1.0 - uv.y; float wt = pow(hang, 1.3);
  float s = sin(uTime*2.4*uStiff + uPhase - hang*2.6 + uv.x*1.4) + sin(uTime*4.1*uStiff + uPhase*1.7 - hang*4.0)*0.35;
  pos.z += s*wt*(0.12/uStiff)*2.2*uWind*uFlat + uGust*wt*0.25;
  pos.x += sin(uTime*1.6*uStiff + uPhase)*0.05*wt*uWind*uFlat;
  vec4 mv = modelViewMatrix*vec4(pos, 1.0); vPos = mv.xyz;
  gl_Position = projectionMatrix*mv;
}`;
const PEN_FS = LIGHT + /* glsl */`
uniform sampler2D uTex; uniform float uAlpha;
varying vec2 vUv; varying vec3 vPos;
void main(){
  vec2 uv = vUv;
  float notch = 0.18*(1.0 - abs(uv.x - 0.5)*2.0);
  float e = min(min(uv.x*0.95, (1.0 - uv.x)*0.95), min((1.0 - uv.y)*1.15, (uv.y - notch)*1.15*0.94));
  float aa = fwidth(e)*1.2;
  float a = smoothstep(0.0, aa, e);
  if (a < 0.01) discard;
  float border = 1.0 - smoothstep(0.04 - aa, 0.04 + aa, e);
  vec2 iu = vec2(0.5 + (uv.x - 0.5)*0.826, uv.y);
  vec3 c = mix(texture2D(uTex, iu).rgb, vec3(0.969, 0.953, 0.910), border);
  gl_FragColor = vec4(shade(c, vPos), a*uAlpha);
}`;

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x) => { x = clamp(x); return x*x*(3 - 2*x); };
const lerp = (a, b, t) => a + (b - a)*t;
const TAN = Math.tan(THREE.MathUtils.degToRad(16));

export function start({ pennants }) {
  const html = document.documentElement;
  const hero = document.querySelector('.hero'), pin = hero.querySelector('.hero-pin');
  const canvas = document.getElementById('bunting');
  const flagBox = pin.querySelector('.flag-box'), strBox = pin.querySelector('.string-box');
  const copy = pin.querySelector('.hero-copy'), card = pin.querySelector('.cap-card'), hint = pin.querySelector('.hero-hint');
  const capN = card.querySelector('.cap-n span'), capTot = card.querySelector('.cap-n'), capH = card.querySelector('.cap-h'), capL = card.querySelector('.cap-l');
  const mq = (q) => matchMedia(q).matches;
  const dev = () => mq('(max-width:767px)') ? 'phone' : (mq('(min-width:768px) and (max-width:1024px), (min-width:768px) and (pointer:coarse)') ? 'ipad' : 'laptop');
  const portrait = () => innerHeight > innerWidth;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const prCap = { laptop: 1.75, ipad: 1.5, phone: 1.25 };
  let pr = Math.min(devicePixelRatio || 1, prCap[dev()]);
  renderer.setPixelRatio(pr);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 200);
  const loader = new THREE.TextureLoader();
  const aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const loadTex = (src) => new Promise((res, rej) => loader.load(src, (t) => { t.anisotropy = aniso; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; res(t); }, undefined, rej));

  // flag
  const segs = dev() === 'phone' ? [36, 26] : [56, 40];
  const flagU = { uTime: { value: 0 }, uWind: { value: 0 }, uGust: { value: 0 }, uGustX: { value: 0 }, uTex: { value: null }, uAlpha: { value: 0 } };
  const flagMat = new THREE.ShaderMaterial({ vertexShader: FLAG_VS, fragmentShader: FLAG_FS, uniforms: flagU, side: THREE.DoubleSide, transparent: true });
  const flagGeo = (a, b) => { const g = new THREE.PlaneGeometry(4.0, 2.905, a, b); g.translate(2.0, 0, 0); return g; };
  const flag = new THREE.Mesh(flagGeo(segs[0], segs[1]), flagMat);
  scene.add(flag);
  const poleMat = new THREE.MeshBasicMaterial({ color: 0x5f5850, transparent: true, opacity: 0 });
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1, 12), poleMat);
  const fin = new THREE.Mesh(new THREE.SphereGeometry(0.075, 20, 14), new THREE.MeshBasicMaterial({ color: 0xC7A206, transparent: true, opacity: 0 }));
  scene.add(pole, fin);

  // string + pennants
  const strMat = new THREE.MeshBasicMaterial({ color: 0xC7A206, transparent: true, opacity: 0 });
  let string = null;
  const penGeo = new THREE.PlaneGeometry(0.95, 1.15, 14, 16); penGeo.translate(0, -0.575, 0);
  let N = 9;
  const pens = pennants.map((p, i) => {
    const u = { uTime: { value: 0 }, uWind: { value: 0 }, uPhase: { value: i*1.37 + 0.4 }, uStiff: { value: 0.8 + ((i*7) % 5)*0.1 }, uFlat: { value: 1 }, uGust: { value: 0 }, uTex: { value: null }, uAlpha: { value: 0 } };
    const m = new THREE.Mesh(penGeo, new THREE.ShaderMaterial({ vertexShader: PEN_VS, fragmentShader: PEN_FS, uniforms: u, side: THREE.DoubleSide, transparent: true }));
    m.userData = { i, u, base: new THREE.Vector3(), loadedAt: 0 };
    scene.add(m);
    return m;
  });

  // layout derived from the CSS boxes, so each device keeps its own composition
  let L = null;
  function layout() {
    const W = pin.clientWidth, H = pin.clientHeight, d = dev(), por = portrait();
    renderer.setSize(W, H, false);
    camera.aspect = W/H; camera.updateProjectionMatrix();
    N = (d === 'phone' || (d === 'ipad' && por)) ? 7 : 9;
    const u = 2*9*TAN/H; const c0 = { x: -4, y: 0, z: 9 };
    const pr0 = pin.getBoundingClientRect();
    const X = (px) => c0.x + (px - W/2)*u, Y = (py) => -(py - H/2)*u;
    const fb = flagBox.getBoundingClientRect(), sb = strBox.getBoundingClientRect();
    const fl = fb.left - pr0.left, ft = fb.top - pr0.top, fw = fb.width, fh = fb.height;
    const s = fw*u/4.0;
    flag.scale.set(s, s, 1); flag.position.set(X(fl), Y(ft + fh/2), 0);
    const poleX = X(fl) - 0.02, poleTop = Y(ft) + 0.14, poleBot = Y(H) - 0.6;
    pole.scale.set(1, poleTop - poleBot, 1); pole.position.set(poleX, (poleTop + poleBot)/2, -0.01);
    fin.position.set(poleX, poleTop + 0.06, 0);
    const ph = (sb.height)*u, ps = ph/1.15, pw = 0.95*ps;
    const sp = pw*(d === 'phone' ? 1.25 : 1.3);
    let A, B, xs = [];
    const yLow = Y(sb.top - pr0.top);
    if (!por) {
      A = { x: poleX, y: Y(ft + fh) - 0.06 };
      for (let i = 0; i < N; i++) xs.push(poleX + pw*0.95 + i*sp);
      B = { x: xs[N-1] + sp*0.9, y: A.y };
    } else {
      A = { x: X(-30), y: yLow + ph*0.32 };
      for (let i = 0; i < N; i++) xs.push(X(W*0.2) + i*sp);
      B = { x: xs[N-1] + sp*1.2, y: A.y };
    }
    const Lspan = B.x - A.x, sag = Math.max(0.02, A.y - yLow), xm = (A.x + B.x)/2;
    let lo = 0.01, hi = 2000;
    for (let k = 0; k < 80; k++) { const a = (lo + hi)/2; const v = a*(Math.cosh(Lspan/(2*a)) - 1); if (v > sag) lo = a; else hi = a; }
    const ca = (lo + hi)/2;
    const yAt = (x) => yLow + ca*(Math.cosh((x - xm)/ca) - 1);
    const pts = []; for (let k = 0; k <= 120; k++) { const x = lerp(A.x, B.x, k/120); pts.push(new THREE.Vector3(x, yAt(x), 0)); }
    if (string) { scene.remove(string); string.geometry.dispose(); }
    string = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 240, 0.012*Math.max(1, u/0.0057), 6, false), strMat);
    scene.add(string);
    pens.forEach((m, i) => {
      m.visible = i < N;
      if (i >= N) return;
      m.userData.base.set(xs[i], yAt(xs[i]), 0);
      const slope = Math.sinh((xs[i] - xm)/ca);
      m.userData.rot = Math.atan(slope)*0.6;
    });
    const t = d === 'phone' ? { tx: .5, ty: .45 } : d === 'ipad' ? (por ? { tx: .5, ty: .40 } : { tx: .38, ty: .52 }) : { tx: .40, ty: .56 };
    const dz = 5.5, ud = 2*dz*TAN/H;
    const panCam = xs.map((x, i) => { const yc = yAt(x) - 0.575*ps*1.35; return { x: x - (t.tx*W - W/2)*ud, y: yc + (t.ty*H - H/2)*ud, z: 1.0 + dz }; });
    const left = poleX - 0.4, right = B.x - sp*0.35, top = Y(ft) + 0.4, bot = Math.min(...xs.map((x) => yAt(x))) - ph - 0.25;
    const zf = Math.min(por ? 15 : 13, Math.max((right - left)/(2*TAN*camera.aspect), (top - bot)/(2*TAN))*1.04);
    const halfW = zf*TAN*camera.aspect;
    const kEnd = { x: (right - left)/2 > halfW*0.96 ? left + halfW*0.96 : (left + right)/2, y: (top + bot)/2, z: zf };
    capTot.lastChild.textContent = ' / ' + String(N).padStart(2, '0');
    L = { W, H, u, c0, ps, pw, sp, xs, panCam, kEnd, N, d, fl, fw, flagX: X(fl), flagW: 4*s };
  }

  // state
  let p = 0, pS = 0, lastY = scrollY, vel = 0, wind = 0, t = 0, lastT = performance.now(), ramp = 0, gust = 0, gustWX = -99, ptrSpeed = 0;
  let capIdx = -1, running = true, visible = true, slow = 0, downgraded = false, hovered = -1;
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  const progress = () => { const len = hero.offsetHeight - innerHeight; return len > 0 ? clamp(-hero.getBoundingClientRect().top/len) : 0; };

  function camAt(pp) {
    const a = sm((pp - 0.14)/0.14), b = sm((pp - 0.72)/0.2);
    const f = clamp((pp - 0.22)/(0.70 - 0.22))*(L.N - 1);
    const i0 = Math.floor(f), i1 = Math.min(L.N - 1, i0 + 1), fr = f - i0;
    const pc = L.panCam[i0], pn = L.panCam[i1];
    const pan = { x: lerp(pc.x, pn.x, fr), y: lerp(pc.y, pn.y, fr), z: lerp(pc.z, pn.z, fr) };
    const m = { x: lerp(L.c0.x, pan.x, a), y: lerp(L.c0.y, pan.y, a), z: lerp(L.c0.z, pan.z, a) };
    return { cam: { x: lerp(m.x, L.kEnd.x, b), y: lerp(m.y, L.kEnd.y, b), z: lerp(m.z, L.kEnd.z, b) }, a, b, f };
  }

  function setCaption(i) {
    if (i === capIdx) return; capIdx = i;
    const P = pennants[i]; capN.textContent = String(i + 1).padStart(2, '0'); capH.textContent = P.cap; capL.textContent = P.line;
    card.classList.remove('swap'); void card.offsetWidth; card.classList.add('swap');
  }

  function frame(now) {
    if (!running) return;
    requestAnimationFrame(frame);
    if (!visible || document.hidden) { lastT = now; return; }
    const dt = Math.min(0.05, (now - lastT)/1000); lastT = now;
    // frame-time fallback
    if (dt > 0.024) slow += dt; else slow = Math.max(0, slow - dt*0.5);
    if (slow > 2 && !downgraded) { downgraded = true; pr = 1; renderer.setPixelRatio(1); flag.geometry.dispose(); flag.geometry = flagGeo(28, 20); layout(); }
    p = progress();
    pS += (p - pS)*(1 - Math.exp(-dt/0.16));
    if (Math.abs(p - pS) < 0.0005) pS = p;
    const y = scrollY; const v = Math.abs(y - lastY)/Math.max(1, L.H)/Math.max(dt, 0.001); lastY = y;
    vel = Math.max(vel*Math.exp(-dt/0.6), Math.min(1, v*0.8));
    ptrSpeed *= Math.exp(-dt/0.3); gust *= Math.exp(-dt/0.5);
    ramp = Math.min(1, ramp + dt/1.2);
    const peak = 0.85*Math.sin(Math.PI*clamp((pS - 0.72)/0.28));
    const target = Math.min(1.6, (0.55 + peak)*ramp + 0.9*vel + 0.4*ptrSpeed);
    wind += (target - wind)*(1 - Math.exp(-dt/0.25));
    t += dt*(1 + 0.3*clamp((wind - 0.55)/1.05));
    const { cam, a, b, f } = camAt(pS);
    camera.position.set(cam.x, cam.y, cam.z); camera.lookAt(cam.x, cam.y, 0);
    flagU.uTime.value = t; flagU.uWind.value = wind; flagU.uGust.value = gust; flagU.uGustX.value = (gustWX - L.flagX)/L.flagW*4.0;
    if (flagU.uTex.value) flagU.uAlpha.value = Math.min(1, flagU.uAlpha.value + dt/0.6);
    const fa = flagU.uAlpha.value; poleMat.opacity = fa; fin.material.opacity = fa; strMat.opacity = fa;
    pens.forEach((m, i) => {
      if (i >= L.N) return;
      const U = m.userData.u, bs = m.userData.base;
      const fk = sm(1 - Math.abs(f - i)*1.4)*a*(1 - b);
      U.uTime.value = t; U.uWind.value = wind; U.uFlat.value = 1 - 0.65*fk;
      U.uGust.value = gust*Math.exp(-Math.pow((bs.x - gustWX)/1.2, 2));
      if (U.uTex.value) U.uAlpha.value = Math.min(1, U.uAlpha.value + dt/0.5);
      const drop = (1 - sm(U.uAlpha.value))*0.15;
      const hv = hovered === i ? 1 : 0;
      m.position.set(bs.x, bs.y + drop + 0.06*hv, fk*1.0 + 0.2*hv);
      m.scale.setScalar(L.ps*(1 + 0.35*fk + 0.05*hv));
      m.rotation.z = (m.userData.rot || 0)*(1 - fk);
      m.rotation.y = Math.sin(t*0.7 + i)*0.12*(1 - fk)*Math.min(1, wind);
    });
    // DOM: hero copy and caption card
    const co = 1 - sm((pS - 0.06)/0.12);
    copy.style.opacity = co.toFixed(3); copy.style.transform = 'translateY(' + (-(1 - co)*24).toFixed(1) + 'px)'; copy.style.pointerEvents = co < 0.3 ? 'none' : '';
    const showCap = a > 0.6 && b < 0.4;
    card.classList.toggle('on', showCap);
    if (showCap) setCaption(Math.round(f));
    if (hint && pS > 0.04) hint.classList.add('gone');
    renderer.render(scene, camera);
  }

  // pointer: gusts (laptop), hover, tap/click to focus, drag to scrub (touch)
  const pickAt = (cx, cy) => {
    const r = canvas.getBoundingClientRect(); ndc.set(((cx - r.left)/r.width)*2 - 1, -((cy - r.top)/r.height)*2 + 1);
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(pens.filter((m) => m.visible), false)[0];
    return hit ? hit.object.userData.i : -1;
  };
  const worldX = (cx) => { const r = canvas.getBoundingClientRect(); const z = camera.position.z; return camera.position.x + (cx - r.left - r.width/2)*(2*z*TAN/r.height); };
  const jumpTo = (i) => { const len = hero.offsetHeight - innerHeight; const pp = 0.22 + 0.48*i/(L.N - 1); scrollTo({ top: hero.offsetTop + pp*len, behavior: html.classList.contains('rm') ? 'auto' : 'smooth' }); if (hint) hint.classList.add('gone'); };
  let lastPX = null, lastPT = 0, down = null;
  pin.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'mouse') {
      const now = performance.now();
      if (lastPX !== null) { const sp = Math.abs(e.clientX - lastPX)/Math.max(1, now - lastPT); ptrSpeed = Math.min(1, Math.max(ptrSpeed, sp*0.6)); gust = Math.min(1, Math.max(gust, sp*0.8)); }
      lastPX = e.clientX; lastPT = now; gustWX = worldX(e.clientX);
      const h = pickAt(e.clientX, e.clientY);
      if (h !== hovered) { hovered = h; dispatchEvent(new CustomEvent('ol:hover', { detail: h >= 0 })); canvas.style.cursor = h >= 0 ? 'pointer' : ''; }
    } else if (down) {
      const dx = e.clientX - down.x, dy = e.clientY - down.y;
      if (!down.drag && Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) down.drag = true;
      if (down.drag) { scrollBy(0, -(e.clientX - down.lx)*2.2); down.lx = e.clientX; }
    }
  }, { passive: true });
  pin.addEventListener('pointerleave', () => { if (hovered !== -1) { hovered = -1; dispatchEvent(new CustomEvent('ol:hover', { detail: false })); } });
  canvas.addEventListener('pointerdown', (e) => { down = { x: e.clientX, y: e.clientY, lx: e.clientX, drag: false }; });
  addEventListener('pointerup', (e) => {
    if (!down) return; const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y); const wasDrag = down.drag; down = null;
    if (!wasDrag && moved < 8 && e.target === canvas) { const i = pickAt(e.clientX, e.clientY); if (i >= 0) jumpTo(i); }
  });
  addEventListener('pointercancel', () => { down = null; });

  // pause when off-screen or hidden
  new IntersectionObserver((es) => es.forEach((e) => { visible = e.isIntersecting; })).observe(hero);
  let rz = 0; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(layout, 120); });

  layout();
  window.__olBunting = { snap() { p = progress(); pS = p; } };
  requestAnimationFrame((n) => { lastT = n; frame(n); });

  // textures: logo first, then the pennants
  return loadTex('img/logo-one-love.jpg').then((tex) => {
    flagU.uTex.value = tex; html.classList.add('gl-on');
    return Promise.all(pens.map((m, i) => loadTex(pennants[i].img).then((tx) => { m.userData.u.uTex.value = tx; }).catch(() => { m.visible = false; })));
  });
}
