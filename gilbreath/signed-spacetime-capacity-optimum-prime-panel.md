# Exact signed-capacity optimum on the 8,192 prime half-gap panel

Using the original [prime panel and bucket/parity bank](https://github.com/eliottcassidy2000/each-problem/commit/be81e5e4ce28714dfa607824761b217e552623a5) and the independently proposed [exact multi-label margin criterion](https://github.com/eliottcassidy2000/each-problem/commit/12bd6d73331eba427f0413730ac10d2277d9693d), the maximum source-value saving on the genuine baseline is **1,526 bits**, obtained by erasing 972 positions. It retains 3,783 of the 5,309 source-value bits, ten fewer than the optimum for literal sparse-support nonintersection. This is optimal only under simultaneous additive superposition of the single-label patches on this baseline, requiring individual erasure by row 64 and the binary wall. It is not an optimization over arbitrary nonlinear interactions, another baseline, or an online encoding accounting for advice.

## Local-to-global certificate

Record each individual replacement's actual deltas against the baseline in the two parent cells of every update. Their **difference for the same alternative** is the source label's signed change at that gate. Preserve its minimum and maximum, including zero. Normalize baseline signed difference x to be positive when nonzero. For x>0, a label crossing the kink (negative delta less than −x) excludes any other nonzero gate label. For noncrossing labels only the negative extrema are charged, and their sum must be at most x. For x=0, use pair exclusions between distinct labels offering opposite signs. These are exactly the local superposition constraints by the cited criterion.

Also constrain the leading wall: at a baseline wall value w the total negative and positive charges must be ≤w and ≤1−w, respectively. Choices are independent across sources, so extrema of the aggregate charge really are the sums of the individual gate extrema. The induction uses additive patches computed individually, not independent arbitrary choices at the two parent cells. At row 64 all the individual patches are zero. The binary wall and binary row therefore hold for every independent choice of the marked source values.

## Exact optimization

The gates give nonnegative capacities and pair exclusions on the original ordered source coordinates. Reject gates not touched by a candidate. Charge a capacity whenever its rightmost selected site is added, testing only the earlier selected contributors with the same gate key. This is equivalent to testing the final sum since all individual charges are nonnegative. Scan the eligible source sites in order. The state remembers selected source marks only until their last possible later pair exclusion or capacity use, then drops them. Two equal live states have the same future constraints, so keep only the larger achieved weight and its predecessor. Each interacting group is within 64 source positions, using the finite difference stencil and time cap.

There are 3,738 eligible sites with five failed nonsingletons, 132,106 nontrivial named gate records on the eligible bank, 11,502 distinct direct pair exclusions, and 25,377 indexed capacity checks (not deduplicated). The largest capacity has 11 positive contributors. The optimum computation visits 17,633 states summed over layers and at most 31 in a layer. A second pass sets all 972 erased values to their bucket minima and recomputes the entire **certificate**, not just the selected score, without using any omitted original value. All 2,230 alternate values erase by row 64, every selected label still passes the signed gates jointly, and the canonical baseline wall and row 64 are binary. By induction this covers the entire allowed completion bank, not merely one actual completion.

## Archive bridges

- [Order-sensitive auxiliary capacity correction](https://github.com/eliottcassidy2000/math/commit/d6df1502ecc2536daf37a83456277beb0a74d2bb): measure the actual local capacity, not the diameter of its ambient nominal register.
- [Pollock signed tetrahedral move](https://github.com/eliottcassidy2000/math/commit/fd19c608c597ccddd4aa51786f5af5a8a87ee5fc): keeping signed terms before cancellation is the useful distinction, as with correlated changes at the two parent cells.
- [Shared 24-bit tournament overlap](https://github.com/eliottcassidy2000/math/commit/e5611cc73178d08b2b36c875d840ee0a8a37c7a5): retain the actual common incidence before summing budgets from several labels.

## Exact JavaScript replay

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
 return {weight,n:sel.length,retained:5309-weight,bad:z.bad.length,coherent:sel2.length,verify:sel.reduce((s,i)=>s+t.V[i].length-1,0),wall:z.rows.every(row=>row[0]<=1),binary:z.rows[t.R].every(x=>x<=1),peak,total,nb,np,max};
}
const verdict=opt();
if(verdict.weight!==1526 || verdict.n!==972 || verdict.bad!==0 ||
   verdict.coherent!==972 || verdict.verify!==2230 ||
   !verdict.wall || !verdict.binary) throw Error(JSON.stringify(verdict));
console.log(verdict);
```
