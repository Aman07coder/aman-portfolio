(()=>{
 const $=s=>document.querySelector(s)
 const dialog=$('#guide'),input=$('#query textarea'),result=$('#result'),options=$('#options')
 const tabs=[...document.querySelectorAll('#mode button')]
 const topics=[
 ['experience','Sense² internship','intern backend internship experience sense square sense2 voice assistant accessibility session webrtc websocket realtime ai sdp openai typescript nextjs zod pnpm security overlap','At Sense Square, Aman worked on an assistive voice app. A Next.js route handled WebRTC setup and kept credentials server-side. WebSocket controls switched between three modes, with five flags to prevent overlapping speech. He also used Zod for message validation.'],
 ['project-code','CodeXShare','code x share codexshare collaborative collaboration socketio express codemirror react editor coding room sync synchronizes realtime','CodeXShare uses React and CodeMirror for editing. Socket.IO events synchronize edits, track connected users and bring late joiners up to date. Try typing in either editor in the demo.'],
 ['project-finance','FinanceApp','financeapp finance expense expenses tracker budget budgets money spending authentication clerk nextjs postgres postgresql drizzle charts','FinanceApp tracks expenses against budgets. It combines Clerk authentication with Next.js server actions, Drizzle ORM and Neon PostgreSQL. Try adding an expense to see the totals change.'],
 ['project-url','URL Shortener','url shortener short links analytics alias aliases mongodb express nanoid redirect clicks vitest','The URL shortener uses React, Express, MongoDB and Nano ID. It supports custom aliases, expiry and click analytics. Try creating a short link in the demo.'],
 ['coding','Competitive programming','competitive programming dsa problems leetcode codechef codeforces rankings ratings rating contest contests solved achievements','1,000+ problems solved and 60+ contests. Peak ratings are 1,518 on Codeforces, 1,810 on CodeChef and 1,750 on LeetCode.'],
 ['about','About Aman','who introduction yourself education college university degree iit bhu graduation student hobbies interests background','Aman Kumar is a B.Tech Chemical Engineering student at IIT (BHU), Varanasi, graduating in 2027. He focuses on backend development, real-time applications and algorithms.'],
 ['work','Projects','projects project apps portfolio build built demo','Explore CodeXShare for real-time collaboration, FinanceApp for authenticated budgeting and URL Shortener for link analytics. Each has an interactive demo.'],
 ['desk','Skills & terminal','skill skills technologies tools language languages stack tech terminal c++ javascript nodejs docker kubernetes','Aman works with C++, JavaScript, TypeScript, React, Next.js, Node.js, Express, PostgreSQL and MongoDB. Try the skills command in his terminal.'],
 ['systems','System design','systems system design load balancer balancing servers capacity scalability','Adjust traffic and server count to see how a load balancer distributes requests and when capacity runs out.'],
 ['lab','Algorithm lab','algorithm algorithms lab sorting binary search bubble insertion visualizer','Step through binary search, insertion sort or bubble sort in the algorithm lab.'],
 ['contact','Contact','contact hire email reach linkedin hiring opportunities connect','Use the contact section to reach Aman via email or LinkedIn.'],
 ['Aman-Kumar.pdf','Résumé','resume résumé cv download','Open the résumé for a concise overview of Aman’s experience, projects and education.'],
 ['honors','Honors','honors awards ntse nstse scholarship','See Aman’s academic honors and exam results.']
 ]
 const normalize=s=>s.toLowerCase().replace(/(next|react|node|express)\.?js/g,'$1js').replace(/reactjs/g,'react').replace(/expressjs/g,'express').replace(/socket\.io/g,'socketio').replace(/real-time/g,'realtime').replace(/websockets/g,'websocket').replace(/postgresql/g,'postgres').replace(/[^a-z0-9+é]+/g,' ').trim()
 const words=s=>new Set(normalize(s).split(' ').filter(Boolean))
 // TF-IDF nearest-prototype classifier. Return only curated answers.
 const docs=topics.map(t=>words(t[2]))
 const weights=new Map([...new Set(docs.flatMap(d=>[...d]))].map(k=>[k,Math.log(1+docs.length/docs.filter(d=>d.has(k)).length)**2]))
 function rank(q){
   const tokens=words(q)
   return docs.map((d,i)=>{
     let total=0,hit=0
     for(const k of d){total+=weights.get(k);if(tokens.has(k))hit+=weights.get(k)}
     return {i,score:hit/Math.sqrt(total)+(normalize(q).includes(normalize(topics[i][1]))?20:0)}
   }).filter(t=>t.score).sort((a,b)=>b.score-a.score)
 }
 const evidence=[
 'TypeScript Next.js WebRTC WebSocket OpenAI Zod pnpm',
 'React Express Socket.IO CodeMirror','Next.js PostgreSQL Drizzle Clerk Recharts','React Express MongoDB Vitest',
 'DSA','', '', 'C++ JavaScript Node.js Docker Kubernetes','', '', '', '', ''
 ]
 let mode=0
 function link(i,description){
   const a=document.createElement('a'),[id,label]=topics[i]
   a.href=id.endsWith('.pdf')?id:'#'+id
   a.textContent=label+' →';a.onclick=()=>dialog.close()
   result.append(description,a)
 }
 const mic=$('#mic'),read=$('#read'),lang=$('#lang'),status=$('#voiceStatus')
 const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition
 const synth=window.speechSynthesis
 let listener,request,spoken,turns=[],lastAnswer=''
 function stopVoice(){
   const active=listener
   listener=null
   active?.abort()
   mic.textContent='Speak'
   if(spoken)synth.cancel()
   spoken=null
   read.textContent='Read aloud'
   status.textContent=''
 }
 function cancel(){
   stopVoice()
   if(request){
     request.abort();request=null
     result.lastElementChild?.remove()
   }
   $('#query button').textContent='Go →'
 }
 function say(){
   if(!synth||!lastAnswer)return
   stopVoice()
   const u=new SpeechSynthesisUtterance(lastAnswer)
   u.lang=lang.value
   u.onend=u.onerror=()=>{if(spoken===u){spoken=null;read.textContent='Read aloud'}}
   spoken=u;read.textContent='Stop audio'
   synth.speak(u)
 }
 read.onclick=()=>spoken?stopVoice():say()
 mic.disabled=!Recognition
 mic.onclick=()=>{
   if(listener){listener.stop();return}
   if(request)return
   stopVoice()
   const r=new Recognition()
   listener=r;r.lang=lang.value
   mic.textContent='Stop mic'
   status.textContent='Listening…'
   r.onresult=e=>{
     if(listener!==r)return
     const text=e.results[0][0].transcript.trim()
     stopVoice()
     input.value=text.slice(0,900)
     if(input.value)ask(true)
   }
   r.onerror=e=>{
     if(listener!==r)return
     stopVoice()
     status.textContent=e.error==='not-allowed'?'Microphone permission denied. Type instead.':'Couldn’t hear you. Try again or type.'
   }
   r.onend=()=>{if(listener===r)stopVoice()}
   try{r.start()}catch{stopVoice();status.textContent='Voice unavailable. Type instead.'}
 }
 function clearChat(){
   cancel();turns=[];lastAnswer='';input.value=''
   result.replaceChildren();read.disabled=true
   options.hidden=false
 }
 $('#clearChat').onclick=clearChat
 dialog.addEventListener('close',()=>{if(!mode)clearChat()})
 async function ask(voice=false){
   const q=input.value.trim()
   if(!q||request)return
   stopVoice()
   const controller=new AbortController()
   request=controller
   const timeout=setTimeout(()=>controller.abort(),20000)
   input.value=''
   options.hidden=true
   const row=document.createElement('div'),user=document.createElement('b'),answer=document.createElement('div')
   user.textContent=q;answer.textContent='Thinking…'
   row.append(user,answer);result.append(row)
   result.scrollTop=result.scrollHeight
   $('#query button').textContent='Stop'
   let best=rank(q)[0]
   try{
     const response=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},
       body:JSON.stringify({turns:[...turns.slice(-4),q]}),signal:controller.signal})
     if(!response.ok)throw Error()
     const data=await response.json()
     if(request!==controller)return
     if(typeof data.answer!=='string'||!data.answer.trim())throw Error()
     lastAnswer=data.answer
     turns=[...turns.slice(-2),q,lastAnswer]
     answer.textContent=lastAnswer
   }catch{
     if(request!==controller)return
     lastAnswer=best?topics[best.i][3]:'Try asking about Sense Square, CodeXShare or coding ratings.'
     answer.textContent='AI unavailable · Local search\n'+lastAnswer
   }finally{clearTimeout(timeout)}
   if(best){
     const [id,title]=topics[best.i],a=document.createElement('a')
     a.href=id.endsWith('.pdf')?id:'#'+id;a.textContent=title+' →'
     a.onclick=()=>dialog.close();row.append(a)
   }
   if(result.children.length>8)result.firstElementChild.remove()
   result.scrollTop=result.scrollHeight
   request=null;read.disabled=!synth
   $('#query button').textContent='Go →'
   if(voice)say()
 }
 function run(){
   if(!mode){if(request)cancel();else ask();return}
   result.replaceChildren()
   const q=input.value.trim()
   if(!q&&mode!==2){input.focus();return}
   if(mode===1){
     const tokens=words(q)
     const matches=evidence.map((s,i)=>({i,keys:s.split(' ').filter(k=>k&&tokens.has(normalize(k)))})).filter(m=>m.keys.length).sort((a,b)=>b.keys.length-a.keys.length)
     for(const m of matches)link(m.i,m.keys.join(' · '))
     if(!matches.length)result.textContent='No matching technologies found. Try a description that names specific skills.'
   }else if(mode===2){
     const ids=q?rank(q).map(t=>t.i):topics.map((_,i)=>i)
     ids.forEach(i=>link(i,''))
     if(!ids.length)result.textContent='No section matches. Clear the search to see all sections.'
   }
 }
 function select(i){
   clearChat()
   $('#voice').hidden=i!==0
   result.classList.toggle('chat',i===0)
   input.maxLength=i===0?900:8000
   mode=i
   tabs.forEach((t,j)=>{t.classList.toggle('active',i===j);t.setAttribute('aria-pressed',i===j)})
   input.value='';input.rows=i===1?5:2
   input.placeholder=['Ask about projects, skills or experience…','Paste a job description…','Find a section…'][i]
   input.setAttribute('aria-label',input.placeholder)
   $('#note').textContent=['Chat sends your question and recent turns to Vercel AI Gateway (Nemotron). Providers may retain chats for training. Avoid private details. '+(Recognition?'Speak sends your question automatically. Your browser may process audio online.':'Voice input unsupported in this browser.'),'Keyword matches from selected skills and projects. Text stays in this tab.','Ctrl / ⌘ K opens navigation. Esc closes it.'][i]
   result.replaceChildren();options.replaceChildren()
   if(!i)for(const q of ['What did Aman do at Sense Square?','How does CodeXShare work?','Competitive ratings','Contact Aman']){
     const b=document.createElement('button');b.textContent=q;b.onclick=()=>{input.value=q;run()};options.append(b)
   }
   if(i===2)run()
   input.focus()
 }
 function open(i){dialog.showModal();select(i)}
 tabs.forEach((t,i)=>t.onclick=()=>select(i))
 $('#dismiss').onclick=()=>dialog.close()
 $('#ask').onclick=()=>open(0)
 $('#jump').onclick=()=>open(2)
 if(!/Mac|iPhone|iPad/.test(navigator.platform))$('#jump').textContent='Ctrl K'
 $('#query').onsubmit=e=>{e.preventDefault();run()}
 input.oninput=()=>{if(mode===2)run()}
 input.onkeydown=e=>{
   if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&(mode!==1||e.ctrlKey||e.metaKey)){
     e.preventDefault();run()
     if(mode===2)result.querySelector('a')?.click()
   }
 }
 document.addEventListener('keydown',e=>{
   if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();open(2)}
 })
})()
