# S68 transfer: near-relation rays and the missed product quadrature

Source [codex June 21 S68](https://github.com/eliottcassidy2000/math/commit/00aa8431aad7daa3ae1047d6bbc2d1972b2f4e33), [HYP-2717](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-2717-lrc14-top-character-carrier-relation-filter.md), and actual [miss-zeta implementation](https://github.com/eliottcassidy2000/math/blob/00aa8431aad7daa3ae1047d6bbc2d1972b2f4e33/04-computation/lrc14_multiblock_miss_zeta_layers_codex_20260621.py). The source correctly identifies exact and near relation modes, but a bounded small denominator need not lie in a finite moderate-span bank. Its product routine also applies midpoint quadrature to products of piecewise affine functions, not to a piecewise affine function.

## Exact quadrature replacement

On any slow-coordinate cell (x0,x1) where all carrier walls have constant order, the miss-zeta probability z_i(S,x) of missing a named set S in block i is affine. At t=(x-x0)/(x1-x0), write z_i=(1-t)L_i+t R_i using the exact endpoint values. Then for b independent carriers conditional on x, the mean product on the cell is

sum over J subset [b] of (product_{i in J}R_i)(product_{i notin J}L_i)/((b+1) binom(b,|J|)).

This follows by integrating t^|J| (1-t)^(b-|J|). The usual inclusion-exclusion over S now gives the cover product, exactly at any number of blocks. In particular at b=2 the correction to midpoint quadrature is (R_1-L_1)(R_2-L_2)/12, with its sign retained before inclusion-exclusion. For the S68 block B=(0,1,2,3), both blocks equal, there are 28 slow cells given by i/(7d), d=1,2,3. Literal wall integration plus the above formula gives true Product=1511/9261. Using the source's midpoint rule on those exact same cells gives 109/686; the missing signed quadrature term is 79/18522. Both values independently replayed, with all 64 endpoint probabilities checked affine on each cell. Thus the prior stored ratios are exact relative to the midpoint surrogate, not relative to the shared-slow-coordinate product integral. This does not refute the intended cap inequality.

## Exact affine-ray compiler; an infinite near-resonant obstruction to the finite-span routing

Let speeds be affine in a common integer M: v_i=a_i M+d_i, positive integer slope a_i and integer d_i, and include the anchor 0. For fixed coefficients/counters and all M giving positive distinct speeds, retain x and u={Mx}. The sector walls are u=(h/7-d_i x)/a_i, integer h, together with u=0,1. Their crossings and endpoints have finitely many rational x coordinates. Choose common denominator D for their x coordinates. The accepted slices are bounded by two affine walls l=(h/7-dx)/a, r=(k/7-ex)/b. Along u={Mx}, the exact accepted indicator away from boundaries is floor(Mx-l)-floor(Mx-r). Integrate via the continuous periodic Q(t)=({t}^2-{t})/2, primitive of {t}-1/2. The exact width contribution is r-l; the remainder from the two endpoints of a wall is the difference of Q((M+d/a)x-h/(7a))/(M+d/a). All Q arguments at strip endpoints depend modulo 1 only on M mod D. Therefore

p(M)=Phi+sum_{(a,d)} A_{a,d}(M mod D)/(aM+d)

with rational Phi equal to the two-dimensional strip area and rational residue coefficients A (include the endpoint walls a=1,d=0). Every fixed affine ray has a finite exact all-height compiler. On each residue, clearing the positive denominators reduces cap testing to a rational polynomial on an integer progression. This generalizes the previous [fixed-shape common-carrier](https://github.com/eliottcassidy2000/each-problem/commit/ff2b3c124fd33b71e9788ef58a8de297efeee34c) and [adjacent-doublet](https://github.com/eliottcassidy2000/each-problem/commit/aeced9dd832505866cb62d9b9dcacfe10ecd7eb3) laws to unequal integer slopes.

In particular take E={0} union (M+B) union (2M+g+B), B=(0,1,2,3). The actual line has fast phases u and 2u+gx, not two independent carrier phases. The computed limit Phi_g is:

|g|D|Phi_g|accepted strips|surviving endpoint marks|
|---:|---:|---:|---:|---:|
|0|420|1931/11760|844|618|
|1|420|709/3920|734|618|
|2|420|709/3920|734|620|
|3|420|1931/11760|844|649|
|4|2940|1327/8232|1231|789|
|5|5880|1731/10976|1595|1001|
|6|17640|12683/82320|2004|1262|
|7|17640|4287/27440|2606|1513|
|8|194040|148943/905520|3446|1843|
|9|194040|154519/905520|3964|2037|
|10|2522520|222743/1358280|4927|2381|
|11|2522520|5750573/35315280|5408|2642|
|12|2522520|2306251/14126112|6024|3000|

For g=1 the primitive exact relation is (2M+1,-M) of height 3M+1, yet (2,-1) has scalar product -1 at every M. Both height and raw gap diverge while actual coverage minus TRUE product tends to 13121/740880 >0. Hence eliminating low *exact* relations alone does not remove the infinite near-resonant ray. HYP-2717 explicitly mentions small denominators; the new point is they cannot all be routed by a finite moderate-span cutoff. They may instead be compiled by the exact affine-ray law. This example does not violate cap_9.

## Replay

Use each candidate wall (a,d,h) with h from 0 to 7(a+d) for the nonnegative d in this bank, plus the two horizontal endpoints (1,0,0),(1,0,7). Insert every crossing x=(b h-a k)/(7(b d-a e)) strictly in (0,1) for walls (a,d,h),(b,e,k), plus 0,1. Let D be lcm of reduced denominators. On each cell endpoints p/D,q/D, keep those walls inside [0,1] at its midpoint and order by the integer X=(4D h-14d(p+q))/a (scale 28D). A strip of midpoint boundaries X,Y has mask tested at u=(X+Y)/(56D), x=(p+q)/(2D); count anchored sectors directly. Accepted area contribution is (q-p)(Y-X)/(28D^2). For a wall (a,d,h) with endpoint i/D, the numerator R of its periodic argument over 14D is (2/a)((aM+d)7i-hD) mod 14D. Accumulate signed a R(R-14D) over 2(14D)^2 as coefficient numerator for denominator aM+d, with upper-wall endpoint signs + at q and - at p, lower-wall signs reversed. Merge identical marks by wall and endpoint. All intermediate scaled areas and coordinates are safe integers in this bank; rational sums and denominators used BigInt.

156 independent literal wall integrations, M=15,16,17,20,21,22,30,31,37,41,60,101 at each g=0,...,12, all agree with the rational ray compiler. Product replay: at each endpoint and midpoint of the 28 slow cells, sort j/7-dx modulo 1, accumulate the actual miss-zeta lengths for 64 masks; verify 2z_mid=z_left+z_right, apply the degree-two Simpson weights (1,4,1)/6 and signed inclusion-exclusion. This recovers the exact product above and reproduces the old midpoint value using midpoint weights alone.

Atlas [hidden mixed direction](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hidden-mixed-direction/README.md) and [cross-fold seam](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/cross-fold-seams/README.md) give the operative distinction: keep the common carrier, not only its rank. Three new archive draws: [withdrawn higher-dimensional cotangent identity](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L33242-L33252), [disjoint mean-budget windows](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L24730-L24740), [unit-fold clearing](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L15580-L15590). The first guards against erroneous closed-form identification, the second against replacing a nonlinear product by a mean, the last against losing the named modular fold. Euclid's two-tip rhombus tariff similarly requires retaining the actual near-degeneracy parameter; the arithmetic small-denominator parameter is not captured by exact relation rank alone. Restricted result, not a global LRC proof or a proof of the original Gilbreath conjecture.
