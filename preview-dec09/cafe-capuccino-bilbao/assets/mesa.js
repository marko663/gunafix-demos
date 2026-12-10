import * as THREE from 'three';
const CC = window.CC || {};
const stage = document.getElementById('stage'), section = document.getElementById('top'), canvas = document.getElementById('gl');
const reduce = CC.reduce, fine = CC.fine;
const $ = s => document.querySelector(s);
const PLATES = [
  { img: 'hummus', item: 'Hummus' },
  { img: 'baba-ganoush', item: 'Baba ganoush / Mutabal' },
  { img: 'lebna', item: 'Lebna' },
  { img: 'griega', item: 'Griega' },
  { img: 'nakanek', item: 'Nakanek' }
];
function mode(){ const w = innerWidth; return w <= 767 ? 'phone' : (w <= 1024 ? 'tablet' : 'laptop'); }
function fallback(){
  stage.classList.add('no-gl');
  const ring = document.getElementById('ring');
  ring.innerHTML = PLATES.map((p, i) => '<img src="assets/img/' + p.img + '.webp" alt="" style="--a:' + (i * 72 - 90) + 'deg;--r:min(30vw,190px)">').join('') + '<img class="t" src="assets/img/tarta.webp" alt="">';
}
let menu = null, steps = [];
function findItem(name){ let r = null; menu.categorias.forEach(c => c.items.forEach(it => { if (it.n === name) r = { it, cat: c.nombre }; })); return r; }
let lastStep = -1;
function setDish(i){
  if (i === lastStep || !steps[i]) return; lastStep = i;
  const s = steps[i];
  $('#dCat').textContent = s.cat; $('#dName').textContent = s.it.n; $('#dDesc').textContent = s.it.d; $('#dPrice').textContent = s.it.p;
  const d = $('#dish'); d.classList.remove('swap'); void d.offsetWidth; d.classList.add('swap');
  $('#sc').textContent = '0' + (i + 1) + ' / 06';
  document.querySelectorAll('.dia i').forEach((el, j) => el.classList.toggle('on', j === i));
}
async function init(){
  try { menu = await CC.menu; } catch (e) { menu = null; }
  if (menu) steps = menu.mesa.map(m => { const f = findItem(m.item); return f ? { cat: m.cat, it: f.it } : null; }).filter(Boolean);
  $('.dia').innerHTML = steps.map(() => '<i></i>').join('');
  setDish(0);
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  } catch (e) { fallback(); return; }
  const M = mode();
  renderer.setPixelRatio(Math.min(devicePixelRatio, M === 'laptop' ? 2 : (M === 'tablet' ? 1.5 : 1.25)));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  const loader = new THREE.TextureLoader();
  const loadTex = src => new Promise((res, rej) => loader.load(src, t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; res(t); }, undefined, rej));
  // procedural textures (abstract geometry)
  function radialMask(){ const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); const gr = g.createRadialGradient(128,128,0,128,128,128); gr.addColorStop(0,'#fff'); gr.addColorStop(.9,'#fff'); gr.addColorStop(1,'#000'); g.fillStyle = gr; g.fillRect(0,0,256,256); return new THREE.CanvasTexture(c); }
  function roundMask(){ const c = document.createElement('canvas'); c.width = 256; c.height = 194; const g = c.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0,0,256,194); g.fillStyle = '#fff'; g.beginPath(); g.roundRect(4,4,248,186,22); g.fill(); return new THREE.CanvasTexture(c); }
  function tableTex(){ const c = document.createElement('canvas'); c.width = c.height = 1024; const g = c.getContext('2d'); g.fillStyle = '#0C2649'; g.fillRect(0,0,1024,1024);
    g.strokeStyle = '#D4A655'; [500,470,300,290,120].forEach((r,i) => { g.globalAlpha = i % 2 ? .35 : .8; g.lineWidth = i % 2 ? 2 : 5; g.beginPath(); g.arc(512,512,r,0,Math.PI*2); g.stroke(); });
    g.globalAlpha = .7; g.lineWidth = 4; for (let i = 0; i < 24; i++){ const a = i / 24 * Math.PI * 2; g.beginPath(); g.moveTo(512 + Math.cos(a)*470, 512 + Math.sin(a)*470); g.lineTo(512 + Math.cos(a)*(i % 2 ? 448 : 430), 512 + Math.sin(a)*(i % 2 ? 448 : 430)); g.stroke(); }
    g.globalAlpha = .25; for (let i = 0; i < 12; i++){ const a = i / 12 * Math.PI * 2; g.save(); g.translate(512 + Math.cos(a)*210, 512 + Math.sin(a)*210); g.rotate(a); g.fillStyle = '#D4A655'; g.beginPath(); g.ellipse(0,0,46,14,0,0,Math.PI*2); g.fill(); g.restore(); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
  const root = new THREE.Group(); scene.add(root);
  const table = new THREE.Group(); root.add(table);
  const seg = M === 'phone' ? 48 : 96;
  const top = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.3, 0.16, seg), [
    new THREE.MeshStandardMaterial({ color: 0x0a2142, roughness: .6, metalness: .2 }),
    new THREE.MeshStandardMaterial({ map: tableTex(), roughness: .55, metalness: .15 }),
    new THREE.MeshStandardMaterial({ color: 0x07172E })
  ]);
  table.add(top);
  const gold = new THREE.MeshStandardMaterial({ color: 0xD4A655, metalness: 1, roughness: .32, emissive: 0x3a2a08, emissiveIntensity: .6 });
  const rim = new THREE.Mesh(new THREE.TorusGeometry(3.25, 0.035, 16, 128), gold); rim.rotation.x = Math.PI / 2; rim.position.y = 0.08; table.add(rim);
  scene.add(new THREE.AmbientLight(0xF7F9F8, .55));
  const warm = new THREE.PointLight(0xEEB731, 28, 14, 1.6); warm.position.set(2, 4, 4); scene.add(warm);
  const blue = new THREE.PointLight(0x063ABD, 18, 14, 1.6); blue.position.set(-4, 2.5, -3); scene.add(blue);
  const key = new THREE.DirectionalLight(0xffffff, 1.1); key.position.set(1, 6, 3); scene.add(key);
  const mask = radialMask();
  const shadowTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); const gr = g.createRadialGradient(64,64,0,64,64,64); gr.addColorStop(0,'rgba(0,0,0,.55)'); gr.addColorStop(1,'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0,0,128,128); return new THREE.CanvasTexture(c); })();
  const plates = [];
  const texs = await Promise.all(PLATES.map(p => loadTex('assets/img/' + p.img + '.webp').catch(() => null)).concat([loadTex('assets/img/tarta.webp').catch(() => null)]));
  if (texs.some(t => !t)) { fallback(); return; }
  PLATES.forEach((p, i) => {
    const a = i * 72 * Math.PI / 180;
    const g = new THREE.Group(); g.position.set(Math.sin(a) * 2, 0.095, Math.cos(a) * 2); g.rotation.y = a; table.add(g);
    const mat = new THREE.MeshStandardMaterial({ map: texs[i], alphaMap: mask, transparent: true, roughness: .55, emissive: 0xffffff, emissiveMap: texs[i], emissiveIntensity: .35 });
    if (M !== 'phone') { mat.bumpMap = texs[i]; mat.bumpScale = .5; }
    const disc = new THREE.Mesh(new THREE.CircleGeometry(1.05, 64), mat); disc.rotation.x = -Math.PI / 2; disc.position.y = 0.01; g.add(disc);
    const ringMat = new THREE.MeshStandardMaterial({ color: 0xD4A655, metalness: .9, roughness: .3, emissive: 0xEEB731, emissiveIntensity: 0, side: THREE.DoubleSide });
    const ring = new THREE.Mesh(new THREE.RingGeometry(1.03, 1.08, 64), ringMat); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.012; g.add(ring);
    if (M !== 'phone') { const sh = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6), new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })); sh.rotation.x = -Math.PI / 2; sh.position.y = -0.005; g.add(sh); }
    disc.userData.idx = i;
    plates.push({ g, disc, mat, ringMat, lift: 0, hover: 0 });
  });
  const totem = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.13), new THREE.MeshStandardMaterial({ map: texs[5], alphaMap: roundMask(), transparent: true, side: THREE.DoubleSide, emissive: 0xffffff, emissiveMap: texs[5], emissiveIntensity: .4, roughness: .6 }));
  totem.position.y = 0.85; table.add(totem);
  totem.userData.idx = 5;
  // layout per device
  function layout(state){
    const m = mode(), land = innerWidth > innerHeight;
    if (m === 'laptop') return state ? { fx: .66, fy: .52, k: 1.6 } : { fx: .68, fy: .58, k: 1.7 };
    if (m === 'tablet') return land ? (state ? { fx: .7, fy: .52, k: 1.9 } : { fx: .7, fy: .55, k: 1.9 }) : (state ? { fx: .5, fy: .36, k: 1.85 } : { fx: .5, fy: .47, k: 2.4 });
    return state ? { fx: .5, fy: .32, k: 2.7 } : { fx: .5, fy: .8, k: 2.35 };
  }
  let W = 0, H = 0;
  function resize(){ W = stage.clientWidth; H = stage.clientHeight; renderer.setSize(W, H, false); camera.aspect = W / H; camera.updateProjectionMatrix(); }
  resize(); addEventListener('resize', resize);
  let cur = { p: 0, ang: 0, el: 62, dist: 9.5, fx: .62, fy: .56, k: 1.1, sink: 0, tot: 0, top: 0 };
  let ptr = { x: 0, y: 0 }, ptrL = { x: 0, y: 0 };
  const lerp = (a, b, t) => a + (b - a) * t;
  function progress(){ const r = section.getBoundingClientRect(); const tot = section.offsetHeight - innerHeight; return Math.min(1, Math.max(0, -r.top / (tot || 1))); }
  const heroFrac = 1 / 7;
  let curStep = 0;
  function frame(time){
    const p = reduce ? 0 : progress();
    cur.p = lerp(cur.p, p, .1);
    const inSteps = cur.p > heroFrac * 0.6;
    stage.classList.toggle('is-steps', inSteps && !reduce);
    const s = Math.max(0, (cur.p - heroFrac) / (1 - heroFrac)) * 6;
    curStep = Math.min(5, Math.floor(s));
    if (inSteps) setDish(curStep);
    const plateStep = Math.min(4, curStep);
    const targetAng = -plateStep * 72 * Math.PI / 180;
    cur.ang = lerp(cur.ang, targetAng, .08);
    const L = layout(inSteps);
    let el = inSteps ? 38 : 62, dist = inSteps ? 6.4 : 9.5;
    if (s > 5.55) { el = 88; dist = 7.5; }
    cur.el = lerp(cur.el, el, .06); cur.dist = lerp(cur.dist, dist, .06);
    cur.fx = lerp(cur.fx, L.fx, .08); cur.fy = lerp(cur.fy, L.fy, .08); cur.k = lerp(cur.k, L.k, .06);
    const tarta = curStep === 5 && inSteps;
    cur.sink = lerp(cur.sink, tarta ? -0.3 : 0, .08); cur.tot = lerp(cur.tot, tarta ? 1 : 0, .08);
    const t = time / 1000;
    ptrL.x = lerp(ptrL.x, ptr.x, .06); ptrL.y = lerp(ptrL.y, ptr.y, .06);
    table.rotation.y = cur.ang + (reduce ? 0 : Math.sin(t * 2 * Math.PI / 14) * 2 * Math.PI / 180) + (inSteps ? 0 : t * 0.05 * (mode() === 'phone' && !reduce ? 1 : 0));
    table.position.y = cur.sink;
    plates.forEach((pl, i) => {
      const active = inSteps && i === plateStep && !tarta;
      pl.lift = lerp(pl.lift, active ? 0.12 : 0, .1);
      pl.g.position.y = 0.095 + pl.lift + (reduce ? 0 : Math.sin(t * 1.3 + i) * 0.012);
      pl.ringMat.emissiveIntensity = lerp(pl.ringMat.emissiveIntensity, active ? 1.2 : 0, .1);
      const dim = tarta ? .55 : 1; pl.mat.color.setScalar(lerp(pl.mat.color.r, dim, .1)); pl.mat.emissiveIntensity = .35 * pl.mat.color.r;
      const sc = 1 + pl.hover * .04; pl.g.scale.setScalar(sc);
    });
    totem.position.y = 0.85 + cur.tot * 0.5;
    totem.scale.setScalar(1 + cur.tot * 0.35);
    const k = cur.k, elr = cur.el * Math.PI / 180, dd = cur.dist * k;
    camera.position.set(ptrL.x * 0.3, Math.sin(elr) * dd + ptrL.y * 0.3, Math.cos(elr) * dd);
    camera.lookAt(0, cur.sink * .5 + cur.tot * .4, 0);
    camera.setViewOffset(W, H, (0.5 - cur.fx) * W, (0.5 - cur.fy) * H, W, H);
    // billboard totem toward camera (y-axis)
    const wp = new THREE.Vector3(); totem.getWorldPosition(wp); totem.lookAt(camera.position.x, wp.y, camera.position.z);
    warm.intensity = 28 * (1 + (reduce ? 0 : Math.sin(t * 2 * Math.PI / 3) * .06));
    if (fine) warm.position.set(ptrL.x * 5, 4, 4 - ptrL.y * 2);
    renderer.render(scene, camera);
  }
  let visible = true, running = false;
  function loop(t){ if (!visible || document.hidden) { running = false; return; } frame(t); requestAnimationFrame(loop); }
  function start(){ if (!running && !reduce) { running = true; requestAnimationFrame(loop); } }
  new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) start(); }).observe(section);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) start(); });
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); fallback(); });
  if (reduce) { frame(0); } else start();
  canvas.classList.add('ready');
  // interaction: pointer, raycast, tap, swipe
  const ray = new THREE.Raycaster(), v2 = new THREE.Vector2();
  const targets = plates.map(p => p.disc).concat([totem]);
  function pick(cx, cy){ const r = canvas.getBoundingClientRect(); v2.set(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1); ray.setFromCamera(v2, camera); const h = ray.intersectObjects(targets, false); return h.length ? h[0].object.userData.idx : -1; }
  const clabel = document.getElementById('clabel');
  if (fine) stage.addEventListener('pointermove', e => {
    ptr.x = e.clientX / innerWidth * 2 - 1; ptr.y = e.clientY / innerHeight * 2 - 1;
    const i = pick(e.clientX, e.clientY);
    plates.forEach((pl, j) => pl.hover = j === i ? 1 : 0);
    CC.hoverPlate = i >= 0; stage.style.cursor = i >= 0 ? 'pointer' : '';
  });
  function stepY(i){ const tot = section.offsetHeight - innerHeight; return section.offsetTop + tot * (heroFrac + (1 - heroFrac) * (i + 0.5) / 6); }
  stage.addEventListener('click', e => {
    if (e.target.closest('a,button')) return;
    const i = pick(e.clientX, e.clientY); if (i < 0) return;
    if (fine && mode() === 'laptop') {
      const name = i === 5 ? 'Ración de tarta' : PLATES[i].item;
      const row = document.getElementById('row-' + CC.slug(name));
      if (row) CC.scrollToY(row.getBoundingClientRect().top + scrollY - 160);
    } else CC.scrollToY(stepY(i));
  });
  let sx = null;
  stage.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  stage.addEventListener('touchend', e => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; sx = null; if (Math.abs(dx) > 40 && stage.classList.contains('is-steps')) { const n = Math.max(0, Math.min(5, curStep + (dx < 0 ? 1 : -1))); CC.scrollToY(stepY(n)); } }, { passive: true });
}
if (!document.createElement('canvas').getContext('webgl2') && !document.createElement('canvas').getContext('webgl')) { fallback(); }
else if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { io.disconnect(); init().catch(err => { console.warn(err); fallback(); }); } });
  io.observe(section);
} else init();
