(function(){
'use strict';
var D=document,H=D.documentElement,W=window;
var RM=H.classList.contains('rm');
var fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
var isPhone=function(){return innerWidth<=767};
var isTab=function(){return innerWidth>=768&&innerWidth<=1024};
var ASP={'lt-a-mural':1024/768,'lt-b-terraza-2018':1024/768,'lt-h-desayuno':650/488,'lt-o-canelones-horno':650/488,'lt-t-longaniza':528/396,'lt-u-postres':640/480};
function clamp(v,a,b){return v<a?a:v>b?b:v}
function ease(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
/* ---------- Lenis ---------- */
var lenis=null;
if(!RM&&W.Lenis){try{lenis=new W.Lenis({lerp:.09,wheelMultiplier:1,smoothWheel:true,syncTouch:false});
 if(W.gsap&&W.ScrollTrigger){gsap.registerPlugin(ScrollTrigger);lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(function(t){lenis.raf(t*1000)});gsap.ticker.lagSmoothing(0)}
 else{(function raf(t){lenis.raf(t);requestAnimationFrame(raf)})(0)}}catch(e){lenis=null}}
function go(target){var el=typeof target==='string'?D.querySelector(target):target;if(!el)return;var off=-(innerWidth<=767?60:innerWidth<=1024?68:76);
 if(lenis)lenis.scrollTo(el,{offset:off,duration:1.4});else W.scrollTo({top:el.getBoundingClientRect().top+scrollY+off,behavior:RM?'auto':'smooth'})}
D.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;var id=a.getAttribute('href');if(id.length<2)return;var el=D.querySelector(id);if(!el)return;e.preventDefault();closeDrawer();
 var cat=el.closest&&el.closest('.cat');if(cat&&isPhone()){cat.classList.add('open')}
 go(el);history.replaceState(null,'',id)});
/* ---------- Nav ---------- */
var nav=D.getElementById('nav');
function onScrollNav(){if(nav)nav.classList.toggle('scrolled',scrollY>80)}
addEventListener('scroll',onScrollNav,{passive:true});onScrollNav();
var drawer=D.getElementById('drawer'),scrim=D.getElementById('scrim'),burger=D.getElementById('burger');
function openDrawer(){drawer.classList.add('open');scrim.classList.add('on');D.body.classList.add('menu-open');burger.setAttribute('aria-expanded','true');drawer.setAttribute('aria-hidden','false');var f=drawer.querySelector('a');f&&f.focus()}
function closeDrawer(){if(!drawer)return;drawer.classList.remove('open');scrim.classList.remove('on');D.body.classList.remove('menu-open');burger&&burger.setAttribute('aria-expanded','false');drawer.setAttribute('aria-hidden','true')}
if(burger){burger.addEventListener('click',openDrawer);D.getElementById('dclose').addEventListener('click',closeDrawer);scrim.addEventListener('click',closeDrawer)}
addEventListener('keydown',function(e){if(e.key==='Escape'){closeDrawer();closeLb()}});
var links=[].slice.call(D.querySelectorAll('.nav-links a[data-sec]'));
if('IntersectionObserver' in W&&links.length){var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){links.forEach(function(l){l.classList.toggle('active',l.dataset.sec===en.target.id)})}})},{rootMargin:'-45% 0px -50% 0px'});
 links.forEach(function(l){var s=D.getElementById(l.dataset.sec);s&&io.observe(s)})}
