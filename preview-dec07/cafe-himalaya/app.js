/* GunaFix batch G runtime: smooth scroll, reveals, live hours, menu tabs, lightbox, and one CSS-3D centrepiece per site. Real photos only. */
(function(){
'use strict';
var D=document,H=D.documentElement,W=window;
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
var CFG=W.SITE||{};
function $(s,r){return (r||D).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||D).querySelectorAll(s))}
function clamp(v,a,b){return v<a?a:v>b?b:v}
function dev(){var w=innerWidth;return w<=767?'phone':(w<=1024?'tablet':'laptop')}
if(RM||!W.gsap)H.classList.add('no-motion');

/* ---- mobile sheet menu ---- */
var bg=$('.burger');
if(bg){bg.addEventListener('click',function(){var o=H.classList.toggle('menu-open');bg.setAttribute('aria-expanded',o)});
$$('.sheet a').forEach(function(a){a.addEventListener('click',function(){H.classList.remove('menu-open')})});}

/* ---- live open/closed from the venue's own hours, in the venue's timezone ---- */
(function(){
  var hrs=CFG.hours;if(!hrs)return;
  var tz=CFG.tz,now=new Date();
  var parts=new Intl.DateTimeFormat('en-GB',{timeZone:tz,weekday:'short',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(now);
  var g={};parts.forEach(function(p){g[p.type]=p.value});
  var days=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];var di=days.indexOf(g.weekday);
  var mins=(+g.hour%24)*60+(+g.minute);
  function m(s){var a=s.split(':');return +a[0]*60+(+a[1])}
  var today=hrs[di]||[],open=false,next=null;
  today.forEach(function(r){var a=m(r[0]),b=m(r[1]);if(b<=a)b+=1440;if(mins>=a&&mins<b)open=r;if(mins<a&&!next)next=r});
  var y=hrs[(di+6)%7]||[];y.forEach(function(r){var a=m(r[0]),b=m(r[1]);if(b<=a&&mins<b-0)open=r});
  $$('[data-open]').forEach(function(el){
    var t=el.querySelector('span');
    if(open){el.classList.add('is-open');t.textContent='Open now · until '+open[1]}
    else if(next){t.textContent='Closed now · opens '+next[0]}
    else{var nm=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],j,txt='Closed now';for(j=1;j<8;j++){var d=hrs[(di+j)%7];if(d&&d.length){txt='Closed now · opens '+(j===1?'tomorrow':nm[(di+j)%7])+' '+d[0][0];break}}t.textContent=txt}
  });
  $$('.hours tr').forEach(function(tr,i){if(i===di)tr.classList.add('today')});
})();

/* ---- menu tabs ---- */
$$('.tabs').forEach(function(tl){
  var tabs=$$('.tab',tl);
  tabs.forEach(function(t){t.addEventListener('click',function(){
    tabs.forEach(function(x){x.setAttribute('aria-selected','false');$('#'+x.getAttribute('aria-controls')).classList.remove('on')});
    t.setAttribute('aria-selected','true');$('#'+t.getAttribute('aria-controls')).classList.add('on');
    if(W.ScrollTrigger)ScrollTrigger.refresh();
  })});
});

/* ---- lightbox ---- */
var lb=D.createElement('div');lb.className='lb';lb.innerHTML='<img alt="">';D.body.appendChild(lb);
lb.addEventListener('click',function(){lb.classList.remove('on')});
$$('[data-lb]').forEach(function(el){el.addEventListener('click',function(){var i=lb.firstChild;i.src=el.getAttribute('data-lb');i.alt=el.getAttribute('data-cap')||'';lb.classList.add('on')})});

if(RM||!W.gsap){initStatic();return}
gsap.registerPlugin(ScrollTrigger);

