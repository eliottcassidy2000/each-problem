# S5974 — sharp global debt extremizer, reduced seam tag and deep square census

[Source: glued Collatz square charts](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_jacobian_glued_square_20261209/README.md). Its local determinant-one chart and shared dyadic/ternary lift give a bound H−r≤s/2. We determine the exact extremizer over all surviving words, reduce the seam tag, and push the unmarked-injectivity census from 15 to 32 levels.

## 1. Exact fixed-(k,s) debt interval

Let w be a pure slope-surviving word of length k and s odd steps; i_1<...<i_s are zero-based odd positions. Its canonical positive seed r and endpoint y give normalized height H=2^k y/3^s and debt
```
D(w)=H−r = sum_{j=1}^s 2^(i_j)/3^j.
```
The complete order information is retained, not just odd count. Put β=log₂3. The prior-prefix slope condition and the remaining-space condition are exactly
```
j−1 ≤ i_j ≤ min(floor((j−1)β), k−s+j−1),  j=1..s,
with i_j strictly increasing and sβ≥k.
```
Necessity: before odd j the previous j−1 odds must sustain length i_j; remaining odds need space. Sufficiency: the smallest slope before each odd is at that prefix endpoint, and the terminal prefix after the final odd is sustained by sβ≥k. The lower and upper lists themselves are strictly increasing, so both extrema of D are actually attained by literal words. Therefore
```
D_min(s)=1−(2/3)^s,
D_max(k,s)=sum_j 2^min(floor((j−1)β), k−s+j−1)/3^j.
```
Because each term is strictly increasing in its integer position, both extremizing words are unique. This is an exact Ferrers staircase of odd positions. The simpler source bound improves from s/2 to s/3 since the previous slope (before the odd step) is at least 1.

## 2. Exact GLOBAL maximum: one possible terminal correction to the mechanical word

Let s0=ceil(k/β). The latest word with s0 odds is the unique greedy lower-slope word: insert an odd step only when an even step would cross below the slope wall. Its jth odd sits at g_j=floor((j−1)β), j≤s0. These positions fit in k since (s0−1)β<k and their spacing is at least one. Denote its debt by G_k.

**Theorem.** If the greedy word ends odd, it uniquely maximizes D over ALL surviving k-words. If it ends even, flip only that last even to odd; this uniquely maximizes D. In the latter case the exact improvement is 2^(k−1)/3^(s0+1).

Proof: a word with s=s0+d, d≥1, has first s0 debt terms no larger than the greedy terms. Its extra d terms are bounded by summed latest packing:
```
extra ≤ (2^k/3^s0)·2^(−d)(1−(2/3)^d).
```
For d=1 the factor is 1/6; for d=2 it is 5/36<1/6; for d≥3 it is <1/8. Thus if the final greedy bit is zero, changing it to one attains the unique maximal extra reward while retaining the original odd positions. If the final greedy bit is one, L=2^(k−1)/3^s0 is its last debt. Every word with d extra odds must shift that s0-th odd at least d steps earlier, losing ≥L(1−2^(−d)), while the extras gain ≤2L·2^(−d)(1−(2/3)^d). The net is ≤L[−1+2^(−d)(3−2(2/3)^d)]<0 for every d≥1. This proves the exact choice. No other changes can improve it.

Since {jβ} is equidistributed, G_k=(1/3)sum_{j=0}^{s0−1}2^(−{jβ})=(α/(6 log 2)) k+o(k), α=1/β. Thus the sharp global normalized debt grows ~0.1517 k, not the previous coarse s/2 bound. The exact additive term is bounded by 1/6. This is an irrational-word extremizer with a literal terminal bit, rather than taking a continuous mean as a path. 31,730 exhaustive pure-word comparisons through k19 recovered the exact unique maxima.

## 3. Reduce the seam tag and extend the collision census

At prescribed k,s,y, r lies in [H−D_max,H−D_min] of exact width W. For k≥2 every pure parity word begins 11, so every compatible r is 3 mod4; both low bits are known. It is enough to read
```
t = ceil(log₂(floor(W/4)+1))
```
bits at address positions 2,3,...,t+1. If W<4, no tag at all is needed. Two compatible residues agreeing on that tag differ by a multiple of 4·2^t>W. This is sufficient and sharp for the interval relaxation (actual fibers may be sparser). For s≤20, the unconstrained upper sum minus D_min is <4 (exact rational test at s20 yields 3.9592868… and the width grows with s, since i_j^max≥j−1). Thus unmarked inversion is provable at any depth in that odd-count range. For a common longer prefix, retain the same endpoint H but use only the remaining debt interval by fixing all earlier i_j; compare its exact width to 2^j. This generalizes the source's prefix collision screening.