/* ---------- Curtain ---------- */
if(!RM&&D.getElementById('inicio')&&!sessionStorage.getItem('ltz-curtain')){
 sessionStorage.setItem('ltz-curtain','1');
 var cu=D.createElement('div');cu.className='curtain';cu.setAttribute('aria-hidden','true');var cells=[];
 for(var r=0;r<6;r++)for(var c=0;c<8;c++){var i=D.createElement('i');i.dataset.d=(r+c);cu.appendChild(i);cells.push(i)}
 D.body.appendChild(cu);var dur=isPhone()?600:1000;
 requestAnimationFrame(function(){cells.forEach(function(i){var d=(+i.dataset.d)/12*(dur*.55);i.style.transition='transform '+(dur*.45)+'ms cubic-bezier(.7,0,.3,1) '+d+'ms, opacity '+(dur*.45)+'ms '+d+'ms';i.style.transform='rotateX(90deg)';i.style.opacity='0'})});
 setTimeout(function(){cu.remove()},dur+400)}
/* ---------- Tile wall ---------- */
function Wall(el,chapters,opt){
 this.el=el;this.ch=chapters;this.opt=opt||{};this.build();var self=this;
 var t;addEventListener('resize',function(){clearTimeout(t);t=setTimeout(function(){self.build();self.apply(true)},200)});
}
Wall.prototype.build=function(){
 var el=this.el;el.innerHTML='';var ph=isPhone();this.cols=ph?6:8;this.rows=ph?4:6;
 var st=D.createElement('div');st.className='stage';el.appendChild(st);this.stage=st;
 var ul=D.createElement('div');ul.className='underlay';ul.style.backgroundImage='url(assets/'+this.ch[0]+'.webp)';el.insertBefore(ul,st);
 var g=D.createElement('div');g.className='gloss';st.appendChild(g);
 var Wd=el.clientWidth,Hd=el.clientHeight,tw=Wd/this.cols,th=Hd/this.rows;this.W=Wd;this.H=Hd;this.tiles=[];
 var prev=this.slots||null;
 for(var r=0;r<this.rows;r++)for(var c=0;c<this.cols;c++){
  var tile=D.createElement('div');tile.className='tile';tile.style.cssText='left:'+(c*tw)+'px;top:'+(r*th)+'px;width:'+(tw+.5)+'px;height:'+(th+.5)+'px;--h:'+th+'px';
  var pr=D.createElement('div');pr.className='prism';tile.appendChild(pr);var faces=[];
  for(var k=0;k<4;k++){var f=D.createElement('div');f.className='face';f.style.transform='rotateX('+(-k*90)+'deg) translateZ('+(th/2)+'px)';pr.appendChild(f);faces.push(f)}
  st.appendChild(tile);this.tiles.push({el:tile,pr:pr,faces:faces,r:r,c:c,x:c*tw,y:r*th,th:th,slot:0,shown:[-9,-9,-9,-9],ry:0,tz:0,try_:0,ttz:0});
 }
};
Wall.prototype.faceStyle=function(f,slot,t){
 if(slot<=0||slot>this.ch.length){f.className='face white';f.style.backgroundImage='';return}
 var n=this.ch[slot-1],a=ASP[n]||4/3,Wd=this.W,Hd=this.H,bw,bh;
 if(a>Wd/Hd){bh=Hd;bw=Hd*a}else{bw=Wd;bh=Wd/a}
 var ox=(Wd-bw)/2,oy=(Hd-bh)/2;
 f.className='face';f.style.backgroundImage='url(assets/'+n+'.webp)';f.style.backgroundSize=bw+'px '+bh+'px';f.style.backgroundPosition=(ox-t.x)+'px '+(oy-t.y)+'px';
};
Wall.prototype.setSlot=function(t,s){
 t.slot=s;var base=Math.round(s);
 for(var k=0;k<4;k++){ // slot for face k closest to base in [base-1, base+2]
  var cand=base-1;while(((cand%4)+4)%4!==k)cand++;
  if(t.shown[k]!==cand){t.shown[k]=cand;this.faceStyle(t.faces[k],cand,t)}}
 t.pr.style.transform='translateZ('+(-t.th/2)+'px) rotateX('+(s*90)+'deg)';
 var fr=s-Math.floor(s);t.el.style.setProperty('--sh',(Math.abs(Math.sin(fr*Math.PI))*.35).toFixed(3));
};
Wall.prototype.apply=function(){var self=this;this.tiles.forEach(function(t){self.setSlot(t,t.slot)})};
Wall.prototype.pointer=function(){
 if(!fine||RM)return;var self=this,el=this.el,mx=-1e4,my=-1e4,act=false,wx=0,wy=0,twx=0,twy=0;
 el.addEventListener('pointermove',function(e){var b=el.getBoundingClientRect();mx=e.clientX-b.left;my=e.clientY-b.top;act=true;twy=((mx/b.width)-.5)*10;twx=-((my/b.height)-.5)*10});
 el.addEventListener('pointerleave',function(){act=false;mx=my=-1e4;twx=twy=0});
 (function loop(){var any=false;self.tiles.forEach(function(t){var cx=t.x+t.th/2,cy=t.y+t.th/2,dx=mx-cx,dy=my-cy,d=Math.sqrt(dx*dx+dy*dy);
   var tr=0,tz=0;if(d<160){var k=1-d/160;tr=clamp(dx/160,-1,1)*14*k;tz=24*k}
   t.ry+=(tr-t.ry)*.15;t.tz+=(tz-t.tz)*.15;if(Math.abs(t.ry)>.05||Math.abs(t.tz)>.05||Math.abs(tr)>0){t.el.style.setProperty('--ry',t.ry.toFixed(2)+'deg');t.el.style.setProperty('--tz',t.tz.toFixed(2)+'px')}});
  wx+=(twx-wx)*.06;wy+=(twy-wy)*.06;var bx=self.opt.baseX||0,by=self.opt.baseY||0;
  if(act||Math.abs(wx)>.01||Math.abs(wy)>.01){self.stage.style.setProperty('--wx',(bx+wx).toFixed(2)+'deg');self.stage.style.setProperty('--wy',(by+wy).toFixed(2)+'deg')}
  requestAnimationFrame(loop)})();
};
function tween(dur,fn,done){var t0=performance.now();(function f(n){var p=clamp((n-t0)/dur,0,1);fn(p);if(p<1)requestAnimationFrame(f);else done&&done()})(t0)}
/* hero wall */
var hw=D.getElementById('heroWall');var hero=null;
if(hw&&!H.classList.contains('no3d')){
 hero=new Wall(hw,hw.dataset.chapters.split(','),{baseX:4,baseY:-8});
 var rnd=hero.tiles.slice().sort(function(){return Math.random()-.5}).slice(0,6);
 hero.tiles.forEach(function(t){hero.setSlot(t,rnd.indexOf(t)>=0?1:0)});
 var start=function(){var n=hero.cols+hero.rows;tween(RM?1:(.028*hero.tiles.length*1000/2+900),function(p){
   hero.tiles.forEach(function(t){if(t.slot>=1&&p<1&&rnd.indexOf(t)>=0)return;var d=(t.r+t.c)/n*.55;var q=ease(clamp((p-d)/.45,0,1));hero.setSlot(t,q)})},function(){hero.tiles.forEach(function(t){hero.setSlot(t,1)});winks()})};
 setTimeout(start,RM?0:(sessionStorage.getItem('ltz-curtain')?700:400));
 hero.pointer();
 var heroVis=true;if('IntersectionObserver' in W)new IntersectionObserver(function(e){heroVis=e[0].isIntersecting}).observe(hw);
 var winks=function(){if(RM)return;setInterval(function(){if(D.hidden||!heroVis)return;var r=Math.floor(Math.random()*hero.rows);var row=hero.tiles.filter(function(t){return t.r===r});
   tween(1200,function(p){var v=p<.5?ease(p*2):ease((1-p)*2);row.forEach(function(t,i){hero.setSlot(t,1+clamp(v*1.0-(i*.02),0,1))})},function(){row.forEach(function(t){hero.setSlot(t,1)})})},5000)};
 hw.addEventListener('click',function(){openLb([{src:'assets/lt-a-mural.webp',cap:'El mural del bocadillo · La Terra Z'}],0)});
}
/* day wall */
var dw=D.getElementById('dayWall'),daySec=D.getElementById('dia');
if(dw&&daySec&&!RM&&!H.classList.contains('no3d')){
 var CH=JSON.parse(D.getElementById('chapData').textContent);
 var day=new Wall(dw,dw.dataset.chapters.split(','),{baseX:4,baseY:-8});day.pointer();
 var capMk=D.getElementById('capMk'),capH=D.getElementById('capH'),capC=D.getElementById('capC'),capCr=D.getElementById('capCr'),steps=[].slice.call(daySec.querySelectorAll('.step i'));
 var cur=-1,lastCf=-1;
 function setCap(i){if(i===cur)return;cur=i;var c=CH[i];[capH,capC].forEach(function(el){el.animate&&!RM&&el.animate([{opacity:0,transform:'translateY(30%)'},{opacity:1,transform:'none'}],{duration:500,easing:'cubic-bezier(.16,1,.3,1)'})});
  capMk.innerHTML=c.mk;capH.innerHTML=c.h;capC.innerHTML=c.c;capCr.innerHTML=c.cr;steps.forEach(function(s,k){s.classList.toggle('on',k<=i)})}
 function progress(){var b=daySec.getBoundingClientRect(),span=b.height-innerHeight;return clamp(-b.top/span,0,1)}
 (function loop(){var b=daySec.getBoundingClientRect();if(b.bottom>-50&&b.top<innerHeight+50){var cf=progress()*5;if(Math.abs(cf-lastCf)>.0005){lastCf=cf;var n=day.cols+day.rows-2,k=Math.min(4,Math.floor(cf)),q=cf-k;
   day.tiles.forEach(function(t){var d=(t.c+t.r)/n*.6;var tt=cf>=5?1:ease(clamp((q-d)/.4,0,1));day.setSlot(t,1+k+tt)});
   setCap(Math.min(5,Math.floor(cf+.6)));
   var bt=clamp(1-cf/5,0,1);day.opt.baseX=4*bt;day.opt.baseY=(-8+Math.sin(cf*Math.PI)*6)*bt;if(!fine||isPhone()){day.stage.style.setProperty('--wx',day.opt.baseX+'deg');day.stage.style.setProperty('--wy',day.opt.baseY+'deg')}}}
  requestAnimationFrame(loop)})();
 function goChapter(i){i=clamp(i,0,5);var top=daySec.getBoundingClientRect().top+scrollY,span=daySec.offsetHeight-innerHeight;var y=top+span*(i/5)+2;if(lenis)lenis.scrollTo(y,{duration:1.1});else scrollTo({top:y,behavior:'smooth'})}
 dw.addEventListener('click',function(){if(fine&&!isTab()){var c=CH[Math.max(cur,0)];openLb([{src:'assets/'+c.ph+'.webp',cap:c.h+' · '+c.cr}],0)}else goChapter(cur+1)});
 dw.addEventListener('keydown',function(e){if(e.key==='Enter'){var c=CH[Math.max(cur,0)];openLb([{src:'assets/'+c.ph+'.webp',cap:c.h+' · '+c.cr}],0)}});
 capMk.addEventListener('click',function(){goChapter(cur-1)});
 var sx=null,sy=null;dw.addEventListener('touchstart',function(e){sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
 dw.addEventListener('touchend',function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)){goChapter(cur+(dx<0?1:-1))}sx=null},{passive:true});
 setCap(0);
}
/* ---------- Marquee ---------- */
[].slice.call(D.querySelectorAll('.marquee .track')).forEach(function(tr){if(RM)return;var x=0,dir=1,last=scrollY;
 addEventListener('scroll',function(){if(isPhone())return;var d=scrollY-last;last=scrollY;if(Math.abs(d)>2)dir=d>0?1:-1},{passive:true});
 (function f(){var w=tr.scrollWidth/2;if(w>0){x-=dir*(w/(60*60));if(x<=-w)x+=w;if(x>0)x-=w;tr.style.transform='translate3d('+x+'px,0,0)'}requestAnimationFrame(f)})()});
