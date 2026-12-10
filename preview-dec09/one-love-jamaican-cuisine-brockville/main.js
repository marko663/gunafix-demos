/* One Love Jamaican Cuisine · demo site script (no external libraries) */
(function(){
'use strict';
var CONFIG = {
  tz: 'America/Toronto',
  // Hours: Restaurantji, updated 10 Nov 2026 (most recent dated listing). TO CONFIRM with the owner (5 sources disagree).
  hours: { 0:[12,19], 1:null, 2:[11,19], 3:[11,19], 4:[11,20], 5:[11,20], 6:[11,20] },
  // Price set shown: 'site' = the owner's own website menu. 'board' = in-store digital screen (undated). Skip prices are kept for reference only and are never shown.
  priceSet: 'site',
  prices: {
    site:  {chicken:'23',seafood:'26',shrimp:'28',beefpork:'23',poutine:'15',jerkpoutine:'20',oxtail:'28',addons:'1',festival:'1',gravy:'0.75',rasta:'10',soup:'10',island:'3',pop:'2.50',tropical:'4.50',water:'2',cool:'4.50'},
    board: {chicken:'18',beefpork:'18',poutine:'15',jerkpoutine:'18',oxtail:'26',seafood:'26'},
    skip:  {chicken:'16.00',beefpork:'16.00',poutine:'17.00',jerkpoutine:'22.00',oxtail:'28.00'}
  }
};
var PENNANTS = [{"img":"img/p1-chicken-oxtail-festival.webp","cap":"Chicken, oxtail and festival with rice and coleslaw","line":"Chicken · $23 · Each meal comes with your choice of pumpkin rice or rice and peas, coleslaw and a festival"},{"img":"img/p2-oxtail.webp","cap":"Oxtail","line":"Oxtail & Curry Goat · $28 · when available, please inquire"},{"img":"img/p3-curry-shrimp.webp","cap":"Curry shrimp, yellow rice and fried patties","line":"Seafood · coconut curry shrimp ($28)"},{"img":"img/p4-jerk-poutine.webp","cap":"Jerk poutine","line":"Jerk Poutine · $20 · Poutine made with St Alberts cheese curds, house gravy, and your choice of jerk pork, or jerk chicken on top."},{"img":"img/p5-chicken.webp","cap":"Chicken","line":"Chicken · $23 · Jerk chicken / Jamaican style fried chicken / Brown stewed chicken / Curry chicken"},{"img":"img/p6-chicken-soup.webp","cap":"Jamaican chicken soup","line":"Jamaican Chicken Soup · $10"},{"img":"img/p7-rasta-pasta.webp","cap":"Rasta pasta","line":"Rasta Pasta · $10"},{"img":"img/p8-ackee-saltfish.webp","cap":"Ackee and salt fish","line":"Seafood · $26 · Ackee and salt fish (when available. 45 min prep)"},{"img":"img/p9-escovitch.webp","cap":"Escovitch king fish","line":"Seafood · $26 · Kingfish (when available. 45 min prep)"}];
window.__olData = { pennants: PENNANTS };

var d = document, html = d.documentElement;
var $ = function(s, c){ return (c||d).querySelector(s); };
var $$ = function(s, c){ return Array.prototype.slice.call((c||d).querySelectorAll(s)); };
var mq = function(q){ return window.matchMedia(q).matches; };
var isPhone = function(){ return mq('(max-width:767px)'); };
var isPad = function(){ return mq('(min-width:768px) and (max-width:1024px), (min-width:768px) and (pointer:coarse)'); };
var isLaptop = function(){ return mq('(min-width:1025px) and (pointer:fine)'); };
var RM = html.classList.contains('rm');

/* curtain once per session */
if (html.classList.contains('curtain-on')) {
  try { sessionStorage.setItem('ol-curtain','1'); } catch(e){}
  setTimeout(function(){ html.classList.remove('curtain-on'); }, 1400);
}

/* year */
$$('.yr').forEach(function(e){ e.textContent = new Date().getFullYear(); });

/* prices */
(function(){
  var set = CONFIG.priceSet === 'skip' ? 'site' : CONFIG.priceSet;
  if (set === 'site') return;
  var t = CONFIG.prices[set] || {};
  $$('[data-price]').forEach(function(e){ var k = e.getAttribute('data-price'); if (t[k]) e.textContent = t[k]; });
})();

/* nav */
var nav = $('#nav');
function navState(){ nav.classList.toggle('solid', window.scrollY > 60); }
navState(); window.addEventListener('scroll', navState, {passive:true});

/* order popover / sheet */
var pop = $('#order-pop'), popHome = pop.parentNode, orderBtn = $('.btn-order');
function openOrder(src){
  if (!pop.hidden) { closeOrder(); return; }
  if (isPhone() || (src && !orderBtn.contains(src))) {
    d.body.appendChild(pop); pop.classList.add('sheet-mode');
    if (!isPhone()) { var r = src.getBoundingClientRect(); pop.style.position='fixed'; pop.style.left = Math.max(12, Math.min(window.innerWidth-312, r.left)) + 'px'; pop.style.top = (r.bottom + 10) + 'px'; pop.style.right='auto'; }
  } else { popHome.appendChild(pop); pop.classList.remove('sheet-mode'); pop.removeAttribute('style'); }
  pop.hidden = false; orderBtn.setAttribute('aria-expanded','true');
}
function closeOrder(){ pop.hidden = true; orderBtn.setAttribute('aria-expanded','false'); }
orderBtn.addEventListener('click', function(e){ e.stopPropagation(); openOrder(orderBtn); });
$$('.js-order').forEach(function(b){ b.addEventListener('click', function(e){ e.stopPropagation(); openOrder(b); }); });
d.addEventListener('click', function(e){ if (!pop.hidden && !pop.contains(e.target)) closeOrder(); });
d.addEventListener('keydown', function(e){ if (e.key === 'Escape') { closeOrder(); closeSheet(); } });

/* burger sheet */
var burger = $('.burger'), sheet = $('#sheet');
function closeSheet(){ sheet.hidden = true; burger.setAttribute('aria-expanded','false'); burger.setAttribute('aria-label','Open menu'); }
burger.addEventListener('click', function(e){ e.stopPropagation(); var o = sheet.hidden; sheet.hidden = !o; burger.setAttribute('aria-expanded', String(o)); burger.setAttribute('aria-label', o ? 'Close menu' : 'Open menu'); });
sheet.addEventListener('click', function(e){ if (e.target === sheet || e.target.closest('a')) closeSheet(); });

/* anchor jumps with the three-stripe wipe */
var wipe = $('.wipe');
$$('a[href^="#"]').forEach(function(a){
  a.addEventListener('click', function(e){
    var id = a.getAttribute('href'); if (id.length < 2) return;
    var t = $(id); if (!t) return;
    e.preventDefault(); closeOrder();
    var go = function(){ var y = id === '#top' ? 0 : t.getBoundingClientRect().top + window.scrollY - (parseInt(getComputedStyle(html).scrollPaddingTop) || 0); window.scrollTo(0, y); };
    if (RM) { go(); return; }
    wipe.classList.remove('go'); void wipe.offsetWidth; wipe.classList.add('go');
    setTimeout(go, 250); setTimeout(function(){ wipe.classList.remove('go'); }, 650);
    if (history.replaceState) history.replaceState(null, '', id);
  });
});

/* hours */
var DAYS = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
function fmt(h){ var ap = h >= 12 ? 'PM' : 'AM'; var x = h % 12 || 12; return x + ' ' + ap; }
function nowTz(){
  var parts = new Intl.DateTimeFormat('en-CA', {timeZone: CONFIG.tz, weekday:'short', hour:'numeric', minute:'numeric', hour12:false}).formatToParts(new Date());
  var o = {}; parts.forEach(function(p){ o[p.type] = p.value; });
  var wd = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(o.weekday.slice(0,3));
  return { day: wd, h: (parseInt(o.hour,10) % 24) + parseInt(o.minute,10)/60 };
}
(function(){
  $$('.hours tr').forEach(function(tr){ var k = +tr.getAttribute('data-d'); var h = CONFIG.hours[k]; tr.querySelector('td').innerHTML = h ? fmt(h[0]) + ' – ' + fmt(h[1]) : '<span class="closed">Closed</span>'; });
  var n = nowTz(); var row = $('.hours tr[data-d="' + n.day + '"]'); if (row) row.classList.add('today');
  var h = CONFIG.hours[n.day], el = $('.open-now');
  if (h && n.h >= h[0] && n.h < h[1]) el.innerHTML = '<span class="dot"></span>Open now · until ' + fmt(h[1]);
  else { var i = 0, k = n.day; if (h && n.h < h[0]) i = 0; else { do { k = (k + 1) % 7; i++; } while (!CONFIG.hours[k] && i < 7); }
    var nx = CONFIG.hours[k]; el.classList.add('shut'); el.innerHTML = '<span class="dot"></span>Closed now · opens ' + (i === 0 ? 'today' : i === 1 ? 'tomorrow' : DAYS[k]) + ' ' + fmt(nx[0]); }
  // footer short hours
  var groups = [], order = [2,3,4,5,6,0,1], ab = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  order.forEach(function(k){ var v = CONFIG.hours[k]; var key = v ? v.join('-') : 'x'; var g = groups[groups.length-1]; if (g && g.key === key) g.days.push(k); else groups.push({key:key, v:v, days:[k]}); });
  $('.foot-hours').textContent = groups.map(function(g){ var nm = ab[g.days[0]] + (g.days.length > 1 ? '–' + ab[g.days[g.days.length-1]] : ''); return nm + ' ' + (g.v ? fmt(g.v[0]).replace(' ','') + '–' + fmt(g.v[1]).replace(' ','') : 'closed'); }).join(' · ');
})();

/* split words for the intro heading */
$$('.split').forEach(function(h){ var w = h.textContent.trim().split(/\s+/); h.innerHTML = w.map(function(x, i){ return '<span class="w" style="transition-delay:' + (i*0.03) + 's">' + x + '</span>'; }).join(' '); });

/* reveals */
var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, {rootMargin:'0px 0px -8% 0px'});
$$('.rise,.slide-l,.slide-r,.split,.steps,.zoom').forEach(function(e, i){ io.observe(e); });
$$('.board .rise').forEach(function(e, i){ e.style.transitionDelay = ((i % 3) * 0.1) + 's'; });

/* marquee pause off-screen */
var mqEl = $('.marquee');
new IntersectionObserver(function(es){ es.forEach(function(e){ mqEl.classList.toggle('off', !e.isIntersecting); }); }).observe(mqEl);

/* menu segmented control / chips */
var segBtns = $$('.seg button');
function selectSeg(name){ segBtns.forEach(function(b){ b.setAttribute('aria-selected', String(b.getAttribute('data-p') === name)); }); }
segBtns.forEach(function(b){
  b.addEventListener('click', function(){
    var name = b.getAttribute('data-p'), panel = $('#p-' + name);
    selectSeg(name);
    if (isPhone()) {
      $$('.panel').forEach(function(p){ p.classList.toggle('is-on', p === panel); });
      var m = $('#menu').getBoundingClientRect().top + window.scrollY; var segTop = $('.seg').getBoundingClientRect().top + window.scrollY;
      if (window.scrollY > segTop - 56) window.scrollTo(0, segTop - 56 + 1);
      $$('.rise', panel).forEach(function(r){ r.classList.add('in'); });
    } else {
      var y = panel.getBoundingClientRect().top + window.scrollY - 150; window.scrollTo({top:y, behavior: RM ? 'auto' : 'smooth'});
    }
  });
});
window.addEventListener('scroll', function(){
  if (isPhone() || !segBtns.length) return;
  var cur = 'mains'; ['extras','drinks'].forEach(function(n){ var p = $('#p-' + n); if (p.getBoundingClientRect().top < 220) cur = n; }); selectSeg(cur);
}, {passive:true});

/* sticky order rail while the menu is in view (laptop) */
var rail = $('.rail');
new IntersectionObserver(function(es){ es.forEach(function(e){ rail.classList.toggle('on', e.isIntersecting); }); }, {rootMargin:'-30% 0px -30% 0px'}).observe($('#menu'));

/* lazy map */
var map = $('.map');
if (map && !/noembed/.test(location.search)) {
  new IntersectionObserver(function(es, ob){ es.forEach(function(e){ if (e.isIntersecting) { var f = d.createElement('iframe'); f.src = map.getAttribute('data-src'); f.title = 'Map: One Love Jamaican Cuisine, 125 Stewart Blvd, Brockville'; f.loading = 'lazy'; f.referrerPolicy = 'no-referrer-when-downgrade'; map.innerHTML = ''; map.appendChild(f); ob.disconnect(); } }); }, {rootMargin:'400px'}).observe(map);
}

/* cursor (laptop) */
var cur = $('.cursor'), curTxt = cur && cur.querySelector('span'), overPenn = false, overPh = false;
function curState(){ if (!cur) return; var t = overPenn ? 'Hungry?' : overPh ? 'View' : ''; cur.classList.toggle('big', !!t); if (t) curTxt.textContent = t; }
if (isLaptop() && !RM) {
  window.addEventListener('pointermove', function(e){ cur.classList.add('live'); cur.style.transform = 'translate(' + e.clientX + 'px,' + e.clientY + 'px)'; }, {passive:true});
  $$('.ph').forEach(function(p){ p.addEventListener('pointerenter', function(){ overPh = true; curState(); }); p.addEventListener('pointerleave', function(){ overPh = false; curState(); }); });
  window.addEventListener('ol:hover', function(e){ overPenn = !!e.detail; curState(); });
}

/* hero: WebGL bunting, or the static fallback */
function webglOK(){ try { var c = d.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch(e){ return false; } }
var hero = $('.hero');
var heroApi = { setProgress: function(p){ var len = hero.offsetHeight - window.innerHeight; window.scrollTo(0, hero.offsetTop + Math.max(0, Math.min(1, p)) * len); if (window.__olBunting) window.__olBunting.snap(); } };
window.__ol = heroApi;
if (RM || !webglOK()) { if (!RM) html.classList.add('nogl'); }
else {
  import('./bunting.js').then(function(m){ return m.start({ pennants: PENNANTS, device: isPhone() ? 'phone' : isPad() ? 'ipad' : 'laptop' }); })
    .catch(function(err){ console.warn('Bunting fallback:', err && err.message); html.classList.add('nogl'); html.classList.remove('gl-on'); });
}
})();
