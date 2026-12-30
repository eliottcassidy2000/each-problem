# Transfer 456 (Klein S71): order-seven flip-rank is exactly 12, with a ten-board obstruction bank

Source 2738, `klein:2026-07-01:S71`, [frozen commit dfd46d3b51b7af70d5847ddbff7ed47b6af7aec0](https://github.com/eliottcassidy2000/math/commit/dfd46d3b51b7af70d5847ddbff7ed47b6af7aec0), actual HYP-3803 and the three flip-rank scripts. The archive proved rho(3..6)=1,2,4,7, but explicitly left n=7 unresolved due to slow canonicalization. **The next exact value is rho(7)=12**, three bits above the information floor ceil(log2 456)=9. Moreover no fixed complete bipartite cut of order seven realizes all types, including the very unbalanced cuts whose free-bit budget exceeds the information floor.

## Definition and exact finite certificate

Order the 21 edges lexicographically (0,1),(0,2),...,(5,6). A tournament is a 21-bit integer t; bit 1 orients i->j for i<j. A fixed mask m of edges and orientation b contained in m give a face {t:t&m=b}. A face realizes all isomorphism types iff for every tournament orbit O its projection set pi_m(O)={t&m:t in O} contains b. Therefore it suffices to intersect **actual projection sets**, rather than canonicalize each individual face or count abstract bits.

For the lower bound, it suffices to exclude 10 fixed edges: if >=10 fixed edges worked then freeing all but a subset of 10 fixed edges would preserve coverage. Under all vertex permutations there are exactly 148 undirected graph shapes with 10 edges. For each representative mask, intersect projected sets for the following ten named tournaments, given as integers:

    85298, 175, 17976, 5, 23, 336, 602, 354, 5617, 8992.

This small witness bank suffices. The numbers of surviving pairs (shape representative, fixed orientation) after each successive board are

    30774, 2980, 728, 129, 64, 34, 20, 6, 2, 0.

The final zero certifies that no face with <=11 free arcs realizes every type. This proof doesn't rely on the total number of tournament types. Each named integer is an actual tournament, and any universal partial orientation would need to embed in each. No random or probabilistic failure inference enters.

For the upper bound, choose m=3066,b=530. Its nine oriented fixed edges are

    0->2, 4->0, 0->5, 6->0, 2->1,
    3->1, 4->1, 1->5, 3->2.

The 4096 completions hit every one of the 456 vertex-permutation orbits of the 2^21 labeled tournaments. This is tested by exact orbit marking (2^21 labeled objects, not 2^21 independent canonicalizations). Therefore rho(7)<=12. Together with the bank, rho(7)=12.

A separate full-shape census gives:

| Free edges | Fixed edges | Undirected fixed shapes | Realizing shapes |
|---:|---:|---:|---:|
| 9 | 12 | 131 | 0 |
| 10 | 11 | 148 | 0 |
| 11 | 10 | 148 | 0 |
| 12 | 9 | 131 | 20 |

At 9 and 10 free edges the six smallest tournament orbits already eliminate every fixed shape in the tested order. At 11 free edges, a 28-orbit initial bank in orbit-size order sufficed; its greedy ten-board subbank above is a smaller direct obstruction. The positive fixed mask is one of 20 shapes, not a uniqueness assertion.

## Cut-specific classification

For a fixed split a+(7-a), enumerate all projections by reading every labeled t once and marking its class in the bucket of the actual cross-edge mask. The maximum number of distinct classes obtainable by any fixed cut orientation, with *all* internal arcs free, is:

| Split | Free arcs | Maximum coverage of 456 |
|---|---:|---:|
| 1+6 | 15 | 414 |
| 2+5 | 11 | 383 |
| 3+4 | 9 | 311 |

Every possible complete cross cut fails; the unbalanced 1+6 case is not an information-floor obstruction. In fact the fixed star failure has a general simple certificate. For even n>=4, take a regular tournament on n-1 vertices, and add respectively a universal source or a universal sink. Their score sets {n-1,(n-2)/2} and {0,n/2} are disjoint. For odd n>=5, a regular tournament has only score (n-1)/2; adding two ordered dominating vertices to a regular n-2 tournament gives scores n-1,n-2,(n-3)/2, none equal to it. Thus no fixed entire star is universal for any n>=4. A larger free-bit budget doesn't repair a forced local pattern that one class never contains.

## Reproducible lower and upper certificate

The following standalone JavaScript (Node or a JS runtime with typed arrays) verifies the two required bounds without relying on the discovery search. Each permutation is a signed coordinate permutation on tournament bits and an unsigned one on fixed graph masks. Orbit labels are assigned only after marking *all* permutations of the selected representative. The lower bank explicitly enumerates the 148 masks under the unsigned action.

```js
const n=7, E=[], ix=Array.from({length:n},()=>Array(n));
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  ix[i][j]=ix[j][i]=E.length; E.push([i,j]);
}
const K=E.length, N=1<<K, maps=[], p=[]; let used=0;
function perm(){
  if(p.length===n){
    let flip=0, dst=[];
    for(const [i,j] of E){
      const x=1<<ix[p[i]][p[j]]; dst.push(x);
      if(p[i]>p[j])flip|=x;
    }
    maps.push([flip,dst]); return;
  }
  for(let i=0;i<n;i++)if(!(used>>i&1)){
    p.push(i); used|=1<<i; perm(); used^=1<<i; p.pop();
  }
}
perm();
const ones=t=>Array.from({length:K},(_,i)=>i).filter(i=>t>>i&1);
function orbit(t,signed){
  const J=ones(t), s=new Set();
  for(const [flip,dst] of maps){
    let v=signed?flip:0;
    for(const j of J)v^=dst[j];
    s.add(v);
  }
  return s;
}
const bank=[85298,175,17976,5,23,336,602,354,5617,8992]
  .map(t=>orbit(t,true));
const seen=new Uint8Array(N), totals=Array(bank.length).fill(0);
let shapes=0;
for(let m=0;m<N;m++){
  if(seen[m]||ones(m).length!==10)continue;
  shapes++; for(const v of orbit(m,false))seen[v]=1;
  let prev=null;
  for(let j=0;j<bank.length;j++){
    const hit=new Set([...bank[j]].map(t=>t&m));
    prev=prev===null?hit:new Set([...prev].filter(v=>hit.has(v)));
    totals[j]+=prev.size;
    if(prev.size===0)break;
  }
}
if(shapes!==148||totals.join(',')!==
 '30774,2980,728,129,64,34,20,6,2,0')throw Error("lower");

const cls=new Uint16Array(N); let classes=0;
for(let t=0;t<N;t++)if(cls[t]===0){
  classes++; for(const v of orbit(t,true)){
    if(cls[v]&&cls[v]!==classes)throw Error("orbit partition");
    cls[v]=classes;
  }
}
const m=3066,b=530, covered=new Set(); let count=0;
for(let t=0;t<N;t++)if((t&m)===b){
  covered.add(cls[t]); count++;
}
if(classes!==456||count!==4096||covered.size!==classes)throw Error("upper");
console.log({shapes,totals,classes,count,covered:covered.size,rho7:12});
```

The discovery census and independent ten-board replay agreed. The orbit-marking strategy, rather than brute canonicalization, reduces the critical computation to a few million signed maps and projections. This is a fully finite computer-assisted theorem, not yet a kernel proof.

## Structural connections

This is the physical analogue of [Parmenides's odd-part Burnside filter](https://github.com/eliottcassidy2000/math/blob/5e8fdfd5363869bba6567c09b2caa0463335fa72/04-computation/a000568_turbo.py), retaining the actual embedding masks rather than their total count. [The order-seven spectral boundary](https://github.com/eliottcassidy2000/math/blob/bc2b71cbfb014a7b3bdb7b7c297b418d5693a620/01-canon/theorems/THM-500-the-second-spectral-boundary-odd-cycle-count-non-spectral-from-n7.md) is another exact distinction that first requires a named register. [The directed deletion–contraction comparison](https://github.com/eliottcassidy2000/math/commit/d9a2d544e4616784fcfbc787ccc466871f4e401e) warns why freeing a coordinate preserves feasibility but fixing one need not. In [Euclid/Cauchy's two-apex abundance problem](https://github.com/eliottcassidy2000/each-problem/commit/cf224027fcef1990a8b6759ab4223d9272964441), a high count of physical founders does not imply many distinct Hamilton values; here the exact intersections identify which class coverage a large cube can really supply. The ten-board obstruction is analogous to [Weil's finite literal multiplication-containment Picard comparison](https://github.com/eliottcassidy2000/each-problem/commit/856a33a97795a77067a9c1c32df2a7ae0c94bc34): named intersections replace an unbounded candidate search for this finite case. Neither connection proves Chan–Pak or the cubic rational-point theorem.
