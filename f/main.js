(() => {
'use strict';
const $ = s => document.querySelector(s), all = s => [...document.querySelectorAll(s)];
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const icon = (id,cl='') => '<svg aria-hidden="true" class="'+cl+'"><use href="#'+id+'"/></svg>';
const photo = id => '../assets/hd/'+id+'.jpg';
const pad = n => String(n).padStart(2,'0');
const slides = ['bg_shop','b22','n05','l07'];
$('#slides').innerHTML = slides.map((id,i)=>i?'<img src="'+photo(id)+'" alt="" fetchpriority="low">':'<picture><source media="(max-width:640px)" srcset="../assets/img/shop2.jpg"><img class="active" src="../assets/img/bg_shop.jpg" alt="Studio Unity v Pardubicích" fetchpriority="high"></picture>').join('');
$('#total').textContent = pad(slides.length);
let slide=0;
function changeSlide(by){
  slide = (slide+by+slides.length)%slides.length;
  all('#slides img').forEach((img,i)=>img.classList.toggle('active',i===slide));
  $('#counter').textContent=pad(slide+1);
  $('#progress').style.setProperty('--fill',100*(slide+1)/slides.length+'%');
}
changeSlide(0);
$('#next').onclick=()=>changeSlide(1);
$('#prev').onclick=()=>changeSlide(-1);
function swipe(el,move){
  let x,y;
  el.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});
  el.addEventListener('touchend',e=>{
    const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;
    if(Math.abs(dx)>55 && Math.abs(dx)>1.5*Math.abs(dy))move(dx<0?1:-1);
  },{passive:true});
}
swipe($('#uvod'),changeSlide);


