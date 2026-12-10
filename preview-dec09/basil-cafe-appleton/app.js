(function(){
"use strict";
var d=document,de=d.documentElement,W=window;
var RM=W.matchMedia('(prefers-reduced-motion: reduce)').matches;
var fine=W.matchMedia('(hover:hover) and (pointer:fine)').matches;
var $=function(s,c){return (c||d).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||d).querySelectorAll(s))};
// doors curtain, once per session
var doors=$('.doors');
try{ if(RM||sessionStorage.getItem('bc-doors')){doors.remove();doors=null}else sessionStorage.setItem('bc-doors','1') }catch(e){}
if(doors){setTimeout(function(){doors.classList.add('open')},550);setTimeout(function(){doors&&doors.remove()},1700)}
// lenis
var lenis=null;
if(!RM&&W.Lenis){lenis=new Lenis({lerp:.09,smoothWheel:true,syncTouch:false});
 if(W.gsap){gsap.ticker.add(function(t){lenis.raf(t*1000)});gsap.ticker.lagSmoothing(0);if(W.ScrollTrigger)lenis.on('scroll',ScrollTrigger.update)}
 else{(function r(t){lenis.raf(t);requestAnimationFrame(r)})(0)}}
function goTo(h){var el=$(h);if(!el)return;var off=h==='#top'?0:-70;if(lenis)lenis.scrollTo(el,{offset:off,duration:1.2});else W.scrollTo({top:el.getBoundingClientRect().top+W.scrollY+off,behavior:RM?'auto':'smooth'})}
// nav
var nav=$('#nav'),drawer=$('#drawer'),scrim=$('#scrim'),burger=$('.burger');
function setDrawer(o){drawer.classList.toggle('open',o);scrim.classList.toggle('on',o);burger.setAttribute('aria-expanded',o);drawer.setAttribute('aria-hidden',!o);d.body.classList.toggle('menu-open',o);if(lenis){o?lenis.stop():lenis.start()}if(o)$('.close',drawer).focus()}
burger.addEventListener('click',function(){setDrawer(true)});$('.close',drawer).addEventListener('click',function(){setDrawer(false)});scrim.addEventListener('click',function(){setDrawer(false)});
d.addEventListener('keydown',function(e){if(e.key==='Escape'){setDrawer(false);closeLb()}});
$$('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){var h=a.getAttribute('href');if(h.length<2)return;var el=$(h);if(!el)return;e.preventDefault();setDrawer(false);var mc=el.classList.contains('mcat');if(mc)el.classList.add('open');if(mc&&!RM&&W.innerWidth<=1024&&W.innerWidth>767)wipe();goTo(h)})});
function onScroll(){nav.classList.toggle('scrolled',W.scrollY>40)}W.addEventListener('scroll',onScroll,{passive:true});onScroll();
// active nav links
var secs=['menu','story','awards','private','gallery','reviews','visit'].map(function(id){return $('#'+id)});
var io0=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){$$('.nav-links a').forEach(function(a){a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id)})}})},{rootMargin:'-45% 0px -50% 0px'});secs.forEach(function(s){s&&io0.observe(s)});
// curtain wipe for iPad category taps
var cw=d.createElement('div');cw.className='curtain-wipe';d.body.appendChild(cw);
function wipe(){cw.animate([{transform:'scaleX(0)',transformOrigin:'left'},{transform:'scaleX(1)',transformOrigin:'left',offset:.5},{transform:'scaleX(0)',transformOrigin:'right'}],{duration:700,easing:'cubic-bezier(.7,0,.2,1)'})}
// button ripple origin
$$('.btn').forEach(function(b){b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();b.style.setProperty('--x',(e.clientX-r.left)+'px');b.style.setProperty('--y',(e.clientY-r.top)+'px')})});
// hero sign tilt / parallax
var sign=$('#sign'),heroBg=$('.hero .bg');
if(!RM){ if(fine){W.addEventListener('pointermove',function(e){if(W.scrollY>W.innerHeight)return;var x=e.clientX/W.innerWidth-.5,y=e.clientY/W.innerHeight-.5;sign.style.transform='rotateY('+(x*20)+'deg) rotateX('+(-y*20)+'deg)';sign.style.boxShadow=(-x*40)+'px '+(30-y*30)+'px 60px rgba(40,0,0,.6)'})}
 else{var t0=performance.now();(function sw(t){if(W.scrollY<W.innerHeight)sign.style.transform='rotateY('+(Math.sin((t-t0)/1600)*4)+'deg) rotateZ('+(Math.sin((t-t0)/2300)*1.5)+'deg)';requestAnimationFrame(sw)})(t0)}
 if(W.innerWidth>767)W.addEventListener('scroll',function(){if(W.scrollY<W.innerHeight*1.2)heroBg.style.transform='translateY('+(W.scrollY*.12)+'px)'},{passive:true});}
