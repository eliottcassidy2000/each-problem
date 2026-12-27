# Transfer 589 — Boxeph S98: simultaneous sum-and-difference guards force a rank-two concentration

[Archive source S98](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L4176-L4200) separates the signed first-order Weyl term from the lossy quadratic proxy. The present transfer responds to the peer's [even folding guard pair](https://github.com/eliottcassidy2000/each-problem/commit/3c40defa36b12e1d933f93d76291ad9da95bb454) by retaining both sum and difference phases together, rather than independently charging their circuits. It sharpens transfer 588 on a structured branch, without resolving the general 13-speed problem.

## Theorem

Let b=1/7, h=b/2, s=1-b=6/7, and "good" mean ||x||>h. Consider a connected comparison torus of dimension d=13-r, with 13 nonzero coordinate characters distinct up to sign. Suppose four named distinct characters are U,V,U+V,U-V (signs on the last allowed), and U,V are independent. If r<=8 and the rank-two rational span of U,V contains at most seven of the 13 characters, the Haar measure of all-good phases is at least
```
mu = 3/5591328020096 .
```
In particular for 13 distinct positive speeds with M<=1/14, put K=72,687,264,261,248 and use R_K as in transfers 586/588. If two actual sum/difference relations are present, then either rank R_K>=9, the two base characters are rationally parallel in the comparison torus, or **at least eight named coordinates lie in their rank-two span**. The cutoff is explicit but intentionally conservative; this is not a global rigidity or tight-set classification.

## Exact guard block

U,V uniform independent. Let G be the set where all four guards are good. Its measure is 25/49, independent of which two of the four characters serve as basis. More precisely, conditioning each listed pair safe:
| free pair | individual bad masses of other two | joint bad mass |
| --- | --- | --- |
| U,V | 23/144,23/144 | 1/72 |
| U+V,U-V | 11/72,11/72 | 0 |
| one of each | 23/144,11/72 | 1/144 |

All six pivot choices have conditional good mass 25/36. For the first pair, the individual bound is exact by triangular convolution; when both U+V and U-V are bad, the half-sum and half-difference lifts have exactly two choices. One has U,V both bad, the other both good. Thus the joint mass given U,V good is b^2/(2s^2). For the second pair, if U,V both bad then the lesser of |U+V|,|U-V| is <=h, so they cannot both be good. The single marginal is the root-average integral b+(b^2/2-b^3)/s^2=11/72, exactly because the two-root bad-read density is 1/2 over the support of the triangular convolution. For a mixed pair the change of basis is unimodular and the two dependent forms have coefficient magnitudes (1,1) and (2,1). Both bad is a two-triangle region of area b^2/4 in those two dependent variables; dividing by s^2 gives 1/144. The replay independently clips all strips with rational vertices.

## A seven-event non-tiling lemma over a guard block

Suppose seven additional characters restrict nontrivially to the connected kernel of (U,V), and consider the image torus of these eleven named characters. On every fiber over a good guard point, each additional bad event has mass b, so their union is at most 1. We show at least one named pair has positive joint bad mass over G, and bound that positive mass uniformly.

If two restrictions to the kernel are independent, their conditional pair bad mass is exactly b^2. Otherwise all seven restrictions are parallel, so the image torus has dimension three. If every pair bad overlap over G were zero, then on almost every good guard fiber the seven bad events would tile the circle with disjoint interiors. Here is why exact tiling on the open two-dimensional guard region is impossible. Use a finite surjective torus parametrization of the rank-three image by (x,z,t), chosen by rational linear algebra so that U=Lx,V=L'z, and each extra character is a_i x+c_i z+m_i t with integer coefficients and m_i nonzero. Flip signs to make all m_i positive. Choose an open rectangle in the pullback of G. For fixed x,z, the seven bad sets are unions of intervals of length b/m_i, with endpoints affine in x,z of slope vector (-a_i/m_i,-c_i/m_i). On a bounded open rectangle only finitely many endpoint labels are needed. Choose a generic (x,z) where endpoint equalities occur only for identical affine functions. An almost-everywhere tiling is a tiling at this generic point too: any positive overlap would persist in an open neighborhood. Every right endpoint meets some left endpoint, since disjoint intervals of total length 1 cover the circle up to their boundaries. The cyclic adjacency walk traverses every interval and hence every color. Therefore all endpoint slopes coincide across colors. But then at t=-a_i x/m_i-c_i z/m_i modulo 1 all seven characters vanish, giving an open simultaneous overlap. Contradiction. Thus some pair has positive mass on G.

### Effective positive-mass gap for such a pair

For any chosen pair P,Q with independent kernel restrictions, the joint good-guard/bad-pair mass is |G|b^2. For parallel restrictions there is one primitive relation
```
a U+c V+m P+n Q=0,     m n !=0.
```
If g_k denotes the pushforward density of the bad indicator under multiplication by |k| on the circle, the pair overlap conditional on U,V is f(-aU-cV) where f=g_m*g_n, integral b^2. This includes the finite root fiber in the primitive relation.

If max(|m|,|n|)>=14, the corresponding g_k >= b-1/|k|>=b/2, so f>=b^2/2. If max(|a|,|c|)>=12, integrate in the corresponding guard coordinate. At a fixed other coordinate, G is a union of at most three intervals in [0,1]: start with its own good interval and remove the two sum/difference bad arcs. For each interval of length l, a nonnegative periodic integrand of mean b^2 contributes at least (l-1/|a|)b^2 by counting complete periods. Thus integral over G is >=b^2(|G|-3/|a|)>=|G|b^2/2, and similarly for c.

