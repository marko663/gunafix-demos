(()=>{
'use strict';
/* ---- CONFIG (single source of truth) ----
   Hours default: Google Maps, 9 Dec 2026. The owner must confirm before launch (see DESIGN.md flag 8).
   Holiday banner: off by default (flag 9); set enabled:true and the text once the owner confirms. */
const CONFIG={
  tz:'Europe/Brussels',
  hours:[ // index 0 = Monday
    {d:'Lundi',s:[]},{d:'Mardi',s:[]},
    {d:'Mercredi',s:[['12:00','14:30'],['18:00','22:30']]},
    {d:'Jeudi',s:[['12:00','14:30'],['18:00','22:30']]},
    {d:'Vendredi',s:[['18:00','22:30']]},
    {d:'Samedi',s:[['12:00','14:30'],['18:00','23:00']]},
    {d:'Dimanche',s:[['12:00','14:30'],['18:00','23:00']]}],
  holiday:{enabled:false,text:''}
};
const BACKS=[{"src":"img/the-menthe.webp","cap":"Le thé à la menthe"},{"src":"img/tajine-legumes.webp","cap":"Les tajines"},{"src":"img/salle-arcs.webp","cap":"Arcs et plafond peint"},{"src":"img/salle-lumiere.webp","cap":"Lumière du jour"},{"src":"img/salle-fresques.webp","cap":"Fresques peintes"}];
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const root=document.documentElement;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(RM)root.classList.add('rm');
const dev=()=>matchMedia('(max-width:767px)').matches?'phone':(matchMedia('(min-width:1025px) and (pointer:fine)').matches?'laptop':'ipad');
let DEV=dev();
const lowPower=(navigator.hardwareConcurrency||8)<=4 && DEV==='phone';
$('#year').textContent=new Date().getFullYear();

/* ---- holiday banner ---- */
if(CONFIG.holiday.enabled&&CONFIG.holiday.text&&!sessionStorage.getItem('hol-x')){const h=$('#holiday');$('#holiday-text').textContent=CONFIG.holiday.text;h.hidden=false;$('.holiday-x').onclick=()=>{h.hidden=true;sessionStorage.setItem('hol-x',1)}}

/* ---- curtain ---- */
const cur=$('.curtain');
if(RM||sessionStorage.getItem('ag-intro')){cur.classList.add('done')}else{
  sessionStorage.setItem('ag-intro',1);const arch=$('.curtain-arch');const t0=performance.now();const max=Math.hypot(innerWidth,innerHeight);
  const step=t=>{const k=Math.min(1,(t-t0)/1100);const e=k<.35?0:Math.pow((k-.35)/.65,2);arch.style.setProperty('--r',(e*max)+'px');cur.querySelector('img').style.opacity=1-e*1.6;if(k<1)requestAnimationFrame(step);else cur.classList.add('done')};requestAnimationFrame(step)}

/* ---- hours ---- */
const nowParts=()=>{const f=new Intl.DateTimeFormat('en-GB',{timeZone:CONFIG.tz,weekday:'short',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date());const g=k=>f.find(p=>p.type===k).value;const wd=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].indexOf(g('weekday'));return{wd,min:(+g('hour'))%24*60+(+g('minute'))}};
const toMin=s=>{const[a,b]=s.split(':');return a*60+ +b};
(()=>{const tb=$('#hours tbody');const n=nowParts();
  CONFIG.hours.forEach((h,i)=>{const tr=document.createElement('tr');if(i===n.wd)tr.className='today';const th=document.createElement('th');th.scope='row';th.textContent=h.d;const td=document.createElement('td');if(!h.s.length){td.textContent='Fermé';td.className='closed'}else td.textContent=h.s.map(x=>x.join('–')).join(' · ');tr.append(th,td);tb.append(tr)});
  const today=CONFIG.hours[n.wd];const open=today.s.some(([a,b])=>n.min>=toMin(a)&&n.min<toMin(b));const on=$('#open-now');on.hidden=false;on.textContent=open?'Ouvert maintenant':'Fermé en ce moment';})();

/* ---- nav, sheet, index ---- */
const nav=$('#nav');const sheet=$('#sheet');const burger=$('.burger');
const setSheet=o=>{sheet.hidden=!o;burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Fermer le menu':'Ouvrir le menu');document.body.style.overflow=o?'hidden':''};
burger.addEventListener('click',()=>setSheet(sheet.hidden));
sheet.addEventListener('click',e=>{if(e.target===sheet||e.target.closest('a'))setSheet(false)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!sheet.hidden)setSheet(false)});

/* arch wipe on anchor jumps */
const wipe=$('.wipe');
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const id=a.getAttribute('href').slice(1);const t=id?document.getElementById(id):null;if(!t)return;e.preventDefault();
  const go=()=>{const y=id==='accueil'?0:t.getBoundingClientRect().top+scrollY-(id==='lunch'?140:0);scrollTo({top:y,behavior:'instant'});history.replaceState(null,'','#'+id)};
  if(RM){go();return}wipe.classList.add('on');setTimeout(()=>{go();setTimeout(()=>wipe.classList.remove('on'),40)},350)});

