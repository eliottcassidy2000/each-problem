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

## Sharp span, and extension to ten dyadic rungs (28 December)

Independent exact replay of the two proposed cut-bank repairs. Here a rung of depth k includes d=2^i−1 for i=3,...,k. All reads have the same known total and one arbitrary corrupt read; there is no performance assertion about attention.

**The minimum number of added reads is half the number P of private cuts.** Every private cut requires a chord. Reflection around 1/2 pairs all private vertices with a distinct private vertex in the opposite run of the same grid. Indeed 1/2 is shared by at least two grids (k≥4); any contiguous run segment omits all its reflected partners. Thus each two-edge cut is crossed. No new cut of size at most two is possible because the original graph has edge connectivity two, and adding edges cannot shrink any cut. 

Precisely, assign each reduced odd denominator q>1 its multiplicative order r of 2. The number of cuts of order r is A_r=Σ_{s|r} μ(r/s)(2^s−1), by Möbius inversion, since a grid of size 2^s−1 contains one cut for each numerator with reduced denominator dividing 2^s−1. An order r≥3 occurs exactly once in the stack iff k/2<r≤k. For r=2, include A_2 only when k=4 or 5 (the stack starts at i=3); the center is shared. Consequently P=Σ_{k/2<r≤k,r≥3} A_r + 1[k=4 or 5] A_2. This proves sharp query counts in every depth k≥4 with no span constraint.

**A universal span lower bound is 2/D, D=2^k−1.** Every sharp-size bank is a perfect matching on private cuts. Consider x=1/2−1/D and y=1/2−2/D. They are private since their reduced odd denominator is D, and both nearest fine-grid neighbors (when private) lie in their own run. Pairing two adjacent cuts of the same run leaves that two-vertex segment with only two original boundary edges, so it is forbidden. At span strictly below 2/D, both x and y can only be matched to z=1/2−1/(2^{k−1}−1). All earlier rungs have nearest noncentral cuts at distances >4/D from the center, the opposite-side fine cut is at distance ≥2/D, and the center itself is shared. This contradicts the matching condition (whether or not z is private). This argument establishes only a lower bound at all depths, not all-depth attainability.

Exact certificates reach that lower bound at k=6,...,10:

| k | D | added reads | maximum span | run-segment checks |
|---:|---:|---:|---:|---:|
| 6 | 63 | 48 | 2/63 | 466 |
| 7 | 127 | 111 | 2/127 | 4498 |
| 8 | 255 | 225 | 2/255 | 6448 |
| 9 | 511 | 477 | 2/511 | 23548 |
| 10 | 1023 | 957 | 2/1023 | 38936 |

For k=6, forcing all chords to connect different private runs raises the optimum to 1/21=3/63. On coordinates (2j+1)·9765/d, remove private-coordinate rank indices 34,35,38,41,42,45,50,53,54,57,60,61 from the graph of admissible different-run chords of distance strictly less than 930. The remaining component sizes are 35,35,2 and twelve singletons: fourteen odd components cannot all be matched using the twelve removed vertices. The supplied cross-run matching attains 930/19530.

### Reproducible exact check (JavaScript)

