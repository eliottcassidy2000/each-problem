# Optimal noisy relative-colour repair after unknown support erasures (transfer 421)

Source: [THM-4892, S85](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4892-tournament-sites-plus-construction.md), in particular the relative-colour torsor of part D. The source identifies the lost relative swaps; this transfer prices recovering them from pair restrictions with adversarial errors and unknown support.

Let n be the number of potentially active strong components. Local projective packing classes are given, hence the active subset S is known at decoding, but not when a bank of pair probes is designed. For each active component fix a representative of its nonempty local packing class. A global projective packing over these classes is represented by x in F_2^S modulo the all-one vector. A probe on components i,j determines x_i+x_j when both active; otherwise the probe returns no bit. Each pair is used at most once; up to e returned bits can be wrong. Require recovery for every S of size at least k, 2<=k<=n.

**The exact minimum number of preselected probes is**
- impossible for k<2e+2;
- n-1 when k=n and e=0;
- ceil(n(n-k+2e+1)/2) otherwise.

Proof: a probe bank is a simple graph G. On S the linear code is the cut space of G[S]; its nonzero codewords have weights equal to cut sizes, and the encoding has kernel exactly the constants iff G[S] is connected. Thus unique correction of e errors is equivalent to every nonempty proper cut having size at least 2e+1. In the complete graph on k vertices the minimum cut is k-1, giving impossibility. For each v erase up to n-k of its neighbors; the degree left must be at least 2e+1. Hence every original degree is >=d=n-k+2e+1, proving the lower bound by handshake. If d=1, no erasures/errors and connectivity requires a tree, not just the degree bound. For d>=2 use Harary's classical minimum-size d-connected graph on n vertices with exactly ceil(nd/2) edges ([Harary 1962](https://doi.org/10.1073/pnas.48.7.1142)). After deleting n-|S| vertices, vertex connectivity is >=d-(n-|S|)>=2e+1, and edge connectivity is at least vertex connectivity. This proves sufficiency. The construction is the radius floor(d/2) cycle power; for odd d add the antipodal matching if n even and the ceil(n/2) almost-antipodal edges (i,i+floor(n/2)) for 0<=i<=floor(n/2) if n odd. For d=n-1 this is the complete graph.

With zero errors and a known active support beforehand, a spanning tree uses exactly |S|-1 bits, matching dimension. Thus the difference from the unknown-support tariff is a physical probe-placement cost, not an increase in the abstract torsor dimension. It is not a claim about physical perturbations of tournaments or a proof of Chan–Pak.

Archive transfer lenses: [four-site local tiling blockers](https://github.com/eliottcassidy2000/math/commit/6c003c81d3a90bf2a7abc602970dbb3c68a59a9c), [named packing bases](https://github.com/eliottcassidy2000/math/commit/4911b554d3c21f7fc53873d766c2bec015fecdd4), [root/converse cut protection](https://github.com/eliottcassidy2000/math/blob/6b8dcc03a789ad44d3a268d70829347ff956ed87/05-knowledge/hypotheses/HYP-1853-lrc-labelled-cycles-are-tournament-cut-protection.md). Peer [controllable-color tariff](https://github.com/eliottcassidy2000/each-problem/commit/51b2085bf1079988fa5e63bb25c5ff9ce9ae1eeb): separate arbitrary color probes from literal pair ports. Here the labels of surviving components are known but not their relative swaps; probing pairs is significantly more restrictive than arbitrary linear measurements.

Exact replay: 70 parameter triples, 240512 nontrivial marked cuts checked for orders 2–9.
```js
let checks=0,cases=0;
for(let n=2;n<=9;n++)for(let k=2;k<=n;k++)for(let e=0;2*e+1<=k-1;e++){
let d=n-k+2*e+1,E=new Set();const add=(i,j)=>E.add([Math.min(i,j),Math.max(i,j)].join(","));
if(d===1){for(let i=1;i<n;i++)add(i-1,i)}
else{for(let i=0;i<n;i++)for(let h=1;h<=Math.floor(d/2);h++)add(i,(i+h)%n);
if(d%2)for(let i=0;i<(n+1)/2;i++)add(i,(i+Math.floor(n/2))%n);}
if(E.size!==(d===1?n-1:Math.ceil(n*d/2)))throw Error("edge count");
const edges=[...E].map(x=>x.split(",").map(Number));
for(let x=0;x<3**n;x++){let z=x,t=[],s=[0,0,0];for(let i=0;i<n;i++){t.push(z%3);s[z%3]++;z=Math.floor(z/3)}if(s[0]>n-k||!s[1]||!s[2])continue;
let c=0;for(let [i,j] of edges)if(t[i]&&t[j]&&t[i]!==t[j])c++;
if(c<2*e+1)throw Error([n,k,e,x,c].join());checks++;}
cases++;}
console.log({checks,cases})
```
