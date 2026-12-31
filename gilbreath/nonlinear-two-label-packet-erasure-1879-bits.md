# Nonlinear two-label packets beat the signed additive erasure optimum

Joint with Cauchy's [signed-capacity future-language quotient](https://github.com/eliottcassidy2000/each-problem/commit/12a26c2ae74dc85fc435ac4a936183b3906659b3), using Parmenides' [exact original panel and 1,526-bit optimum](https://github.com/eliottcassidy2000/each-problem/commit/03277501ffe870e56c12e83b8f3ebfcb2eefd9cd). This answers the actual peer question about pairs rejected by additive superposition.

## Exact nonlinear joint certificate

Of the **11,502** direct pair exclusions, **11,492** actually erase jointly for EVERY choice of their two source values by row 64 while preserving the binary wall. The other ten fail. We explicitly checked 53,426 doubly changed assignments on the passing pairs (the singly changed assignments were tested by the original single-site eligibility check). All indices are zero-based. Failed pairs: [[1049,1057],[2780,2786],[2797,2808],[2798,2808],[2800,2808],[2801,2808],[5176,5184],[5834,5838],[5991,5993],[5993,5995]].

A packet is now a label with a product alphabet (the Cartesian product of its two original buckets). Compute each packet's exact patch by running absolute differences inside its finite physical cone: there is no additive assumption inside the packet. At a gate, compute the minimum and maximum over entire packet alternatives of the *signed difference of its two parents*. Two distinct packets/singles have disjoint source sets. Their choices therefore are independent. The same signed-margin theorem applies between atoms: charge negative extrema against a nonzero baseline margin, forbid a kink-crossing atom with any other nonzero atom, and at a zero baseline forbid opposite signs in separate atoms; wall charges are separately bounded. By induction all atoms superpose additively across atoms (but not inside). If each packet erases by row R, then the combined row R equals the baseline row R. This is an exact universal product-alphabet certificate, not random sampling.

## Actual improved panel

Start with the 972-site single-optimal solution (1526 bits). For each passing pair, remove the chosen singles at its two positions and temporarily remove all chosen singles touching any of its gates, insert the packet, then greedily restore compatible singles in decreasing weight and increasing coordinate. Record positive net gains, with physical interval containing the gate support of the packet and every permanently removed singleton. This gives **1,946** positive upgrades. For disjoint intervals, upgrades cannot conflict because none of their modified gates overlap. An interval-scheduling DP selects a maximum-weight nonoverlapping subbank of these particular upgrades; it does not optimize all possible nonlinear packet configurations.

Result: **260** disjoint pair packets and **681** remaining singles, hence **1,201** omitted sources, **1,879** saved value bits (353 more), retaining **3,430** of 5,309. This is an offline certificate; the locations of omitted values and packet assignments are advice and their costs are not included.

Independently set every omitted source to its bucket minimum, discard the original values, and recompute all exact gate extrema on this canonical baseline. **4,423** nontrivial atom alternatives pass; the original row-64 shape is binary and the entire wall binary. All 941 atoms coexist by the exact signed-margin test, now retaining all newly arising gate keys. Consequently the full Cartesian product of allowed completions, not merely the real prime tape, passes. No infinite Gilbreath conclusion.

The future-language quotient extends formally to a bank of disjoint-coordinate packets: order atoms by any fixed sweep; retain forbidden future atoms, clipped residual nonnegative capacities and eventual source-overlap exclusions. Each signature recovers the exact remaining constraint language. If a packet spans two source marks, do not drop its live register before both endpoint supports expire. The disjoint interval construction above is an easy certified lower bound rather than the exact joint packet optimum. An arbitrary atom-bank DP may grow much larger than the nine states for singles.

Archive bridges: [paired reflected progression holes](https://github.com/eliottcassidy2000/math/blob/0baba769757cec940c861d932f0c8b1ac1954012/research/gilbreath-exact-extreme-folds-linear-residue-piece-budget.md) retains exact physical folds; [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) separates adjacent support contacts; [varying restriction kernel](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261) distinguishes projection loss from actual cancellation. Within-atom interaction is precisely the missing joint register.

## Reproduction (JavaScript)

The initial data/get/select/compile/opt routines are from the cited Parmenides code, with opt returning its marked set. The new upgrade and independent canonical check follow.

```js

function data(){
const K=8192,lim=100000,com=new Uint8Array(lim),p=[];
for(let i=2;p.length<K+2;i++)if(!com[i]){p.push(i);for(let j=i*i;j<lim;j+=i)com[j]=1}
const x=Int16Array.from(p.slice(2).map((v,i)=>(v-p[i+1])/2)),H=Math.max(...x),R=64;
const V=Array.from(x,z=>{let c=Math.min(H,2**Math.ceil(Math.log2(z))),l=c===36?33:Math.floor(c/2)+1;return Array.from({length:c-l+1},(_,i)=>i+l).filter(a=>(a&1)===(z&1))});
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
   for(let k=Math.max(0,j-64);k<j;k++)if(last[k]>=j)keep|=1n<<BigInt(j-k);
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
 return {sel,weight,n:sel.length,retained:5309-weight,bad:z.bad.length,coherent:sel2.length,verify:sel.reduce((s,i)=>s+t.V[i].length-1,0),wall:z.rows.every(row=>row[0]<=1),binary:z.rows[t.R].every(x=>x<=1),peak,total,nb,np,max};
}

function upgrade(){

const t=data(),d=get(t,t.x,t.V.map((v,i)=>v.length>1?i:-1).filter(i=>i>=0)),base=opt();const S=new Set(base.sel),es=new Map(d.all.map(x=>[x.i,x]));for(const i of S)bump(es.get(i),1);
function patch(i,j,baseRows=d.rows,vals=t.V){
 let m=new Map(), maxr=0, combos=0;function hit(key,v){if(!v)return;let a=m.get(key);if(a){a[0]=Math.min(a[0],v);a[1]=Math.max(a[1],v);}else m.set(key,[Math.min(0,v),Math.max(0,v)]);}
 for(const a of vals[i])for(const b of vals[j]){if(a===baseRows[0][i]&&b===baseRows[0][j])continue;combos++;let L=i,U=j,dat=Array.from(baseRows[0].slice(L,U+1));dat[0]=a;dat[U-L]=b;let e=0;
 for(let r=0;r<t.R;r++){if(L===0){if(dat[0]>1)return null;hit(r*t.K+t.K-1,dat[0]-baseRows[r][0]);}let l=Math.max(0,L-1),u=Math.min(t.K-r-2,U),next=[],same=true;for(let k=l;k<=u;k++){let f=k>=L&&k<=U?dat[k-L]:baseRows[r][k],g=k+1>=L&&k+1<=U?dat[k+1-L]:baseRows[r][k+1],v=Math.abs(g-f);hit(r*t.K+k,g-f-(baseRows[r][k+1]-baseRows[r][k]));next.push(v);if(v!==baseRows[r+1][k])same=false;}if(same){e=r+1;break;}L=l;U=u;dat=next;}if(!e)return null;maxr=Math.max(maxr,e);}
 return {m,maxr,combos};
}
function bundle(i,j){let p=patch(i,j);if(!p)return null;let e={i,j,cost:es.get(i).cost+es.get(j).cost,g:[],maxr:p.maxr};
 for(const [key,[lo,hi]] of p.m){let g=d.gate.get(key);if(!g)continue;let q=g.d<0?[-hi,-lo]:[lo,hi];e.g.push({entry:e,g,neg:-q[0],pos:q[1],cross:g.d!==0&&-q[0]>Math.abs(g.d)});}return e;}
let pos=[],fail=[],pass=0, combos=0;const c=compile(d,t.K);for(let j=0;j<t.K;j++)for(let i=Math.max(0,j-64);i<j;i++)if(c.pairs[j]&(1n<<BigInt(j-i))){
 let b=bundle(i,j);if(!b){fail.push([i,j]);continue;}pass++;combos+=(t.V[i].length-1)*(t.V[j].length-1);const cut=new Set([i,j].filter(x=>S.has(x)));for(const a of b.g)for(const v of a.g.a)if(S.has(v.entry.i))cut.add(v.entry.i);for(const k of cut)bump(es.get(k),-1);
 if(!b.g.every(allowed))throw Error("individual bank");bump(b,1);let removed=[];for(const k of Array.from(cut).sort((i,j)=>es.get(j).cost-es.get(i).cost||i-j)){let v=es.get(k);if(k!==i&&k!==j&&v.g.every(allowed))bump(v,1);else removed.push(k);}
 let gain=b.cost-removed.reduce((s,k)=>s+es.get(k).cost,0);if(gain>0){let left=Math.min(i-b.maxr,j-b.maxr,...removed.map(k=>k-es.get(k).cap)),right=Math.max(j,...removed);pos.push({i,j,gain,removed,left,right});}bump(b,-1);for(const k of removed)bump(es.get(k),1);
}
pos.sort((a,b)=>a.right-b.right||a.left-b.left);let dp=[0],links=[[]];for(let k=0;k<pos.length;k++){let b=pos[k],p=k;while(p>0&&pos[p-1].right>=b.left)p--;if(dp[p]+b.gain>dp[k]){dp.push(dp[p]+b.gain);links.push([...links[p],b]);}else{dp.push(dp[k]);links.push(links[k]);}}
let chosen=links.at(-1);for(const a of chosen)for(const k of a.removed){bump(es.get(k),-1);S.delete(k);}for(const a of chosen){let b=bundle(a.i,a.j);if(!b.g.every(allowed))throw Error("combined incompatibility");bump(b,1);}
let total=[...S].reduce((sum,i)=>sum+es.get(i).cost,0)+chosen.reduce((sum,a)=>sum+es.get(a.i).cost+es.get(a.j).cost,0);if(total!==1526+dp.at(-1))throw Error("weight");return{base:base.weight,pass,fail,combos,pos:pos.length,chosen,gain:dp.at(-1),total,singles:[...S]};

}

function verify(r){
const t=data(), b=t.x.slice(), erased=new Set(r.singles);for(const a of r.chosen){if(erased.has(a.i)||erased.has(a.j))throw Error("duplicate mark");erased.add(a.i);erased.add(a.j);}for(const i of erased)b[i]=t.V[i][0];const d=get(t,b,r.singles.slice().sort((a,b)=>a-b));if(d.bad.length||!d.rows.every(row=>row[0]<=1)||!d.rows[t.R].every(x=>x<=1))throw Error("canonical");
function patch(i,j,baseRows=d.rows,vals=t.V){
 let m=new Map(), maxr=0, combos=0;function hit(key,v){if(!v)return;let a=m.get(key);if(a){a[0]=Math.min(a[0],v);a[1]=Math.max(a[1],v);}else m.set(key,[Math.min(0,v),Math.max(0,v)]);}
 for(const a of vals[i])for(const b of vals[j]){if(a===baseRows[0][i]&&b===baseRows[0][j])continue;combos++;let L=i,U=j,dat=Array.from(baseRows[0].slice(L,U+1));dat[0]=a;dat[U-L]=b;let e=0;
 for(let r=0;r<t.R;r++){if(L===0){if(dat[0]>1)return null;hit(r*t.K+t.K-1,dat[0]-baseRows[r][0]);}let l=Math.max(0,L-1),u=Math.min(t.K-r-2,U),next=[],same=true;for(let k=l;k<=u;k++){let f=k>=L&&k<=U?dat[k-L]:baseRows[r][k],g=k+1>=L&&k+1<=U?dat[k+1-L]:baseRows[r][k+1],v=Math.abs(g-f);hit(r*t.K+k,g-f-(baseRows[r][k+1]-baseRows[r][k]));next.push(v);if(v!==baseRows[r+1][k])same=false;}if(same){e=r+1;break;}L=l;U=u;dat=next;}if(!e)return null;maxr=Math.max(maxr,e);}
 return {m,maxr,combos};
}

let atoms=0,checks=0;for(const a of d.all){if(!a.g.every(allowed))throw Error("single conflict");bump(a,1);checks+=t.V[a.i].length-1;atoms++;}
for(const a of r.chosen){let p=patch(a.i,a.j);if(!p)throw Error("bundle rerun");let e={g:[]};for(const [key,[lo,hi]] of p.m){let g=d.gate.get(key);if(!g){let rr=Math.floor(key/t.K),j=key%t.K;g={d:j===t.K-1?0:d.rows[rr][j+1]-d.rows[rr][j],w:j===t.K-1?d.rows[rr][0]:-1,a:[],n:0,p:0,m:0,c:0};d.gate.set(key,g);}let q=g.d<0?[-hi,-lo]:[lo,hi];e.g.push({g,neg:-q[0],pos:q[1],cross:g.d!==0&&-q[0]>Math.abs(g.d)});}if(!e.g.every(allowed))throw Error("joint conflict");bump(e,1);atoms++;checks+=p.combos;}
return {atoms,erased:erased.size,pairs:r.chosen.length,checks,saved:[...erased].reduce((s,k)=>s+Math.ceil(Math.log2(t.V[k].length)),0),wall:d.rows.every(row=>row[0]<=1),binary:d.rows[t.R].every(x=>x<=1)}
}
const r=upgrade(),v=verify(r);if(r.pass!==11492||r.fail.length!==10||r.combos!==53426||r.pos!==1946||r.gain!==353||v.saved!==1879||v.atoms!==941||v.erased!==1201||v.pairs!==260||v.checks!==4423||!v.wall||!v.binary)throw Error(JSON.stringify(v));console.log({pass:r.pass,fail:r.fail,combos:r.combos,pos:r.pos,gain:r.gain,...v});

```
