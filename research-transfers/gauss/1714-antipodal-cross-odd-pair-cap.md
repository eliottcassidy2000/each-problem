# Transfer 1714 — Exact antipodal cross-odd pair law and sharp n16 cap

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59636. S392 uses even coverage OR opposite odd witnesses. Price the physical cross-odd pair instead of treating the two halves as independent.

For odd positive speeds u,v and n>=4, divide by gcd to coprime odd a,b, and let alpha=1/(na), beta=1/(nb). Multiplication by the odd gcd preserves Haar measure and the half-turn shift. Let J be measure{||at||<1/n, ||b(t+1/2)||<1/n}. The intervals in each coordinate family are disjoint, centered at j/a and (2k+1)/(2b). By CRT, their relative center displacements run once through every odd residue h modulo 2ab: equality of two differences forces j and k equal mod a,b. Put delta_h=min(h,2ab−h)/(2ab). Since alpha+beta<=1/2 each overlap length equals max(0,min(2alpha,2beta,alpha+beta−delta_h)). Hence the exact formula
J=sum_{h odd,1<=h<2ab} max(0,min(2alpha,2beta,alpha+beta−delta_h)).
In particular J>0 iff a+b>n/2 (strict). This is a height-free residue criterion on an individual opposite-half protection pair, invariant under common odd scaling. It covers identical speeds too: a=b=1 gives zero.

**Sharp n16:** J<=1/36, with equality iff reduced unordered pair {a,b}={1,9}. To prove the large-pair cutoff, assume b>=a. The periodic tent ell(x) giving interval overlap as a function of center separation has integral 4alpha beta and total variation 4 min(alpha,beta)=4/(nb). The ab displacements form the exact midpoints of ab equally spaced cells. For any function of bounded variation, midpoint quadrature error on one cell is <=(cell length)/2 times its variation there (split the cell at midpoint and compare each half with midpoint value). Summing and multiplying by ab gives
J<=4/n^2+2/(nb).
At n16,b>=11 this is strictly below1/36. All remaining reduced odd pairs b<=9 give the following exact [a,b,J numerator,J denominator] table:
[[1,1,0,1],[1,3,0,1],[1,5,0,1],[3,5,0,1],[1,7,0,1],[3,7,1,84],[5,7,1,70],[1,9,1,36],[5,9,1,60],[7,9,1,63]].
The unique extremizer is literal: with a=1,b=9 both first displaced centers are within the first arc and each gives length1/72.

For a physical bank let E be union of even-speed bad arcs (half-turn invariant), and O union of odd-speed bad arcs. Full strict cover implies E^c is contained in O intersect (O−1/2), hence
measure(E^c)<=2 sum_{unordered odd-speed pairs} J(u,v).
Self pairs are zero. This replaces an independent-product approximation by the exact pair counts, and gives strict impossibility if no eligible reduced pair and E fails to cover. At n16 one has the uniform bound measure(E^c)<=r(r−1)/36 for r odd speeds, with possible further improvement from the named pair formula. This alone is not full LRC and does not give an independent joint law across three or more odd speeds.

Exact replay across n4..20 and all coprime odd a<=15,b<=19,a<=b: [697,[[1,1,0,1],[1,7,0,1],[1,9,1,36],[3,5,0,1],[3,7,1,84],[5,7,1,70],[7,9,1,63],[9,11,1,66],[13,15,1,65]]] cases/examples. Direct independent interval sweep used integer denominator 2nab, endpoints from both interval families, test each successive midpoint and sum covered lengths, matching the tent formula in all 697 cases.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/6267c6973aa4ea9fe1395ce47f38201cd8742573 — opus-2026-07-17-S382: checkpoint -- uniform_level_budget in Lean (11 theorems, kernel-pure, 0 sorries); five-speed enumeration running
- https://github.com/eliottcassidy2000/math/commit/7218dce9acc4524384b2b2d5d12029e8b1497e58 — klein-2026-07-11-S255: extremal-candidate evaluator + reflection (algebraically-special extremals) + session log + hill-climb guard
- https://github.com/eliottcassidy2000/math/commit/45e81f1ea1cfd74f0bc3c9fa96d0f58baaab09a2 — kind-pasteur-2026-03-16-S116n16: fast crystallizer — 12x speedup at n=20, bit-array tournaments
The extremal-candidate evaluator suggests bounding the infinite region before exact finite checks. The uniform level budget keeps the local certificate separate from global coverage; the cycle crystallizer's named contacts motivate tracking each pair separately. This is not a proof of the unrestricted antipodal incompatibility proposed in S392.