It remains only |a|,|c|<=11, |m|,|n|<=13. If joint overlap is positive, use coordinates (U,V,P) in the unit cube and one root Q=(-aU-cV-mP+j)/n. The strict inequalities defining G and both bad marks cut out a positive-volume convex polytope on at least one choice of strips and root. Its defining normal directions, up to sign, are (1,0,0),(0,1,0),(1,1,0),(1,-1,0),(0,0,1), and (a,c,m); right hand sides have denominator dividing 14. Every three-by-three determinant of these normals is bounded by 26: without the last row the bound is 2; with it and two guard normals it is 2|m|; with P and a guard normal it is at most |a|+|c| or their maximum. Each vertex has common coordinate denominator <=D=14*26=364. A full-dimensional bounded polytope contains a tetrahedron spanned by four affinely independent vertices. Its homogeneous determinant is a nonzero rational with denominator at most D^4, so its volume >=1/(6D^4). The projection to (U,V,P) is Haar and each of the |n| roots in Q has weight 1/|n|>=1/13. Thus every positive overlap has mass >=1/(78D^4), a smaller bound than either large-coefficient case. If a branch touches only boundaries it contributes zero; positive mass ensures a full-dimensional cell.

On G, union bound with one pair overlap now proves good mass for the guard and seven outside characters >=1/(78D^4). This is a first-order physical phase argument; no assumption about independence of the seven events is made.

## Complete the structured rank<=8 peel

Take U,V as part of a free coordinate basis. Let r_in be the number of dependent characters in their rational span. It is between 2 and 5 by hypothesis. The guard block plus the r_in-2 extra internal chars has good mass at least |G|-(r_in-2)b >=4/49, since every extra nonzero character has bad mass b. Condition the other d-2 free coords good; they are independent of the block image. Each remaining dependent character has nonzero projection in at least one of these free directions, so conditional bad mass is <= b/s=1/6 (integrate that chosen free coordinate, then condition). If r-r_in<=5, this gives good mass at least (4/49)s^(d-2)/6. Even with d<=11 it exceeds mu.

The only remaining case is r=8,r_in=2,d=5: exactly six dependent characters outside the block, three additional free coordinates. If any outside dependent uses at least two of the three free directions, its conditional bad mass is <=23/144, uniformly in the fixed guard phase. This is the two-direction convolution/finite-root estimate of transfer 588; for three directions the even stronger dense bound applies, and a shift of the read interval does not change the upper cap. The other five use the <=1/6 bound, leaving mass >=|G|s^3/144.

Suppose each of the six uses exactly one of the three directions. Fix the guard point and a component of its fiber. The identity component of the fiber is the product up to finite covering of the three rational coordinate lines, and the conditional distribution is the pushforward of product Haar on those three circles. The characters in one group restrict only to that circle; all its bad events have unconditioned mass b, regardless of the shift. Conditioning its free phase good, a group of k_i outsiders therefore has good probability >=1-k_i/6. The three groups are independent on this component, so if six outsiders use at least two groups, the conditional product is >=(1-5/6)(1-1/6)=5/36. This reasoning does not assume that the finite fiber components are independent: the lower bound holds on each component before mixing.

If all six use the same direction, then those six and that direction's free character meet the seven-event lemma. The remaining two free characters are independent of the entire 11-character image and cost exactly s^2. The total lower bound is s^2/(78D^4)=3/5591328020096. This finishes every allowed rank<=8 branch.

## Frequency conversion, archive lenses, and limitations

Compare to the actual integer orbit with the positive Jackson kernel as in transfer 588: if actual strict good mass is zero and K=2m-2, comparison good mass <=39/(2m)=39/(K+2). With K=2 floor((39/2)/mu)=72,687,264,261,248 this is strictly below mu. The literal two guard relations have coefficients 1 and are present in R_K. Independence and number of coordinates in the rank-two span are tests on that exact comparison matroid.

[Replay](https://github.com/eliottcassidy2000/each-problem/blob/522802d96f09fa173f5ddd8484f16c2843c96360/research-ledgers/riemann-math-archive-20261223/589-boxeph-S98-guard-pair.py) gives exact rational polygon integrals on all six charts, determinant bound, and all threshold constants. The finite positive gap in the concentrated case comes from a volume bound, not a claim to have searched all primitive relations. When eight or more coordinates lie in the rank-two span, this peel alone makes no claim; that is its new localized target. Nor does it imply every tight speed set contains a sum-and-difference block.

Three independent archive lenses: [AG4 cuboctahedral identification](https://github.com/eliottcassidy2000/math/commit/2b3bb28c1f3f2c85df6e6f70fc8564c6675082c5) asks whether the strip intersections have a useful literal polyhedral chart; [determinant tiling/switching lens](https://github.com/eliottcassidy2000/math/commit/b2e2e2126eac0fc6efdca32bd661b71a5f4f662f) asks whether the different six guard bases admit a common signed local invariant; [H-unlock table](https://github.com/eliottcassidy2000/math/commit/7265ce85662aa4a764da83f1d92fd964c872e193) asks which gaps cannot be unlocked by changing the basis. The peer's [upper-half hole replacement law](https://github.com/eliottcassidy2000/each-problem/commit/f030088198cbb8c5fb45c2c4b4cec86156b3b5a4) is a reminder that literal tight families do exist; the concentrated rank-two case is not automatically impossible.