```js
const p6=[[0,1],[2,5],[3,4],[6,7],[8,9],[10,11],[12,15],[13,14],[16,17],[18,19],[20,21],[22,23],[24,25],[26,28],[27,29],[30,33],[31,32],[34,35],[36,38],[37,40],[39,41],[42,43],[44,47],[45,46],[94,95],[90,93],[91,92],[88,89],[86,87],[84,85],[80,83],[81,82],[78,79],[76,77],[74,75],[72,73],[70,71],[67,69],[66,68],[62,65],[63,64],[60,61],[57,59],[55,58],[54,56],[52,53],[48,51],[49,50]];
const cross=[[0,1],[2,3],[4,5],[6,7],[8,9],[10,11],[12,14],[13,16],[15,17],[18,19],[20,21],[22,23],[24,25],[26,28],[27,29],[30,32],[31,34],[33,37],[35,36],[38,43],[39,42],[40,45],[41,44],[46,48],[47,49],[50,51],[52,53],[54,55],[56,57],[58,60],[59,61],[62,63],[64,66],[65,67],[68,70],[69,73],[71,74],[72,76],[75,77],[78,79],[80,81],[82,84],[83,86],[85,88],[87,89],[90,91],[92,93],[94,95]];
const codes=new Map([[7,"aaaaaaabbabbaabdaabbaabcbaaaabbbccbbcbabbabcbaabbaabbcaaabbbcbabcbaabbabbaabbaabbbcbaaaabcbabbaabccbcaabccccdcc"],[8,"aaaaaaaaaaaaaabcbbbaabbabbaabcccbaaaaabbbbbcbaaaabcbaaaabcbaaaaaabbaaaaabbbccbbcbbbaaabbbcbabcbaaaabcbaabbaabbcaaabbbcbabcbaabbaaaaabbaabbbcbaabcbbbaabbbcbaaaabcbaaaaaabbaaaaabcbaaaabbbbbbaaaaaaaabccbbcbbccbbcbbccccccbaaaaaaa"],[9,"aaaaaaaaaaaaaaabbaaaaabbaaaaaabdccaaaaaaaaaaaaabbaaaaaaaaaaaaaabbaabcbabbaabdaabbaabbaaaaaabbbbbbbcbabbabcbaaaabcbaaaaabcbaaaaaabbaaaaaabbbceabbbbbaaaabbbccbbcbaaaaabcbaaaaabcbaaabcbaabbaabbbccbaabbbcbabcbabbaaabbbcbabcbaabbabcbaabbaabbcaaabbbcbabcbaabbabcbaabbaabbbcbaabbaabbaabbbcbaaabbbcbabcbaabbaaaabcbaaaaabbaaaaaabbaabbbcbaaadabbbaabbbcbaaaaabcbaaaaaabbaaaaaabcccbaabbabbaabbbbbbbcbaaaaabcbabbaabccbbcbabccbbcccbaaaaaaaaaaabccbaaaaaaaaaaaaabccccccbbcccdaabccccccccccccdcc"],[10,"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaabcbaaaabbaaaaaabbaaaaabbaaaaaabccccdaabccbaaaaaaaaaaaaaaaaaaaaabbbcbaaaaaaaaaaaaaaaaaaaaaaaaabbaabcbabbaabdccaaabcbabbaabcccbaaaaabbbbbcbaaaabcbabbbbbcbaaaaaabbaaaaaabbbbaaabcbaaaabbbccbbcbabcccbbbbccbabbaaaaaabbbccbbcbaaaaabcbaaaaaaaaaaaabcbaaaaaabbaaaaaabcbaaaaaaaaaabcbaaaaaabbbbaaaabbbccbcaabbaaaabbbccbbcbabbabcbaabbbcbaaaaaabbbcbabcbaaaaabcbaabbaabbaaaabcbaabbaabbbccbaabbbcbabcbbbaabcbaabbaabbbcbaaabbbcbabcbaaaaaabbbcbabcbaabbabcbaabbaabbcaaabbbcbabcbaabbabcbaabbaabbbcbaaaaaabbaabbbcbaaabbbcbabcbaabbaabcbbbaabbbcbaaabbbcbabcbaabbaaaabcbabcbaabbaaaaaabbaabbbcbaaaaaabbbcbaabbabbaabbaabbbcbaaabbabbaabbbcbaaabbbcbaaaaaabbaaaaaaaaaaabcbaaaaabcbaaaaaabbaaaaaaaaaaaaabbaaaaaabbaabbbcbaaaaacaaaabbbcbaabbaabbaabbbcbaaaabcbaabbbcbaaaaabcbaaaaaabbbbbbaabbaaaaabbbbbbaaaaaaaabccbbcbabccbaaabccbbcbabccbbcccbaaaaaaaaaaaaaaaaaaaaaaabbbcccbaaaaaaaaaaaaaaaaaaaabbaaaaaabccccccbbcccccbbccccccbbcccccbbccccccccccccccbaaaaaaaaaaaaaaa"]]);
const gcd=(a,b)=>b?gcd(b,a%b):a;
function build(k){
 const ds=Array.from({length:k-2},(_,i)=>2n**BigInt(i+3)-1n),D=ds.at(-1);
 const L=ds.reduce((a,d)=>a/gcd(a,d)*d,1n);
 const grids=ds.map(d=>Array.from({length:Number(d)},(_,j)=>BigInt(2*j+1)*L/d));
 const c=new Map;for(const g of grids)for(const x of g)c.set(x,(c.get(x)||0)+1);
 const p=[...c].filter(([x,n])=>n===1).map(([x])=>x).sort((a,b)=>a<b?-1:1);
 const id=new Map(p.map((x,i)=>[x,i])),runs=[];
 for(const g of grids){let r=[];for(const x of g){if(c.get(x)>1){if(r.length)runs.push(r);r=[]}else r.push(id.get(x))}if(r.length)runs.push(r)}
 return {D,L,p,runs}
}
for(let k=6;k<=10;k++){
 const {D,L,p,runs}=build(k),P=p.length;let pairs=p6;
 if(k>6){pairs=[];const used=new Set;let i=0;for(const ch of codes.get(k)){while(used.has(i))i++;const j=i+ch.charCodeAt(0)-96;if(used.has(j)||j>=P)throw Error("bad code");used.add(i);used.add(j);pairs.push([i,j])}}
 const mate=new Map(pairs.flatMap(([i,j])=>[[i,j],[j,i]]));
 if(mate.size!==P||pairs.length*2!==P)throw Error("not perfect");
 let max=0n;for(const [i,j] of pairs){let v=p[j]-p[i];if(v<0n)v=-v;if(v>max)max=v}
 if(max*D!==4n*L)throw Error("span");
 let checks=0;for(const r of runs)for(let i=0;i<r.length;i++)for(let j=i;j<r.length;j++){const s=new Set(r.slice(i,j+1));if([...s].every(a=>s.has(mate.get(a))))throw Error("uncrossed segment");checks++}
 console.log(k,P/2,checks);
}
const {p,runs}=build(6),rn=new Map(runs.flatMap((r,i)=>r.map(j=>[j,i])));
const abs=x=>x<0n?-x:x;
if(new Set(cross.flat()).size!==96||cross.some(([i,j])=>rn.get(i)===rn.get(j)||abs(p[i]-p[j])>930n))throw Error("cross certificate");
const removed=new Set([34,35,38,41,42,45,50,53,54,57,60,61]),seen=new Set(removed),sizes=[];
for(let i=0;i<p.length;i++){if(seen.has(i))continue;let q=[i];seen.add(i);for(let k=0;k<q.length;k++)for(let j=0;j<p.length;j++)if(!seen.has(j)&&rn.get(j)!==rn.get(q[k])&&abs(p[j]-p[q[k]])<930n){seen.add(j);q.push(j)}sizes.push(q.length)}
if(sizes.filter(n=>n%2).length<=removed.size)throw Error("odd component bound");
console.log(sizes.sort((a,b)=>b-a));
```

The exact two-width result is an arithmetic/cut-graph phenomenon, distinct from the coincidental occurrences of 21, 63 and 127 in the Moore/Fano/Petersen or Fermat investigations. Another genuine bridge is the [Gilbreath parity interval read bank](https://github.com/eliottcassidy2000/math/commit/d8e24bed313558dba74bac2b8c67778cf038b382): protecting named cuts matters for both, but erasure and arbitrary corruption require different distance. Historical lenses: [nested marked-digit interval banks](https://github.com/eliottcassidy2000/math/commit/0253b228751819e6c6a507501d6248db7bfa168a), [winding-graph interval budget](https://github.com/eliottcassidy2000/math/commit/b27e178b01204b256080d175326ee94f787614fc), [circular seam penalty](https://github.com/eliottcassidy2000/math/commit/ba0e6dec50d9ae9275d6c32f05bcf16974b8d5ea). Open: a uniform construction attaining 2/D for every longer stack.
