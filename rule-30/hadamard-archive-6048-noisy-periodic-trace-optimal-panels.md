# Rule 30 spatial trace reader: exact adaptive and one-error budgets

**Result.** The 22 nonempty-word periodic-observation classes in the source need four periodic count queries in the worst case, even adaptively. With at most one adversarial wrong count, the exact budget is **seven**, even with adaptive choices and repeated contexts. Seven distinct fixed contexts suffice. With distinct probes only, the full robust minimum-distance schedule for d=1,…,10 is 4,5,7,8,11,12,15,17,20,21. The 21-probe full response code has minimum Hamming distance exactly ten, so five arbitrary wrong counts cannot be corrected by any subset of distinct probes.

This is the spatial inverse transducer, not the unbounded temporal center-column problem.

## Inheritance and model

The [fifteen marked probes source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/rule30_cusp_mazur_15_probe_dictionary_20261209/README.md) gives all nonempty coarse maps on A,B,C: 3 cyclic permutations, all 18 rank-two functions, all 3 constants. Trace of f∘g with nonempty transport identifies the constants as one class, so there are 22 unknowns and 21 nonconstant probe maps. The source's fixed four-probe minimum did not settle adaptive or erroneous reads. Adjacent [cusp clocks](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/rule30_mazur_cusp_clocks_20261209/README.md) and [six-bit decoder](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/rule30_six_bit_context_optimal_probe_compression_20261209/README.md) use different output oracles. Here each query is one integer in {0,1,2,3}, and a lie may substitute any other member of that alphabet. All 21 probes are physically realizable words by the source's monoid proof. Constants convey no information in an adversarial worst-case decision tree, since answering the true count leaves the state unchanged.

## Exact code and schedule

Number A,B,C as 0,1,2; order the nonconstant maps lexicographically by their three image coordinates, omitting odd permutations, then append 000 as constant representative. Number probes 0 through20 in the same nonconstant order. The response matrix is R_f,g=Σ_(i=0)^2 [f(g(i))=i]. The 231 unordered class pairs have 51 distinct separation masks, of which 24 are minimally supported under inclusion. Full minimum distance is ten. For a panel S, exact minimum distance is min_M |M∩S| over these 24 masks. This proves why checking only the minimal masks is sufficient for every fixed multiset as well (use multiplicity instead of cardinality). A constant query contributes zero to all separations. A panel corrects e lies iff the distance is ≥2e+1, or tolerates s known erasures iff distance is ≥s+1.

Here is the complete distinct-probe schedule (minimum size; number of optimal subsets):
    d=1: 4; 2844
    d=2: 5; 1080
    d=3: 7; 960
    d=4: 8; 192
    d=5: 11; 3888
    d=6: 12; 512
    d=7: 15; 192
    d=8: 17; 168
    d=9: 20; 21
    d=10: 21; 1.
For one wrong count, an optimal panel in image-tuple notation is 001,002,011,012,020,121,122. Allowing repeated probes does not improve the seven-reading minimum: exhaustive multisets of lengths 3,4,5,6 have 1,771, 10,626, 53,130, 230,230 choices respectively, with no distance-three panel. At length seven there are 888,030 multisets, precisely 960 successful, all distinct.

## Exact adaptive minimax

A decision state is (S0,S1), where S0 consists of candidates consistent without a lie, S1 with exactly one lie. They are disjoint; the total viable candidates are S0∪S1. For outcome a to probe g let P_a be the exact-response fiber. The child is
    S0'=S0∩P_a,
    S1'=(S1∩P_a) ∪ (S0\P_a).
With d remaining queries, a state with ≤1 candidate is already solved. Otherwise d=0 fails. The sphere bound |S0|(1+3d)+|S1|≤4^d is necessary (all possible lie transcripts from distinct candidates must remain disjoint). For each state try each of the 21 probes, requiring every child recursively soluble at d−1. Depth decreases, so this is a complete finite minimax without assumptions about the optimal tree. It allows repetitions. Four queries with one lie fail by sphere count (286>256); the memoized recursion gives depth five false, six false, seven true. Without lies the same recursion starts with S0=∅, S1=all and gives depths three false, four true. In both cases adaptive worst-case saves nothing over the optimal fixed panel.

## Reproducible exhaustive certificate

```js
const F=[];for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++){
 let f=[a,b,c],r=new Set(f).size;
 if(r===2||(r===3&&b===(a+1)%3&&c===(a+2)%3))F.push(f)
}
const Q=F.slice();F.push([0,0,0]);const n=F.length,full=(1<<n)-1;
const R=F.map(f=>Q.map(g=>g.reduce((s,v,i)=>s+(f[v]===i),0)));
const P=Q.map((_,q)=>Array.from({length:4},(_,a)=>R.reduce((s,r,i)=>s|(r[q]===a?1<<i:0),0)));
function pc(x){let c=0;while(x){x&=x-1;c++}return c}
let ms=[];for(let i=0;i<n;i++)for(let j=0;j<i;j++){
 let m=0;for(let q=0;q<Q.length;q++)if(R[i][q]!==R[j][q])m|=1<<q;ms.push(m);
}
let distinct=[...new Set(ms)].sort((a,b)=>pc(a)-pc(b)),mins=[];
for(let m of distinct)if(!mins.some(x=>(x&m)===x))mins.push(m);
if(distinct.length!==51||mins.length!==24||Math.min(...ms.map(pc))!==10)throw Error("masks");
for(let d=1;d<=10;d++){
 for(let k=d;k<=21;k++){
  let count=0;function rec(i,j,s){if(!j){if(mins.every(m=>pc(m&s)>=d))count++;return}
   for(let a=i;a<=21-j;a++)rec(a+1,j-1,s|1<<a)}
  rec(0,k,0);if(count){console.log(d,k,count);break}
 }
}
const C=Q.map((_,j)=>mins.map((m,i)=>m>>j&1?i:-1).filter(i=>i>=0));
let tally=new Int8Array(mins.length);
for(let k=3;k<=7;k++){
 let good=0;function rec(i,d){if(!d){if(tally.every(c=>c>=3))good++;return}
  for(let j=i;j<21;j++){for(let a of C[j])tally[a]++;rec(j,d-1);for(let a of C[j])tally[a]--}}
 rec(0,k);console.log("multi",k,good)
}
const memo=new Map;
function can(a,b,d){
 if(pc(a|b)<=1)return true;if(!d||pc(a)*(1+3*d)+pc(b)>4**d)return false;
 let key=[a,b,d].join(",");if(memo.has(key))return memo.get(key);
 let ok=P.some(row=>row.every(m=>can(a&m,(b&m)|(a&~m),d-1)));
 memo.set(key,ok);return ok;
}
for(let d=3;d<=4;d++)console.log("clean",d,can(0,full,d));
for(let d=4;d<=7;d++)console.log("one lie",d,can(full,0,d));
```

The source's 41 physical maps, 24 coarse maps and 22 observable classes are deliberately not conflated. A perfectly correct periodic reading still cannot recover the lost physical distinction, such as the 0/0111 image-size difference. Error protection repairs the observed quotient only. The relation to [the peer's signed forward first-jet Pfaffian](https://github.com/eliottcassidy2000/each-problem/commit/e27b81ec952c2f640698ffedaee5b933dd0d627e) is the need to retain a named surviving observable before applying a lossy reduction. No claim about Rule 30 prizes, elliptic torsion classification, or Chan–Pak counts follows.