/* ---- Lenis smooth scroll (laptop/tablet pointer devices) ---- */
if(W.Lenis&&matchMedia('(pointer:fine)').matches){
  var lenis=new Lenis({lerp:.11,wheelMultiplier:1});
  lenis.on('scroll',ScrollTrigger.update);
  gsap.ticker.add(function(t){lenis.raf(t*1000)});gsap.ticker.lagSmoothing(0);
  $$('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){var id=a.getAttribute('href');if(id.length>1&&$(id)){e.preventDefault();lenis.scrollTo(id,{offset:-70})}})});
}

/* ---- reveals ---- */
$$('[data-r]').forEach(function(el){
  gsap.to(el,{opacity:1,y:0,duration:1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%'}});
});
/* hero entrance + parallax depth */
var hb=$('.hero-bg img'),hm=$('.hero-media img');
gsap.from('.hero h1 .ln',{yPercent:110,opacity:0,duration:1.1,ease:'power4.out',stagger:.09,delay:.1});
if(hb)gsap.to(hb,{yPercent:12,scale:1.16,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
if(hm)gsap.fromTo(hm,{scale:1.18},{scale:1,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
$$('.story-media .ph img').forEach(function(im,i){gsap.fromTo(im,{yPercent:-8},{yPercent:8,ease:'none',scrollTrigger:{trigger:im.parentNode,scrub:true}})});

/* ---- 3D centrepieces ---- */
var st=$('[data-3d]');if(st){var k=st.getAttribute('data-3d');setTimeout(function(){(MOD[k]||function(){})(st);ScrollTrigger.refresh()},0)}

function initStatic(){$$('[data-r]').forEach(function(el){el.style.opacity=1;el.style.transform='none'})}
})();

/* Each module builds a genuinely 3D object from the venue's own photographs using CSS transforms. */
var MOD={
 /* Cafe Himalaya: a slowly turning drum of dishes, like a prayer wheel. Scroll turns it, drag spins it. */
 ring:function(st){
  var ring=st.querySelector('.ring'),faces=[].slice.call(ring.children),n=faces.length,rot=0,vel=0,drag=null;
  function lay(){var w=faces[0].offsetWidth,r=Math.round(w/2/Math.tan(Math.PI/n))+18;faces.forEach(function(f,i){f.style.transform='rotateY('+(i*360/n)+'deg) translateZ('+r+'px)'});ring.style.setProperty('--r',r+'px')}
  lay();addEventListener('resize',lay);
  var base=0;ScrollTrigger.create({trigger:st,start:'top bottom',end:'bottom top',onUpdate:function(s){base=s.progress*-300}});
  st.addEventListener('pointerdown',function(e){drag={x:e.clientX,r:rot};st.setPointerCapture(e.pointerId)});
  st.addEventListener('pointermove',function(e){if(!drag)return;var d=(e.clientX-drag.x)*.35;vel=d-(rot-drag.r);rot=drag.r+d});
  st.addEventListener('pointerup',function(){drag=null});
  gsap.ticker.add(function(){if(!drag){rot+=vel;vel*=.94;rot-=.04}
    ring.style.transform='translateZ(calc(var(--r) * -1)) rotateX(-8deg) rotateY('+(rot+base)+'deg)';
    faces.forEach(function(f,i){var a=((i*360/n+rot+base)%360+360)%360;var c=Math.cos(a*Math.PI/180);f.style.opacity=(.35+.65*Math.max(0,c)).toFixed(3);f.style.filter='brightness('+(.55+.45*Math.max(0,c)).toFixed(3)+')'})});
 },
 /* d'Carlo: build-your-own pasta as four 3D cards that flip one by one as you scroll (or tap). */
 flip:function(st){
  var cards=[].slice.call(st.querySelectorAll('.flip'));
  cards.forEach(function(c){c.addEventListener('click',function(){c.classList.toggle('turned')})});
  if(innerWidth<=767){cards.forEach(function(c){ScrollTrigger.create({trigger:c,start:'top 65%',onEnter:function(){c.classList.add('turned')}})});return}
  var tl=gsap.timeline({scrollTrigger:{trigger:st,start:'top 70%',end:'bottom 45%',scrub:.6}});
  cards.forEach(function(c,i){tl.to(c.querySelector('.flip-in'),{rotateY:180,ease:'power2.inOut',duration:1},i*.55)});
  st.addEventListener('pointermove',function(e){var r=st.getBoundingClientRect();var x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;gsap.to(st.querySelector('.flips'),{rotateY:x*10,rotateX:-y*8,duration:.6})});
 },
 /* Laing's: a stack of real postcards from the farm shop that fans out into 3D space as you scroll. */
 fan:function(st){
  var cards=[].slice.call(st.querySelectorAll('.pc')),n=cards.length,ph=innerWidth<=767,tb=innerWidth<=1024;
  cards.forEach(function(c,i){gsap.set(c,{zIndex:n-i,rotateZ:(i-(n-1)/2)*2,y:i*2})});
  var tl=gsap.timeline({scrollTrigger:{trigger:st,start:'top 75%',end:'bottom 35%',scrub:.8}});
  cards.forEach(function(c,i){var t=i-(n-1)/2;
    tl.to(c,{x:t*(ph?44:tb?96:150),y:Math.abs(t)*(ph?14:26),z:-Math.abs(t)*(ph?40:90),rotateY:t*-14,rotateZ:t*(ph?5:7),ease:'power2.out',duration:1},0)});
  st.addEventListener('pointermove',function(e){var r=st.getBoundingClientRect();var x=(e.clientX-r.left)/r.width-.5;gsap.to(st.querySelector('.deck'),{rotateY:x*16,rotateX:6,duration:.8})});
 },
 /* Impresso: a glass-cabinet coverflow; cards turn in 3D around the centre as you drag or scroll. */
 coverflow:function(st){
  var track=st.querySelector('.cf'),items=[].slice.call(track.children),pos=0,target=0,drag=null,n=items.length;
  function step(){return innerWidth<=767?150:innerWidth<=1024?210:260}
  ScrollTrigger.create({trigger:st,start:'top bottom',end:'bottom top',onUpdate:function(s){if(!drag)target=s.progress*(n-1)}});
  st.addEventListener('pointerdown',function(e){drag={x:e.clientX,p:target};st.setPointerCapture(e.pointerId)});
  st.addEventListener('pointermove',function(e){if(drag)target=clamp2(drag.p-(e.clientX-drag.x)/step(),0,n-1)});
  st.addEventListener('pointerup',function(){drag=null;target=Math.round(target)});
  function clamp2(v,a,b){return v<a?a:v>b?b:v}
  gsap.ticker.add(function(){pos+=(target-pos)*.09;var s=step();
    items.forEach(function(it,i){var d=i-pos,ad=Math.abs(d);
      it.style.transform='translateX('+(d*s*(ad<1?1:.72+.28/ad))+'px) translateZ('+(-ad*170)+'px) rotateY('+(Math.max(-1,Math.min(1,d))*-52)+'deg)';
      it.style.zIndex=100-Math.round(ad*10);it.style.opacity=ad>3.6?0:1;it.style.filter='brightness('+(1-Math.min(ad,3)*.17)+')'})});
 },
 /* Royal Oak: the hanging inn sign, double-sided with real photos, swings on its bracket and turns as you scroll past. */
 sign:function(st){
  var sg=st.querySelector('.sign'),sw=0,v=0,last=scrollY,tx=0,ty=0;
  var turn={v:0};ScrollTrigger.create({trigger:st,start:'top 80%',end:'bottom 20%',scrub:.8,onUpdate:function(s){var q=Math.min(1,Math.max(0,(s.progress-.5)/.17));q=q*q*(3-2*q);turn.v=q*180}});
  addEventListener('scroll',function(){var d=scrollY-last;last=scrollY;v+=clamp2(d*.05,-3,3)},{passive:true});
  st.addEventListener('pointermove',function(e){var r=st.getBoundingClientRect();tx=((e.clientX-r.left)/r.width-.5)*24;ty=((e.clientY-r.top)/r.height-.5)*-10});
  st.addEventListener('pointerleave',function(){tx=ty=0});
  function clamp2(x,a,b){return x<a?a:x>b?b:x}
  var t0=performance.now();
  gsap.ticker.add(function(){var t=(performance.now()-t0)/1000;v+=-sw*.04;v*=.95;sw+=v;
    var idle=Math.sin(t*1.1)*2.2;
    sg.style.transform='rotateX('+(sw+idle+ty)+'deg) rotateY('+(turn.v+tx)+'deg)'});
 },
 /* Nurtch: a zig-zag folded board of photos that opens flat as you scroll. */
 fold:function(st){
  var f=st.querySelector('.fold'),ps=[].slice.call(f.children),n=ps.length,o={v:0},tx=0;
  function lay(){var w=ps[0].offsetWidth,h=ps[0].offsetHeight,rows=innerWidth<=767?2:1,per=Math.ceil(n/rows),a=(1-o.v)*62*Math.PI/180,step=w*Math.cos(a),tot=step*(per-1);
    ps.forEach(function(p,k){var r=Math.floor(k/per),i=k%per,ang=(i%2?-1:1)*(1-o.v)*62,y=rows>1?(r-(rows-1)/2)*(h+18):0;p.style.transform='translate3d('+(i*step-tot/2)+'px,'+y+'px,0) rotateY('+ang+'deg)'});
    f.style.transform='rotateX(8deg) rotateY('+tx+'deg)'}
  gsap.to(o,{v:1,ease:'none',scrollTrigger:{trigger:st,start:'top 85%',end:'center 45%',scrub:.8},onUpdate:lay});
  st.addEventListener('pointermove',function(e){var r=st.getBoundingClientRect();tx=((e.clientX-r.left)/r.width-.5)*18;lay()});
  addEventListener('resize',lay);lay();
 },
 /* George & Dragon: a six-sided cube of the pub, its food and its garden, turned by scroll and by your pointer. */
 cube:function(st){
  var cb=st.querySelector('.cube'),rx=-14,ry=-24,px=0,py=0,dr=null;
  ScrollTrigger.create({trigger:st,start:'top bottom',end:'bottom top',onUpdate:function(s){ry=-24-s.progress*360;rx=-14+Math.sin(s.progress*Math.PI*2)*-22}});
  st.addEventListener('pointerdown',function(e){dr={x:e.clientX,y:e.clientY,px:px,py:py};st.setPointerCapture(e.pointerId)});
  st.addEventListener('pointermove',function(e){if(dr){px=dr.px+(e.clientX-dr.x)*.4;py=dr.py-(e.clientY-dr.y)*.3}});
  st.addEventListener('pointerup',function(){dr=null});
  var cx=rx,cy=ry;gsap.ticker.add(function(){cx+=(rx+py-cx)*.08;cy+=(ry+px-cy)*.08;cb.style.transform='translateZ(calc(var(--s) / -2)) rotateX('+cx+'deg) rotateY('+cy+'deg)'});
 }
};
