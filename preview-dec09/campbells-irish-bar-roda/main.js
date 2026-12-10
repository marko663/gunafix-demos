(()=>{
'use strict';
/* CONFIG: hours from DESIGN.md flag 11 (Facebook 18 Mar 2026 for Tuesday; EncuentreAbierto 19 Jun 2026 / TripAdvisor for the rest).
   Closing time shown as "late" (aggregators say 02:00). Owner to confirm before launch. */
const CONFIG={tz:'Europe/Madrid',hours:[
  {d:'Monday',s:null},{d:'Tuesday',s:['17:00','22:00']},{d:'Wednesday',s:['16:00',null]},{d:'Thursday',s:['16:00',null]},
  {d:'Friday',s:['16:00',null]},{d:'Saturday',s:['13:00',null]},{d:'Sunday',s:['13:00',null]}]};
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;const root=document.documentElement;if(RM)root.classList.add('rm');
const devOf=()=>matchMedia('(max-width:767px)').matches?'phone':(matchMedia('(min-width:1025px) and (pointer:fine)').matches?'laptop':'ipad');
let DEV=devOf();const low=(navigator.hardwareConcurrency||8)<=4;if(low)root.classList.add('low');
$('#year').textContent=new Date().getFullYear();
/* shutter */
const sh=$('.shutter');if(RM||sessionStorage.getItem('cb-intro'))sh.classList.add('gone');else{sessionStorage.setItem('cb-intro',1);requestAnimationFrame(()=>requestAnimationFrame(()=>sh.classList.add('up')));setTimeout(()=>sh.classList.add('gone'),1500)}
/* time in Madrid */
const madrid=()=>{const f=new Intl.DateTimeFormat('en-GB',{timeZone:CONFIG.tz,weekday:'short',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date());const g=k=>f.find(p=>p.type===k).value;return{wd:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].indexOf(g('weekday')),min:(+g('hour')%24)*60+ +g('minute')}};
const fmt=t=>{if(!t)return'late';let[h,m]=t.split(':').map(Number);const ap=h>=12?'pm':'am';h=h%12||12;return h+(m?'.'+String(m).padStart(2,'0'):'')+ap};
(()=>{const n=madrid();const tb=$('#hours tbody');CONFIG.hours.forEach((h,i)=>{const tr=document.createElement('tr');if(i===n.wd)tr.className='today';tr.innerHTML='<th scope="row"></th><td></td>';tr.cells[0].textContent=h.d;if(!h.s){tr.cells[1].textContent='Closed';tr.cells[1].className='closed'}else tr.cells[1].textContent=fmt(h.s[0])+' – '+fmt(h.s[1]);tb.append(tr)});
  const t=CONFIG.hours[n.wd];let open=false;if(t.s){const a=+t.s[0].slice(0,2)*60+ +t.s[0].slice(3);const b=t.s[1]?+t.s[1].slice(0,2)*60+ +t.s[1].slice(3):24*60;open=n.min>=a&&n.min<b}$('#open-now').textContent=open?'Open now':'Closed right now';
  const js=(n.wd+1)%7;$$('.day').forEach(d=>{if(+d.dataset.wd===js)d.classList.add('today')})})();
/* nav + panel */
const nav=$('#nav'),panel=$('#panel'),burger=$('.burger');
const setP=o=>{panel.hidden=!o;burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Close menu':'Open menu')};
burger.onclick=()=>setP(panel.hidden);panel.addEventListener('click',e=>{if(e.target===panel||e.target.closest('a'))setP(false)});addEventListener('keydown',e=>{if(e.key==='Escape')setP(false)});
/* tabs (iPad) */
const tri=$('#tri');const setTab=t=>{tri.dataset.tab=t;$$('.seg button').forEach(b=>b.setAttribute('aria-selected',b.dataset.tab===t))};
$$('.seg button').forEach(b=>b.addEventListener('click',()=>{setTab(b.dataset.tab);history.replaceState(null,'','#'+b.dataset.tab)}));
if(['#food','#bar','#terrace'].includes(location.hash))setTab(location.hash.slice(1));
/* anchor jumps with towel wipe */
const towel=$('.towel');
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;let id=a.getAttribute('href').slice(1);let t=document.getElementById(id);if(!t)return;e.preventDefault();
  if(DEV==='ipad'&&['food','bar','terrace'].includes(id)){setTab(id);t=tri}
  const go=()=>{const y=id==='top'?0:t.getBoundingClientRect().top+scrollY-(id==='book'?90:0);scrollTo({top:y,behavior:'instant'});history.replaceState(null,'','#'+id)};
  if(RM){go();return}towel.className='towel go';setTimeout(()=>{go();towel.className='towel out';setTimeout(()=>towel.className='towel',320)},300)});
/* ---- SIGNS ---- */
const hero=$('#hero'),sticky=$('.hero-sticky'),rails=$('#rails');
const hangs=$$('.hang'),signsEl=$$('.sign');
const K=hangs.length;const W=[1,.93,1.08,.97];
const st=hangs.map((h,k)=>({psi:0,v:0,phi:0,w:0,manual:false,drag:null,tilt:0,y:-600,vy:0,start:performance.now()+250+k*120}));
let twoRails=false;
function layout(){DEV=devOf();const land=innerWidth>innerHeight;twoRails=DEV==='phone'||(DEV==='ipad'&&!land);root.classList.toggle('two-rails',twoRails);
  const cs=getComputedStyle(root);const chain=parseFloat(cs.getPropertyValue('--chain'));const shh=parseFloat(cs.getPropertyValue('--sh'));
  const navh=parseFloat(cs.getPropertyValue('--navh'));const rail1=navh+(DEV==='phone'?14:DEV==='ipad'?24:36);const rowgap=DEV==='phone'?30:48;
  const rows=twoRails?2:1;const bottom=rail1+14+rows*(chain+shh)+(rows-1)*rowgap;
  sticky.style.setProperty('--rail1',rail1+'px');sticky.style.setProperty('--rail2',(rail1+chain+shh+rowgap)+'px');sticky.style.setProperty('--rowgap',rowgap+'px');
  const capsGap=DEV==='phone'?12:22,textGap=DEV==='phone'?52:62;const th=$('.hero-text').offsetHeight;const total=bottom+textGap+th;const room=innerHeight-(DEV==='phone'?56:0)-total;const off=DEV==='laptop'?Math.max(0,Math.min(120,room/2-10)):(DEV==='ipad'?Math.max(0,Math.min(90,room/2-10)):0);if(off){sticky.style.setProperty('--rail1',(rail1+off)+'px');sticky.style.setProperty('--rail2',(rail1+off+chain+shh+rowgap)+'px')}sticky.style.setProperty('--caps-top',(bottom+off+capsGap)+'px');sticky.style.setProperty('--text-top',(bottom+off+textGap)+'px');
  $('#tap-hint').hidden=DEV==='laptop'||!!localStorage.getItem('cb-tapped')}
layout();let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(layout,150)});
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
let quietUntil=0;let prog=0,lastY=scrollY,lastT=performance.now(),vel=0,visible=true;
function progress(){const r=hero.getBoundingClientRect();const span=hero.offsetHeight-innerHeight;return span>0?clamp(-r.top/span,0,1):0}
function target(k){const p=prog;let back=p>=.12+k*.06&&p<.60+k*.06;if(st[k].manual)back=!back;return back?180:0}
function step(now){const dt=Math.min(1/30,(now-lastT)/1000)||1/60;lastT=now;
  const y=scrollY;const v=(y-lastY)/dt;lastY=y;vel+=(v-vel)*.2;prog=progress();
  nav.classList.toggle('scrolled',y>60);
  if(!RM&&visible&&!document.hidden){
    let inside=0;
    st.forEach((s,k)=>{
      /* drop-in */
      if(now>s.start){const ay=120*(0-s.y)-16*s.vy;s.vy+=ay*dt;s.y+=s.vy*dt}
      const T=target(k)+s.tilt;
      const prevV=s.v;
      if(s.drag===null){const a=55*(T-s.psi)-6.5*s.v;s.v+=a*dt;s.psi+=s.v*dt}
      const twistAcc=(s.v-prevV)/dt;
      const om=2.6*W[k],ze=.12;
      const breeze=low?0:.35*Math.sin(2*Math.PI*(now/1000+k*.9)/5.3);
      const F=(now<quietUntil?0:vel*0.0018*60)+twistAcc*0.02+(now<s.start+900&&now>s.start?-s.vy*0.02:0);
      const aphi=-om*om*s.phi-2*ze*om*s.w+F;s.w+=aphi*dt;s.phi=clamp(s.phi+s.w*dt,-14,14);
      const phi=s.phi+breeze;
      const h=hangs[k];h.style.setProperty('--phi',phi.toFixed(2)+'deg');h.style.setProperty('--drop',Math.min(0,s.y).toFixed(1)+'px');
      signsEl[k].style.setProperty('--psi',s.psi.toFixed(2)+'deg');signsEl[k].style.setProperty('--aphi',Math.abs(phi).toFixed(2));
      if(((s.psi%360)+360)%360>90&&((s.psi%360)+360)%360<270)inside++});
    hero.classList.toggle('inside',inside>=3);
    const e=clamp((prog-.85)/.15,0,1);rails.style.setProperty('--lift',(-120*e).toFixed(1)+'px');rails.style.setProperty('--ro',(1-.8*e).toFixed(3));
  }
  requestAnimationFrame(step)}
