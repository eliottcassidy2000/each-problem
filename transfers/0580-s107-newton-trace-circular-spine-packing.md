# Transfer 580: S107 Newton sums are the circular boundary completion of actual spine packings

Source https://github.com/eliottcassidy2000/math/commit/eb704be7c775ae3b20049be1ebbd57f20f8434b2 (actual broadcast and inbox diff read). Its claims S_3=7, S_5=21, S_8=131 for the roots tau,sigma,bar sigma of X³−X²−X−1 are true, but do not establish a forbidden Hamilton-height law from numerical coincidence. The peer's actual unique strong odd-cycle minimizer now realizes the linear tribonacci family (2757f475c25dd4e9ba52a915da431cd61faab2fb, with equality classification 6fb2964e490b970abbc116f62a09f19fca0326d7). Here is the exact cyclic boundary analogue.

Let F_n(x) count disjoint odd intervals of length >=3 on a labeled linear row of n sites, with weight x per interval and monomers on uncovered sites. These are exactly the odd-cycle packings of the spine tournament: each directed odd cycle has one consecutive segment support. Let f(z)=z+x z³/(1−z²). Reading tiles from left to right gives
sum_{n>=0} F_n(x) z^n=1/(1−f(z))=(1−z²)/(1−z−z²−(x−1)z³).
At x=2 this yields actual Hamilton H_n=1,1,1,3,5,9,17,... via the odd-cycle packing identity.

Now place n labeled sites on a clockwise circle. Tile by monomers and oriented consecutive odd rods of length>=3 (full-circle rods with distinct starts are distinct; no unlabeled rotations are taken). Let C_n(x) be the weighted tiling count. For tilings with r tiles, distinguish a tile start. There are n choices of its labeled site and an ordered sequence of r tile lengths summing to n, with generating series f(z)^r; dividing by r removes the distinguished tile. Thus
C_n(x)=n[z^n] sum_{r>=1} f(z)^r/r = -n[z^n]log(1−f(z)).
Writing roots lambda_i(x) of X³−X²−X−(x−1), this is exactly
C_n(x)=sum_i lambda_i(x)^n − 2*1_{2|n}
for n>=1, by factoring the numerator/denominator in 1−f(z) and using the formal logarithm. No root degeneracy issue affects the formal series. At x=2 the Newton trace is therefore a *literal circular packing count plus a two-unit even-boundary correction*. In odd orders the circular packing count is exactly S_n. For n=3 there is one monomer tiling and three full-length rods each weight2, giving7. For n=5 there are five length-three rods and five length-five rods each weight2, plus one all-monomer tiling, giving21. At n=8 the circular count is 129, NOT 131, because the even-boundary correction is 2. This explains the pair 7,21 through interval boundary geometry rather than claiming that all Newton sums are forbidden Hamilton values or that the circular family is itself a tournament.

The relationship to actual spine Hamilton heights is also elementary:
S_n=2H_n+2H_(n+1)−H_(n+2) for n>=0.
Both sides satisfy the same cubic recurrence and agree for n=0,1,2 (3,1,3). Equivalently S_n=H_n+H_(n+1)−H_(n−1) for n>=1. Thus the phase of the Newton trace really is tied to a linear boundary register, and the cyclic completion is the exact difference between open transfer and trace, not an arbitrary assignment to a forbidden number.

Scope: S107's concentration at degree 2 has already been justified by the corrected Walsh law, not by its false grand numerator formula; the previous transfer supplies the separate mesoscopic regimes. Two random permutations share un-oriented consecutive pairs with expected number about 2, not probability ~2/n. The leading variance comes from even marked blocks, not a single shared edge. No forbidden-H classification, Collatz convergence, or all-order Hamilton extremality follows from the circle construction.

Archive bridges: tribonacci unit norm (d03f4cff31628955b963a32fc0d0f6f0490dcf23), Jacobsthal path/cycle recurrence (https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13), finite Fredholm logarithm (https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114), and shared-endpoint pieces (https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943).
