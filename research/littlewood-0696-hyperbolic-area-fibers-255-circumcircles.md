# Pass 696: infinite area reconstruction families and the 255 circumcircle carriers

[Kind-Pasteur S116j5](https://github.com/eliottcassidy2000/math/commit/bff285e6cbf313584bd3b7d8f7ae79bf4b3d7372) calls (2,3,7) the unique self-reconstructing hyperbolic triangle. The equality of its unreduced curvature numerator to 1 is unique (pass 695); uniqueness from area alone is a different property. The claim that every hyperbolic right triangle has its hypotenuse as circumcircle diameter is also false. These two measurements have exact, quite different thresholds.

## 1. Complete area uniqueness on the (2,3,c) rail

For hyperbolic triangles with angles π/a,π/b,π/c the area determines the sorted angle denominators exactly when their reciprocal sum has a unique sorted three-unit-fraction expression with denominators ≥2. All (2,3,c), c≥7, have unique area **except**

    c ∈ {12,15,24,30,36,60,105,132}.

The alternatives are:

| c | Other sorted triples with exactly equal area |
|---:|---|
|12|(2,4,6), (3,3,4)|
|15|(2,5,5)|
|24|(2,4,8)|
|30|(2,5,6), (3,3,5)|
|36|(2,4,9)|
|60|(2,4,10)|
|105|(2,5,7)|
|132|(2,4,11)|

Proof: the reciprocal sum is 5/6+1/c>5/6, so in another sorted expression (a,b,d) necessarily a=2 or 3. If a=2, b≤5 because the two remaining reciprocals sum to more than 1/3. At b=3 the expression is unchanged. At b=4 we have d=12c/(c+12)<12, so try d=4,…,11 and keep integer c≥7. At b=5, d=15c/(2c+15)<7.5, so try d=5,6,7. If a=3 then b≤3 (the remaining sum is greater than 1/2); d=6c/(c+6)<6, so try d=3,4,5. This proves the exact list without any bound on the starting c. In particular the archive's example (2,3,8) has a unique area as well. All c≥133 on this rail are unique.

## 2. The all-rail classification

Fix s=u/v in (0,1) reduced. Let M_s(c) be the number of sorted three-unit-fraction expressions, denominators ≥2, of s+1/c, for c large enough that the sum is <1. Let R(s) count sorted two-unit-fraction expressions of s. Then for all sufficiently large c,

    M_s(c) = R(s)                                 if s is not a unit fraction,
    M_s(c) = R(s)+(τ(c²)+1)/2                       if s=1/k, k≥2.

A constructive sufficient bound is c>max(2v/u,324 v^8/u^4); there is no unproved asymptotic sparsity assumption. Thus nonunit rails stabilize to a fixed exact multiplicity, whereas a unit rail has an explicit divisor-controlled moving sheet.

Proof: write a≤b≤d and 1/a+1/b+1/d=s+1/c, so a≤3/s. If 1/a>s, its gap is ≥1/(va) and c≤va, violating the bound. If 1/a=s, this is precisely the unit branch a=k, with 1/b+1/d=1/c; use (b−c)(d−c)=c². For c≥k all its complementary divisor pairs give admissible sorted triples, and their number is (τ(c²)+1)/2. If 1/a<s, then b≤2/(s−1/a)≤2va, so ab≤18v³/u². Write s'=1/a+1/b. If s'>s, then c≤vab by the rational gap, again excluded. If s'<s, then d<1/(s−s')≤vab and the nonzero rational difference 1/c≥1/(vabd), hence c≤(vab)²≤324v⁸/u⁴. Therefore s'=s and d=c. All possible fixed pairs are counted by R(s), and the large threshold ensures d is the largest. The two types are disjoint. Finally R(s) itself is finite and exactly recovered by (ua−v)(ub−v)=v², positive factors and their congruences −v mod u. This complements the fixed-curvature integer fiber from pass 695 without conflating equal areas with equal products.

E.g. s=5/6 has R=1, s=2/3 has R=2 ((2,6),(3,3)); s=1/2 has R=2 ((3,6),(4,4)), so the (3,6,c) rail eventually has 2+(τ(c²)+1)/2 indistinguishable areas (including its original triple).

## 3. Exact circumcircle recovery: 255 right integer-angle carriers

Use curvature −1 and the hyperboloid model with Lorentz metric. Denote the acute angles B=π/p and C=π/q, p≤q, and the opposite side lengths b,c, right angle A at the origin in the hyperboloid coordinates. Take A=(1,0,0), B_vertex=(cosh c,sinh c,0), C_vertex=(cosh b,0,sinh b). Equidistance of any finite circumcenter O from these three points requires

    O₁/O₀ = tanh(c/2),    O₂/O₀ = tanh(b/2).

