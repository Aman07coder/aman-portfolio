const c=document.querySelector('canvas'),ctx=c.getContext('2d'),{sin,cos,PI,hypot}=Math,points=[],palette=['#34199c','#582cd9','#8454fa','#516dff','#06caff','#2afaff','#ceffff'];
for(let i=0;i<650;i++){
 let t=2*PI*i/650,x=sin(t)+2*sin(2*t),y=cos(t)-2*cos(2*t),z=-sin(3*t),a=cos(t)+4*cos(2*t),b=-sin(t)+4*sin(2*t),d=-3*cos(3*t),l=hypot(a,b),m=hypot(l,d);
 for(let j=0;j<66;j++){
 let u=2*PI*j/66+t*3,r=.69+.045*cos(8*u-10*t),v=r*cos(u),w=r*sin(u);
 points.push([x-v*b/l-w*a*d/l/m,y+v*a/l-w*b*d/l/m,z+w*l/m,j%4===0?.95:.62])
 }}
let X=0,Y=0,A=0,B=0,time=0,last=0,drag,visible=true;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function resize(){let k=Math.min(devicePixelRatio,1.6);c.width=c.clientWidth*k;c.height=c.clientHeight*k;draw()}
function draw(){
 let W=c.width,H=c.height,s=Math.min(W,H)*.128,ax=.38+sin(time)*.22+B,ay=.25+time*.36+A,az=-.35+time*.14,p=cos(ax),q=sin(ax),f=cos(ay),g=sin(ay),h=cos(az),k=sin(az);
 ctx.clearRect(0,0,W,H);ctx.globalCompositeOperation='lighter';
 let layers=palette.map(()=>new Path2D());
 for(let i=0;i<points.length;i++){
 let [x,y,z,r]=points[i],v=y*p-z*q,w=z*p+y*q,u=x*f+w*g,D=w*f-x*g,S=s*11/(12-D),R=r*S*.019;
 layers[Math.max(0,Math.min(6,Math.floor(2.9+D*1.45+sin(i*.0952))))].rect(W/2+(u*h-v*k)*S,H/2+(u*k+v*h)*S,R,R)
 }
 layers.forEach((path,i)=>{ctx.fillStyle=palette[i];ctx.fill(path)})
}
c.onpointerdown=e=>{drag=[e.clientX,e.clientY,X,Y];c.setPointerCapture(e.pointerId)};
c.onpointermove=e=>{if(drag){X=drag[2]+(e.clientX-drag[0])*.009;Y=drag[3]+(e.clientY-drag[1])*.009}else if(!reduce){X=(e.offsetX/c.clientWidth-.5)*.85;Y=(e.offsetY/c.clientHeight-.5)*.85}if(reduce){A=X;B=Y;draw()}};
c.onlostpointercapture=()=>drag=null;
new IntersectionObserver(([e])=>visible=e.isIntersecting).observe(c);
function frame(t){if(t-last>35&&visible){if(!drag)time+=Math.min(t-last,60)*.00042;last=t;A+=(X-A)*.14;B+=(Y-B)*.14;draw()}requestAnimationFrame(frame)}
resize();window.addEventListener('resize',resize);if(!reduce)requestAnimationFrame(frame)
