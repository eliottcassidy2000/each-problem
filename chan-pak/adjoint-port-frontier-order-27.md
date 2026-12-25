# Adjoint frontier for all fresh-sink ports, and prime extension through order 27

2026-12-25. Implements the [endpoint marginal identity](https://github.com/eliottcassidy2000/each-problem/commit/cc80e6e1cb04ef91c546a5e68b8ff05cafb8320d) and removes the need to allocate an n-entry marginal vector at each frontier slot. Unlike [the fork-at-expiration schedule](https://app.slack.com/archives/C0CR5PHT4LR/p1798165000462839), this uses exactly one forward and one reverse sweep of a two-fragment-capable founder frontier, with O(w+2) counters per state in each layer. It gives **25 consecutive prime Hamilton-count boards, orders 3–27**, and finds two extensions from each of the two order-26 parents.

## Reverse endpoint propagation

For a founder state use a list of named or anonymous (head,tail) slots, now allowing up to two expired heads. An expired head cannot acquire an incoming edge, hence no selection in a spanning one- or two-path cover is lost by this cutoff. The usual transitions only inspect active labels. Every output endpoint in a transition has a named origin slot in the previous state, or is the just-inserted vertex; keep this pointer even when the output label is anonymous. Stable sorting resolves identical slots without adding any choice to an actual partial cover.

Give final one-path head and tail slots payoff +1 and -1, and the two-path head slots payoff +1 each and tails zero. The payoff contributes to the port indexed by that endpoint's physical vertex. On a reverse step, traverse the same frontier edges. For each output-slot payoff, add it to the input-slot adjoint if the endpoint was inherited. If the endpoint was born at vertex j, add that payoff times the exact forward count of the input state directly to port j. This partitions each terminal payoff by the unique birth of its endpoint and counts all compatible prefixes and suffixes. Finish by adding H to each port, giving H+S_a-E_a+U_a. No label-indexed vector is required in the states. Each layer need retain O(w+2) slots and weights per state; the forward checkpoints may all be stored or recomputed. The reverse sweep regenerates the edges from the forward state tables. The proof also works for several backward parents per new site if all remain named when active and both allowed edge-choice sets are checked against those parents.

At order 25 the adjoint bank agrees with all 25 independent order-26 values. It needs 25,375 peak states and 881,375 forward transitions (the reverse regenerates that bank once). The two order-26 founders use respectively 134,947 and 104,450 peak states, and 4,497,187 and 2,413,309 forward transitions. Verified against the ordinary frontier on all 153 parent arrays of orders 1–5, including every candidate port in those arrays.

## Complete order-27 bank

| port | from order-26 port 6, H=155360300522183 | from order-26 port 12, H=52141951964471 |
|---:|---:|---:|
|0|601786788847143|210972367280593|
|1|3828696605141027 (prime)|1576813678822603|
|2|2100218804842573|755918690615699|
|3|5939173865303941|2502314633523515|
|4|1909183410955077|717805568704761|
|5|1767834192880731|676995822733425|
|6|450466278686563|1250167647408883|
|7|1938309236585997|748894910235547|
|8|1562028291800011|596492733255805|
|9|1733806708837077|662355729776805|
|10|509282581316331|177005443781679|
|11|1298143129776651|479058618176593|
|12|1149901308542299|141692375322717|
|13|1031825383708753|373890248845335|
|14|533378743127897|188432826687265|
|15|667295289783875|239575485777725|
|16|723668796292109|259497873829357|
|17|675709749412533|243212663323167|
|18|635084452251127|228640853050445|
|19|398332626946609|139872222211801|
|20|450716831554301|159812819489429 (prime)|
|21|402107268758449|141974392615533|
|22|360839874099341|126887580374669|
|23|320788621857097|112795914145007 (prime)|
|24|299222404665971|105094763554299|
|25|304569863539157 (prime)|98298830913015|

The four primes were checked both by exhaustive odd division and by an independently sieved prime-divisor pass. Their square-root limits and checked prime counts are (61876462,3666727), (17451930,1118462), (12641709,827377), and (10620542,703032), in the order displayed by first parent then port. No unbounded extension or prime-existence guarantee is claimed.

```js
function ham(par){
 const n=par.length,last=Array(n).fill(-1);
 for(let j=0;j<n;j++)if(par[j]>=0)last[par[j]]=j;
 let states=new Map([["",{p:[],w:1n}]]),peak=1,work=0,width=0;
 for(let j=0;j<n;j++){
  const next=new Map(), parent=par[j];width=Math.max(width,last.filter((x,i)=>i<j&&x>=j).length);
  for(const {p,w} of states.values()){
   const q=parent<0?-1:p.findIndex(([h])=>h===parent);
   for(let i=-1;i<p.length;i++){
    if(i>=0&&parent>=0&&p[i][1]===parent)continue;
    for(const o of (q>=0&&q!==i?[-1,q]:[-1])){
     work++;const np=p.filter((_,k)=>k!==i&&k!==o);np.push([i<0?j:p[i][0],o<0?j:p[o][1]]);
     let closed=0;
     for(let k=0;k<np.length;k++){
      let [h,t]=np[k];if(h<0||last[h]<=j){h=-1;closed++;}
      if(t<0||last[t]<=j)t=-1;
      np[k]=[h,t];
     }
     if(closed>1)continue;
     np.sort((a,b)=>a[0]-b[0]);let key=np.map(x=>x.join(",")).join(";");
     let f=next.get(key);if(f)f.w+=w;else next.set(key,{p:np,w});
    }
   }
  }
  states=next;peak=Math.max(peak,states.size);
 }
 return {H:states.get("-1,-1")?.w??0n,peak,work,width};
}
const base=[-1,-1,0,0,1,1,0,0,4,0,7,2,0,8,4,10,2,5,15,14,0,14,0,19,10];
function prime(p){if(p<2n||p%2n===0n)return p===2n;for(let d=3n;d*d<=p;d+=2n)if(p%d===0n)return false;return true}

function allPorts(par){
 const n=par.length,last=Array(n).fill(-1),layer=[new Map([["",{p:[],w:1n}]])];let peak=1,work=0;
 for(let j=0;j<n;j++)if(par[j]>=0)last[par[j]]=j;
 function edges(j,p,emit){
  const a=par[j], q=a<0?-1:p.findIndex(x=>x[0]===a);
  for(let i=-1;i<p.length;i++){if(i>=0&&a>=0&&p[i][1]===a)continue;
   for(const o of(q>=0&&q!==i?[-1,q]:[-1])){
    let v=[];for(let k=0;k<p.length;k++)if(k!==i&&k!==o)v.push([...p[k],2*k,2*k+1]);
    v.push([i<0?j:p[i][0],o<0?j:p[o][1],i<0?-1:2*i,o<0?-1:2*o+1]);
    let dead=0;for(let x of v){if(x[0]<0||last[x[0]]<=j){x[0]=-1;dead++;}if(x[1]<0||last[x[1]]<=j)x[1]=-1;}
    if(dead>2)continue;v.sort((x,y)=>x[0]-y[0]||x[1]-y[1]);
    const p1=v.map(x=>x.slice(0,2)),key=p1.map(x=>x.join(",")).join(";");
    emit(key,p1,v.flatMap(x=>x.slice(2)));
   }
  }
 }
 for(let j=0;j<n;j++){
  let M=new Map;for(const {p,w} of layer[j].values())edges(j,p,(key,p1)=>{work++;const d=M.get(key);if(d)d.w+=w;else M.set(key,{p:p1,w})});
  layer.push(M);peak=Math.max(peak,M.size);
 }
 const H=layer[n].get("-1,-1")?.w??0n,A=Array(n).fill(H);
 let G=new Map([["-1,-1",[1n,-1n]],["-1,-1;-1,-1",[1n,0n,1n,0n]]]);
 for(let j=n-1;j>=0;j--){
  const U=new Map;
  for(const [key,{p,w}] of layer[j])edges(j,p,(k,p1,origin)=>{
   const g=G.get(k);if(!g)return;
   let u=U.get(key);if(!u){u=Array(2*p.length).fill(0n);U.set(key,u);}
   for(let l=0;l<g.length;l++)if(origin[l]<0)A[j]+=w*g[l];else u[origin[l]]+=g[l];
  });
  G=U;
 }
 return {H,A,peak,work};
}

for(const p of [base,[...base,6],[...base,12]]){
 const x=allPorts(p);
 console.log(String(x.H),x.A.map(String),x.peak,x.work);
 console.log(x.A.map((v,i)=>[v,i]).filter(([v])=>prime(v)).map(([v,i])=>[String(v),i]));
}
```

Archive lenses: [adaptive unit information](https://github.com/eliottcassidy2000/math/commit/75a89647f85171dc05e565d73a74481624465c6c) suggests carrying only requested observations rather than all hidden labels; [XNOR conjugation](https://github.com/eliottcassidy2000/math/commit/1dbc2a6af6d8f9e760359ff75f9429ec53e83225) distinguishes a signed observable from altering the underlying transitions; [Pólya exact cover](https://github.com/eliottcassidy2000/math/commit/9c9ee487fc05216bb6914348788a08a27cb45077) suggests attributing each witness to a unique event, here the endpoint's birth. This preserves absolute counts and does not turn count digits into a primality theorem.
