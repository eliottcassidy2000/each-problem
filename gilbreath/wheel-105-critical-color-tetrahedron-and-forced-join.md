# Which primes pay for the optimal wheel-105 ramps?

The [optimal cyclic defect rate 4/105](https://github.com/eliottcassidy2000/math/blob/f23593f60b0564db9bcf566b0e2a0c846c7f27b5/research/gilbreath-wheel-105-dual-potential-and-critical-core.md) leaves a choice of *which* primes provide the defects. The [joined exact minimum](https://github.com/eliottcassidy2000/math/blob/d04fafb2f5081c352236d2d0f75ee4bf404c1fb9/research/gilbreath-wheel-105-exact-periodic-joined-seam-tax.md) also has some defect types that **no optimum recurrent cycle can carry**.

## Recurrent color polytope

Color a bad label by its exact gcd with 105. The optimal critical graph has **21 simple directed cycles up to rotation**: 13 of length 210 and eight of length 420. All have only the gcd colors 3, 7, 21 and 35. For colors (3,7,21,35), the normalized vectors per 210 steps are:
```
length    normalized colors          multiplicity
210       (2,0,2,4)                  2
210       (0,4,2,2)                  2
210       (0,0,4,4)                  1
210       (0,8,0,0)                  1
210       (8,0,0,0)                  4
210       (4,0,0,4)                  1
210       (6,2,0,0)                  2
420       (5,1,1,1)                  4
420       (6,1,0,1)                  4
```
There are twelve phase-zero start states in the core. Start DFS at each, suppress all smaller phase-zero states, and forbid repeated vertices except closing on the start. Every cycle visits phase zero and has exactly one least such vertex, so these counts are for actual cycles, not sign strings or rooted rotations.

Writing (a,b,c,d) for the four color counts, their convex hull is the tetrahedron
```
a+b+c+d=8,  b≥0,  c≥0,  c≤d≤a+c.
```
Every listed vector satisfies these inequalities. Their four vertices are (8,0,0,0), (0,8,0,0), (0,0,4,4), (4,0,0,4); each actually occurs at length 210. Any optimal closed walk decomposes into simple cycles, and every convex combination occurs as a limit of long near-optimal walks by stitching repetitions inside the strongly connected core. More generally a path with 4L/105+O(1) bad labels has only O(1) positive-slack edges by the bounded dual potential, and deletion of its tight cycles leaves only a bounded number of edges (a fixed finite graph). So every asymptotically optimal color limit is in the tetrahedron; exact finite endpoint conditions may restrict the limit set for *exact* global minimizers.

## Exact finite junctions force a nonrecurrent color

At q=100,000, among all joined tents achieving the primary minimum of 7,619 bad labels, the coordinatewise gcd-color extrema are:
```
gcd        3        5      15    7         21       35       105
min        1        1       0    0          0        0         0
max     7615        5       5    7613       3809     3808      1
```
The extrema are separate optimizations, not one simultaneously attainable vector. In particular *every* exact minimizer needs a gcd-5 label, even though the core has no gcd-5 state. Grouping the three nonrecurrent colors (5,15,105), their total is between 1 and 9 at this q. This dependence on color is not synonymous with the scalar seam tax. For example, at q=99,998 both exact and independent scalar minima are 7,618. Even conditioning the independent calculation on the *unordered pair of seam gcd colors*, its minimum gcd-5 count is zero; matching the actual address forces two. Conversely at q=100,000 the independent bound of 7,618 needs at least two gcd-5 labels, while the exact optimum can use one. Over all large phases the seam changes the smallest gcd-5 count from zero to positive exactly at q≡38,62,68,81,84 mod 105. The independent vector is obtained by joining each direct state to a second copy of the same best state in its unordered seam-color class, thus replacing the reflected F term by another copy of the first F term before subtracting the marked seam cost. For the minimum gcd-5 count across a full set of 210 large-width phases, 176 phases require zero, 30 require one, four require two.

To compute this, use lexicographic pair cost (number of bad labels, secondary color charge). For a maximum, charge every bad label *outside* the selected color, so the second component remains nonnegative. The seam subtracts the pair-cost of the same two shared labels. Verify componentwise a full 210-step additive shift over all 11,025 endpoint states. Translation invariance of the recurrence and period of the phase propagate the shifted vectors exactly. The replay packs lexicographic pairs into integers only during the finite comparison, while the second component is below the radix; after the equality test extrapolate the two digits separately.

### Cycle replay

In the pinned critical-core replay, keep the declarations through `graph`, then insert the following. Run it within `audit()`; it uses that replay's `arr`, `m`, `Q`, and `D`.
```js
const phase0=[];for(let i=0;i<m;i++)if(arr[i]<Q)phase0.push(i);
const gcdMask=x=>(x%3===0?1:0)|(x%5===0?2:0)|(x%7===0?4:0);
const vmask=[...arr].map(i=>gcdMask(i%D));
const layer=new Int8Array(m).fill(-1);layer[0]=0;
const order=[0];for(let i=0;i<order.length;i++)for(const v of graph[order[i]])if(layer[v]===-1){layer[v]=0;order.push(v);}
if(order.length!==m)throw Error("not connected");
const cycles={}, examples={}, info=[];
for(const a of phase0){
 let visits=new Uint8Array(m), path=[], tally=new Uint16Array(8); const V=new Set(phase0.filter(v=>v<a));
 function dfs(v){
  if(V.has(v)||visits[v])return;
  visits[v]=1;path.push(v);tally[vmask[v]]++;
  for(const w of graph[v]){
   if(w===a){
    const k=[path.length,...tally.slice(1)].join(",");
    cycles[k]=(cycles[k]||0)+1;
    if(!examples[k])examples[k]=path.map(i=>arr[i]);
   }else dfs(w);
  }
  tally[vmask[v]]--;path.pop();visits[v]=0;
 }
 dfs(a);
}

if(Object.values(cycles).reduce((a,b)=>a+b,0)!==21)throw Error(JSON.stringify(cycles));
console.log(cycles);
```
### Joined color replay
```js

function scan(mask,flip,loose=false,target=100000){
 const P=105,N=P*P,K=8192,max=2100;
 const at=Uint16Array.from({length:P},(_,t)=>t===0?7:(t%3===0?1:0)|(t%5===0?2:0)|(t%7===0?4:0));
 const pay=Int32Array.from(at,v=>{const y=mask===99?[2,3,7].includes(v):v===mask;return v?K+Number(flip?!y:y):0;});
 let F=new Int32Array(N),G=F.slice(),old=Array(210);
 for(let v=0;v<P;v++)for(let t=0;t<P;t++)F[v*P+t]=pay[t]+pay[(t-v+P)%P]+pay[(t-2*v+2*P)%P];
 const hist=[];
 const join=()=>{let M=Infinity,j=-1;
  for(let v=0;v<P;v++)for(let t=0;t<P;t++){
    const i=v*P+t, z=(v-t+P)%P,jj=(loose?2*F[i]:F[i]+F[v*P+z])-pay[t]-pay[(t-v+P)%P];
    if(jj<M){M=jj;j=i;}
  }return [M,j];
 };
 for(let q=0;q<=max;q++){
   hist.push(join());const prev=old[q%210];if(prev){const delta=F[0]-prev[0];if(F.every((x,i)=>x-prev[i]===delta)){
      const t=Math.floor((target-(q-210))/210), [raw,j]=hist[target-210*t];
      const base=Math.floor(raw/K), bd=Math.floor(delta/K), br=raw%K, dr=delta%K;
      // delta is nonnegative on both readings in this problem, so normal digits are unambiguous over the observed range.
      const a=base+2*bd*t,b=br+2*dr*t;
      return {mask,flip,q:q-210,delta:[bd,dr],r:a,x:flip?a-b:b,j};
   }}
   old[q%210]=F.slice();
   const pp=(q+1)%P;
   for(let v=0;v<P;v++){
    const A=((v+pp)%P)*P, B=((v-pp+P)%P)*P;
    for(let t=0;t<P;t++){const r=(t-v+P)%P;G[v*P+t]=Math.min(F[A+r],F[B+r])+pay[t];}
   }
   [F,G]=[G,F];
 }
 return {mask,flip,last:hist.at(-1)};
}

const rows=Array.from({length:7},(_,i)=>[scan(i+1,0),scan(i+1,1)]);
if(rows.some(row=>row.some(x=>x.r!==7619)) ||
 String(rows.map(x=>x[0].x))!=="1,1,0,0,0,0,0" ||
 String(rows.map(x=>x[1].x))!=="7615,5,5,7613,3809,3808,1" ||
 scan(99,0).x!==1 || scan(99,1).x!==9 || scan(2,0,false,99998).x!==2 || scan(2,0,true,99998).x!==0)throw Error(JSON.stringify(rows));
```

The colors are divisibility labels inside this fixed modular ramp, not labels of actual primes or a claim about which defects occur in a real prime block.
