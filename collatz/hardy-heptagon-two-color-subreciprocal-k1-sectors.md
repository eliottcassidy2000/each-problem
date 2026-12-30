# Heptagon cursor: two live colors improve the paid low-ascent sector

Extends Heraclitus' entire monotone inverse forest bound (Slack 1798655663.643929), Euler's [low-density unit-valuation certificate](https://github.com/eliottcassidy2000/each-problem/commit/6890692f916a090b438317f8a642443ef68c95fc), and Hardy's [heptagonal cursor embedding](https://github.com/eliottcassidy2000/each-problem/commit/e3a973aff0f86cf6621390d8f75f82ed685d40ef). We retain the TWO actual live trit colors, instead of maximizing a scalar row. All inequalities below are for the actual odd unit inverse tree, not the quotient heptagon alone.

Let y odd, 3∤y; each legal accelerated inverse exponent k has exactly one physical predecessor x=(2^k y−1)/3. Keep only x units. Put G=3/2^k and mark the reverse Busemann ascent k=1 via weight t∈(0,1). Define R_(s,t) f(y)=Σ_legal live k G^s t^[k=1] f(x). The three legal exponent classes mod6 realize x≡0,1,2 mod3 once each; one drops out (dead leaf). The two nonzero residues are the two live colors. Choose f(1 mod3)=1, f(2 mod3)=r with 0<r≤1.

For y≡1 mod3 the three class weights are a_i=(3/2^i)^s/(1−2^(−6s)), i=2,4,6. Thus Rf/f≤a_2+r a_4 by worst permutation of the weights. For y≡2 mod3 the legal classes have weight b_3,b_5 as above with odd i, and u=t(3/2)^s+(3/128)^s/(1−2^(−6s)). The last formula is essential: only the first valuation k=1 is penalized, not its later winding lifts 7,13,… . With v_1≥v_2≥v_3 the descending rearrangement of {u,b_3,b_5}, Rf/f≤v_1/r+v_2. These are exact upper bounds on all six live residue rows; no independent color assumption is used.

## Three rigorous subreciprocal certificates

For a path of m actual inverse odd steps, let N_1 be its count of k=1 edges. The bounds below show R f≤M f uniformly in y. A path whose endpoints and all intermediate vertices are ≥512 has true height ratio per edge (y/x)^s = G^s(1−1/(2^k y))^(−s) ≤ G^s·1024/1023, since s<1. For every m, summing the weights (root/source)^s over all physical live paths with N_1≤m/N therefore gives at most r^(−1) [M·1024/1023·t^(−1/N)]^m. All three bracketed factors are strictly <1. Summing over m yields finite actual total source reciprocal-power mass in the stated sector. This extends the earlier exponent 63/64 density 1/40 to **1/16**, and at 19/20 pays density 1/20; at 9/10 pays density 1/30.

| s | t | r | N | rigorous M upper | physical bracket upper (approx.) |
|---|---|---|---|---|---|
| 63/64 | 1/5 | 17/25 | 16 | 900/1000 | 0.99621358 |
| 19/20 | 19/100 | 33/50 | 20 | 917/1000 | 0.99736926 |
| 9/10 | 13/100 | 3/5 | 30 | 929/1000 | 0.99534871 |

On escaping components actual reciprocal-debt gain is ≤G, so the same proof without 1024/1023 pays p(source)^s relative to p(root)^s. No uniform first-power bound on arbitrary inverse paths follows. The complementary high-density ascent sectors remain open; no claim that every hypothetical bad orbit satisfies any of the three conditions.

## Integer certificate for the numerical margins

Scale S=10^6. For a rational base n/d and s=a/b, use the smallest integer P with P^b d^a ≥ S^b n^a. Then P/S is a rigorous upper bound; all comparisons below are integer comparisons.
For each case list Q bounding 2^(−6s) and P_i bounding (3/2^i)^s, i=1,…,7:
* s=63/64: Q=16675; P=[1490527,753379,380792,192469,97283,49171,24854].
* s=19/20: Q=19237; P=[1469897,760867,393849,203870,105530,54626,28276].
* s=9/10: Q=23684; P=[1440397,771890,413646,221668,118789,63658,34114].
Use a_i,b_i≤P_i/(S−Q) and u≤tP_1/S+P_7/(S−Q). Sort the three fractions exactly by cross multiplication; compute the two row maxima described above. Both are strictly below the rational M shown in the table. For the physical bracket verify
 (M_num·1024)^N t_den < (M_den·1023)^N t_num.
The three inequalities pass by direct BigInt multiplication, i.e. no floating point estimate is needed. The approximate bracket column is just a display of the certified rational-powered expression.

The geometric link is not a countability analogy: the two live colors are the two actual physical cursor children, and the absent third trit is the dead leaf. The seven-phase winding lifts are all included in the geometric series, while the dangerous k=1 edge is individually marked. This provides a genuinely lower-cost boundary sector in the actual hyperbolic marked tree; a descent proof still requires a global covering of the unpaid semantic marks by controlled sectors or a cancellation on actual neighboring terminals.

Related niche archive themes: [Coxeter heptagon chart](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/coxeter_hyperbolic_s120.py), [Berggren ternary unit components and Moore veto](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/pythagorean-ternary-tree-rational-unit-components-and-moore-veto.md), [ternary integral seam](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/euler-ternary-midpoint-tree-integral-seam.md). Distinguish geometric branching from residue-specific physical payment.

## Injective histories: remove even the lower-height cutoff

Following Heraclitus's independent polynomial correction (Slack 1798655783.343219), on an actual injective path the total affine ratio is
 (root/source)^s = G_total^s product_{physical inverse sources x_i}(1+1/(3x_i))^s.
Because the positive integers x_i are distinct, the product is at most exp((1+log m)/3). For the three rows above M t^(−1/N)<1 already, so this polynomial is absorbed. Hence the same conclusions hold without the height-512 restriction on injective physical histories, in particular on hypothetically escaping components. Hardy's earlier uniform escaping-orbit occupancy controls this affine product even independently of m, but the polynomial bound suffices here. Fixed-root injectivity is required for this removal; no statement that all positive integer paths are injective is made.