// marquee
var tr=$('.marquee .track'),mx=0,dir=-1,lastY=W.scrollY;
if(!RM){(function mq(){var y=W.scrollY;if(y!==lastY){dir=y>lastY?-1:1;lastY=y}var w=tr.firstElementChild.offsetWidth;mx+=dir*.6;if(mx<=-w)mx+=w;if(mx>0)mx-=w;tr.style.transform='translateX('+mx+'px)';requestAnimationFrame(mq)})()}
// reveal
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
$$('.h2,.lead,.card,.rv,.timeline li,.box,.press').forEach(function(el){if(!el.closest('.susan')){el.classList.add('rv-in');io.observe(el)}});
$$('.gal button').forEach(function(b){io.observe(b)});
io.observe($('#awards'));
// count-up
var cnt=$('.count');var ioc=new IntersectionObserver(function(es){if(es[0].isIntersecting){ioc.disconnect();if(RM)return;var t0=performance.now();(function f(t){var p=Math.min(1,(t-t0)/1400);cnt.textContent=Math.round(12*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(t0)}},{threshold:.4});ioc.observe(cnt);
// ===== LAZY SUSAN =====
var P=W.PLATES||[],n=P.length,disc=$('#disc'),tilt=$('#discTilt'),wrap=$('#discWrap'),susan=$('#table'),plates=$$('.plate',disc),prog=$('#susanProg');
var theta=0,target=0,front=-1,dragging=false,lastInput=0,vel=0;
function rx(){return W.innerWidth<=767?54:(W.matchMedia('(pointer:coarse)').matches?56:60)}
function layout(){plates.forEach(function(pl,i){var a=i*360/n;var r=33;pl.style.left=(50+r*Math.sin(a*Math.PI/180))+'%';pl.style.top=(50+r*Math.cos(a*Math.PI/180))+'%';pl.dataset.a=a})}
layout();
var entered=false;
function render(){disc.style.transform='rotateZ('+theta+'deg)';
 var best=0,bd=999;plates.forEach(function(pl,i){var a=+pl.dataset.a;var world=((a-theta)%360+360)%360;var dist=Math.min(world,360-world);if(dist<bd){bd=dist;best=i}});
 plates.forEach(function(pl,i){var a=+pl.dataset.a;var pi=pl.firstElementChild;var f=(i===best);pl.classList.toggle('is-front',f);
  var cr='rotateZ('+(-theta-a)+'deg) rotateZ('+a+'deg)';
  pi.style.transform='rotateZ('+(-theta)+'deg)'+(f?' rotateX('+(-rx()+2)+'deg) translateZ(70px) scale(1.5)':' rotateX(0)')});
 if(best!==front){front=best;setCap(best)}}
function setCap(i){var p=P[i];if(!p)return;var cap=$('#cap');
 var go=function(){$('#capNum').textContent=(i+1)+' / '+n;$('#capName').textContent=p.n;$('#capD').textContent=p.d;$('#capD2').textContent=p.d2||'';$('#capD2').style.display=p.d2?'':'none';
  $('#capRow').innerHTML=(p.p?'<data class="price" value="'+p.p.slice(1)+'">'+p.p+'</data>':'')+(p.t||[]).map(function(t){return '<span class="chip">'+t+'</span>'}).join('');
  $('#capLink').setAttribute('href',p.link==='private'?'#private':'#m-'+p.link);$('#capLink').textContent=p.link==='private'?'Private dining':'Find it on the menu'};
 if(RM||!cap.animate){go();return}
 cap.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(10px)'}],{duration:180}).onfinish=function(){go();cap.animate([{opacity:0,transform:'translateY(-10px)'},{opacity:1,transform:'none'}],{duration:320,easing:'cubic-bezier(.16,1,.3,1)'})}}
function scrollProg(){var r=susan.getBoundingClientRect();var tot=susan.offsetHeight-W.innerHeight;return Math.max(0,Math.min(1,-r.top/tot))}
var lastP=-1;
function frameFor(i){return i*360/n} // plate i at front when theta = -a_i
if(!RM&&n){
 tilt.style.transform='rotateX(80deg) scale(.8)';tilt.style.opacity='0';
 var ioS=new IntersectionObserver(function(es){if(es[0].isIntersecting&&!entered){entered=true;tilt.style.opacity='1';tilt.style.transition='transform 1.1s cubic-bezier(.2,.8,.2,1), opacity .6s';tilt.style.transform='rotateX('+rx()+'deg)';
   plates.forEach(function(pl,i){pl.animate([{transform:'scale(0)'},{transform:'scale(1)'}],{duration:600,delay:300+i*80,easing:'cubic-bezier(.34,1.56,.64,1)',fill:'backwards'})})}},{threshold:.3});ioS.observe($('.susan .stage'));
 W.addEventListener('resize',function(){if(entered)tilt.style.transform='rotateX('+rx()+'deg)'});
 var lastT=performance.now(),snapTimer=0;
 function tick(t){var dt=Math.min(.05,(t-lastT)/1000);lastT=t;
  var r=susan.getBoundingClientRect(),vis=r.top<W.innerHeight&&r.bottom>0;
  if(vis){var p=scrollProg();prog.style.width=(p*100)+'%';
   if(p!==lastP){lastP=p;if(!dragging){var raw=p*360*(n-1)/n;target=raw;lastInput=t;clearTimeout(snapTimer);snapTimer=setTimeout(function(){var k=Math.round(target/(360/n));target=frameFor(k)},140)}}
   if(dragging){}else if(Math.abs(vel)>0.05){target+=vel*dt*60;vel*=Math.pow(.1,dt/0.9);if(Math.abs(vel)<=0.05){vel=0;var k=Math.round(target/(360/n));target=frameFor(k)}}
   else if(t-lastInput>2600&&!capHover&&!d.hidden){target+=1.5*dt}
   theta+=(target-theta)*Math.min(1,dt*7);render()}
  requestAnimationFrame(tick)}
 requestAnimationFrame(tick);
 var capHover=false;$('#cap').addEventListener('pointerenter',function(){capHover=true});$('#cap').addEventListener('pointerleave',function(){capHover=false});
 // drag / swipe
 var sx=0,sy=0,st=0,lx=0,lt=0,moved=false,horiz=null;
 wrap.addEventListener('pointerdown',function(e){sx=lx=e.clientX;sy=e.clientY;st=target;lt=performance.now();moved=false;horiz=e.pointerType==='mouse'?true:null;dragging=e.pointerType==='mouse';vel=0;if(dragging)wrap.setPointerCapture(e.pointerId)});
 wrap.addEventListener('pointermove',function(e){if(e.buttons===0&&e.pointerType==='mouse'){dragging=false;return}var dx=e.clientX-sx,dy=e.clientY-sy;
  if(horiz===null&&(Math.abs(dx)>8||Math.abs(dy)>8)){horiz=Math.abs(dx)>Math.abs(dy)}
  if(e.pointerType!=='mouse')return;
  if(!dragging)return;if(Math.abs(dx)>4)moved=true;target=st+dx*.35;var now=performance.now();vel=(e.clientX-lx)*.35/Math.max(1,(now-lt)/16);lx=e.clientX;lt=now;lastInput=now});
 wrap.addEventListener('pointerup',function(e){var dx=e.clientX-sx;
  if(e.pointerType!=='mouse'&&horiz&&Math.abs(dx)>30){var k=Math.round(target/(360/n))+(dx<0?-1:1);target=frameFor(k);lastInput=performance.now();moved=true}
  if(dragging){dragging=false;if(Math.abs(vel)<.3){var k2=Math.round(target/(360/n));target=frameFor(k2)}}});
 wrap.addEventListener('touchmove',function(e){if(horiz)e.preventDefault()},{passive:false});
 plates.forEach(function(pl,i){pl.addEventListener('click',function(e){if(moved){e.preventDefault();return}
  var k=Math.round(target/(360/n));var cur=((k%n)+n)%n;var diff=i-cur;if(diff>n/2)diff-=n;if(diff<-n/2)diff+=n;target=frameFor(k+diff);lastInput=performance.now()})});
 // cursor
 var cur=$('#cur');if(fine){var cx=0,cy=0,tx=0,ty=0;W.addEventListener('pointermove',function(e){tx=e.clientX;ty=e.clientY});(function cl(){cx+=(tx-cx)*.25;cy+=(ty-cy)*.25;cur.style.transform='translate('+cx+'px,'+cy+'px)';requestAnimationFrame(cl)})();
  wrap.addEventListener('pointerenter',function(){cur.classList.add('big')});wrap.addEventListener('pointerleave',function(){cur.classList.remove('big')})}else cur.remove();
 // stage pointer tilt
 if(fine)$('.susan .stage').addEventListener('pointermove',function(e){if(!entered||dragging)return;var x=e.clientX/W.innerWidth-.5,y=e.clientY/W.innerHeight-.5;tilt.style.transition='transform .4s ease-out';tilt.style.transform='rotateX('+(rx()-y*6)+'deg) rotateY('+(x*6)+'deg)'});
}else{ $('#cur')&&$('#cur').remove(); render&&n&&render() }
// mobile caption more
// menu: categories active + accordion + hover preview
var cats=$$('#cats a');var ioM=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var id=e.target.dataset.cat;cats.forEach(function(a){var on=a.dataset.cat===id;a.classList.toggle('active',on);if(on&&W.innerWidth<=1024){var c=$('#cats');c.scrollTo({left:a.offsetLeft-c.offsetWidth/2+a.offsetWidth/2,behavior:'smooth'})}})}})},{rootMargin:'-30% 0px -60% 0px'});
$$('.mcat').forEach(function(m){ioM.observe(m);var h=$('h3',m);function tg(){if(W.innerWidth>767)return;var o=m.classList.toggle('open');h.setAttribute('aria-expanded',o);if(W.ScrollTrigger)ScrollTrigger.refresh()}h.addEventListener('click',tg);h.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();tg()}})});
if(W.innerWidth<=767){var f=$('.mcat');f.classList.add('open');$('h3',f).setAttribute('aria-expanded','true');$('.legend').removeAttribute('open')}
$$('.card').forEach(function(c){c.addEventListener('click',function(){if(W.innerWidth<=767)c.classList.toggle('open')})});
var fol=$('#follow'),fimg=$('img',fol);var thumbs={specials:'bc10-sai-oua.webp',drinks:'bc11-boba.webp',desserts:'bc13-iced-drinks.webp'};
if(fine&&!RM){cats.forEach(function(a){var t=thumbs[a.dataset.cat];if(!t)return;a.addEventListener('pointerenter',function(){fimg.src='assets/'+t;fol.classList.add('on')});a.addEventListener('pointerleave',function(){fol.classList.remove('on')});a.addEventListener('pointermove',function(e){fol.style.transform='translate('+(e.clientX+30)+'px,'+(e.clientY-90)+'px)'})})}
// reviews expander
$$('.rv .more').forEach(function(b){b.addEventListener('click',function(){var r=b.closest('.rv');var o=r.classList.toggle('open');b.setAttribute('aria-expanded',o);b.textContent=o?'Show less':'Read the full review'})});
// gallery
var gl=W.GAL||[],gi=0,lb=$('#lb'),lbi=$('img',lb),lbc=$('.lcap',lb),lastF=null;
function showLb(i){gi=(i+gl.length)%gl.length;lbi.src='assets/'+gl[gi].f+'.webp';lbi.alt=gl[gi].a;lbc.textContent=gl[gi].a}
function closeLb(){if(lb.classList.contains('on')){lb.classList.remove('on');if(lenis)lenis.start();lastF&&lastF.focus()}}
$$('#gal button').forEach(function(b){b.addEventListener('click',function(){lastF=b;showLb(+b.dataset.i);lb.classList.add('on');if(lenis)lenis.stop();$('.x',lb).focus()})});
$('.x',lb).addEventListener('click',closeLb);$('.pv',lb).addEventListener('click',function(){showLb(gi-1)});$('.nx',lb).addEventListener('click',function(){showLb(gi+1)});
lb.addEventListener('click',function(e){if(e.target===lb)closeLb()});
d.addEventListener('keydown',function(e){if(!lb.classList.contains('on'))return;if(e.key==='ArrowLeft')showLb(gi-1);if(e.key==='ArrowRight')showLb(gi+1)});
var gm=$('#galMore');gm.addEventListener('click',function(){$('#gal').classList.remove('clipped');gm.parentNode.remove();$$('#gal button').forEach(function(b){io.observe(b)})});
// summer note
var sn=$('#sumnote');try{if(localStorage.getItem('bc-sum'))sn.remove()}catch(e){}
sn&&$('button',sn).addEventListener('click',function(){sn.remove();try{localStorage.setItem('bc-sum','1')}catch(e){}});
// map
$('#loadMap').addEventListener('click',function(){var f=d.createElement('iframe');f.title='Map: Basil Café, 1513 North Richmond Street, Appleton';f.loading='lazy';f.src='https://www.openstreetmap.org/export/embed.html?bbox=-88.4262%2C44.2702%2C-88.4062%2C44.2802&layer=mapnik&marker=44.27522%2C-88.41617';$('#mapbox').appendChild(f)});
// reserve form -> mailto
var fm=$('#reserve');
$$('.stepper button',fm).forEach(function(b){b.addEventListener('click',function(){var i=$('#f-party');i.value=Math.max(1,Math.min(50,(+i.value||1)+(+b.dataset.d)))})});
fm.addEventListener('submit',function(e){e.preventDefault();var v=function(id){return ($('#'+id).value||'').trim()};
 var bad=['f-first','f-last','f-email'].filter(function(id){return !v(id)||(id==='f-email'&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v(id)))});
 $$('input',fm).forEach(function(i){i.removeAttribute('aria-invalid')});
 if(bad.length){bad.forEach(function(id){$('#'+id).setAttribute('aria-invalid','true')});$('#'+bad[0]).focus();return}
 var body='Name: '+v('f-first')+' '+v('f-last')+'\nEmail: '+v('f-email')+'\nDate: '+v('f-date')+'\nTime: '+v('f-time')+'\nParty size: '+v('f-party')+'\nNotes: '+v('f-note');
 location.href='mailto:basilcafepho@gmail.com?subject='+encodeURIComponent('Reservation request: party of '+v('f-party'))+'&body='+encodeURIComponent(body)});
})();