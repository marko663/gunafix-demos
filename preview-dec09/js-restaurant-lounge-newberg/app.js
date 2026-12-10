(function(){'use strict';
var D=document,H=D.documentElement,W=window,RM=H.classList.contains('rm');
var fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
function isPhone(){return innerWidth<=767}function isTab(){return innerWidth>=768&&innerWidth<=1024}
function clamp(v,a,b){return v<a?a:v>b?b:v}
var lenis=null;
if(!RM&&W.Lenis){try{lenis=new W.Lenis({lerp:.09,smoothWheel:true,syncTouch:false});
 if(W.gsap&&W.ScrollTrigger){gsap.registerPlugin(ScrollTrigger);lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(function(t){lenis.raf(t*1000)});gsap.ticker.lagSmoothing(0)}else{(function r(t){lenis.raf(t);requestAnimationFrame(r)})(0)}}catch(e){lenis=null}}
function go(el){if(typeof el==='string')el=D.querySelector(el);if(!el)return;var off=-(isPhone()?64:isTab()?72:80);if(el.closest&&el.closest('.menu-body')&&innerWidth<=1024)off-=72;
 if(lenis)lenis.scrollTo(el,{offset:off,duration:1.4});else scrollTo({top:el.getBoundingClientRect().top+scrollY+off,behavior:RM?'auto':'smooth'})}
D.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;var id=a.getAttribute('href');if(id.length<2)return;var el=D.querySelector(id);if(!el)return;e.preventDefault();closeDrawer();
 if(el.classList.contains('mcat')&&isPhone())el.classList.add('open');go(el)});
var nav=D.getElementById('nav');function ns(){nav.classList.toggle('scrolled',scrollY>80)}addEventListener('scroll',ns,{passive:true});ns();
var drawer=D.getElementById('drawer'),scrim=D.getElementById('scrim'),burger=D.getElementById('burger');
function openDrawer(){drawer.classList.add('open');scrim.classList.add('on');D.body.classList.add('menu-open');burger.setAttribute('aria-expanded','true');drawer.setAttribute('aria-hidden','false');var f=drawer.querySelector('a');f&&f.focus()}
function closeDrawer(){drawer.classList.remove('open');scrim.classList.remove('on');D.body.classList.remove('menu-open');burger.setAttribute('aria-expanded','false');drawer.setAttribute('aria-hidden','true')}
burger.addEventListener('click',openDrawer);D.getElementById('dclose').addEventListener('click',closeDrawer);scrim.addEventListener('click',closeDrawer);
addEventListener('keydown',function(e){if(e.key==='Escape'){closeDrawer();closeLb();closeSheet()}});
var links=[].slice.call(D.querySelectorAll('.nav-links a'));
if('IntersectionObserver' in W){var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting)links.forEach(function(l){l.classList.toggle('active',l.dataset.sec===en.target.id)})})},{rootMargin:'-45% 0px -50% 0px'});links.forEach(function(l){var s=D.getElementById(l.dataset.sec);s&&io.observe(s)})}
/* shutter */
if(!RM&&!sessionStorage.getItem('js-shutter')){sessionStorage.setItem('js-shutter','1');var sh=D.createElement('div');sh.className='shutter';sh.setAttribute('aria-hidden','true');sh.innerHTML='<i></i><span class="lg"><img src="assets/js12-lockup.png" alt=""></span><i></i>';D.body.appendChild(sh);
 setTimeout(function(){sh.classList.add('open')},isPhone()?250:450);setTimeout(function(){sh.remove()},isPhone()?1100:1600)}
/* hero pointer parallax */
var hero=D.getElementById('home');
if(fine&&!RM&&hero){var spot=hero.querySelector('.burger-spot'),js=hero.querySelector('.js'),yr=hero.querySelector('.y1975');
 hero.addEventListener('pointermove',function(e){var px=e.clientX/innerWidth-.5,py=e.clientY/innerHeight-.5;spot.style.transform='translate('+(px*14)+'px,'+(py*8)+'px)';js.style.transform='translate('+(-px*22)+'px,'+(-py*10)+'px)';yr.style.marginLeft=(px*-10)+'px'})}