const sections=['histoire','salles','carte','the','reserver','avis','infos'].map(id=>document.getElementById(id));
const idx=$('.sec-index');const idxLinks=$$('.sec-index a');const navLinks=$$('.nav-links a,.tabbar a');
function onScrollUI(){nav.classList.toggle('scrolled',scrollY>80);
  const hero=$('#accueil');const past=hero.getBoundingClientRect().bottom<innerHeight*.5;idx.classList.toggle('show',past);
  let cur=null;for(const s of sections){const r=s.getBoundingClientRect();if(r.top<innerHeight*.45)cur=s.id}
  idxLinks.forEach(a=>a.classList.toggle('on',a.dataset.idx===cur));navLinks.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+cur));
  idx.classList.toggle('on-paper',cur==='carte')}

/* ---- PARAVENT ---- */
const stage=$('#stage'),screen=$('#screen'),heroEl=$('#accueil'),sticky=$('.hero-sticky');
let N=0,leaves=[];
function build(){DEV=dev();const land=innerWidth>innerHeight;N=(DEV==='laptop'||(DEV==='ipad'&&land))?5:3;
  let W,H;const vh=innerHeight;
  if(DEV==='laptop'){W=Math.min(220,(innerWidth-160)/5);H=Math.min(560,vh*0.6)}
  else if(DEV==='ipad'){if(land){W=190;H=Math.min(480,vh*.56)}else{W=200;H=Math.min(560,vh*.46)}}
  else{W=Math.round(innerWidth*.3);H=Math.min(400,vh*.4)}
  if(RM){W=DEV==='phone'?Math.round((innerWidth-40)/3):Math.min(W,180);H=Math.round(W*2.2)}
  stage.style.setProperty('--lw',W+'px');stage.style.setProperty('--lh',H+'px');stage.style.setProperty('--n',N);screen.style.setProperty('--n',N);
  const logoH=DEV==='phone'?55:92;const top=DEV==='phone'?(56+logoH+8):(DEV==='ipad'?64+logoH+12:72+logoH+8);
  stage.style.setProperty('--stage-top',top+'px');
  const bk=N===5?BACKS:[BACKS[0],BACKS[1],BACKS[4]];
  screen.innerHTML='';leaves=[];
  for(let i=0;i<N;i++){const l=document.createElement('div');l.className='leaf '+(i%2?'odd':'even');l.style.setProperty('--i',i);l.style.setProperty('--n',N);l.style.setProperty('--s',i%2?-1:1);
    const b=bk[N-1-i];
    l.innerHTML='<div class="face front"><div class="fr"><div class="in"><img src="img/salle-plafond-'+(innerWidth<768?1100:1920)+'.webp" alt="" decoding="async"><div class="shade"></div>'+(lowPower||RM?'':'<div class="sweep"></div>')+'</div></div></div><div class="face back"><div class="fr"><div class="in"><img src="'+b.src+'" alt="" loading="eager" decoding="async"></div></div><div class="cap">'+b.cap+'</div></div>';
    l.addEventListener('click',()=>leafTap(i));screen.append(l);leaves.push(l)}
  $$('img',screen).forEach(im=>im.decode&&im.decode().catch(()=>{}));
}
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const seg=(p,a,b)=>clamp((p-a)/(b-a));
const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
const easeOut=t=>1-Math.pow(1-t,3);
let prog=0,drag=0,solo=-1,hover=-1,tNow=0,heroVisible=true;
function progress(){const r=heroEl.getBoundingClientRect();const span=heroEl.offsetHeight-innerHeight;return span>0?clamp(-r.top/span):0}
function render(t){tNow=t/1000;
  if(RM){screen.style.setProperty('--c',1);screen.style.setProperty('--a','0deg');sticky.style.setProperty('--h1o',1);return}
  const p=prog;
  let th;if(p<.15)th=72;else if(p<.55)th=72*(1-easeOut(seg(p,.15,.55)));else if(p<.82)th=0;else th=28*ease(seg(p,.82,1));
  th=clamp(th+drag,0,80);
  const breathe=(p<.02||Math.abs(p-.585)<.035)?Math.sin(tNow*Math.PI/3)*1.2:0;th=Math.max(0,th+breathe);
  const z=p<.15?-420:-420*(1-easeOut(seg(p,.15,.55)));
  const br=.45+.55*seg(p,.15,.55);
  const turn=180*ease(seg(p,.62,.82));
  const lift=-24*Math.sin(Math.PI*seg(p,.62,.82));
  const exitY=-innerHeight*.25*ease(seg(p,.86,1));
  const so=1-.85*seg(p,.9,1);
  screen.style.setProperty('--c',Math.cos(th*Math.PI/180).toFixed(4));
  screen.style.setProperty('--a',th.toFixed(2)+'deg');
  screen.style.setProperty('--cz',z.toFixed(1)+'px');
  screen.style.setProperty('--turn',turn.toFixed(2)+'deg');
  screen.style.setProperty('--sy',(lift+exitY).toFixed(1)+'px');
  screen.style.setProperty('--so',so.toFixed(3));
  screen.style.setProperty('--br',br.toFixed(3));
  screen.style.setProperty('--sh',(Math.abs(Math.sin(th*Math.PI/180))*.55).toFixed(3));
  stage.style.setProperty('--c',Math.cos(th*Math.PI/180).toFixed(4));
  const capo=seg(p,.7,.8);
  leaves.forEach((l,i)=>{l.style.setProperty('--capo',seg(p,.7+i*.015,.78+i*.015).toFixed(3));
    let ex=0,ls=1;if(i===hover&&DEV==='laptop')ex=(i%2?8:-8);if(i===solo){ex=-(i%2?-1:1)*th;ls=1.15;l.style.zIndex=5}else l.style.zIndex='';
    l.style.setProperty('--extra',ex+'deg');l.style.setProperty('--ls',ls)});
  sticky.style.setProperty('--logo-o',(seg(p,0,.12)*(1-seg(p,.3,.48))).toFixed(3));sticky.style.setProperty('--logo-y',(-30*seg(p,.3,.48)).toFixed(1)+'px');
  sticky.style.setProperty('--h1o',(.4+.6*seg(p,.15,.55)).toFixed(3));
}
function leafTap(i){
  if(DEV==='laptop'){const span=heroEl.offsetHeight-innerHeight;const top=heroEl.getBoundingClientRect().top+scrollY;scrollTo({top:top+span*.585,behavior:'smooth'});return}
  solo=solo===i?-1:i}