new IntersectionObserver(es=>{visible=es[0].isIntersecting}).observe(hero);
if(!RM)requestAnimationFrame(step);else{addEventListener('scroll',()=>nav.classList.toggle('scrolled',scrollY>60),{passive:true})}
/* interactions */
hangs.forEach((h,k)=>{const s=st[k],sign=signsEl[k];
  const btn=$('.turn',h);btn.addEventListener('click',e=>{e.stopPropagation();h.classList.toggle('flipped');btn.setAttribute('aria-pressed',h.classList.contains('flipped'))});
  if(RM)return;
  let downX=0,moved=false,psi0=0;
  sign.addEventListener('pointerdown',e=>{downX=e.clientX;moved=false;psi0=s.psi;if(e.pointerType!=='mouse'){s.drag=e.pointerId}});
  sign.addEventListener('pointermove',e=>{if(DEV==='laptop'&&e.pointerType==='mouse'){const r=sign.getBoundingClientRect();const x=(e.clientX-(r.left+r.width/2))/r.width;s.tilt=clamp(x*12,-6,6);s.w+=e.movementX*0.01*8}
    if(s.drag!==null&&e.pointerId===s.drag){const dx=e.clientX-downX;if(Math.abs(dx)>6)moved=true;s.psi=clamp(psi0+dx*.9,-60,240);s.v=0}});
  sign.addEventListener('pointerleave',()=>{s.tilt=0});
  const release=e=>{if(s.drag===null)return;s.drag=null;if(moved){const back=s.psi>90;const baseBack=target(k)===180!==s.manual?!s.manual:s.manual;const cur=target(k)===180;if(back!==cur)s.manual=!s.manual;s.w+=4}};
  sign.addEventListener('pointerup',release);sign.addEventListener('pointercancel',release);
  sign.addEventListener('click',()=>{if(moved)return;s.manual=!s.manual;s.w+=(k%2?-1:1)*6;localStorage.setItem('cb-tapped',1);$('#tap-hint').hidden=true})});