/* marquee */
[].slice.call(D.querySelectorAll('.marquee .track')).forEach(function(tr){if(RM)return;var x=0,dir=1,last=scrollY;addEventListener('scroll',function(){if(isPhone())return;var d=scrollY-last;last=scrollY;if(Math.abs(d)>2)dir=d>0?1:-1},{passive:true});
 (function f(){var w=tr.scrollWidth/2;if(w>0){x-=dir*(w/(64*60));if(x<=-w)x+=w;if(x>0)x-=w;tr.style.transform='translate3d('+x+'px,0,0)'}requestAnimationFrame(f)})()});
/* ORDER RAIL */
var rail=D.getElementById('rail'),stage=D.getElementById('stage'),tks=[].slice.call(D.querySelectorAll('.tk')),N=tks.length;
var hudNo=D.getElementById('hudNo'),hudSc=D.getElementById('hudSc'),prog=D.getElementById('prog'),cue=D.getElementById('cue');
var active=-1,ding=tks.map(function(){return 0}),tiltX=0,tiltY=0,ttx=0,tty=0,hover=-1,lift=tks.map(function(){return 0});
function railP(){var b=rail.getBoundingClientRect(),span=b.height-innerHeight;return clamp(-b.top/span,0,1)}
function goTicket(i){i=clamp(i,0,N-1);var top=rail.getBoundingClientRect().top+scrollY,span=rail.offsetHeight-innerHeight;var y=top+span*(i/(N-1))+1;if(lenis)lenis.scrollTo(y,{duration:.8});else scrollTo({top:y,behavior:'smooth'})}
if(!RM&&rail){
 if(fine){stage.addEventListener('pointermove',function(e){ttx=(e.clientX/innerWidth-.5);tty=(e.clientY/innerHeight-.5)});stage.addEventListener('pointerleave',function(){ttx=tty=0})}
 tks.forEach(function(t,i){t.addEventListener('pointerenter',function(){hover=i});t.addEventListener('pointerleave',function(){if(hover===i)hover=-1});
  t.addEventListener('click',function(e){if(e.target.closest('a'))return;if(isPhone()){openSheet(t)}else if(!fine||innerWidth<=1024){if(i===active)goTicket(i+1);else goTicket(i)}else{go(t.dataset.go)}});
  t.addEventListener('keydown',function(e){if(e.key==='Enter')go(t.dataset.go)})});
 var sx=null;stage.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});stage.addEventListener('touchend',function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50&&innerWidth>767)goTicket(active+(dx<0?1:-1));sx=null},{passive:true});
 var t0=performance.now();
 (function loop(now){var b=rail.getBoundingClientRect();if(b.bottom>0&&b.top<innerHeight&&!D.hidden){
   var C=railP()*(N-1),ph=isPhone(),tab=isTab()||!fine,gap=ph?340:520,xs=ph?0:(tab?45:90),t=(now-t0)/1000;
   tiltX+=(ttx-tiltX)*.05;tiltY+=(tty-tiltY)*.05;
   var a=Math.round(C);if(a!==active){if(active>=0)ding[a]=1;active=a;hudNo.textContent='No. '+(a<10?'0':'')+a;hudSc.textContent=tks[a].dataset.sc;if(a>0)cue.style.opacity=0}
   prog.style.width=(C/(N-1)*100)+'%';
   tks.forEach(function(el,i){var d=i-C,side=(i%2?1:-1),x,z,ry,op=1,y=0,sc=1,rz;
     ding[i]*=.96;lift[i]+=((hover===i&&fine?40:0)-lift[i])*.12;
     rz=Math.sin(t*.9+i*1.3)*1.5+Math.sin(t*9)*3*ding[i];
     if(d>=0){var m=Math.min(d,3);z=-d*gap;x=side*m*xs;ry=-side*m*6;if(ph){y=Math.min(d,4)*34;sc=Math.pow(.95,Math.min(d,4));z=-d*60;if(d>3)op=clamp(1-(d-3),0,1)}else if(d>6)op=clamp(1-(d-6)/1.5,0,1)}
     else{var p=-d;z=p*(ph?300:600);x=side*p*1.4*(ph?305:360);ry=side*38*Math.min(p,1);op=clamp(1-(p-.35)/.55,0,1)}
     x+=tiltX*12*Math.max(d,0);
     el.style.transform='translate3d('+x.toFixed(1)+'px,'+y.toFixed(1)+'px,'+(z+lift[i]).toFixed(1)+'px) rotateY('+ry.toFixed(2)+'deg) rotateZ('+rz.toFixed(2)+'deg) scale('+sc.toFixed(3)+')';
     el.style.opacity=op.toFixed(3);el.style.zIndex=String(100-Math.round(Math.abs(d)*10));el.style.pointerEvents=(d<-.4||op<.05)?'none':'auto';el.style.visibility=op<.01?'hidden':'visible'});
   var world=D.getElementById('world');if(fine&&!tab)world.style.transform='rotateY('+(tiltX*6).toFixed(2)+'deg) rotateX('+(-tiltY*3).toFixed(2)+'deg)';
  }requestAnimationFrame(loop)})(t0);
}
/* sheet */
var sheet=D.getElementById('sheet');
function openSheet(t){D.getElementById('sheetH').textContent=t.querySelector('h3').textContent;var p=t.querySelector('.bd p');D.getElementById('sheetP').textContent=p?p.textContent:'';var g=D.getElementById('sheetGo');g.setAttribute('href',t.dataset.go);g.textContent=t.dataset.go.indexOf('#m-')===0?'See on the menu':'Take me there';sheet.classList.add('on');sheet.querySelector('.x').focus()}
function closeSheet(){sheet.classList.remove('on')}
sheet.querySelector('.x').addEventListener('click',closeSheet);D.getElementById('sheetGo').addEventListener('click',closeSheet);
/* menu */
var cats=[].slice.call(D.querySelectorAll('.cats a')),mcats=[].slice.call(D.querySelectorAll('.mcat'));
mcats.forEach(function(m){var h=m.querySelector('h3');var tg=function(){if(isPhone())m.classList.toggle('open')};h.addEventListener('click',tg);h.addEventListener('keydown',function(e){if(e.key==='Enter')tg()})});
if('IntersectionObserver' in W){var cio=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){cats.forEach(function(a){var on=a.getAttribute('href')==='#'+en.target.id;a.classList.toggle('active',on);if(on&&innerWidth<=1024){var p=a.parentNode.parentNode;p.scrollTo({left:a.parentNode.offsetLeft-40,behavior:'smooth'})}})}})},{rootMargin:'-35% 0px -60% 0px'});mcats.forEach(function(m){cio.observe(m)});
 var pio=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){var rows=en.target.querySelectorAll('.mrow');[].forEach.call(rows,function(r,i){r.style.transitionDelay=(i*50)+'ms'});en.target.classList.add('in');pio.unobserve(en.target)}})},{rootMargin:'0px 0px -10% 0px'});
 [].forEach.call(D.querySelectorAll('.prt'),function(p){if(RM)p.classList.add('in');else pio.observe(p)});
 var rio=new IntersectionObserver(function(es){es.forEach(function(en,i){if(en.isIntersecting){var el=en.target;setTimeout(function(){el.classList.add('in')},i*90);rio.unobserve(el)}})},{rootMargin:'0px 0px -10% 0px'});
 [].forEach.call(D.querySelectorAll('.rv-in'),function(e){if(RM)e.classList.add('in');else rio.observe(e)});
 var yrs=[].slice.call(D.querySelectorAll('.years b')),yio=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){var y=en.target.dataset.y;yrs.forEach(function(b){b.classList.toggle('on',b.dataset.y===y)})}})},{rootMargin:'-40% 0px -50% 0px'});
 [].forEach.call(D.querySelectorAll('.chap'),function(c){yio.observe(c)});
}else{[].forEach.call(D.querySelectorAll('.prt,.rv-in'),function(p){p.classList.add('in')})}
var follow=D.getElementById('follow'),fimg=follow.querySelector('img');
if(fine){cats.forEach(function(a){if(!a.dataset.ph)return;a.addEventListener('mouseenter',function(){if(innerWidth<=1024)return;fimg.src=a.dataset.ph;follow.classList.add('on')});a.addEventListener('mouseleave',function(){follow.classList.remove('on')});a.addEventListener('mousemove',function(e){follow.style.transform='translate('+(e.clientX+24)+'px,'+(e.clientY-80)+'px) rotate(-2deg)'})})}
/* rooms tabs */
var rtabs=[].slice.call(D.querySelectorAll('.room-tabs button')),rooms=[].slice.call(D.querySelectorAll('.room'));
function setRoom(r){rtabs.forEach(function(b){b.setAttribute('aria-selected',b.dataset.r===r?'true':'false')});rooms.forEach(function(x){x.hidden=innerWidth<=1024&&x.dataset.r!==r})}
rtabs.forEach(function(b){b.addEventListener('click',function(){setRoom(b.dataset.r)})});setRoom('0');addEventListener('resize',function(){var s=rtabs.filter(function(b){return b.getAttribute('aria-selected')==='true'})[0];setRoom(s?s.dataset.r:'0')});
/* lightbox */
var lb=D.getElementById('lb'),li=lb.querySelector('img'),lc=lb.querySelector('.cap'),L=[],I=0,prev=null;
function show(){li.src=L[I].src;li.alt=L[I].cap;lc.textContent=L[I].cap}
function openLb(list,i){prev=D.activeElement;L=list;I=i;show();lb.classList.add('on');lenis&&lenis.stop();lb.querySelector('.x').focus()}
function closeLb(){if(!lb.classList.contains('on'))return;lb.classList.remove('on');lenis&&lenis.start();prev&&prev.focus()}
lb.querySelector('.x').addEventListener('click',closeLb);lb.querySelector('.pv').addEventListener('click',function(){I=(I-1+L.length)%L.length;show()});lb.querySelector('.nx').addEventListener('click',function(){I=(I+1)%L.length;show()});
lb.addEventListener('click',function(e){if(e.target===lb)closeLb()});
lb.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')lb.querySelector('.pv').click();if(e.key==='ArrowRight')lb.querySelector('.nx').click();if(e.key==='Tab'){var f=[].slice.call(lb.querySelectorAll('button'));var k=f.indexOf(D.activeElement);e.preventDefault();f[(k+(e.shiftKey?-1:1)+f.length)%f.length].focus()}});
var lx=null;lb.addEventListener('touchstart',function(e){lx=e.touches[0].clientX},{passive:true});lb.addEventListener('touchend',function(e){if(lx===null)return;var dx=e.changedTouches[0].clientX-lx;if(Math.abs(dx)>50)lb.querySelector(dx<0?'.nx':'.pv').click();lx=null},{passive:true});
[].forEach.call(D.querySelectorAll('#gal button'),function(b){b.addEventListener('click',function(){openLb(W.GAL,+b.dataset.i)})});
var gm=D.getElementById('galMore');gm.addEventListener('click',function(){D.getElementById('gal').classList.remove('clipped');gm.parentNode.style.display='none'});
var lm=D.getElementById('loadMap');lm.addEventListener('click',function(){D.getElementById('mapbox').innerHTML='<iframe title="Map: 2017 Portland Rd, Newberg, OR" loading="lazy" src="https://www.openstreetmap.org/export/embed.html?bbox=-122.9677%2C45.2998%2C-122.9557%2C45.3058&amp;layer=mapnik"></iframe>'});
var cr=D.getElementById('cur');
if(fine&&!RM){var cx=-99,cy=-99,tx=-99,ty=-99;addEventListener('pointermove',function(e){tx=e.clientX;ty=e.clientY;cr.classList.toggle('big',!!(e.target.closest&&e.target.closest('.tk,#gal button,.ph,.burger-spot')))},{passive:true});(function f(){cx+=(tx-cx)*.3;cy+=(ty-cy)*.3;cr.style.transform='translate('+cx+'px,'+cy+'px)';requestAnimationFrame(f)})()}else cr.style.display='none';
})();