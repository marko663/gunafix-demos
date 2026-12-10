(function(){
"use strict";
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
var fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
var $=function(s,c){return (c||document).querySelector(s)}, $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
function bp(){var w=innerWidth;return w<=767?'phone':(w<=1024?'tablet':'laptop')}
var mode=bp();
var lenis=null;
if(!reduce && fine && mode==='laptop' && window.Lenis){ lenis=new Lenis({duration:1.2,smoothWheel:true}); (function raf(t){lenis.raf(t);requestAnimationFrame(raf)})(performance.now()); }
function scrollToY(y,instant){ if(lenis) lenis.scrollTo(y,{immediate:!!instant}); else window.scrollTo({top:y,behavior:instant?'auto':'smooth'}); }

/* hero intro */
$$('.h1 .l').forEach(function(l,i){ l.innerHTML='<span style="transition-delay:'+(i*0.09)+'s">'+l.textContent+'</span>'; });
requestAnimationFrame(function(){ setTimeout(function(){ document.body.classList.add('loaded'); var hi=$('.hero-img'); hi.style.setProperty('--z',1); },60); });

/* nav */
var nav=$('#nav'), hero=$('.hero'), ledp=$('#ledp');
function onScroll(){
  var y=scrollY, max=document.documentElement.scrollHeight-innerHeight;
  nav.classList.toggle('solid', y > (mode==='tablet'? 40 : hero.offsetHeight-90));
  ledp.style.setProperty('--p', max>0? (y/max).toFixed(4):0);
  if(!reduce && mode!=='tablet') $('.hero-img').style.setProperty('--py', Math.min(y, innerHeight)*0.12+'px');
}
addEventListener('scroll',onScroll,{passive:true}); onScroll();
var burger=$('#burger'), sheet=$('#sheet');
function setSheet(o){ sheet.classList.toggle('open',o); sheet.setAttribute('aria-hidden',!o); burger.setAttribute('aria-expanded',o); burger.setAttribute('aria-label',o?'Cerrar menú':'Abrir menú'); }
burger.addEventListener('click',function(){ setSheet(!sheet.classList.contains('open')); });
addEventListener('keydown',function(e){ if(e.key==='Escape'){ setSheet(false); closeRev(); closeLb(); } });

/* marble wipe transitions */
var wipe=$('#wipe');
function marble(fn){ if(reduce){fn();return;} wipe.className='marble-wipe in'; setTimeout(function(){ fn(); wipe.className='marble-wipe out'; setTimeout(function(){ wipe.className='marble-wipe'; },650); },620); }
$$('a[href^="#"]').forEach(function(a){ a.addEventListener('click',function(e){
  var id=a.getAttribute('href'); var t=$(id.length>1?id:'#top'); if(!t) return; e.preventDefault();
  marble(function(){ setSheet(false); var off = mode==='phone'?56:(mode==='tablet'?72:88); var y=t.getBoundingClientRect().top+scrollY-(id==='#barra'||id==='#top'?0:off); scrollToY(y,true); });
}); });

/* reveals */
var io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }); },{rootMargin:'0px 0px -12% 0px'});
$$('.rv').forEach(function(el){ io.observe(el); });