document.addEventListener('click',e=>{if(solo>=0&&!e.target.closest('.leaf'))solo=-1});
/* pointer (laptop) */
if(!RM){
  stage.addEventListener('pointermove',e=>{if(DEV!=='laptop')return;const r=stage.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;stage.style.perspectiveOrigin=(50+x*12)+'% '+(42+y*12)+'%';sticky.style.setProperty('--lx',(x*80)+'px');const el=e.target.closest('.leaf');hover=el?leaves.indexOf(el):-1});
  stage.addEventListener('pointerleave',()=>{hover=-1});
  let dx0=null,d0=0;
  stage.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')return;dx0=e.clientX;d0=drag});
  addEventListener('pointermove',e=>{if(dx0===null)return;drag=clamp(d0+(e.clientX-dx0)*.25,-72,72)});
  addEventListener('pointerup',()=>{if(dx0===null)return;dx0=null;const back=()=>{drag*=.88;if(Math.abs(drag)>.3)requestAnimationFrame(back);else drag=0};setTimeout(back,900)});
}
let raf=0;const loop=t=>{prog=progress();if(heroVisible&&!document.hidden)render(t);onScrollUI();raf=requestAnimationFrame(loop)};
new IntersectionObserver(es=>{heroVisible=es[0].isIntersecting;leaves.forEach(l=>l.style.willChange=heroVisible?'transform':'auto')}).observe(heroEl);
build();render(0);raf=requestAnimationFrame(loop);
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{const d=dev();const n=(d==='laptop'||(d==='ipad'&&innerWidth>innerHeight))?5:3;if(d!==DEV||n!==N)build();else build()},200)});