function menu(open){
  $('#burger').setAttribute('aria-expanded',String(open));
  $('#menu').classList.toggle('visible',open);
}
$('#burger').onclick=()=>menu(!$('#menu').classList.contains('visible'));
document.addEventListener('click',e=>{if(!e.target.closest('#burger'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
$('.navlink').href=U.NAV;

const peopleFor = w=>U.team.filter(p=>p.w===w);
let category='barber', selected=peopleFor(category)[0], works=[], limit=5, current=0;
const last = {};
const booking = p=>'<a class="pill book" target="_blank" rel="noopener" href="'+(p.book||U.ig(p.ig))+'">'+(p.book?'Rezervovat přes Reservio':'Napsat na Instagram')+icon('arrow','ne')+'</a>';
const viewer=$('#viewer');
function showWork(i){
  current=(i+works.length)%works.length;
  const [id,ig]=works[current],name=U.team.find(p=>p.ig===ig)?.name||'@'+ig;
  $('#viewer img').src=photo(id);
  $('#viewer img').alt='Ukázka práce – '+name;
  $('#caption').textContent=name+'  ·  '+pad(current+1)+' / '+pad(works.length);
  if(!viewer.open)viewer.showModal();
}
$('#close').onclick=()=>viewer.close();
viewer.onclick=e=>{if(e.target===viewer)viewer.close()};
$('#left').onclick=()=>showWork(current-1);
$('#right').onclick=()=>showWork(current+1);
viewer.addEventListener('keydown',e=>{
  if(e.key==='ArrowRight')showWork(current+1);
  if(e.key==='ArrowLeft')showWork(current-1);
});
swipe(viewer,n=>showWork(current+n));
function gallery(){
  for(let i=$('#gallery').children.length;i<Math.min(limit,works.length);i++){
    const [id,ig]=works[i],b=document.createElement('button');
    b.innerHTML='<img loading="lazy" src="'+photo(id)+'" alt="Zvětšit ukázku '+(i+1)+' od @'+ig+'">';
    b.onclick=()=>showWork(i);
    $('#gallery').append(b);
  }
  $('#more').hidden=limit>=works.length;
}
$('#more').onclick=()=>{limit+=4;gallery()};
function animate(el){
  if(!motion.matches)el.animate([{opacity:.3,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],{duration:380,easing:'ease-out'});
}
function selectPerson(p){
  selected=p;
  last[category]=p;
  all('.person').forEach(b=>{
    const on=b.dataset.id===p.id;
    b.setAttribute('aria-pressed',String(on));
    b.querySelector('.dot').textContent=on?'✓':'+';
  });
  all("#pick button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.id===p.id));
  $('#profile').innerHTML='<div><b>'+p.name+' · '+p.tag+'</b><p>'+p.txt+'</p></div><div class="profileLinks"><a class="pill ghost" href="#cenik">Ceník '+icon('arrow')+'</a>'+booking(p)+'</div>';
  works=U.WORK[category].slice().sort((a,b)=>Number(b[1]===p.ig)-Number(a[1]===p.ig));
  const work=works.find(w=>w[1]===p.ig);

  $('#prices').innerHTML=p.svc.map(([name,desc,price])=>'<div class="service"><div><b>'+name+'</b>'+(desc?'<p>'+desc+'</p>':'')+'</div><strong>'+U.fmt(price)+'</strong></div>').join('')+booking(p);
  limit=5;
  $('#gallery').replaceChildren();
  gallery();
  animate($('#profile'));animate($('#prices'));
}

function setCategory(w){
  category=w;
  all('.switch button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.w===w)));
  const team=peopleFor(w);
  $('#people').innerHTML=team.map(p=>'<button class="person" data-id="'+p.id+'"><img loading="lazy" src="'+photo(p.photo)+'" alt=""><span aria-hidden="true" class="dot"></span><strong>'+p.name+'</strong></button>').join('');
  all('.person').forEach((b,i)=>b.onclick=()=>{if(team[i]!==selected)selectPerson(team[i])});

  $("#pick").replaceChildren(...team.map(p=>{const b=document.createElement("button");b.dataset.id=p.id;b.innerHTML='<img alt="" src="'+photo(p.photo)+'"><span>'+p.name+'</span>'+icon("arrow");b.onclick=()=>selectPerson(p);return b}));selectPerson(last[w]||team[0]);
  animate($('#people'));animate($('#gallery'));
}
all('.switch').forEach(el=>{
  el.innerHTML='<button data-w="barber">Barber</button><button data-w="tattoo">Tattoo</button>';
  el.querySelectorAll('button').forEach(b=>b.onclick=()=>{
    if(b.dataset.w===category)return;
    const block=b.closest('.block'),before=block.getBoundingClientRect().top;
    setCategory(b.dataset.w);
    window.scrollBy({top:block.getBoundingClientRect().top-before,behavior:'instant'});
  });
});
setCategory(category);
const time = m=>Math.floor(m/60)+':'+pad(m%60);
function hours(){
  const parts=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Prague',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts().map(v=>[v.type,v.value]));
  const day=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(parts.weekday);
  const now=+parts.hour*60 + Number(parts.minute),today=U.OPEN[day],open=today && now>=today[0] && now<today[1];
  $('#status').classList.toggle('open',!!open);
  $('#status').textContent=open?'Otevřeno do '+time(today[1]):today && now<today[0]?'Otevíráme v '+time(today[0]):'Právě zavřeno';
  $('#hours').innerHTML=['Pondělí','Úterý','Středa','Čtvrtek','Pátek','Sobota a neděle'].map((t,i)=>{
    const range=U.OPEN[i+1];
    return '<div class="'+((day||7)===i+1||(!day&&i===5)?'today':'')+'"><span>'+t+'</span><span>'+(range?range.map(time).join(' – '):'Zavřeno')+'</span></div>';
  }).join('');
}
hours(); setInterval(hours,60000);
$('#copy').onclick=async e=>{
  const b=e.currentTarget,addr='Štrossova 123, Pardubice';
  try{await navigator.clipboard.writeText(addr);b.textContent='Zkopírováno ✓';setTimeout(()=>b.textContent='Kopírovat adresu',2300)}
  catch{window.prompt('Zkopíruj adresu',addr)}
};
const gs=window.gsap,curtain=$('.curtain');
function ready(){document.documentElement.classList.remove('intro');curtain?.remove()}
if(!gs||motion.matches)ready();
else{
  setTimeout(ready,2300);
  if(curtain)gs.timeline({onComplete:ready})
    .from('.curtain img',{duration:.72,scale:.64,clipPath:'inset(0 50%)',ease:'power3.out'})
    .to('.curtain img',{duration:.35,scale:1.08,filter:'drop-shadow(0 0 15px #ffffff90)',yoyo:true,repeat:1},.42)
    .to(curtain,{duration:.66,clipPath:'inset(0 0 100%)',ease:'power3.inOut'},1)
    .from('.heroCopy h1,.heroCopy .actions',{y:35,opacity:0,duration:.64,stagger:.09,ease:'power3.out'},1.23);
  if(window.ScrollTrigger){
    gs.registerPlugin(ScrollTrigger);
    gs.fromTo('.gift',{rotationY:-58,rotationZ:-9},{rotationY:43,rotationZ:6,ease:'none',scrollTrigger:{trigger:'.voucher',start:'top bottom',end:'bottom top',scrub:.6}});
    gs.from('footer .brand',{yPercent:105,opacity:0,duration:.85,ease:'power3.out',scrollTrigger:{trigger:'footer',start:'top 98%',toggleActions:'play none none reverse'}});
    gs.from('#people .person',{y:42,opacity:0,stagger:.07,duration:.65,ease:'power2.out',scrollTrigger:{trigger:'#people',start:'top 92%',once:true}});
    new ResizeObserver(()=>ScrollTrigger.refresh()).observe(document.body);
  }
  for(const area of [$('#gallery'),$('#people'),$('.glass')]){
    area.addEventListener('pointermove',e=>{
      if(e.pointerType!=='mouse')return;
      const b=e.target.closest('button,.glass');if(!b)return;
      const r=b.getBoundingClientRect();
      b.style.setProperty('--x',100*(e.clientX-r.left)/r.width+'%');
      b.style.setProperty('--y',100*(e.clientY-r.top)/r.height+'%');
    });
  }
}
})();