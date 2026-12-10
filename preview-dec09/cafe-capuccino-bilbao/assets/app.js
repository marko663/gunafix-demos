(function(){
"use strict";
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var fine=matchMedia('(hover: hover) and (pointer: fine)').matches;
var $=function(s,c){return (c||document).querySelector(s)}, $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
function bp(){var w=innerWidth;return w<=767?'phone':(w<=1024?'tablet':'laptop')}
var mode=bp();
window.CC={mode:mode, reduce:reduce, fine:fine};
var lenis=null;
if(!reduce && fine && mode==='laptop' && window.Lenis){ lenis=new Lenis({duration:1.2,smoothWheel:true}); (function raf(t){lenis.raf(t);requestAnimationFrame(raf)})(performance.now()); }
function scrollToY(y,instant){ if(lenis) lenis.scrollTo(y,{immediate:!!instant}); else window.scrollTo({top:y,behavior:instant?'auto':'smooth'}); }
window.CC.scrollToY=scrollToY;
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function slug(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}
window.CC.slug=slug;

/* nav */
var nav=$('#nav');
addEventListener('scroll',function(){ nav.classList.toggle('solid',scrollY>60); },{passive:true});
var burger=$('#burger'), sheet=$('#sheet');
function setSheet(o){ sheet.classList.toggle('open',o); sheet.setAttribute('aria-hidden',!o); burger.setAttribute('aria-expanded',o); burger.setAttribute('aria-label',o?'Cerrar menú':'Abrir menú'); }
burger.addEventListener('click',function(){ setSheet(!sheet.classList.contains('open')); });
addEventListener('keydown',function(e){ if(e.key==='Escape'){ setSheet(false); closeRev(); closeLb(); } });
var zig=$('#zig');
function wipe(fn){ if(reduce){fn();return;} zig.className='zig in'; setTimeout(function(){ fn(); zig.className='zig out'; setTimeout(function(){ zig.className='zig'; },620); },720); }
function bindAnchors(root){ $$('a[href^="#"]',root).forEach(function(a){ if(a.dataset.b) return; a.dataset.b=1; a.addEventListener('click',function(e){
  var id=a.getAttribute('href'); var t=$(id.length>1?id:'#top'); if(!t) return; e.preventDefault();
  wipe(function(){ setSheet(false); var off=mode==='phone'?56:(mode==='tablet'?72:84); var y=t.getBoundingClientRect().top+scrollY-(id==='#top'?0:off); scrollToY(y,true); });
}); }); }
bindAnchors(document);
var io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }); },{rootMargin:'0px 0px -12% 0px'});
$$('.rv').forEach(function(el){ io.observe(el); });

/* lightbox */
var lb=$('#lightbox');
function openLb(src,cap){ $('#lbImg').src=src; $('#lbImg').alt=cap; $('#lbCap').textContent=cap; lb.classList.add('open'); lb.setAttribute('aria-hidden','false'); }
function closeLb(){ lb.classList.remove('open'); lb.setAttribute('aria-hidden','true'); }
$('#lbClose').addEventListener('click',closeLb);

