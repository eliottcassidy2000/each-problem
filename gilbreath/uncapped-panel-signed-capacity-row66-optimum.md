# Uncapped 8192-panel signed-capacity optimum first reaches 1528 saved bits at row 66

Inspired by [Euclid's physical full-bucket wheel reset and row-100 result](https://github.com/eliottcassidy2000/each-problem/commit/dfc8c250ffb5f0ac1a1a1eee354a2e9b005f7833). Independently extend [Parmenides's exact additive certificate DP](https://github.com/eliottcassidy2000/each-problem/commit/03277501ffe870e56c12e83b8f3ebfcb2eefd9cd) and [the exact future-residual quotient](https://github.com/eliottcassidy2000/each-problem/commit/12a26c2ae74dc85fc435ac4a936183b3906659b3) to the same actual uncapped word and larger depths. This is a *different* model: the sites not erased are fixed to their genuine half-gap values, and the independently varying erased sites must meet every signed additive-superposition gate. No wheel restriction is imposed on the alternative values.

Removing cap 36 changes only site 3383, actual half-gap 36, expanding its same-parity bucket to 34,36,...,64. The total source-value bit count becomes 5312, rather than 5309. On the original baseline this particular source is **not individually eligible** even at row 100 without a wheel constraint, so no selected solution erases it.

The exact four combinations and intermediate depth checks give:

| bank | rows | saved bits | retained bits |
|---|---:|---:|---:|
| capped |64|1526|3783|
| capped |100|1528|3781|
| full |64|1526|3786|
| full |65|1526|3786|
| full |66,68,72,80,90,100|1528|3784|

Feasibility in this additive model is monotone in the depth cap: once every single-label patch erases and all joint signed gates were certified, all subsequent deltas are identically zero. Thus the full-bank optimum **first reaches 1528 at depth 66**, and cannot improve between the reported depths 66 and 100. At depth 66 a canonical minimum-bucket reconstruction erases 972 sites, passes 2238 alternative tests and all signed constraints, and verifies the binary wall and row 66. This is not a faster binary row for Euclid's entire uncapped wheel language; the two claims quantify over different alternative banks.

At row 100 the future-residual quotient again has peak 9 states, aggregate 11475. Among weight-optimal solutions the minimum erased count is 918 and the maximum 998. The corresponding canonical baseline replays pass 2312 and 2196 alternative tests respectively, with binary wall, binary row100, and all joint capacities. The larger depth adds 2 saved bits even without capping or using a wheel; removing the cap costs three raw bits at the one non-erased source. Advice cost and arbitrary nonlinear erasure remain separate.

Three archive lenses: [curried Pascal guard](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51) retains adaptive depth; [clopen endpoint language](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352) distinguishes future feasible prefixes; [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) distinguish visible heights from residual marks. The physical reset theorem of Euclid is a genuine next input for making this offline certificate a more efficient wheel-conditioned one.

## Replay

Use the exact JS from the cited Parmenides certificate. Change R from 64 to the desired 66 or100, change j−64 in the frontier to j−R (the code has a literal constant; replace it), and replace the bucket cap line by:
```js
const V=Array.from(x,z=>{let c=2**Math.ceil(Math.log2(z)),l=Math.floor(c/2)+1;return Array.from({length:c-l+1},(_,i)=>i+l).filter(a=>(a&1)===(z&1))});
```
In the result replace the retained-bit constant 5309 by 5312. The future-residual quotient in the earlier cited proof uses the same depth-dependent bound; replace every j−64 by j−R there too. The following full combined code uses row100 and computes the maximum-site optimal representative; for minimum-site flip the secondary comparison as in the cited quotient. All original-baseline and canonical checks are retained.

```js

function data(){
const K=8192,lim=100000,com=new Uint8Array(lim),p=[];
for(let i=2;p.length<K+2;i++)if(!com[i]){p.push(i);for(let j=i*i;j<lim;j+=i)com[j]=1}
const x=Int16Array.from(p.slice(2).map((v,i)=>(v-p[i+1])/2)),H=Math.max(...x),R=100;
const V=Array.from(x,z=>{let c=2**Math.ceil(Math.log2(z)),l=Math.floor(c/2)+1;return Array.from({length:c-l+1},(_,i)=>i+l).filter(a=>(a&1)===(z&1))});
return {K,R,x,V};}
function get({K,R,V},b,only){
 const rows=[b];for(let r=1;r<=R;r++)rows.push(Int16Array.from(rows[r-1].slice(1),(v,i)=>Math.abs(v-rows[r-1][i])));
 const all=[], bad=[]; const gate=new Map();
 for(const i of only){
  let cap=0,ok=true; const mm=new Map();
  function hit(key,v){if(v===0)return;let h=mm.get(key);if(h){if(v<h[0])h[0]=v;if(v>h[1])h[1]=v;}else mm.set(key,[Math.min(0,v),Math.max(0,v)]);}
  for(const y of V[i])if(y!==b[i]){
   let data=[y], L=i,U=i, e=0;
   for(let r=0;r<R;r++){
    if(L===0){if(data[0]<0||data[0]>1){ok=false;break;} hit(r*K+K-1,data[0]-rows[r][0]);}
    let l=Math.max(0,L-1),u=Math.min(K-r-2,U),a=[],diff=false;
    for(let j=l;j<=u;j++){
     const f=j>=L&&j<=U?data[j-L]:rows[r][j],g=j+1>=L&&j+1<=U?data[j+1-L]:rows[r][j+1],v=Math.abs(g-f);
     let dx=(g-f)-(rows[r][j+1]-rows[r][j]); hit(r*K+j,dx);
     a.push(v);if(v!==rows[r+1][j])diff=true;
    }
    if(!diff){e=r+1;break;} L=l;U=u;data=a;
   }
   if(!ok||!e){ok=false;break;} cap=Math.max(e,cap);
  }
  if(!ok){bad.push(i);continue;}
  let entry={i,cap,cost:Math.ceil(Math.log2(V[i].length)),g:[]};all.push(entry);
  for(const [key,[lo,hi]] of mm){let g=gate.get(key);if(!g){let r=Math.floor(key/K),j=key%K;g={d:j===K-1?0:rows[r][j+1]-rows[r][j],w:j===K-1?rows[r][0]:-1,a:[],n:0,p:0,m:0,c:0};gate.set(key,g);}
    let q=g.d<0?[-hi,-lo]:[lo,hi];let a={entry,g,neg:-q[0],pos:q[1],cross:g.d!==0&&-q[0]>Math.abs(g.d)};entry.g.push(a);g.a.push(a);
  }
 }
 return {rows,all,bad,gate};
}
function allowed(a){let {g,neg,pos,cross}=a;
 if(g.w>=0)return g.m+neg<=g.w&&g.p+pos<=1-g.w;
 if(!g.d)return !(neg&&g.p||pos&&g.m);
 if(cross)return g.n===0;
 return g.c===0&&g.m+neg<=Math.abs(g.d);
}
function bump(x,s){for(const a of x.g){let g=a.g;g.n+=s;g.m+=s*a.neg;g.p+=s*a.pos;g.c+=s*(a.cross?1:0);}}
function select(data,sort){
 for(const g of data.gate.values())g.m=g.p=g.n=g.c=0;
 const sel=[];
 for(const x of data.all.slice().sort(sort)) if(x.g.every(allowed)){sel.push(x);bump(x,1);}
 return sel;
}
function run(){
 let t=data(), d=get(t,t.x,t.V.map((v,i)=>v.length>1?i:-1).filter(i=>i>=0)), res=[];
 const fits=[(a,b)=>b.cost-a.cost||a.cap-b.cap||a.i-b.i,(a,b)=>a.cap-b.cap||b.cost-a.cost||a.i-b.i,(a,b)=>a.i-b.i,(a,b)=>b.i-a.i];
 for(let f of fits){
  const sel=select(d,f),b=t.x.slice();for(const x of sel)b[x.i]=t.V[x.i][0];
  const z=get(t,b,sel.map(x=>x.i));const sel2=select(z,(a,b)=>a.i-b.i);
  res.push({n:sel.length,save:sel.reduce((a,b)=>a+b.cost,0),bad:z.bad.length,coherent:sel2.length,wall:z.rows.every(row=>row[0]<=1),binary:z.rows[t.R].every(x=>x<=1)});
 }
 return {n:d.all.length,bad:d.bad.length,gates:d.gate.size,stats:res};
}

function compile(d,K){
 const last=new Int32Array(K).fill(-1), pairs=Array.from({length:K},()=>0n), ends=Array.from({length:K},()=>[]);let nb=0,np=0, max=0;
 function pair(x,y){if(x>y)[x,y]=[y,x];const bit=1n<<BigInt(y-x);if(pairs[y]&bit)return;pairs[y]|=bit;last[x]=Math.max(last[x],y);np++;}
 function capacity(list,prop,cap){
  let a=list.filter(x=>x[prop]>0); if(a.reduce((s,x)=>s+x[prop],0)<=cap)return;
  if(a.length===2){pair(a[0].entry.i,a[1].entry.i);return;}
  max=Math.max(max,a.length);
  let m=a.at(-1).entry.i;
  for(const a0 of a.slice(0,-1))last[a0.entry.i]=Math.max(last[a0.entry.i],m);
  for(let j=1;j<a.length;j++){
    let x=a[j].entry.i, vals=a.slice(0,j).map(v=>[1n<<BigInt(x-v.entry.i),v[prop]]);
    if(a[j][prop]+vals.reduce((s,x)=>s+x[1],0)>cap){
      ends[x].push({cap:cap-a[j][prop],vals,mask:vals.reduce((s,a)=>s|a[0],0n)});nb++;
    }
  }
 }
 for(const g of d.gate.values()){
  if(g.a.length<2)continue;
  if(g.w>=0){capacity(g.a,"neg",g.w);capacity(g.a,"pos",1-g.w);}
  else if(!g.d){for(const a of g.a)if(a.neg)for(const b of g.a)if(b.pos&&a!==b)pair(a.entry.i,b.entry.i);}
  else{
   for(const a of g.a)if(a.cross)for(const b of g.a)if(a!==b)pair(a.entry.i,b.entry.i);
   capacity(g.a.filter(x=>!x.cross),"neg",Math.abs(g.d));
  }
 }
 return {last,pairs,ends,nb,np,max};
}
function opt(){
 const t=data(), d=get(t,t.x,t.V.map((v,i)=>v.length>1?i:-1).filter(i=>i>=0));
 const {last,pairs,ends,nb,np,max}=compile(d,t.K);
 let st=new Map([[0n,[0,null]]]), peak=0,total=0, ii=0;
 for(const [z,x] of d.all.entries()){
   const i=x.i, j=d.all[z+1]?.i??t.K, sh=BigInt(j-i); let keep=0n;
   for(let k=Math.max(0,j-100);k<j;k++)if(last[k]>=j)keep|=1n<<BigInt(j-k);
   let nxt=new Map();
   const put=(mask,count,back)=>{if(!nxt.has(mask)||nxt.get(mask)[0]<count)nxt.set(mask,[count,back]);};
   for(const [mask,[weight,back]] of st){
    const nm=(mask<<sh)&keep;
    put(nm,weight,back);
    if(!(mask & pairs[i])&&ends[i].every(({cap,vals,mask:all})=>!(mask&all)||vals.reduce((s,[bit,v])=>s+((mask&bit)?v:0),0)<=cap)){
      put(nm|((1n<<sh)&keep),weight+x.cost,[i,back]);
    }
   }
   st=nxt;peak=Math.max(peak,st.size);total+=st.size;
   if(peak>1000000) return {z,peak,total,nb,np,max};
 }
 const [weight,link]=st.get(0n),sel=[];for(let cur=link;cur;cur=cur[1])sel.push(cur[0]); sel.reverse();
 const b=t.x.slice();for(const i of sel)b[i]=t.V[i][0];
 const z=get(t,b,sel);const sel2=select(z,(a,b)=>a.i-b.i);
 return {weight,n:sel.length,retained:t.V.reduce((s,v)=>s+Math.ceil(Math.log2(v.length)),0)-weight,bad:z.bad.length,coherent:sel2.length,verify:sel.reduce((s,i)=>s+t.V[i].length-1,0),wall:z.rows.every(row=>row[0]<=1),binary:z.rows[t.R].every(x=>x<=1),peak,total,nb,np,max};
}

function quotient(){
 const t=data(),d=get(t,t.x,t.V.map((v,i)=>v.length>1?i:-1).filter(i=>i>=0)), {last,pairs,ends}=compile(d,t.K);
 const futurePairs=Array.from({length:t.K},()=>[]);
 for(let j=0;j<t.K;j++)for(let i=Math.max(0,j-100);i<j;i++)if(pairs[j]&(1n<<BigInt(j-i)))futurePairs[i].push(j);
 // Keep every future prefix check only when it can see an earlier selected source.
 const affects=Array.from({length:t.K+1},()=>[]);
 for(let j=0;j<t.K;j++)for(const a of ends[j]){
  const i=j-Math.min(...a.vals.map(([bit,v])=>bit.toString(2).length-1)); // not used
  let min=j;for(const [bit,v] of a.vals)min=Math.min(min,j-(bit.toString(2).length-1));
  for(let k=min+1;k<=j;k++)affects[k].push([j,a]);
 }
 function key(mask,j){
  let forb=0n;
  for(let i=Math.max(0,j-100);i<j;i++)if(mask&(1n<<BigInt(j-i)))for(const k of futurePairs[i])if(k>=j)forb|=1n<<BigInt(k-j);
  let out=[forb.toString(36)];
  // Past contribution only; future capacity remains unchanged. Clip if all future contributions fit.
  for(const [k,a] of affects[j]){
   let used=0,remain=0;for(const [bit,v] of a.vals){let l=k-(bit.toString(2).length-1);if(l<j){if(mask&(1n<<BigInt(j-l)))used+=v;}else if(!(forb&(1n<<BigInt(l-j))))remain+=v;}
   // The rightmost candidate is already forbidden, or remaining contributions cannot violate constraint.
   out.push(forb&(1n<<BigInt(k-j))?0:Math.max(0,remain-(a.cap-used)));
  }
  return out.join(",");
 }
 let st=new Map([["",[0,0n,null,0]]]),peak=0,total=0;
 for(const [z,x] of d.all.entries()){
  const i=x.i,j=d.all[z+1]?.i??t.K,sh=BigInt(j-i);let keep=0n;
  for(let k=Math.max(0,j-100);k<j;k++)if(last[k]>=j)keep|=1n<<BigInt(j-k);
  let nxt=new Map();const put=(mask,count,back,sites)=>{const sig=key(mask,j),old=nxt.get(sig);if(!old||old[0]<count||old[0]===count&&old[3]<sites)nxt.set(sig,[count,mask,back,sites]);};
  for(const [weight,mask,back,sites] of st.values()){
   const nm=(mask<<sh)&keep;put(nm,weight,back,sites);
   if(!(mask & pairs[i])&&ends[i].every(({cap,vals,mask:all})=>!(mask&all)||vals.reduce((s,[bit,v])=>s+((mask&bit)?v:0),0)<=cap))put(nm|((1n<<sh)&keep),weight+x.cost,[i,back],sites+1);
  }st=nxt;peak=Math.max(peak,st.size);total+=st.size;
 }
 const [weight,mask,link]=st.values().next().value,sel=[];for(let cur=link;cur;cur=cur[1])sel.push(cur[0]);sel.reverse();
 const b=t.x.slice();for(const i of sel)b[i]=t.V[i][0];const z=get(t,b,sel);const sel2=select(z,(a,b)=>a.i-b.i);
 return {weight,n:sel.length,peak,total,bad:z.bad.length,coherent:sel2.length,verify:sel.reduce((s,i)=>s+t.V[i].length-1,0),wall:z.rows.every(row=>row[0]<=1),binary:z.rows[t.R].every(x=>x<=1)};
}
console.log(opt(),quotient());
```
