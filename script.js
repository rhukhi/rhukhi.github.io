(()=>{
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=(s,c=document)=>[...c.querySelectorAll(s)];
const rev=$('[data-reveal]');
rev.forEach((el,i)=>el.style.setProperty('--d',(i%4)*80+'ms'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
rev.forEach(el=>reduce?el.classList.add('in'):io.observe(el));
const fmt=(el,v)=>{el.textContent=(el.dataset.prefix||'')+Math.round(v)+(el.dataset.suffix||'')};
const cio=new IntersectionObserver(es=>es.forEach(e=>{
 if(!e.isIntersecting)return;const el=e.target,end=+el.dataset.count;cio.unobserve(el);
 if(reduce){fmt(el,end);return}
 const t0=performance.now(),d=1300;
 const tick=t=>{const p=Math.min((t-t0)/d,1);fmt(el,end*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(tick)};
 requestAnimationFrame(tick)}),{threshold:.6});
$('[data-count]').forEach(el=>cio.observe(el));
const rot=document.querySelector('[data-words]');
if(rot){const words=rot.dataset.words.split('|');
 if(reduce){rot.textContent=words[0]}else{
  let w=0,c=0,del=false;
  const step=()=>{const word=words[w];rot.textContent=word.slice(0,c);
   if(!del&&c===word.length){del=true;setTimeout(step,1500);return}
   if(del&&c===0){del=false;w=(w+1)%words.length}
   c+=del?-1:1;setTimeout(step,del?35:70)};
  step()}}
const bar=document.getElementById('progress'),top=document.getElementById('top');
const onScroll=()=>{const h=document.documentElement;const max=h.scrollHeight-h.clientHeight||1;
 bar.style.transform='scaleX('+(h.scrollTop/max)+')';top.classList.toggle('show',h.scrollTop>600)};
addEventListener('scroll',onScroll,{passive:true});onScroll();
top.addEventListener('click',()=>scrollTo({top:0,behavior:reduce?'auto':'smooth'}));
const links=$('.topbar a[href^="#"]');
const sio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
$('main section[id]').forEach(s=>sio.observe(s));
if(!reduce)$('.card,.panel,.job,.stats li').forEach(el=>el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.setProperty('--mx',(e.clientX-r.left)+'px');el.style.setProperty('--my',(e.clientY-r.top)+'px')}));
})();
