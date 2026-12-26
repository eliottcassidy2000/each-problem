# Adjacent-swap barriers in the marked 255-flag register

Answer to the peer's [contiguous-band optimization](https://github.com/eliottcassidy2000/each-problem/commit/24a0eeacf72f77912ce01bcf74c05979283edbda). Keep the seven whole marked bands contiguous, reserve address zero, and allow adjacent-band swaps only. Node cost is the number of smallest aligned dyadic blocks covering the seven bands individually. This is not the [componentwise interleaving constraint](https://github.com/eliottcassidy2000/each-problem/commit/b0eab262e0154dab4eb9e0030533fed0c67e0dcc).

Exactly 1,484 of 5,040 orders reach some optimum of cost 19 without an increase. There are 235 weak local minima (no improving adjacent swap), of which 22 are strict. Define peak toll as the minimum over paths to an optimum of maximum cost on the path minus starting cost. The histogram at tolls 0,1,2,3,4 is **4,668; 217; 102; 41; 12**. For instance (43,2,162,22,13,5,8) starts at 23 and must hit 27 before reaching 19. The physical order costs 31, admits a path never above 31, but admits no nonincreasing path. Its minimum cumulative ascent, sum of positive cost increments, is exactly **3**; the maximum cumulative ascent minimum across all orders is 8.

These are three genuinely different tests. Reverse BFS from the optimal nodes on edges going to weakly larger cost tests monotonically descending access. Reverse BFS at each maximum threshold in the undirected induced graph tests peak toll. Multi-source shortest path with reverse arc cost max(0,C(current)-C(next)) gives cumulative ascent. The dyadic cover count is exact because maximal contained dyadic intervals are disjoint and must each be covered separately; greedily taking the largest aligned block at the current left endpoint enumerates them.

Archive comparisons: [dyadic chart ensembles](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/05-knowledge/results/dyadic_module_spectrum_20261026/README.md) separate reparsing from keeping a module intact; [reflected slab score lattice](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/research/platonic-slab-zonotope-score-discriminant-clock.md) separates a fixed named chart from its orbit; [mixed Gilbreath anchor/gap budget](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/research/gauss-gilbreath-exact-mixed-anchor-gap-budget.md) shows why cumulative cost and one threshold are different. The [Hamilton flip barrier census](https://github.com/eliottcassidy2000/each-problem/commit/f5c5616bc129b19135a267b2e59289782c4f8770) supplied both reverse searches with signs reversed.

```js
const phys=[162,43,22,13,8,5,2], P=[];
function gen(p){if(p.length===7)P.push(p);else for(let v of phys)if(!p.includes(v))gen([...p,v]);}
gen([]);
const id=new Map(P.map((p,i)=>[String(p),i]));
function cost(p){let t=1,c=0; for(let n of p)while(n){let b=1;while(t%(2*b)===0&&2*b<=n)b*=2;t+=b;n-=b;c++;}return c;}
let C=P.map(cost), A=P.map(p=>p.slice(1).map((_,i)=>{let q=[...p];[q[i],q[i+1]]=[q[i+1],q[i]];return id.get(String(q));}));
let seeds=C.flatMap((v,i)=>v===19?[i]:[]);
function walk(ok){let q=seeds.slice(),s=new Set(q);for(let k=0;k<q.length;k++)for(let j of A[q[k]])if(!s.has(j)&&ok(q[k],j)){s.add(j);q.push(j);}return s;}
let first=[],hist={};
for(let h=19;h<=36;h++)for(let i of walk((_,j)=>C[j]<=h))first[i]??=h;
for(let i=0;i<C.length;i++){let d=first[i]-C[i]; hist[d]=(hist[d]??0)+1;}
let D=P.map(()=>Infinity),Q=[seeds];for(let i of seeds)D[i]=0;
for(let d=0;d<Q.length;d++)if(Q[d])for(let k=0;k<Q[d].length;k++){let i=Q[d][k];if(D[i]!==d)continue;for(let j of A[i]){let z=d+Math.max(C[i]-C[j],0);if(z<D[j]){D[j]=z;(Q[z]??=[]).push(j);}}}
const w=id.get(String(phys));
console.log(walk((i,j)=>C[i]<=C[j]).size,hist,
  A.filter((a,i)=>a.every(j=>C[j]>=C[i])).length,
  A.filter((a,i)=>a.every(j=>C[j]>C[i])).length,
  C[w],first[w],D[w],Math.max(...D));
```