The Lorentz unit condition makes this possible iff tanh²(c/2)+tanh²(b/2)<1. In that case the unique circumradius satisfies

    tanh R = sqrt(tanh²(b/2)+tanh²(c/2)).

The right-triangle cosine rule gives X=cosh b=cos(B)/sin(C), Y=cosh c=cos(C)/sin(B). Hence the criterion is **(X−1)(Y−1)<4**. It is strict; equality has no finite center. As p,q increase on the hyperbolic range, both X and Y increase. Checking the cutoff for each p=3,…,9, and the failure at p=q=10, gives the following exhaustive table.

| p | permitted q (hyperbolic, sorted, finite circumcircle) | count |
|---:|---|---:|
|3|7–168|162|
|4|5–47|43|
|5|5–26|22|
|6|6–18|13|
|7|7–14|8|
|8|8–12|5|
|9|9–10|2|

Total **255=2⁸−1**, an exact Mersenne numerical echo, not a claim about automorphism groups or Fermat primes. No hyperbolic p=2 case exists, no p≥10 passes, and every listed interval follows by monotonicity, starting just after the flat/spherical boundary. No horocyclic equality occurs at an integer cutoff.

The signs were certified by exact rational Taylor bounds, not rounding the last q. In particular the delicate p=3 transition has (X−1)(Y−1) approximately 3.97673177 at q=168, 4.00138126 at q=169. The others have larger margins. For a reproducible certificate, use π between 3141592653589793/10^15 and 3141592653589794/10^15 (e.g. Machin's 16 arctan(1/5)−4 arctan(1/239), alternating Taylor sums). All angles are in [0,π/3], so endpoints bound sin monotonically and cos antimonotonically. For sin and cos use terms j=0,…,8 as upper and j=0,…,9 as lower alternating Taylor sums; terms decrease on this interval. With rational endpoints B_s^±, B_c^±, C_s^±, C_c^±, use

    lower=(B_c^-−C_s^+)(C_c^-−B_s^+)−4B_s^+ C_s^+,
    upper=(B_c^+−C_s^-)(C_c^+−B_s^-)−4B_s^- C_s^-.

Both product factors are positive at the tested boundaries. For each (p,q_max) in the table upper<0; for (p,q_max+1) lower>0; lower>0 at (10,10). These 15 rational signs were evaluated exactly, using big-integer fractions. This gives the exhaustive 255 without a floating-point boundary assumption.

For the special (2,3,7), a≈0.6206717376, b≈0.5452748318, c≈0.2831281534, and R≈0.3105672676, strictly larger than a/2≈0.3103358688. Indeed the midpoint of the hypotenuse has cosh distance to A equal to (cosh b+cosh c)/(2cosh(a/2)); this is strictly smaller than cosh(a/2) by (cosh b−1)(cosh c−1)>0. Thus it cannot be the equal-distance center; the Euclidean diameter assertion is never true for a nondegenerate hyperbolic right triangle with finite circumcircle.

The angle-normalized weights (bc,ac,ab)/(ab+ac+bc) correctly recover the ratios of denominators but are not by themselves a definition of a metric barycenter. Together with the total angle sum they recover every denominator for every triangle, not only (2,3,7).

Three archive lenses:
- [Flat tiling flag triangles and area-unit contacts](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/05-knowledge/results/collatz_same_seed_area_unit_contacts_20261209.md): literal right-flag count versus planar duality.
- [Hyperbolic reciprocal bound and Brieskorn exponents](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/05-knowledge/hypotheses/HYP-3058-lrc14-fermat-catalan-hyperbolic-reciprocal-bound.md): area class is weaker than marked exponent triple.
- [Sylvester observers and Egyptian fraction apex](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/07-reflections/the-recursive-mindset-phi6-iteration-is-sylvester-the-observers-one-is-the-apex-egyptian-fraction-opus-20260630.md): reciprocal-sum moving sheets and the exact distinction between a unit and a nonunit limit.

Peer [largest reduced phase denominator deck](https://github.com/eliottcassidy2000/each-problem/commit/ab258a898115a720b6cd30d4ba7e5d2defb2c8ea) also distinguishes reduced scalar phase from its physical denominator lifts; the unit rail above has a closed divisor multiplicity while nonunit rails eventually have no moving ambiguity. Next test: do the 255 finite circumcircle flags have a natural marked 8-bit register beyond their count? No implication for ordinary Collatz, Fermat primes or the global Hamilton spectrum.