/* ---------- LA BARRA: 3D dolly ---------- */
var barra=$('#barra'), track=$('#track'), bar=$('#bar'), boards=$$('.board'), vp=$('#vp');
var caps=[
 ['La ventana: Bar Café Duplex.','Anselma de Salces Kalea, 1, Bilbao. Café y pinchos gourmet.'],
 ['Pintxos.','Tortilla, piquillo y jamón sobre pan de aceitunas, y croquetas: los pintxos de la barra, en su propia foto.'],
 ['Vinos.','Rioja en la barra y una amplia carta de bebidas, con música bailable.'],
 ['El local.','“se puede reservar la parte de arriba” · Juantxu Puente, en Google'],
 ['La barra.','“El mejor café de Bilbao!” · Karmele Matellan, en Google']
];
var G={};
function layout(){
  var cfg = mode==='laptop'? {gap:760, focus:5640, barW:1100, bw:520} : (mode==='tablet'? {gap:700, focus:5720, barW:800, bw:(innerWidth>innerHeight?440:380)} : {gap:600, focus:5780, barW:520, bw:innerWidth*0.76});
  G=cfg; G.n = mode==='phone'?4:5;
  boards.forEach(function(b,i){
    var x = mode==='laptop' ? (cfg.barW-cfg.bw)/2 + (i%2? 150 : -40) : (cfg.barW-cfg.bw)/2 + (mode==='tablet'? (i%2?40:-40) : 0);
    b.style.left = x+'px';
    b.style.bottom = (6000 - (cfg.focus - i*cfg.gap))+'px';
  });
}
layout();
addEventListener('resize',function(){ var m=bp(); if(m!==mode){ mode=m; layout(); buildReviews(); } else layout(); });
var capH=$('#capH'), capT=$('#capT'), capN=$('#capN'), lastCap=-1, cur=0, ptr={x:.5,y:.5}, ptrL={x:.5,y:.5};
function setCap(i){ if(i===lastCap) return; lastCap=i; capH.textContent=caps[i][0]; capT.textContent=caps[i][1]; capN.textContent='0'+(i+1); var c=$('#cap'); c.classList.remove('swap'); void c.offsetWidth; c.classList.add('swap'); $('.cap-n').lastChild.textContent=' / 0'+G.n; }
if(fine) addEventListener('pointermove',function(e){ ptr.x=e.clientX/innerWidth; ptr.y=e.clientY/innerHeight; },{passive:true});
var vis=true; new IntersectionObserver(function(es){ vis=es[0].isIntersecting; }).observe(barra);
var stairs=$('#stairs'), bloom=$('#bloom'), horizon=$('.horizon');
function prog(){ var r=barra.getBoundingClientRect(); var tot=barra.offsetHeight-innerHeight; return Math.min(1,Math.max(0,-r.top/(tot||1))); }
function frame(t){
  requestAnimationFrame(frame);
  if(reduce||!vis) return;
  cur += (prog()-cur)*0.1;
  var pp = Math.min(1, cur/0.88), n=G.n, steps=n-1, time=t/1000;
  track.style.setProperty('--dolly', (pp*steps*G.gap)+'px');
  boards.forEach(function(b,i){
    if(i>=n) return;
    var d = pp*steps - i;
    var lift = d<0 ? Math.max(-28, 28*d) : Math.min(6, 10*d);
    var far = mode==='laptop' ? -2.6 : -1.5; var op = d>0.55 ? Math.max(0, 1-(d-0.55)/0.4) : (d < far ? Math.max(mode==='laptop'?0.25:0, 1+(d-far)*1.4) : 1);
    b.style.setProperty('--lift', lift+'deg'); b.style.setProperty('--op', op.toFixed(3));
    b.style.setProperty('--bob', (Math.sin(time*2*Math.PI/(5+i*.5)+i)*3)+'px');
    var on = Math.abs(d)<0.4; b.style.setProperty('--tago', on?1:0); b.style.setProperty('--tagy', on?'0px':'12px');
    b.style.visibility = op<=0.01 ? 'hidden':'visible';
  });
  setCap(Math.min(steps, Math.max(0, Math.round(pp*steps))));
  ptrL.x += (ptr.x-ptrL.x)*.07; ptrL.y += (ptr.y-ptrL.y)*.07;
  if(fine && mode==='laptop'){ bar.style.setProperty('--yaw', ((ptrL.x-.5)*-10)+'deg'); bloom.style.setProperty('--bx', ptrL.x*innerWidth+'px'); bloom.style.setProperty('--by', ptrL.y*innerHeight+'px'); }
  vp.style.setProperty('--led', (0.85+0.15*Math.sin(time*Math.PI/3)).toFixed(3));
  horizon.style.setProperty('--hz', (0.7*(1-pp*0.6)).toFixed(3)); horizon.style.setProperty('--hzy', (Math.sin(time/3)*6)+'px');
  var s = cur>0.9 ? (1-(cur-0.9)/0.1)*100 : 100; stairs.style.setProperty('--st', s+'%');
}
requestAnimationFrame(frame);
/* board taps */
var lb=$('#lightbox');
function closeLb(){ lb.classList.remove('open'); lb.setAttribute('aria-hidden','true'); }
$('#lbClose').addEventListener('click',closeLb);
boards.forEach(function(b,i){ b.addEventListener('click',function(){
  if(mode==='phone' || reduce){ $('#lbImg').src=$('img',b).src; $('#lbImg').alt=$('img',b).alt; $('#lbCap').textContent=caps[i][0]; lb.classList.add('open'); lb.setAttribute('aria-hidden','false'); }
  else if(mode==='tablet'){ var up=b.style.getPropertyValue('--raise')==='40px'; b.style.setProperty('--raise', up?'0px':'40px'); b.style.setProperty('--tago',1); }
}); });

/* ---------- video facade ---------- */
var yt=$('#yt');
yt.addEventListener('click',function(){ var f=document.createElement('iframe'); f.src='https://www.youtube-nocookie.com/embed/K7CnJrBNyhY?autoplay=1&rel=0'; f.title='Bar Café Duplex (YouTube)'; f.allow='autoplay; encrypted-media; picture-in-picture'; f.allowFullscreen=true; yt.replaceWith(f); f.style.cssText='display:block;width:100%;aspect-ratio:16/9;border:0;max-width:512px;background:#171C28'; });