/* cursor */
if(!RM&&DEV==='laptop'){document.body.classList.add('has-cursor');const c=$('.cursor'),cl=$('span',c);addEventListener('pointermove',e=>{c.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)';const onS=e.target.closest('.sign'),onP=e.target.closest('.frame');c.classList.toggle('big',!!(onS||onP));cl.textContent=onS?'Turn':'View'})}
/* reveals */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
if(!RM)$$('.shelf>p,.plaque-col h2,.day,.tile,.facts li,.hours-box,.addr,.formbox').forEach(el=>{el.classList.add('reveal');io.observe(el)});
/* welcome photo hangs in with a swing */
const hp=$('.hangpic');if(!RM){new IntersectionObserver((es,o)=>{if(!es[0].isIntersecting)return;o.disconnect();let a=3,w=0;const t0=performance.now();let lt=t0;const f=t=>{const dt=Math.min(.033,(t-lt)/1000);lt=t;const acc=-30*a-1.8*w;w+=acc*dt;a+=w*dt;hp.style.setProperty('--hz',a.toFixed(3)+'deg');if(t-t0<3500)requestAnimationFrame(f);else hp.style.setProperty('--hz','0deg')};requestAnimationFrame(f)},{threshold:.3}).observe(hp)}
/* marquee pause off-screen */
const mq=$('.mq');new IntersectionObserver(es=>mq.classList.toggle('off',!es[0].isIntersecting)).observe(mq);
/* reviews */
const row=$('#rev-row');$$('.arrow').forEach(b=>b.addEventListener('click',()=>{const c=row.querySelector('.rev');row.scrollBy({left:+b.dataset.dir*(c.offsetWidth+28),behavior:RM?'auto':'smooth'})}));
row.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();row.scrollBy({left:(e.key==='ArrowRight'?1:-1)*420,behavior:'smooth'})}});
/* lazy map */
const m=$('#map');if(!/[?&]noembed/.test(location.search))new IntersectionObserver((es,o)=>{if(!es[0].isIntersecting)return;o.disconnect();const f=document.createElement('iframe');f.src=m.dataset.src;f.title='Map: Campbell’s, Señorío de Roda';f.loading='lazy';f.onload=()=>m.classList.add('loaded');m.textContent='';m.append(f)},{rootMargin:'400px'}).observe(m);
/* form -> mail client */
$('#cform').addEventListener('submit',e=>{e.preventDefault();const f=e.target;if(!f.reportValidity())return;const d=new FormData(f);location.href='mailto:campbellsrestaurant@gmail.com?subject='+encodeURIComponent('Table request / enquiry')+'&body='+encodeURIComponent('Name: '+d.get('name')+'\nEmail: '+d.get('email')+'\n\n'+d.get('comment'));$('#form-msg').textContent='Your email app opens with your message.'});
window.__cb={setProgress:p=>{const span=hero.offsetHeight-innerHeight;scrollTo(0,hero.offsetTop+span*p);quietUntil=performance.now()+400;st.forEach(s=>{s.y=0;s.vy=0;s.start=0;s.phi=0;s.w=0})},dev:()=>DEV};
})();