/* ---------- Reveals ---------- */
var rv=[].slice.call(D.querySelectorAll('.reveal'));
if(RM||!('IntersectionObserver' in W))rv.forEach(function(e){e.classList.add('in')});
else{var rio=new IntersectionObserver(function(es){es.forEach(function(en,i){if(en.isIntersecting){var el=en.target;setTimeout(function(){el.classList.add('in')},i*100);rio.unobserve(el)}})},{rootMargin:'0px 0px -12% 0px'});rv.forEach(function(e){rio.observe(e)})}
/* ticket builds itself */
var tk=D.getElementById('ticket');
if(tk){var parts=tk.querySelectorAll('.th,.big,.ex,h4,li,.dl,.tfoot');[].forEach.call(parts,function(p,i){p.classList.add('pp');p.style.transitionDelay=(i*45)+'ms'});
 if(RM||!('IntersectionObserver' in W))tk.classList.add('built');else new IntersectionObserver(function(es,o){if(es[0].isIntersecting){tk.classList.add('built');o.disconnect()}},{rootMargin:'0px 0px -20% 0px'}).observe(tk)}
/* ---------- Menu photo previews ---------- */
var follow=D.getElementById('follow'),fimg=follow&&follow.querySelector('img');
[].slice.call(D.querySelectorAll('[data-ph]')).forEach(function(row){
 if(fine&&innerWidth>1024){
  row.addEventListener('mouseenter',function(){fimg.src=row.dataset.ph;follow.classList.add('on')});
  row.addEventListener('mouseleave',function(){follow.classList.remove('on')});
  row.addEventListener('mousemove',function(e){follow.style.transform='translate('+(e.clientX+24)+'px,'+(e.clientY-75)+'px) rotate(-2deg)'});
 }
 var toggle=function(){if(row.classList.contains('row')){var im=row.querySelector('.thumb img');if(im&&!im.src)im.src=im.dataset.src;var o=row.classList.toggle('open');row.setAttribute('aria-expanded',o?'true':'false')}else{openLb([{src:row.dataset.ph,cap:row.textContent.trim()}],0)}};
 row.addEventListener('click',function(){if(!(fine&&innerWidth>1024))toggle();else if(!row.classList.contains('row'))toggle()});
 row.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle()}});
});
/* ---------- Carta tabs / accordion ---------- */
var cats=[].slice.call(D.querySelectorAll('.cat'));
cats.forEach(function(c,i){var h3=c.querySelector('h3');if(i===0)c.classList.add('open');h3.addEventListener('click',function(){if(isPhone())c.classList.toggle('open')});h3.addEventListener('keydown',function(e){if(e.key==='Enter'&&isPhone())c.classList.toggle('open')})});
var tabs=[].slice.call(D.querySelectorAll('.tabs a'));
if(tabs.length&&'IntersectionObserver' in W){var tio=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting)tabs.forEach(function(t){t.classList.toggle('active',t.getAttribute('href')==='#'+en.target.id)})})},{rootMargin:'-30% 0px -60% 0px'});cats.forEach(function(c){tio.observe(c)})}
/* ---------- Lightbox ---------- */
var lb=D.getElementById('lb'),lbImg=lb&&lb.querySelector('img'),lbCap=lb&&lb.querySelector('.cap'),lbList=[],lbI=0,lbPrev=null;
function showLb(){var it=lbList[lbI];lbImg.src=it.src;lbImg.alt=it.cap;lbCap.textContent=it.cap;lb.querySelector('.pv').style.display=lb.querySelector('.nx').style.display=lbList.length>1?'':'none'}
function openLb(list,i,scrollable){if(!lb)return;lbPrev=D.activeElement;lbList=list;lbI=i;lb.classList.toggle('scrollable',!!scrollable);showLb();lb.classList.add('on');lenis&&lenis.stop();lb.querySelector('.x').focus()}
function closeLb(){if(!lb||!lb.classList.contains('on'))return;lb.classList.remove('on');lenis&&lenis.start();lbPrev&&lbPrev.focus()}
W.openLb=openLb;
if(lb){lb.querySelector('.x').addEventListener('click',closeLb);lb.querySelector('.pv').addEventListener('click',function(){lbI=(lbI-1+lbList.length)%lbList.length;showLb()});lb.querySelector('.nx').addEventListener('click',function(){lbI=(lbI+1)%lbList.length;showLb()});
 lb.addEventListener('click',function(e){if(e.target===lb)closeLb()});
 lb.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')lb.querySelector('.pv').click();if(e.key==='ArrowRight')lb.querySelector('.nx').click();if(e.key==='Tab'){var f=[].slice.call(lb.querySelectorAll('button')).filter(function(b){return b.style.display!=='none'});var i=f.indexOf(D.activeElement);e.preventDefault();f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus()}});
 var lx=null;lb.addEventListener('touchstart',function(e){if(e.touches.length===1)lx=e.touches[0].clientX},{passive:true});lb.addEventListener('touchend',function(e){if(lx===null||lbList.length<2)return;var dx=e.changedTouches[0].clientX-lx;if(Math.abs(dx)>50)lb.querySelector(dx<0?'.nx':'.pv').click();lx=null},{passive:true})}