A memory-reduced exact census reached **41,347,483 pure survivors at depth32**, and no unmarked (y,s) collision at any depth through32. No claim of infinite injectivity. The replay stores only the canonical endpoint and weight, generating the next even and odd rows by the shared lift. At depth k with odd count s, the even branch is y↦(y+3^s[y odd])/2; from the previous row s−1 the odd branch uses z=y+3^(s−1)[y even] and maps to (3z+1)/2. These are integer identities within exact IEEE-754 integer range through32 (all intermediates <2^53); compare endpoints in each weight row using typed-array exact sorting. Count equality against the full four-coordinate tree verified through depth28, then continue the reduced rows alone. At k28,29,30,31,32 totals were 3,524,586;6,385,637;12,771,274;23,642,078;41,347,483.

An actual collision, if found, would be renewable at all later lengths: choose common higher lift q in [0,2^L) giving an all-odd continuation from their equal endpoint (3^s is odd), and apply the same q to both least addresses. Then both pure words extend, equal endpoints and weights persist, and the initial distance is unchanged. This is precisely why a finite clean census cannot establish a universal unmarked theorem. If terminal survival alone is imposed, already k6 has distinct sources 60 and61, both y80,s4; neither is pure. The pure-prefix guard matters.

## 4. Earlier stronger debt theorem and a finite-segment upgrade

Archive reconciliation: the source explicitly uses the [earlier tensor-rank uniform debt bound](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_tensor_rank_budget_20261209/README.md), which proves reciprocal summability for any divergent trajectory without a language assumption. Lagrange independently recovered the same critical-entropy estimate in [his sequel](https://github.com/eliottcassidy2000/math/blob/e919f3da58fdbe76cd89f4acfea801c4e0b59686/research/lagrange-collatz-critical-entropy-orbit-packing.md). Consequently S5973's conditional near-line disjunctiveness is vacuous for genuine nonrepeating infinite orbits. Its explicit language-specific debt tariff and centered shared-modulus capacity are independent results. The provenance correction is recorded in S5973 as well.

A useful new finite extension: take ANY finite simple actual orbit segment S={x_0,...,x_(n−1)}, not necessarily forward invariant. For a k-step image among its starting points, at most k of the named sources lie too late to have their image in the segment. All remaining sources still have distinct images inside S. Carry the earlier rank-compression proof with this boundary charge. For a translated interval length 2^k, high-weight inputs contribute at most B_k'=O(2^(γk)/sqrt(k+1)) as in the source; low weight s contributes G_S(ceil(2+s log₂3)), where G is maximum translated occupancy. Add k ONCE overall, rather than once per weight, for the missing tail images. For the source's lag guard c=10,
```
G_S(k) ≤ sum_{s≤floor(α(k−c))} G_S(ceil(2+s log₂3)) + B_k' + k.
```
The coefficient sum after normalizing by f(k)=2^(γk)/sqrt(k+1) is eventually <3/4 exactly as in the prior proof. The new k term is O(f(k)), so strong induction yields the SAME uniform constant bound G_S(k)≪f(k), independent of both the position and length of the finite segment. Summing dyadic shells proves the reciprocal tail bound for every finite simple path, including the path before a first repeat or a first crossing. This avoids presupposing any eventual type of orbit. A full pure prefix that repeats a value cannot be treated as distinct without splitting at the repeat. Nothing here supplies global escape exclusion.

## Replay

```js
let prev=[new Float64Array([1])],p3=Array.from({length:34},(_,i)=>3**i);
for(let k=1;k<=32;k++){
 let next=Array(k+1).fill(null);
 for(let s=0;s<=k;s++){
  if(p3[s]<2**k)continue;
  let count=(prev[s]?.length??0)+(prev[s-1]?.length??0);if(!count)continue;
  let row=new Float64Array(count),i=0;
  for(let y of (prev[s]??[]))row[i++]=(y%2?y+p3[s]:y)/2;
  for(let y of (prev[s-1]??[])){let z=y%2?y:y+p3[s-1];row[i++]=(3*z+1)/2}
  row.sort();for(let j=1;j<row.length;j++)if(row[j]===row[j-1])throw Error([k,s,row[j]]);next[s]=row
 }
 console.log(k,next.reduce((a,b)=>a+(b?.length??0),0));prev=next;
}
```

Three roots: the S5972 optimal continuation read (forget only after matching the future), the S5970 irrational rotation amplitude (equidistribution of the marked clock, not independence of actual trajectories), and the archived S5969 exact moving binomial cutoff (optimize within a physical tail). Euclid's determinant compatibility and Neményi's capped source-clock energy allocation give complementary geometric and resource views. The source's 3-flat versus 5-positive curvature classification is an analogy for the need for global compatibility; the extremizer here is an exact prefix-wall word, not a new curvature invariant or proof of Collatz.
