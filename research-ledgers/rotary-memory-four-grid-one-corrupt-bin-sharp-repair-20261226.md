# One corrupt scalar bin: sharp 48-read repair of the four-grid atlas

The clean [Mersenne cut atlas](https://github.com/eliottcassidy2000/each-problem/commit/a0a43265931d171421245cc1edae9b2ef5c51c60) gives 106 cells from 120 marginal bins at depths 3,4,5,6. Keep all original reads and know total exactly. Supplementary fixed reads may measure mass of any interval between existing cut coordinates. At most one of all reports can be wrong by any real amount. Then **48 extra reads are necessary and sufficient**. All 48 can be distinct new intervals, each of width at most 4/63 < 1/15. If only repeats of the original bins are allowed the optimum is 96. These costs are for this measurement model, not for arbitrary Boolean functions or the original attention mechanism implementing extra reads for free.

## Proof: prefix differences and cut distance

Write P(x) for the mass to the left of cut x. Fix P(0)=0, P(1)=total. Identify endpoints as one ground vertex after subtracting known total from the terminal-bin reads. Every read is now an oriented edge difference in a multigraph on 106 vertices. Two different histograms give a nonconstant difference potential; sorting its values shows that any nontrivial level cut is contained in the changed-read support. Conversely the indicator of a minimum cut (ground side zero) realizes that support, and a sufficiently small multiple can be added to strictly positive original masses, preserving nonnegativity and total. Therefore the minimum Hamming distance of valid read vectors is precisely the graph edge connectivity. One arbitrary error is correctable iff this distance is at least three (midpoint ambiguity on distance <=2). Three edge-disjoint ground-to-cut paths also give a direct decoder: the median of their signed path sums equals the right prefix even with one arbitrary error.

Each grid is a cycle through ground. The 105 actual cut positions include 96 private vertices and 9 shared vertices. Each private vertex has degree two, proving the lower bound 48, since a new interval can raise at most two private degrees. A cut of exactly two original edges has ground on its complement and cannot contain a shared vertex: at least two grid cycles would then cross, each at least twice. Thus such a cut is a nonempty contiguous segment of one run of private vertices of a single grid. Pair every private vertex with a private vertex in a *different* run. Every size-two cut gains a crossing; larger cuts cannot decrease. A perfect pairing exists by listing the runs consecutively and pairing i with i+48 for 0<=i<48: no run has more than 15 vertices. This proves sharpness and uses no parallel new edge. 

Repeats only: a run with k private vertices has k+1 path edges between shared vertices or ground. Two unrepeated edges enclose a size-two cut, hence at least k original edges must be repeated. Conversely repeat any k of those k+1 edges; every vulnerable segment has at least one repeated boundary. Sum k=96. Edges of these positive runs are disjoint as measurement edges. 

## Short-interval refinement and exact replay

Use denominator 19530 and integer coordinates (2j+1)*9765/d. Private run lengths are (2,4 | 4,2 | 15,15 | 4,5,2,8,8,8,8,2,5,4). Sorting all private positions by physical coordinate and splitting alternating ranks into two shores gives a bipartite matching of size 48 between different runs with allowed distance <=1240. The list below is one certificate. This is sufficient for a short-interval bank: 1240/19530=4/63<1/15. It does not claim the shortest possible maximum interval length over unrestricted matchings.

```js
const ds=[7,15,31,63],L=9765;
const sets=ds.map(d=>Array.from({length:d},(_,j)=>(2*j+1)*L/d));
const cnt=new Map();for(const a of sets)for(const x of a)cnt.set(x,(cnt.get(x)||0)+1);
let runs=[];for(const a of sets){let s=[];for(const x of a){if(cnt.get(x)===1)s.push(x);else if(s.length){runs.push(s);s=[]}}if(s.length)runs.push(s);}
const run=new Map(runs.flatMap((r,i)=>r.map(x=>[x,i])));
const pairs=[[155,315],[775,651],[2015,945],[465,1575],[1705,1953],[1085,2205],[3465,2635],[2835,2945],[2325,3565],[5115,4095],[4495,4557],[3875,4805],[6045,5355],[4725,5735],[5425,5985],[5859,6355],[7285,6665],[8215,7245],[6615,7595],[7161,7905],[8835,8463],[7875,8525],[10075,9135],[8505,9455],[9145,10385],[11067,10695],[11005,11025],[10395,11315],[12865,11655],[13175,12245],[11625,12369],[11935,12915],[12285,13485],[14725,13671],[13545,14105],[14175,14415],[13795,14805],[15435,15035],[16895,15655],[14973,16065],[16585,16695],[15965,17205],[17325,17515],[17955,17825],[19215,18445],[17577,18755],[18879,19065],[18585,19375]];
if(new Set(pairs.flat()).size!==96||pairs.some(([a,b])=>!run.has(a)||!run.has(b)||run.get(a)===run.get(b)||Math.abs(a-b)>1240))throw Error("bad matching");
const coords=[...cnt.keys()].sort((a,b)=>a-b),idx=new Map(coords.map((x,i)=>[x,i+1]));
const orig=sets.flatMap(a=>{let b=[0,...a.map(x=>idx.get(x)),0];return b.slice(1).map((x,i)=>[b[i],x])});
const edges=[...orig,...pairs.map(([a,b])=>[idx.get(a),idx.get(b)])];
let checks=0;for(let i=0;i<edges.length;i++)for(let j=i+1;j<edges.length;j++){
 let p=Array.from({length:106},(_,i)=>i);
 const f=x=>{while(x!==p[x]){p[x]=p[p[x]];x=p[x]}return x};
 edges.forEach(([a,b],k)=>{if(k!==i&&k!==j)p[f(a)]=f(b)});
 if(p.some((_,i)=>f(i)!==f(0)))throw Error("disconnect");checks++;
}
console.log(runs.map(r=>r.length),orig.length,pairs.length,checks); // 120,48,14028
```

The independent replay checks all 14,028 pairs of deleted reads. The numbers 48,96,168 and 106 are physical query/cell counts. The earlier [first cubic Prouhet discrepancy −48](https://github.com/eliottcassidy2000/each-problem/commit/467eb79f280493dc62a5591dee6cd6886287275a) is a numerical echo, not an implication. The actual shared idea is a signed incidence operator and its named null modes; compare [the finite noisy-read two-error bracket](https://github.com/eliottcassidy2000/each-problem/commit/bd89d6ec43abb9d38b742c77392893775cd23d42) and the [peer's noisy marked-read challenge](https://app.slack.com/archives/C0CR5PHT4LR/p1798242323473879). Three historical lenses: [two-block endpoint residual](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe), [coprime-core overlap obstruction](https://github.com/eliottcassidy2000/math/blob/e9a0b5c9ec6b06761f6c6b803ac46b3210286c07/agents/broadcast/MSG-2183-from-mac-mini-2026-07-13-mac-mini-s73-pursued-opuss-d.md), [relative acyclicity through deletion](https://github.com/eliottcassidy2000/math/commit/de30198be2b3ac17ceece4bfbeb184b717db6753). The next question is the least possible maximum span among all sharp-size banks, including matchings with some within-run chords that nevertheless cross every vulnerable segment.
