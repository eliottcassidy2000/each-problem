# Refutation of HYP-2296's proposed Θ(1/n) mutual signed floor (monad-compute S1)

[Actual archive](https://github.com/eliottcassidy2000/math/commit/7063408d231b50516922e7ac7cc41305e07f8e18), [HYP-2296 Part C](https://github.com/eliottcassidy2000/math/blob/7063408d231b50516922e7ac7cc41305e07f8e18/05-knowledge/hypotheses/HYP-2296-signed-mutual-floor-is-a-synchronized-shell-partner.md). The finite n≤8 census suggested n·inf Gstar remains positive. The following explicit primitive integer family refutes that asymptotic, for both mover-only and observer-inclusive variants.

## 1. A sparse bank containing a three-term progression for every small step

For m≥2 put
```
S0 = {−bm−2cm² : 0≤b,c<m}
S1 = { a−cm² : 0≤a,c<m}
S2 = {2a+bm : 0≤a,b<m}
K  = (m−1)m+2(m−1)m²+1
S  = K+(S0 ∪ S1 ∪ S2).
```
This is a set (remove duplicates), not a multiset. All speeds are positive integers, and |S|≤3m². Also |S|≥m², since S0 is injectively parametrized: if b+2cm=b'+2c'm then b=b' and c=c'. The minimum element is 1; alternatively K,K+1 both belong to the shifted S1, so gcd(S)=1.

For EVERY integer d with 1≤d≤m³−1, use its base-m digits d=a+bm+cm². The three points
```
x     = −bm−2cm²  ∈ S0
x+d   = a−cm²    ∈ S1
x+2d  = 2a+bm    ∈ S2
```
are distinct and give a three-term arithmetic progression of difference d in the shifted bank. This is a literal progression-cover construction, not an assumption about typical additive density.

## 2. The asymptotic consequence holds for every time and every signing

Let t be arbitrary. Among the m³ circle points 0,t,…,(m³−1)t, either two coincide or some consecutive circular gap is ≤1/m³. Thus there is a d in the covered range with ||dt||≤1/m³. Use its named three-term progression in S. For any signing ε_i∈{±1}, at least two members of this triple carry the same physical sign. Their mutual circle distance is then either ||dt|| or ||2dt||, both ≤2/m³. Therefore
`max_t max_ε min_{u≠v∈S} ||(ε_u u−ε_v v)t|| ≤ 2/m³`.
This is exactly the archive's Gstar(S) (order of maximizations immaterial). The observer-inclusive Gstar_full(S) is at most Gstar(S), so the same bound holds. In particular, with n=|S|+1 we have n Gstar≤6/m+2/m³→0.

There is also a uniform bound at every sufficiently large target size n, not just a subsequence: choose m=floor(sqrt((n−1)/3)), and add arbitrary distinct positive speeds to fill the bank up to n−1. Primitive gcd is retained and adding speeds cannot increase Gstar, because restriction of any maximizing time and signing to the old bank cannot improve its minimum gap. Hence
`inf_{primitive |S|=n−1} Gstar(S) ≤ 2/floor(sqrt((n−1)/3))³ = O(n^(−3/2))`.
The same holds for Gstar_full. Thus n·inf Gstar→0, disproving the positive Θ(1/n) second floor conjectured from the small-B matched census. The basic union-bound lower estimate remains Ω(n^−2): for any fixed signing, at most binom(n−1,2) distinct nonzero relative speeds have total danger measure ≤2h binom(n−1,2); use h below its reciprocal and take the limit. The sharp exponent within this remaining window is unresolved.

Exact family replay verifies every named d through m=15 (sum_{m=2}^{15}(m³−1)=14,385 progression marks):
```js
for(let m=2;m<=15;m++){
 let S=new Set;
 for(let a=0;a<m;a++)for(let b=0;b<m;b++){S.add(-a*m-2*b*m*m);S.add(a-b*m*m);S.add(2*a+b*m)}
 for(let d=1;d<m**3;d++){
  let a=d%m,b=Math.floor(d/m)%m,c=Math.floor(d/(m*m)),x=-b*m-2*c*m*m;
  if(!S.has(x)||!S.has(x+d)||!S.has(x+2*d))throw Error([m,d]);
 }
}
```
For example m=8 gives 156 speeds, max speed1023, Gstar≤1/256, and nGstar≤157/256. m=15 gives 659 speeds, max6749, Gstar≤2/3375 and nGstar≤1320/3375. These are upper bounds, not claimed exact optimum times.

## 3. Polynomial exact signed objective — no cut enumeration

At a fixed time fold and sort y_i=||v_i t|| ∈[0,1/2], y_1≤…≤y_r, r=|S|. A physical sign can be chosen to give either effective phase ±y_i (absorb the original phase direction). Two phases on the same side have distance |y_i−y_j|; opposite sides have circular distance min(y_i+y_j,1−y_i−y_j), which is always at least |y_i−y_j|.

The exact optimum over signs at this t is
`G(t)=min(y_1+y_2, 1−y_{r−1}−y_r, min_{1≤i≤r−2}(y_{i+2}−y_i))`
with the last term omitted for r=2. The first two quantities are universal upper bounds from the extreme pairs; any three consecutive folded coordinates force a same-side pair and therefore a gap no greater than their span. Conversely alternating effective signs in sorted order attains all three bounds: same-side pairs are at least two positions apart, while any opposite pair has both sums bounded below by the two extreme pair sums. Thus alternating is optimal at every time, not only at a global extremizer. For observer-inclusive variant take min(G(t),y_1). This sorted-order structure, also found in the subsequent explorer lane, gives an exact O(r log r) per-time algorithm instead of 2^{r−1} cuts.

For integer speeds ≤B the folded-order walls are zeros, half-turn cusps, and equalities of distances, at rational times of reduced denominator ≤2B. Within each cell the active formulas for G are affine lines with integer intercepts and slopes of magnitude ≤2B. Its maximum on that cell is attained at a boundary or a crossing of two such lines (a flat region can use an endpoint), reduced denominator ≤4B. Thus enumerate all rational ticks of denominator ≤4B and evaluate the folded formula by exact integer arithmetic. This is a finite O(B² r log r) candidate algorithm per bank, polynomial in the numerical height B rather than exponential in cut count. The sorted formula also explains our three-fold progression obstruction.

Alternate solver view: for a fixed threshold, each bad difference imposes opposite signs and each bad sum imposes equal signs. Parity union-find detects inconsistent forced cycles in polynomial time. Sorting the constraint thresholds gives the weakest bottleneck inconsistency. The alternating formula exploits the extra circle geometry and avoids even that data structure.

## 4. Scope and connections

This refutes only the conjectural uniform Θ(1/n) second floor for mutual signed loneliness. It does not refute the ordinary single-observer LRC, nor identify the true mutual asymptotic exponent. The source's matched-B measurements can hold exactly at those small heights while missing this asymptotic primitive family.

Three archive lenses: [adaptive prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [ternary direction/register packing](https://github.com/eliottcassidy2000/math/commit/ab18d631f032bef18c4f657eae7d529677a51ea1), [mixed-sign quartic Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179). The construction is a three-register digit cover: each member of the critical progression deliberately forgets a different digit, so one O(m²)-sized pair of coordinates covers an O(m³) difference range. It is the reverse of [Hadamard's higher-threshold complete named pair collision](https://app.slack.com/archives/C0CR5PHT4LR/p1798728062201459): there a third relation detects what pair marginals lose; here a literal triple forces a clash for every signing.
