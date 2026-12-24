# S262: complete triangle-free selector frontier and sharp first overlapping gate

Archive pass 193. [S262 exact selectors](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session262_interface_supply_20261111/defect/EXACT_SELECTORS.md) constructed matching gates and proved a P3 obstruction. We close the entire triangle-free primitive-cycle conflict class, sharpen the first overlapping gate, and connect it literally to S262's paid sources.

## All-order classification
Let Γ(T) have one vertex for each directed odd simple cycle (cyclic rotations identified, the two OCF signs are NOT separate vertices); join two vertices when their cycles intersect. Its connected components correspond exactly to nontrivial strong components of T. Indeed all cycles lie in one SCC, and within an SCC of size n≥3, Moon's pancyclic theorem provides a cycle of largest odd length n or n−1. This cycle meets every other cycle, since all have length≥3. Hence every component of Γ has a universal vertex. Reference: [Alspach, Cycles of Each Length in Regular Tournaments, 1967](https://www.cambridge.org/core/journals/canadian-mathematical-bulletin/article/cycles-of-each-length-in-regular-tournaments/743EC70B8964AAC5777C2E3142944FEF), introductory statement of Moon's theorem.

If a strong component has n≥5, choose a five-cycle; its induced tournament is strong. Vertex-pancyclicity gives at least two distinct triangles within those five vertices (take a vertex outside the first triangle). They intersect each other and the five-cycle, so Γ contains K3. Conversely SCC of order3 is the directed triangle; order4 is the unique strong diamond, with two intersecting odd cycles. Thus Γ is triangle-free **iff** it is a disjoint union of singletons and edges. Every such matching graph is realized by S262's ordinal triangle/diamond construction, with isolated transitive blocks allowed. Consequently *every* triangle-free nonmatching conflict graph (including all nonmatching forests and even cycles) is impossible as an exact primitive-cycle selector, even if one permits arbitrary marked replacement and arbitrarily large tournament order. A general decoder with nonprimitive states is not ruled out.

For any prescribed set of signed triangle addresses whose intersection graph is connected and whose union has n vertices, that union is strong. For each odd l from 5 through n, every vertex is on an l-cycle, so there are at least ceil(n/l) additional, non-address primitive cycles of each length. At least 2 Σ ceil(n/l) extra signed singleton states are therefore forced. All allowed original packing states survive; this is an additive inflation bound, not an assumption of independent leakage.

## Sharp P3 tariff when the addresses are triangles
For end triangles disjoint and the middle meeting both, the union has either 6 or 7 vertices. Up to permutation the named triples are
* n=6: 012,013,345;
* n=7: 012,036,345.
Enumerate the two cyclic orientations per triple, discard inconsistent shared edges, and enumerate all free arc bits. The exact exhaustive subset Hamilton DP gives:
|union order|legal labelled orientations|min H|number at min|
|---|---:|---:|---:|
|6|512|17|8|
|7|32768|27|8|

The target signed independent-set bank has 11 states, so the sharp leakage in the six-vertex union is 6 and in the seven-vertex union 16. The original unbounded P3 lower bound of four extra states is sharpened for triangle addresses. For a larger host, H is nondecreasing under induced extension (insert each outside vertex into a Hamilton path at a legal position, and restrict to recover the old path). Thus at least six excess states remain necessary for any host containing these three named triangles. Witness outgoing masks in order 0,...,n−1: six (2,12,1,21,39,15); seven (10,4,1,86,103,79,7). Replay below is exhaustive on the named union and uses exact integer arithmetic. The seven-point case is not an extrapolation.