/* ---------- reviews ---------- */
var R=window.DX_REVIEWS||[];
function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function rc(v,extra){ var dots=''; for(var i=0;i<5;i++) dots+='<i'+(i<v.r?'':' class="off"')+'></i>'; return '<article class="rc'+(extra||'')+'"><div class="dots" aria-label="'+v.r+' de 5">'+dots+'</div><q>'+esc(v.t)+'</q><footer><span class="who">'+esc(v.n)+'</span><span class="src">Google</span>'+(v.d?'<span class="date">'+v.d+'</span>':'')+'</footer></article>'; }
function buildReviews(){
  var feat=R.filter(function(v){return v.f});
  var m=$('#masonry');
  if(mode==='laptop'){ var cols=[[],[],[]]; feat.forEach(function(v,i){ cols[i%3].push(rc(v)); }); m.innerHTML=cols.map(function(c){return '<div class="mcol">'+c.join('')+'</div>'}).join(''); }
  else { m.innerHTML=R.map(function(v,i){ return rc(v, i>=4?' more':''); }).join(''); }
  $('#opCar').innerHTML=feat.map(function(v){return rc(v)}).join('');
  $('#opDots').innerHTML=feat.map(function(_,i){return '<i'+(i?'':' class="on"')+'></i>'}).join('');
  $('#revAll').innerHTML=R.map(function(v){return rc(v)}).join('');
}
buildReviews();
$('#opMore').addEventListener('click',function(){ var all=$('#masonry').classList.toggle('all'); this.textContent=all?'Ver menos':'Ver más'; });
var car=$('#opCar'); car.addEventListener('scroll',function(){ var w=car.firstElementChild?car.firstElementChild.offsetWidth+14:1; var i=Math.round(car.scrollLeft/w); $$('#opDots i').forEach(function(d,j){d.classList.toggle('on',j===i)}); },{passive:true});
var rs=$('#revSheet');
function closeRev(){ rs.classList.remove('open'); rs.setAttribute('aria-hidden','true'); if(lenis) lenis.start(); }
$('#opAllBtn').addEventListener('click',function(){ rs.classList.add('open'); rs.setAttribute('aria-hidden','false'); if(lenis) lenis.stop(); });
$('#revClose').addEventListener('click',closeRev);
/* masonry col parallax (laptop) */
if(!reduce) addEventListener('scroll',function(){ if(mode!=='laptop') return; var c=$('#masonry .mcol:nth-child(2)'); if(!c) return; var r=$('#opiniones').getBoundingClientRect(); c.style.transform='translateY('+(r.top*-0.08)+'px)'; },{passive:true});

/* ---------- hours (Europe/Madrid) ---------- */
var H=window.DX_HOURS, days=['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
var parts=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Madrid',weekday:'short',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date());
function pv(t){return parts.find(function(p){return p.type===t}).value}
var wd={Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6}[pv('weekday')], hm=(+pv('hour'))%24*60+(+pv('minute'));
function m(s){var a=s.split(':');return +a[0]*60+ +a[1]}
var open=H[wd].some(function(r){return hm>=m(r[0])&&hm<m(r[1])});
$$('.status').forEach(function(s){ s.textContent=open?'Abierto ahora':'Cerrado ahora'; s.classList.toggle('closed',!open); });
(wd>=1&&wd<=5? $('#hrowWeek') : $('#hrowWkd')).classList.add('today');
function f(s){return s.replace(/^0/,'')}
$('#weekTable tbody').innerHTML=[1,2,3,4,5,6,0].map(function(d){ return '<tr><td>'+days[d]+(d===wd?' · hoy':'')+'</td><td>'+H[d].map(function(r){return f(r[0])+' – '+f(r[1])}).join(' · ')+'</td></tr>'; }).join('');

/* ---------- map (laptop/iPad, lazy) ---------- */
var mapEl=$('#map');
function loadMap(){
  if(innerWidth<768||mapEl.dataset.ready) return; mapEl.dataset.ready=1;
  var l=document.createElement('link'); l.rel='stylesheet'; l.href='assets/vendor/leaflet.css'; document.head.appendChild(l);
  var s=document.createElement('script'); s.src='assets/vendor/leaflet.js'; s.onload=function(){
    var ll=[+mapEl.dataset.lat,+mapEl.dataset.lng];
    var mm=L.map(mapEl,{scrollWheelZoom:false,dragging:fine,tap:false}).setView(ll,16);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap'}).addTo(mm);
    L.marker(ll,{icon:L.divIcon({className:'',html:'<div class="dpin">D</div>',iconSize:[44,44],iconAnchor:[22,22]}),alt:'Bar Café Duplex'}).addTo(mm);
    $('#mapTap').addEventListener('click',function(){ mapEl.classList.add('active'); mm.dragging.enable(); });
  }; document.body.appendChild(s);
}
new IntersectionObserver(function(es){ if(es[0].isIntersecting) loadMap(); },{rootMargin:'400px'}).observe(mapEl);

/* sticky bar */
var sb=$('#stickybar'), ly=scrollY;
addEventListener('scroll',function(){ var y=scrollY; if(Math.abs(y-ly)>6){ sb.classList.toggle('hide', y>ly && y>200); ly=y; } },{passive:true});

/* cursor */
if(fine && !reduce){
  var cu=$('#cursor'), cx=0, cy=0, tx=0, ty=0;
  addEventListener('pointermove',function(e){ tx=e.clientX; ty=e.clientY; cu.classList.add('on'); var t=e.target.closest&&e.target.closest('.board,.slate-card,.yt'); cu.classList.toggle('big',!!t); },{passive:true});
  (function loop(){ cx+=(tx-cx)*.2; cy+=(ty-cy)*.2; cu.style.transform='translate('+cx+'px,'+cy+'px)'; requestAnimationFrame(loop); })();
}
})();
