(function(){
  const hours = window.GF_HOURS || {};
  const tz = window.GF_TZ || 'UTC';
  const hoursOn = window.GF_HOURS_ON;
  const openUnknownClose = window.GF_OPEN_UNKNOWN_CLOSE || {};
  function nowParts(){
    const fmt = new Intl.DateTimeFormat('en-GB', {timeZone:tz, weekday:'short', hour:'2-digit', minute:'2-digit', hourCycle:'h23'});
    const parts = Object.fromEntries(fmt.formatToParts(new Date()).map(p=>[p.type,p.value]));
    const map={Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6};
    return {dow:map[parts.weekday], mins: parseInt(parts.hour,10)*60+parseInt(parts.minute,10)};
  }
  function parseHM(s){ const [h,m]=s.split(':').map(Number); return h*60+m; }
  function label(){
    const el=document.querySelectorAll('[data-status]');
    if(!el.length) return;
    let text='Hours on this preview'; let closed=false;
    if(!hoursOn){ text = 'See hours note below'; }
    else {
      const {dow,mins}=nowParts();
      const tod=hours[String(dow)];
      const names=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
      document.querySelectorAll('.hrs div').forEach(d=>{
        if((d.getAttribute('data-day')||'')===names[dow]) d.classList.add('today');
      });
      if(openUnknownClose[String(dow)]){
        const start=parseHM(openUnknownClose[String(dow)]);
        if(mins<start){ text='Closed · opens 6:30 am'; closed=true; }
        else text='Open from 6:30 am · closing time not published';
      } else if(!tod){ text='Closed today'; closed=true; }
      else {
        const a=parseHM(tod[0]), b=parseHM(tod[1]);
        if(mins>=a && mins<b) text='Open now';
        else { text = mins<a ? 'Closed · opens later today' : 'Closed for today'; closed=true; }
      }
    }
    el.forEach(n=>{ n.textContent=text; n.classList.toggle('closed', closed); });
  }
  label(); setInterval(label, 60000);

  const mnav=document.querySelector('[data-mnav]');
  document.querySelector('[data-open]') && document.querySelector('[data-open]').addEventListener('click',function(){mnav.classList.add('open')});
  document.querySelectorAll('[data-close]').forEach(function(b){b.addEventListener('click',function(){mnav.classList.remove('open')})});

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!reduce && window.Lenis){ try{ const lenis=new Lenis({lerp:.08}); function raf(t){lenis.raf(t); requestAnimationFrame(raf);} requestAnimationFrame(raf);}catch(e){} }
  if(!reduce && window.gsap && window.ScrollTrigger){
    gsap.registerPlugin(ScrollTrigger);
    gsap.utils.toArray('.reveal').forEach(function(el){
      gsap.from(el,{y:28,opacity:0,duration:.8,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%'}});
    });
    gsap.utils.toArray('.hero h1').forEach(function(el){
      gsap.from(el,{y:40,opacity:0,duration:1,ease:'power3.out'});
    });
  }
})();
