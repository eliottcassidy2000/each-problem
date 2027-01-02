# Transfer 2594 — sharp affine depth-moment erasure widths through six marks

Actual S142 [script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_affine_depth_unital_chain_codex_s142.py), [output](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc14_affine_depth_unital_chain_codex_s142.out), [reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/lrc14-affine-depth-unital-chain-codex-s142.md), [log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48099). The archived chosen chain has depth sum14; [Erdős's S142 transfer](https://github.com/eliottcassidy2000/each-problem/commit/2955b04d4c3efe3327d9eae98ecaf38df124c3f7) shows the scalar collision with (4,2,2), and gives optimal contiguous low-bit reads when only count and one depth sum are known. We extend the exact erasure theorem to higher moments and positive depths bounded by the literal C27 palette.

## Exact theorem

Consider any positive-depth composition word d_1,…,d_m, total E=Σd_i. The affine map is (x+K)/2^E, K=Σ2^{p_i}, where the p_i are the distinct prefix positions p_1=0, p_i< E. Conversely every subset of {0,…,E−1} containing 0 gives a unique word. Knowing E, the first d moments (degrees 0,…,d−1) of the suffix depths is equivalent to knowing the same moments of prefix positions, by expansion of (E−p)^j.

For d=1,…,6, define L_d as the minimum length of an interval of consecutive integer positions supporting a nonzero signed {-1,0,1} moment relation through degree d−1. The exact values are

    L_1,…,L_6 = 2,4,7,12,16,23.

Each minimum-length relation is unique up to translation and overall sign. In particular six marks have a literal sharp width **23**, not a generic numerical correlation with another problem.

| d | width L_d | positive positions | negative positions |
|---:|---:|---|---|
|1|2|0|1|
|2|4|0,3|1,2|
|3|7|0,4,5|1,2,6|
|4|12|0,4,7,11|1,2,9,10|
|5|16|0,5,6,7,13,14|1,2,8,9,10,15|
|6|23|0,5,6,16,17,22|1,2,10,12,20,21|

The minimal number of *contiguous low numerator bits read as a residue exponent* sufficient for **all** words of fixed E, when the d moments are already given, is:

- no bits if E≤L_d;
- E−L_d+1 bits (K mod 2^(E−L_d+1)) if E>L_d.

The bit at position0 is already known to be one, so in the second case E−L_d additional bit reads suffice and are necessary among contiguous-from-zero banks. This exact result holds even within the positive depth palette {1,2,3,4,5}, indeed within {1,2,3,4}. It is a worst-case theorem over the supplied moment values (not every individual fiber has that many required bits).

### Proof

A collision of the d moments gives disjoint difference sets A,B after cancelling all common prefix positions. Their signed coefficient polynomial lies in (X−1)^d Z[X]: power moments and the derivative moments at 1 are equivalent by the triangular falling-factorial basis. If the first varying bit positions are ≥l, the signed polynomial is divisible by X^l; division by X^l preserves the multiplicity at 1. Thus the remaining support has length at most E−l. If it is shorter than L_d, collision is impossible. With no bit reads both words still share position0, so E≤L_d also excludes collisions.

For sharpness when E>L_d put a=E−L_d≥1. Translate the minimum pair A,B by a, and include *all other prefix positions* as common bits (including every position 0 through a−1). Their sizes and d moments still agree. They differ first at a, so agree modulo 2^a. The maximum successive gap, including the final gap to E, is one plus the longest consecutive run of positions omitted from that word. The displayed disjoint sets have runs of length at most3. Thus the witness words have every component depth≤4, which is inside the source's literal C27 palette. This avoids any claim that arbitrary long single-depth components are physically permitted by that register.

The source's particular depth14 has E=8,m=3 and two possible words if just count and first moment are retained: (3,4,1) vs (4,2,2), K=137 vs81. Their second moments already separate them (suffix squares 90 vs84). The present theorem quantifies what further collisions remain in larger words, not whether all abstract words are actual runner configurations.

### Exact minimum interval census

The following meet-in-the-middle finds every moment-zero signed polynomial of a specified length. Split N entries into two halves; enumerate all ternary vectors of each half with {-1,0,1} coefficients, store first-half moment tuples and match the negated second-half moment tuple. Ignore exactly the all-zero vector. This is a complete search; no numerical threshold or candidate heuristic. At each N=L_d−1 the only solution is zero, so shorter N are also impossible by zero padding. At N=L_d exactly one nonzero signed pattern remains modulo sign. The complete twelve runs check **1,087,384 half-vectors**. All moment sums are exact safe JavaScript integers (largest degree5, position22). Independent direct all-subset replay checked the six-mark predecessors through d=5, agreeing on widths and unique minimum patterns.

```javascript
const L=[2,4,7,12,16,23];let checks=0;
for(let d=1;d<=6;d++)for(let n of [L[d-1]-1,L[d-1]]){
 let l=n>>1,v=Array(d).fill(0),P=Array.from({length:n},(_,i)=>Array.from({length:d},(_,j)=>i**j));
 let M=new Map,all=new Map,zeroA=(3**l-1)/2,zeroB=(3**(n-l)-1)/2;
 function rec(i,end,a,side){if(i===end){
  checks++;
  let k=v.map(x=>side?-x:x).join(",");
  if(!side){let A=M.get(k)||[];A.push(a);M.set(k,A)}
  else for(let c of M.get(k)||[]){
   if(c===zeroA&&a===zeroB)continue;
   let dig=(x,k)=>Array.from({length:k},(_,i)=>Math.floor(x/3**i)%3-1);
   let C=[...dig(c,l),...dig(a,n-l)];
   if(C.find(x=>x!==0)<0)C=C.map(x=>-x);all.set(C.join(","),C)
  }return}
  for(let c=-1;c<=1;c++){
   for(let j=0;j<d;j++)v[j]+=c*P[i][j];
   rec(i+1,end,a+(c+1)*3**(i-(side?l:0)),side);
   for(let j=0;j<d;j++)v[j]-=c*P[i][j]
  }
 }
 rec(0,l,0,0);rec(l,n,0,1);
 if(all.size!==(n===L[d-1]?1:0))throw Error("width");
 console.log(d,n,[...all.values()])
}
if(checks!==1087384)throw Error("census");
```

## Connection to actual sign-run toll and subset-sum geometry

The preceding [affine carry moment sign-run theorem](https://github.com/eliottcassidy2000/each-problem/commit/7c84a05063609d9ded8ce65f81c503814224795d) involves *general* count profiles and an extra affine root r. Here all prefix bits are zero or one, so the smallest bit-erasure relation need only have the root1 multiplicity. The d=4 width12 ideal pair exhibits six contiguous sign runs (one more than the d+1 needed for the previous sharp sign-run toll), while that toll needs the Pell depth18 construction. These two exact minima are different because their predicates are different. This explicitly explains why a low-width moment identity need not realize a sharp full-affine collision.

Three archive lenses: [Prouhet binary kernel](https://github.com/eliottcassidy2000/math/commit/9b93febcc2e903b8f0716c356c69be438cda078b), [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [private prefix budget](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51). The exact width23 relation is a concrete candidate for comparison with prior 23-site arithmetic, but does not imply square-sum, Chan–Pak, or LRC14 results.
