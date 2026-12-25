(()=>{
 const el=id=>document.getElementById(id),sel=el('algo'),play=el('play'),bars=el('bars');
 let frames=[],idx=0,timer,seed=[31,12,74,43,19,89,55,63,25],pick=6;
 const code=[
 `int lo = 0, hi = n - 1;
while(lo <= hi){
    int mid = lo + (hi - lo) / 2;
    if(a[mid] == target) return mid;
    if(a[mid] < target) lo = mid + 1;
    else hi = mid - 1;
}
return -1;`,
 `for(int i = 1; i < n; i++){
    int j = i;
    while(j > 0 && a[j] < a[j-1]){
        swap(a[j], a[j-1]);
        j--;
    }
}`,
 `for(int end = n-1; end > 0; end--){
    for(int j = 0; j < end; j++){
        if(a[j] > a[j+1])
            swap(a[j], a[j+1]);
    }
}`];
 function pause(){clearInterval(timer);timer=null;play.textContent='Play'}
 function render(){
 const {arr,hot,msg,l,r}=frames[idx];
 bars.innerHTML=arr.map((v,i)=>'<div class="'+(hot.includes(i)?'hot':i<l||i>r?'dim':'')+'" style="height:'+v+'%"><span>'+v+'</span></div>').join('');
 el('msg').textContent=msg;
 if(idx===frames.length-1){pause();play.textContent='Replay'}
 }
 function setup(){
 pause();idx=0;frames=[];
 let a=seed.slice(),mode=sel.selectedIndex,n=a.length;
 el('cpp').textContent=code[mode];el('cost').textContent=mode?'Worst case O(n²)':'Worst case O(log n)';
 const add=(msg,hot=[],l=0,r=n-1)=>frames.push({arr:a.slice(),msg,hot,l,r});
 function swap(i,j){[a[i],a[j]]=[a[j],a[i]];add('Swap '+a[j]+' and '+a[i]+'.',[i,j])}
 if(!mode){
 a.sort((a,b)=>a-b);let t=a[pick],l=0,r=n-1;
 add('Find '+t+' in the sorted array. Indices start at 0.');
 while(l<=r){let m=(l+r)>>1;if(a[m]===t){add('Found '+t+' at index '+m+'.',[m],m,m);break}
 add('Find '+t+'. The middle value is '+a[m]+', so search the '+(a[m]<t?'right':'left')+' half.',[m],l,r);
 if(a[m]<t)l=m+1;else r=m-1}
 }else{
 add(mode===1?'Insert each value into the sorted portion on its left.':'Compare neighbors and move the largest value to the right.');
 if(mode===1){for(let i=1;i<n;i++)for(let j=i;j>0;j--){add('Compare '+a[j-1]+' and '+a[j]+'.',[j-1,j]);if(a[j]>=a[j-1])break;swap(j-1,j)}}
 else for(let e=n-1;e>0;e--)for(let j=0;j<e;j++){add('Compare '+a[j]+' and '+a[j+1]+'.',[j,j+1]);if(a[j]>a[j+1])swap(j,j+1)}
 add('Sorted in ascending order.',a.map((_,i)=>i))}
 render()}
 function next(){idx=(idx+1)%frames.length;render()}
 play.onclick=()=>{if(timer)return pause();if(idx===frames.length-1){idx=0;render()}play.textContent='Pause';timer=setInterval(next,sel.selectedIndex?520:1450)};
 el('step').onclick=()=>{pause();next()};sel.onchange=setup;el('reset').onclick=setup;
 el('shuffle').onclick=()=>{let vals=new Set();while(vals.size<9)vals.add(10+Math.floor(Math.random()*84));seed=[...vals];pick=[0,2,3,5,7,8][Math.floor(Math.random()*6)];setup()};
 setup()
})();
