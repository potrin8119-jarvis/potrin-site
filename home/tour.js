// 지도와 이야기 오가기, 머리 메뉴 색
{
new IntersectionObserver(e=>document.getElementById('bar').classList.toggle('solid',!document.documentElement.classList.contains('gl')||e[0].isIntersecting||e[0].boundingClientRect.top<0),{rootMargin:'0px 0px -90% 0px'}).observe(document.getElementById('rest'));
if(document.documentElement.classList.contains('gl')){
const map=document.getElementById('map'),trip=document.getElementById('trip'),bar=document.getElementById('bar'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const veil=document.body.appendChild(Object.assign(document.createElement('div'),{id:'veil'}));let story=null,busy=false;
const swap=f=>{if(busy)return;busy=true;const go=()=>{f();requestAnimationFrame(()=>requestAnimationFrame(()=>{veil.classList.remove('on');busy=false}))};if(calm)return go();veil.classList.add('on');setTimeout(go,320)};
const top=()=>scrollTo({top:0,behavior:'instant'});
const open=()=>swap(()=>{if(window.gtag)gtag('event','tour_start');map.hidden=true;trip.hidden=false;top();if(story)story.reset();else story=startTrip();document.getElementById('tback').focus({preventScroll:true})});
const close=(i=-1)=>swap(()=>{trip.hidden=true;map.hidden=false;bar.classList.add('on-dark');top();mapShow(i);if(i<0)document.querySelector('.pin').focus({preventScroll:true})});
document.querySelectorAll('.tour').forEach(b=>b.onclick=open);
document.getElementById('tback').onclick=()=>close();
document.querySelectorAll('.to').forEach(b=>b.onclick=()=>close(+b.dataset.to));
document.querySelector('.lg').addEventListener('click',e=>{e.preventDefault();if(trip.hidden){top();mapShow(-1)}else close()});
addEventListener('keydown',e=>{if(e.key=='Escape'&&!trip.hidden)close()});
}}