[].slice.call(D.querySelectorAll('#gal button')).forEach(function(b){b.addEventListener('click',function(){openLb(W.GAL,+b.dataset.i)})});
var oc=D.getElementById('openCarta');oc&&oc.addEventListener('click',function(){openLb([W.CARTA],0,true)});
var gm=D.getElementById('galMore');gm&&gm.addEventListener('click',function(){D.getElementById('gal').classList.remove('clipped');gm.parentNode.style.display='none'});
/* ---------- Reviews dots ---------- */
var revs=D.getElementById('revs'),dots=[].slice.call(D.querySelectorAll('#revDots i'));
if(revs&&dots.length)revs.addEventListener('scroll',function(){var cards=[].slice.call(revs.children).sort(function(a,b){return a.offsetLeft-b.offsetLeft});var mid=revs.scrollLeft+revs.clientWidth/2,best=0,bd=1e9;cards.forEach(function(c,i){var d=Math.abs(c.offsetLeft+c.offsetWidth/2-mid);if(d<bd){bd=d;best=i}});dots.forEach(function(d,i){d.classList.toggle('on',i===best)})},{passive:true});
/* ---------- Map (click to load) ---------- */
var lm=D.getElementById('loadMap');lm&&lm.addEventListener('click',function(){var mb=D.getElementById('mapbox');mb.innerHTML='<iframe title="Mapa: Sabino de Arana 54, Barcelona" loading="lazy" src="https://www.openstreetmap.org/export/embed.html?bbox=2.1203%2C41.3847%2C2.1283%2C41.3889&amp;layer=mapnik&amp;marker=41.3867895%2C2.1243335"></iframe><div class="tint"></div>'});
/* ---------- Cursor ---------- */
var cr=D.getElementById('cur');
if(cr&&fine&&!RM){var cx=-100,cy=-100,tx=-100,ty=-100;addEventListener('pointermove',function(e){tx=e.clientX;ty=e.clientY;var t=e.target.closest&&e.target.closest('.wall,.gal button,.print,[data-ph]');cr.classList.toggle('big',!!t)},{passive:true});
 (function f(){cx+=(tx-cx)*.3;cy+=(ty-cy)*.3;cr.style.transform='translate('+cx+'px,'+cy+'px)';requestAnimationFrame(f)})()}
else if(cr)cr.style.display='none';
})();