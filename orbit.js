(()=>{
 const canvas=document.querySelector('.space canvas'),ctx=canvas.getContext('2d')
 const pause=document.querySelector('#pause'),theme=document.querySelector('#theme')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let running=!reduced.matches,visible=false,frame,time=0,last=0,tilt=-.39,drag,hue=0
 let seed=21
 function random(){seed=seed*16807%2147483647;return seed/2147483647}
 const stars=Array.from({length:620},()=>[random(),random(),random()**4,random()*6])
 function layer(w,h=w){
   const c=document.createElement('canvas')
   c.width=w;c.height=h
   return c.getContext('2d')
 }
 // Shade a unit sphere in view space. Turbulent bands follow latitude.
 const globe=layer(940),pixels=globe.createImageData(940,940)
 const noise=Float32Array.from({length:4096},()=>random()-.5)
 function sample(x){
   const i=Math.floor(x),f=x-i
   return noise[i&4095]*(1-f)+noise[(i+1)&4095]*f
 }
 for(let i=0;i<940*940;i++){
   const x=(i%940-469.5)/470,y=(Math.floor(i/940)-469.5)/470,z=Math.sqrt(1-x*x-y*y)
   if(!z)continue
   const lat=y+.21*z+.013*Math.sin(14*x+8*y)+.006*Math.sin(39*x-17*y+3*Math.sin(10*z))
   const band=.9+.45*sample(lat*14)+.28*sample(lat*73)+.19*sample(lat*320)+.11*sample(lat*1100)
   const light=Math.max(0,-.4*x-.92*y-.14*z+.14)**1.5*band
   const rim=(1-z)**4,shine=rim*(.6-y*.5),grain=(random()-.5)*(6+light*16)
   const hot=Math.max(0,light-.66)
   pixels.data.set([13+145*light+220*hot+180*shine+grain,8+81*light+225*hot+155*shine+grain,32+255*light+250*shine+grain,255],i*4)
 }
 globe.putImageData(pixels,0,0)
 const rings=[layer(2100,520),layer(2100,520)]
 for(const [side,g] of rings.entries()){
   g.translate(1050,260)
   for(let i=0;i<850;i++){
     const r=540+i*.58
     const a=(r>817&&r<846||r>690&&r<701)?.018:(.4+sample(i*2)*.65)*Math.sin(i/850*Math.PI)**.7
     g.strokeStyle='rgba('+(r<820?'185,144,255,':'140,120,255,')+a+')'
     g.lineWidth=r>850?.8:1.6
     g.beginPath();g.ellipse(0,0,r,r*.205,0,side*Math.PI,(side+1)*Math.PI);g.stroke()
   }
   for(let i=0;i<22000;i++){
     const t=(side+random())*Math.PI,r=515+random()*530
     g.fillStyle='rgba(244,218,255,'+random()**2+')'
     g.fillRect(Math.cos(t)*r,Math.sin(t)*r*.205,random()*3,random()*2)
   }
 }
 function draw(now){
   if(last&&running)time+=Math.min(70,now-last)*.001
   last=now
   const w=canvas.clientWidth,h=canvas.clientHeight,r=Math.min(w*.225,h*.31)
   ctx.clearRect(0,0,w,h)
   for(const [x,y,size,p] of stars){
     ctx.globalAlpha=Math.min(1,x*4)*(.45+.3*Math.sin(time+p))
     ctx.fillStyle='#e6ddff';ctx.fillRect(w*x,h*y,.6+size*1.7,.6+size*1.7)
     if(size>.97){ctx.fillRect(w*x-4,h*y+1,10,1);ctx.fillRect(w*x+1,h*y-4,1,10)}
   }
   ctx.globalAlpha=1;ctx.save()
   ctx.translate(w*.506,h*.47+Math.sin(time*.7)*r*.025)
   ctx.rotate(tilt+.035*Math.sin(time*.4))
   ctx.scale(r/470,r/470)
   const glow=ctx.createRadialGradient(0,-90,320,0,-90,850)
   glow.addColorStop(0,'#ba91ff');glow.addColorStop(.3,'#8952ff66');glow.addColorStop(1,'#582ada00')
   ctx.fillStyle=glow;ctx.fillRect(-900,-960,1800,1800)
   ctx.drawImage(rings[1].canvas,-1050,-260)
   ctx.drawImage(globe.canvas,-470,-470)
   ctx.drawImage(rings[0].canvas,-1050,-260)
   for(let i=0;i<65;i++){
     const t=i*2.4+time*.13,d=600+i*6
     if(Math.sin(t)<0&&Math.abs(Math.cos(t)*d)<470)continue
     ctx.shadowBlur=8;ctx.shadowColor='#dbbaff';ctx.fillStyle='#fff'
     ctx.beginPath();ctx.arc(Math.cos(t)*d,Math.sin(t)*d*.205,1+i%4,0,7);ctx.fill()
   }
   ctx.shadowBlur=0
   ctx.drawImage(globe.canvas,-545+Math.sin(time*.6)*24,-582,122,122)
   ctx.drawImage(globe.canvas,495,463+Math.cos(time*.6)*22,65,65)
   ctx.restore()
 }
 function refresh(){
   cancelAnimationFrame(frame);last=0
   function tick(now){
     draw(now)
     if(visible&&running&&!document.hidden)frame=requestAnimationFrame(tick)
   }
   tick(performance.now())
 }
 new ResizeObserver(()=>{
   const d=Math.min(2,devicePixelRatio)
   canvas.width=canvas.clientWidth*d;canvas.height=canvas.clientHeight*d
   ctx.setTransform(d,0,0,d,0,0);refresh()
 }).observe(canvas)
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;refresh()}).observe(canvas)
 document.addEventListener('visibilitychange',refresh)
 function setMotion(on){
   running=on;pause.textContent=on?'Ⅱ':'▶'
   pause.setAttribute('aria-label',on?'Pause motion':'Play motion');refresh()
 }
 pause.onclick=()=>setMotion(!running)
 reduced.onchange=()=>setMotion(!reduced.matches)
 setMotion(running)
 theme.onclick=()=>{
   hue=(hue+1)%3
   canvas.style.filter='hue-rotate('+[0,-80,128][hue]+'deg)'
   theme.textContent='◉  '+['Violet','Glacier','Solar'][hue]
 }
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,tilt]}
 canvas.onlostpointercapture=()=>drag=null
 canvas.onpointermove=e=>{if(drag){tilt=drag[1]+(e.clientX-drag[0])*.004;draw(performance.now())}}
 canvas.onkeydown=e=>{
   if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();tilt+=e.key==='ArrowLeft'?-.1:.1;draw(performance.now())}
 }
})()