/* menu */
var IMG=function(k){return 'assets/img/'+k+'.webp'};
window.CC.menu = fetch('assets/menu.json').then(function(r){return r.json()});
window.CC.menu.then(function(M){
  var idx=$('#cindex'), box=$('#menu');
  idx.innerHTML=M.categorias.map(function(c,i){return '<a href="#cat-'+c.id+'"'+(i?'':' class="on"')+'>'+esc(c.nombre)+'</a>'}).join('');
  box.innerHTML=M.categorias.map(function(c,i){
    return '<div class="mcat'+(i===0?' open':'')+'" id="cat-'+c.id+'"><h3 tabindex="0" role="button" aria-expanded="'+(i===0)+'">'+esc(c.nombre)+'<span class="cnt">'+c.items.length+'</span><span class="chev" aria-hidden="true">⌄</span></h3><div class="mrows">'+
      c.items.map(function(it){
        var has=!!it.img; var ask=!/€/.test(it.p);
        return '<div class="mrow'+(has?' has':'')+'" id="row-'+slug(it.n)+'"'+(has?' data-img="'+IMG(it.img)+'"':'')+'><div class="body"><div class="top"><span class="nm">'+esc(it.n)+'</span><span class="lead"></span><span class="pr'+(ask?' ask':'')+'">'+esc(it.p)+'</span></div>'+(it.d?'<p class="ds">'+esc(it.d)+'</p>':'')+(has?'<span class="inline" style="background-image:url('+IMG(it.img)+')"></span>':'')+'</div>'+(has?'<button class="thumb" style="background-image:url('+IMG(it.img)+')" aria-label="Ver foto: '+esc(it.n)+'"></button>':'')+'</div>';
      }).join('')+'</div></div>';
  }).join('');
  bindAnchors(idx);
  // phone accordion
  $$('.mcat h3',box).forEach(function(h){ function t(){ if(bp()!=='phone') return; var o=h.parentNode.classList.toggle('open'); h.setAttribute('aria-expanded',o); } h.addEventListener('click',t); h.addEventListener('keydown',function(e){ if(e.key==='Enter'||e.key===' '){e.preventDefault();t();} }); });
  // thumbs → lightbox (phone)
  $$('.thumb',box).forEach(function(b){ b.addEventListener('click',function(e){ e.stopPropagation(); openLb(b.parentNode.dataset.img, $('.nm',b.parentNode).textContent); }); });
  // tablet tap-expand
  $$('.mrow.has',box).forEach(function(r){ r.addEventListener('click',function(){ if(bp()!=='tablet') return; var was=r.classList.contains('open'); $$('.mrow.open',box).forEach(function(x){x.classList.remove('open')}); if(!was) r.classList.add('open'); }); });
  // laptop cursor preview
  var pv=$('#preview'), px=0,py=0,tx=0,ty=0, on=false;
  if(fine){
    $$('.mrow.has',box).forEach(function(r){ r.addEventListener('mouseenter',function(){ if(bp()!=='laptop')return; pv.style.backgroundImage='url('+r.dataset.img+')'; pv.classList.add('on'); on=true; }); r.addEventListener('mouseleave',function(){ pv.classList.remove('on'); on=false; }); });
    addEventListener('pointermove',function(e){ tx=e.clientX+120; ty=e.clientY; },{passive:true});
    (function loop(){ px+=(tx-px)*.15; py+=(ty-py)*.15; if(on) pv.style.transform='translate('+px+'px,'+py+'px) scale(1)'; else pv.style.transform='translate('+px+'px,'+py+'px) scale(.6)'; requestAnimationFrame(loop); })();
  }
  // scroll-spy
  var cats=$$('.mcat',box), links=$$('a',idx);
  var sp=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ var i=cats.indexOf(e.target); links.forEach(function(l,j){l.classList.toggle('on',j===i)}); if(bp()==='tablet'&&links[i]) idx.scrollTo({left:links[i].offsetLeft-44,behavior:'smooth'}); } }); },{rootMargin:'-30% 0px -60% 0px'});
  cats.forEach(function(c){sp.observe(c)});
  // pita strip
  var find=function(n){ var r=null; M.categorias.forEach(function(c){ c.items.forEach(function(it){ if(it.n===n) r=it; }); }); return r; };
  $('#pitaRow').innerHTML=['Falafel (3 unidades)','Kafta (3 unidades)','Ramsés'].map(function(n,i){ var it=find(n); return '<figure class="pcard rv" style="--ry:'+(i===0?'8deg':i===1?'0deg':'-8deg')+'"><div class="ph"><img src="'+IMG(it.img)+'" alt="'+esc(it.n)+': '+esc(it.d)+'" loading="lazy" width="800" height="700"></div><figcaption>'+esc(it.n)+'<b>'+esc(it.p)+'</b></figcaption></figure>'; }).join('');
  $$('#pitaRow .rv').forEach(function(el){ io.observe(el); });
}).catch(function(){ $('#menu').innerHTML='<p class="mnote">Consulta la carta llamando al <a href="tel:+34722640599">722 64 05 99</a>.</p>'; });

