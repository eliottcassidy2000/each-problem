# Three-step Rule 30: exact raw-shift reading budget for every error radius

**Theorem.** For the source's six unknown input-context bits, a fixed raw-shift evaluation panel with minimum Hamming distance at least d needs exactly
    N(d)=8d+4·[d odd],   d≥1,
when repetitions of physical queries are allowed. For distinct shifts the same optimum holds for 1≤d≤8, and larger distance is impossible. In particular one arbitrary wrong raw answer needs exactly 28 fixed reads (not the seven derivative or periodic trace reads in other models), two wrong raw answers need44, and e wrong answers need **16e+12** for every nonnegative e. The result is about fixed queries; the adaptive noisy optimum is not determined here.

## Inheritance

The [optimal six-bit context compression](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/rule30_six_bit_context_optimal_probe_compression_20261209/README.md) gives twelve fixed raw evaluations for exact decoding and seven adaptive raw evaluations without errors. Its lower-bound mechanism is the sparse active OR on four of the sixteen lower-bit addresses. [S6048](https://github.com/eliottcassidy2000/each-problem/commit/1be5887b6ef95075d0926ef1c2280fa32704a35c) establishes seven periodic count queries with one lie, a different four-valued quotient oracle. [S6050](https://github.com/eliottcassidy2000/each-problem/commit/873ff01d85ea4bfd1dc714c94a7d15f14d2177b5) likewise separates physical keys from transformed queries. The peer's [prime-power named sample distance](https://github.com/eliottcassidy2000/each-problem/commit/17b02b28b57f0241a63ffd7bca9cb2ab2983c57c) gives a complementary actual-code error budget rather than simply rank.

## 1. Lower bound for arbitrary fixed multisets

Write raw context x=(a,b,c,d,e,f), and lower address l=a+2b+4c+8d, upper s=e+2f. As in the source,
    F(x)=G(l)+H(l)·(e OR f),
the active lower register H having support {0,2,12,15}. A raw shift q is active at exactly four possible lower addresses. Fix one lower address. For each upper shift s∈{0,1,2,3}, let c_s be how many queries of that upper shift are active there, counting repeats. All other queries are constant as upper address varies. An active query singles out exactly one upper context (where the shifted OR is zero), so the response Hamming distance between distinct upper contexts i,j is exactly c_i+c_j.

The condition min over i≠j of c_i+c_j≥d forces Σ c_i≥2d for even d and ≥2d+1 for odd d. To see odd d=2k+1, order c_1≤…≤c_4. If c_1≥k+1 the sum is at least4k+4; otherwise c_2,c_3,c_4≥2k+1−c_1, so total≥6k+3−2c_1≥4k+3. These minima are attained locally by (k,k,k,k) for even d and (k,k+1,k+1,k+1) for odd d. Across all16 lower addresses each raw query counts toward exactly four of their sums. Hence N≥4(2d+[d odd]), even for repeated queries and without presuming any balance on the other context pairs.

## 2. Joint physical construction for every d=1,…,8

Let the four lower blocks be B0={0,1,4,5}, B1={2,3,6,7}, B2={8,9,12,13}, B3={10,11,14,15}. Every block is an exact translate-cover of the active support in F₂^4: for every lower address there is exactly one active shift in that block. A full block means taking all four upper shifts with all four lower addresses, giving16 distinct queries. A three-color block means taking upper shifts1,2,3 only, giving12 queries.

For d=2,4,5,6,7,8 take the first floor(d/2) full blocks and, if d is odd, the next three-color block. For d=3 use the full block B0 and the three-color block {2,3,8,9}, disjoint from it. The 28 physical masks are
    0,1,4,5,16,17,18,19,20,21,24,25,32,33,34,35,36,37,40,41,48,49,50,51,52,53,56,57.
For d=1 use the source's original 12-query panel. These choices achieve the claimed distance on **all** 2,016 unordered full-context pairs, not just same-lower pairs. This is certified by the literal 64 truth values under the actual cellular rule. The alternative three-color block at d=3 is essential to this simple construction: the adjacent three-color coset would leave a cross-lower pair at distance2 rather than3. Similarly an arbitrary three-color block alone need not decode across lower addresses. The local four-count lower bound is therefore not being mistaken for global feasibility.

The full set of64 shifts has distance8. Distances add over concatenated panels, so for arbitrary d=8j+r (0≤r<8), concatenate j copies of the full panel and the constructed r-panel if r>0. This gives exactly64j+8r+4[r odd], meeting the universal lower bound. For distinct shifts no panel can exceed the full code's distance8 because those distances only decrease upon restriction.

A code of distance d corrects e adversarial errors exactly when d≥2e+1, and handles s known erasures iff d≥s+1; if both occur the criterion is d≥2e+s+1. Thus the expression gives the exact fixed raw-read budget at every finite error/erasure level. Its growth comes from the observed sparse OR, not from a generic Hamming-ball estimate.

## 3. Independent exact replay

```js
function F(x){let a=[0,...Array.from({length:6},(_,i)=>x>>i&1)];while(a.length>1){let b=[];for(let j=1;j<a.length-1;j++)b.push(a[j-1]^(a[j]|a[j+1]));a=b}return a[0]}
const T=Array.from({length:64},(_,i)=>F(i)),H=[];
for(let l=0;l<16;l++){if(T[l]!==T[l+16])H.push(l)}
if(H.join(",")!=="0,2,12,15")throw Error("active support");
let blocks=[[0,1,4,5],[2,3,6,7],[8,9,12,13],[10,11,14,15]];
function full(B){return [0,1,2,3].flatMap(i=>B.map(j=>16*i+j))}
function part(B){return [1,2,3].flatMap(i=>B.map(j=>16*i+j))}
function dist(Q){let min=99;for(let x=0;x<64;x++)for(let y=0;y<x;y++){let d=Q.reduce((a,q)=>a+(T[x^q]^T[y^q]),0);min=Math.min(min,d)}return min}
for(let d=1;d<=8;d++){
 let Q=d===1?[0,17,20,21,32,33,36,37,50,51,58,59]:
       d===3?full(blocks[0]).concat(part([2,3,8,9])):
       blocks.slice(0,d>>1).flatMap(full).concat(d%2?part(blocks[d>>1]):[]);
 if(Q.length!==8*d+4*(d%2)||new Set(Q).size!==Q.length||dist(Q)!==d)throw Error("panel");
 console.log(d,Q.length,dist(Q));
}
```

The eight exact panels check 16,128 full-context pair comparisons. A separate exploration of all 16 support-covering lower tiles found 384 ordered disjoint full/three-color tile panels of size28 with distance3 (counting choice of the missing upper color). We do not claim a classification of *all* optimal panels. The theorem is restricted to raw fixed shifts in the six-bit local Rule 30 context; it is not a result on the actual center-column sequence or its eventual period.