/* ---- reveals, marquee, chips ---- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -10% 0px'});
if(!RM){$$('.histoire-text p,.histoire h2,.salle,.testi,.the-text,.res-text,.hours-card,.addr,.bon,.stats div').forEach(el=>{el.classList.add('reveal');io.observe(el)});
  $$('.row').forEach((r,i)=>{r.classList.add('fade');io.observe(r)});}
const catIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('seen')}),{threshold:.1});$$('.cat').forEach(c=>catIO.observe(c));
const mq=$('.marquees');new IntersectionObserver(es=>mq.classList.toggle('off',!es[0].isIntersecting)).observe(mq);
const mqSpans=$$('.mq-1 span');let mqT=0;
(function lit(){if(!RM&&!mq.classList.contains('off')){const cx=innerWidth/2;mqSpans.forEach(s=>{const r=s.getBoundingClientRect();s.classList.toggle('lit',r.left<cx&&r.right>cx)})}setTimeout(lit,120)})();
const chips=$$('.chip');const cats=$$('.cat');let lastCat=null;function chipUI(){let id=null;for(const c of cats){if(c.getBoundingClientRect().top<innerHeight*.4)id=c.id}if(id===lastCat)return;lastCat=id;chips.forEach(c=>{const on=c.dataset.target===id;c.classList.toggle('on',on);if(on&&DEV!=='laptop'){c.parentElement.scrollTo({left:c.offsetLeft-20,behavior:'smooth'})}})}addEventListener('scroll',chipUI,{passive:true});chipUI();
/* salles dots */
const track=$('#salles-track'),dots=$$('.salles-dots i');const upd=()=>{const cards=[...track.children];const c=track.scrollLeft+track.clientWidth/2;let best=0,bd=1e9;cards.forEach((k,i)=>{const m=k.offsetLeft+k.offsetWidth/2;const dd=Math.abs(m-c);if(dd<bd){bd=dd;best=i}});dots.forEach((d,i)=>d.classList.toggle('on',i===best))};track.addEventListener('scroll',upd,{passive:true});upd();
/* reviews arrows */
const row=$('#rev-row');$$('.arrow').forEach(b=>b.addEventListener('click',()=>{const card=row.querySelector('.rev');row.scrollBy({left:(+b.dataset.dir)*(card.offsetWidth+24),behavior:RM?'auto':'smooth'})}));
row.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();row.scrollBy({left:(e.key==='ArrowRight'?1:-1)*400,behavior:'smooth'})}});
/* lazy embeds */
const lazy=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target;lazy.unobserve(el);const f=document.createElement('iframe');f.src=el.dataset.src;f.loading='lazy';f.title=el.id==='map'?'Plan d’accès Google Maps':'Réservation Zenchef';f.referrerPolicy='no-referrer-when-downgrade';f.addEventListener('load',()=>el.classList.add('loaded'));if(el.id==='map'){el.textContent='';}el.append(f)}),{rootMargin:'400px'});
if(!/[?&]noembed/.test(location.search)){lazy.observe($('#zenchef'));lazy.observe($('#map'))}
/* form -> mail client (no backend in the demo) */
$('#cform').addEventListener('submit',e=>{e.preventDefault();const f=e.target;if(!f.reportValidity())return;const d=new FormData(f);const body='Nom : '+d.get('nom')+'\nTéléphone : '+d.get('tel')+'\nE-mail : '+d.get('email')+'\n\n'+d.get('message');location.href='mailto:info@agadir.be?subject='+encodeURIComponent('Message depuis le site')+'&body='+encodeURIComponent(body);$('#form-msg').textContent='Votre logiciel de messagerie s’ouvre avec votre message.'});
/* cursor + magnetic (laptop) */
if(!RM&&DEV==='laptop'){document.body.classList.add('has-cursor');const c=$('.cursor');let x=innerWidth/2,y=innerHeight/2;addEventListener('pointermove',e=>{x=e.clientX;y=e.clientY;c.style.transform='translate('+x+'px,'+y+'px)';const big=e.target.closest('a,button,.arch-frame,.leaf');c.classList.toggle('big',!!big)});
  $$('.mag').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)/r.width*12)+'px,'+((e.clientY-r.top-r.height/2)/r.height*12)+'px)'});b.addEventListener('pointerleave',()=>b.style.transform='')})}
window.__ag={setProgress:p=>{const span=heroEl.offsetHeight-innerHeight;scrollTo(0,heroEl.offsetTop+span*p)},dev:()=>DEV,n:()=>N};
})();