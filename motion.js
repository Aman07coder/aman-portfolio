(()=>{
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 if(reduce.matches||!window.IntersectionObserver)return;
 const io=new IntersectionObserver(entries=>{
 for(const e of entries)if(e.isIntersecting){
  const el=e.target;io.unobserve(el);
  if(el.getBoundingClientRect().top<0||reduce.matches||el.matches(':focus-within'))continue;
  const panel=el.matches('.show'),heading=el.matches('h2'),tile=el.matches('.awards>div,.stats>div');
  const index=Array.from(el.parentElement.children).indexOf(el);
  const delay=tile?(index%3)*85:el.matches('.copy')?95:0;
  const turn=panel?-14:tile?(index%2?9:-9):0;
  const start='perspective(1050px) translate3d(0,'+(panel?62:38)+'px,'+(panel?-145:heading?-35:-80)+'px) rotateX('+(heading?17:9)+'deg) rotateY('+turn+'deg)';
  const anim=el.animate([{opacity:0,transform:start},{opacity:1,transform:'perspective(1050px) translate3d(0,0,0) rotateX(0deg) rotateY(0deg)'}],{duration:panel?950:770,delay,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'});
  el.addEventListener('focusin',()=>anim.finish(),{once:true})
 }
 },{rootMargin:'0px 0px -3% 0px'});
 document.querySelectorAll('.stats>div,section h2,#work .show,#work .copy,section:not(#work) article,.awards>div,#contact p,#contact .links').forEach(el=>io.observe(el));
 if(matchMedia('(hover:hover) and (pointer:fine)').matches){
 document.querySelectorAll('.awards>div,.show').forEach(el=>{
 el.onpointermove=e=>{
 if(reduce.matches)return;
 const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
 el.style.setProperty('--rx',(0.5-y)*10+'deg');el.style.setProperty('--ry',(x-.5)*12+'deg');
 el.style.setProperty('--mx',x*100+'%');el.style.setProperty('--my',y*100+'%')
 };
 el.onpointerleave=()=>{el.style.removeProperty('--rx');el.style.removeProperty('--ry')};
 })}
})();