/* reviews */
var R=window.CC_REVIEWS||[];
function rc(v,extra){ var dots=''; if(v.r){ for(var i=0;i<5;i++) dots+='<i></i>'; dots='<div class="dots" aria-label="'+v.r+' de 5">'+dots+'</div>'; }
  return '<article class="rcard'+(extra||'')+'">'+dots+'<q>'+esc(v.t)+'</q>'+(v.en?'<q class="en" hidden lang="en">'+esc(v.en)+'</q><button class="tog">Read the original</button>':'')+'<footer><span class="who">'+esc(v.n)+'</span><span class="chip">'+esc(v.s)+'</span>'+(v.d?'<span class="date">'+v.d+'</span>':'')+'</footer></article>'; }
var feat=R.filter(function(v){return v.f});
var A=[],B=[]; feat.forEach(function(v,i){ (i%2?B:A).push(rc(v)); });
$('#colA').innerHTML=A.concat(A).join(''); $('#colB').innerHTML=B.concat(B).join('');
var g2=$('#opGrid2'); var intro=$('.ocenter').cloneNode(true); intro.className='op-head2 op-intro'; 
g2.innerHTML=R.map(function(v,i){return rc(v,i>=6?' more':'')}).join(''); g2.insertBefore(intro,g2.firstChild);
var opS=$('#opiniones'); var introP=intro.cloneNode(true); introP.className='op-intro op-intro-p'; opS.insertBefore(introP,$('#opCar'));
$('#opCar').innerHTML=feat.map(function(v){return rc(v)}).join('');
$('#opDots').innerHTML=feat.map(function(_,i){return '<i'+(i?'':' class="on"')+'></i>'}).join('');
$('#revAll').innerHTML=R.map(function(v){return rc(v)}).join('');
$$('.tog').forEach(function(b){ b.addEventListener('click',function(){ var c=b.parentNode; var es=$('q:not(.en)',c), en=$('q.en',c); var showEn=en.hidden; en.hidden=!showEn; es.hidden=showEn; b.textContent=showEn?'Ver en español':'Read the original'; }); });
$('#opMore').addEventListener('click',function(){ var a=g2.classList.toggle('all'); this.textContent=a?'Ver menos':'Ver más'; });
var car=$('#opCar'); car.addEventListener('scroll',function(){ var w=car.firstElementChild?car.firstElementChild.offsetWidth+14:1; var i=Math.round(car.scrollLeft/w); $$('#opDots i').forEach(function(d,j){d.classList.toggle('on',j===i)}); },{passive:true});
var rs=$('#revSheet');
function closeRev(){ rs.classList.remove('open'); rs.setAttribute('aria-hidden','true'); if(lenis) lenis.start(); }
$$('#opAllBtn, .op-intro .pill').forEach(function(b){ b.removeAttribute('id'); b.addEventListener('click',function(){ rs.classList.add('open'); rs.setAttribute('aria-hidden','false'); if(lenis) lenis.stop(); }); });
$('#revClose').addEventListener('click',closeRev);
if(!reduce){ var cA=$('#colA'), cB=$('#colB'), og=$('#opGrid');
  addEventListener('scroll',function(){ if(bp()!=='laptop') return; var r=og.getBoundingClientRect(); var p=(innerHeight-r.top)/(innerHeight+r.height); p=Math.max(0,Math.min(1,p)); var hA=cA.scrollHeight/2; cA.style.transform='translateY('+(-p*hA*0.9)+'px)'; cB.style.transform='translateY('+(-hA*0.9+p*hA*0.9)+'px)'; },{passive:true}); }

