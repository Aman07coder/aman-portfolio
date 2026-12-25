(()=>{
const $=id=>document.getElementById(id),log=$('history'),cmd=$('cmd')
const info={whoami:['Aman Kumar · Software Developer · IIT (BHU) Varanasi','about'],skills:['C++ · TypeScript · React · Node.js · PostgreSQL · Docker · Kubernetes · HLD','about'],experience:['Backend Developer Intern at Sense Square, June–July 2026.','experience'],projects:['CodeXShare · URL Shortener · FinanceApp','work'],achievements:['1,000+ problems solved · 60+ contests · Codeforces Specialist','coding'],contact:['Email or LinkedIn','contact'],resume:['My résumé','pdf'],algorithms:['Binary search · Insertion sort · Bubble sort','lab'],systems:['Experiment with traffic and server capacity.','systems']}
const names=['help',...Object.keys(info),'clear']
function run(raw){
 const key=raw.trim().toLowerCase()
 if(!key)return
 if(key==='clear'){log.replaceChildren();return}
 const line=document.createElement('div'),entry=Object.hasOwn(info,key)?info[key]:null
 line.textContent='aman@portfolio:~$ '+key+'\n'+(key==='help'?names.join('  '):entry?entry[0]:'Unknown command. Type help.')
 if(entry){let a=document.createElement('a');a.href='#'+entry[1];a.textContent='Open';if(key==='resume'){a.download='Aman-Kumar.pdf';a.href=a.download;a.textContent='Download PDF'}line.append(' ',a)}
 log.append(line);log.scrollTop=log.scrollHeight
}
$('prompt').onsubmit=e=>{e.preventDefault();run(cmd.value);cmd.value='';cmd.focus()}
names.forEach(k=>{let b=document.createElement('button');b.textContent=k;b.onclick=()=>run(k);$('commands').append(b)})
for(let i=0;i<44;i++)$('desk').querySelector('.keys').append(document.createElement('i'))
function update(){
 const n=+$('servers').value,r=+$('traffic').value,c=n*100,s=Math.min(r,c)
 $('rps').textContent=r+' req/s';$('count').textContent=n
 $('capacity').textContent=c+' req/s';$('served').textContent=s+' req/s';$('rejected').textContent=(r-s)+' req/s'
 $('advice').textContent=r>600?'Even six servers cannot serve this load. Lower traffic to 600 req/s or less.':r>c?'Try '+Math.ceil(r/100)+' servers to handle all requests.':r===c?'All servers are at capacity.':(c-r)+' req/s of spare capacity.'
 $('pool').replaceChildren()
 for(let i=0;i<n;i++){let el=document.createElement('div'),v=Math.floor(s/n)+(i<s%n?1:0);el.textContent='Server '+(i+1)+' · '+v+'%';el.style.setProperty('--load',v+'%');$('pool').append(el)}
 $('systems').style.setProperty('--speed',1.7-r/600+'s')
 $('systems').classList.toggle('idle',!r)
}
$('traffic').oninput=$('servers').oninput=update;update()
document.querySelectorAll('#coding article').forEach(row=>{
 const link=row.querySelector('a').cloneNode(false),p=row.querySelector('p'),rating=p.textContent.split(' peak')[0]
 link.innerHTML='<small>'+row.querySelector('h3').textContent+'</small><strong>'+rating+'</strong><span>'+p.textContent.split(' · ').slice(1).join(' · ')+'</span><em>'+row.querySelector('a').textContent+'</em>'
 document.querySelector('.ratings').append(link);row.remove()
})
})()