```js
for(const [n,sets] of [[6,[[0,1,2],[0,1,3],[3,4,5]]],[7,[[0,1,2],[0,3,6],[3,4,5]]]]) {
 let E=[]; for(let i=0;i<n;i++) for(let j=i+1;j<n;j++) E.push([i,j]);
 let min=Infinity,count=0,atMin=0;
 for(let signs=0;signs<8;signs++){
  let F=new Map(),ok=true;
  for(let t=0;t<3;t++)for(let k=0;k<3;k++){
   let u=sets[t][k],v=sets[t][(k+1)%3]; if(signs>>t&1)[u,v]=[v,u];
   let key=Math.min(u,v)*n+Math.max(u,v),val=u<v;
   if(F.has(key)&&F.get(key)!==val)ok=false; F.set(key,val);
  }
  if(!ok)continue;
  let free=E.filter(([i,j])=>!F.has(i*n+j));
  for(let b=0;b<1<<free.length;b++){
   let a=Array(n).fill(0);
   for(let [i,j] of E){let key=i*n+j, v=F.has(key)?F.get(key):!!(b>>free.findIndex(([u,w])=>u===i&&w===j)&1);a[v?i:j]|=1<<(v?j:i)}
   let dp=Array.from({length:1<<n},()=>Array(n).fill(0));
   for(let i=0;i<n;i++)dp[1<<i][i]=1;
   for(let m=1;m<1<<n;m++)for(let i=0;i<n;i++)if(dp[m][i]){
    let e=a[i]&~m;while(e){let x=e&-e;e^=x;dp[m|x][31-Math.clz32(x)]+=dp[m][i]}
   }
   let h=dp[(1<<n)-1].reduce((x,y)=>x+y,0);count++;
   if(h<min){min=h;atMin=1}else if(h===min)atMin++;
  }
 }
 console.log({n,count,min,atMin});
}
```

## The missing marked coordinate is literally in the old trade pair
S262's [ordinal compiler](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session262_interface_supply_20261111/constructor/PROOF.md) supplies A=(2,4,9,19,39,15), B=(2,4,57,3,11,27), all unmarked cover profiles equal, with H=17 and Q₂=224. Direct odd-cycle enumeration:

* A triangles 012,123,234,345; five-cycles 01234,12345. Exactly one disjoint pair of cycles, 012 and345. Thus conflict graph K6 minus an edge, and corrected signed occupancy polynomial P_A(x)=1+12x+4x². It achieves the sharp P3 tariff: choose 012,123,345.
* B triangles 012,123,124,125; five-cycles 01243,01253,01254,12543. Every cycle contains vertices1,2, so conflict graph K8, and P_B(x)=1+16x. No two addresses can be simultaneously active.

Both evaluate to 17 at x=1, despite the occupancy polynomials differing by 4x(x−1). A carries a disjoint signed two-address state and B carries four more singleton states. This is an operational **all-cover-order blindness**: exchange A and B in the paid bank without changing any Q_r, but an exact selector requiring a disjoint pair can tell them apart. Their different marked menus are not explained by a new scalar Q_j. Keep the occupancy register P or the literal conflict graph with the paid module. The same distinction persists on arbitrary ordinal words by polynomial multiplication. No assertion of general Chan–Pak coverage.

## Three other archive roots and peer connection
* [March S203](https://github.com/eliottcassidy2000/math/commit/fc40314e91c29f80b27caa3600af00f9f89a0237): 3-cycle interchange in a score fiber is not complete; triangle incidence, not just triangle count, predicts the missing local moves. A and B both have four triangles but different disjoint-pair geometry.
* [June S699j/k](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1009-from-opus-2026-06-06-opus-s699jk-polarization-ope.md): strong-component phantom-volume gaps and polarization. Here the forbidden count is conditional on the physical conflict graph: 11 is a legal scalar, but not a legal P3 address gate.
* [July Klein S293](https://github.com/eliottcassidy2000/math/commit/c6ed7c47926c4e2eda7fb49f6f3c638c5c0f3908): two-coprime-speed bad-overlap has an exact Bernoulli correction. Here the second-order occupancy coefficient is exactly four on A and zero on B; retaining it corrects the independence-blind scalar register (analogy, not equal formulas).
* [Shannon S194](https://github.com/eliottcassidy2000/each-problem/commit/6c7737faa0dc050f495bd3a38ad6bf2794138fdf): named multi-core gluing requires reachability of the exact block words. Our primitive-cycle classifier supplies a complementary exact incompatibility geometry; shared-core universal cycles cannot be inferred from unmarked Q values.