/* storefront tilt */
var ogP=$('#ogPhoto');
if(fine) ogP.addEventListener('pointermove',function(e){ var r=ogP.getBoundingClientRect(); var x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5; var c=$('.og-card',ogP); c.style.setProperty('--ty',(x*12)+'deg'); c.style.setProperty('--tx',(-y*8)+'deg'); });

/* hours (Europe/Madrid) */
var H=window.CC_HOURS, days=['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
var parts=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Madrid',weekday:'short',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date());
function pv(t){return parts.find(function(p){return p.type===t}).value}
var wd={Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6}[pv('weekday')], hm=(+pv('hour'))%24*60+(+pv('minute'));
function m(s){var a=s.split(':');return +a[0]*60+ +a[1]}
function fr(r){return r.length? r.map(function(x){return x[0]+' – '+x[1]}).join(' · ') : 'Cerrado'}
var open=H[wd].some(function(r){return hm>=m(r[0])&&hm<m(r[1])});
var rows=[1,2,3,4,5,6,0].map(function(d){return '<tr'+(d===wd?' class="today"':'')+'><td>'+days[d]+'</td><td>'+fr(H[d])+'</td></tr>'}).join('');
$('#hTable tbody').innerHTML=rows; $('#hTable2 tbody').innerHTML=rows;
var now=$('#now'); now.classList.toggle('closed',!open); now.textContent=(open?'Abierto ahora':'Cerrado ahora')+' · Hoy, '+days[wd].toLowerCase()+': '+fr(H[wd]);

/* map */
var mapEl=$('#map');
function loadMap(){ if(innerWidth<768||mapEl.dataset.ready) return; mapEl.dataset.ready=1;
  var l=document.createElement('link'); l.rel='stylesheet'; l.href='assets/vendor/leaflet.css'; document.head.appendChild(l);
  var s=document.createElement('script'); s.src='assets/vendor/leaflet.js'; s.onload=function(){
    var ll=[+mapEl.dataset.lat,+mapEl.dataset.lng];
    var mm=L.map(mapEl,{scrollWheelZoom:false,dragging:fine,tap:false}).setView(ll,16);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap'}).addTo(mm);
    L.marker(ll,{icon:L.divIcon({className:'',html:'<div class="cpin"></div>',iconSize:[40,40],iconAnchor:[20,20]}),alt:'Café Capuccino'}).addTo(mm);
    $('#mapTap').addEventListener('click',function(){ mapEl.classList.add('active'); mm.dragging.enable(); });
  }; document.body.appendChild(s); }
new IntersectionObserver(function(es){ if(es[0].isIntersecting) loadMap(); },{rootMargin:'400px'}).observe(mapEl);

/* sticky bar */
var sb=$('#stickybar'), ly=scrollY;
addEventListener('scroll',function(){ var y=scrollY; if(Math.abs(y-ly)>6){ sb.classList.toggle('hide',y>ly&&y>200); ly=y; } },{passive:true});
/* cursor */
if(fine && !reduce){ var cu=$('#cursor'), ct=$('#cursorT'), cx=0,cy=0,tx2=0,ty2=0;
  addEventListener('pointermove',function(e){ tx2=e.clientX; ty2=e.clientY; cu.classList.add('on'); var t=e.target.closest&&e.target.closest('.og-card,.pcard'); ct.textContent = window.CC.hoverPlate ? 'Ver en la carta' : (t?'Abrir':''); },{passive:true});
  $$('.og-card').forEach(function(c){ c.addEventListener('click',function(){ openLb($('img',c).src,'Café Capuccino, Calle de Gordóniz 2'); }); });
  (function loop(){ cx+=(tx2-cx)*.2; cy+=(ty2-cy)*.2; cu.style.transform='translate('+cx+'px,'+cy+'px)'; requestAnimationFrame(loop); })(); }
addEventListener('resize',function(){ var mm=bp(); if(mm!==mode){ mode=mm; window.CC.mode=mm; } });
})();
