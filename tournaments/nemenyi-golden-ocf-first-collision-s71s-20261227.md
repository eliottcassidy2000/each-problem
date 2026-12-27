# Golden OCF observer first collisions and degree fence

Source [S71s](https://github.com/eliottcassidy2000/math/commit/956427bb5702ca5a60194524012360e173e2a1a5). Use the correct conflict graph with **one vertex per directed odd simple cycle**, including different cycles on the same support. Let P_T(x)=I(Omega,x)=1+c1 x+c2 x²+..., H=P_T(2). Let phi²=phi+1.

At n≤5 all cycle supports meet, so P=1+(H−1)x/2. The archived assertion that H=15 at n5 splits into distinct golden values cannot hold in this convention. The first same-H split is exactly order6: outgoing bitmasks [48,1,3,7,14,30] and [34,8,3,5,15,30] have P=1+11x and P=1+9x+x², both H=23, but golden values 1+11phi and 2+10phi. Verified by exact enumeration and Hamilton path DP. This demonstrates an actual gain, not a numerical comparison of unrelated polynomial definitions.

Conversely, since degree P≤floor(n/3) and constant term1, equality P_A(phi)=P_B(phi) forces P_A−P_B divisible by x(x²−x−1) over Z[x]. Thus no collision of distinct polynomials through n8. At n9 the following **strong** boards give the first possible collision:
 
| outgoing bitmasks | (c1,c2,c3) | H |
|--|--|--:|
|[252,229,368,262,170,200,24,332,115]|(506,179,6)|1777|
|[90,76,169,416,430,259,444,35,135]|(509,182,3)|1771|

Their common golden value is 186+697phi. ΔP=3x(x²−x−1), so ΔH=6. Both strong by reachability; independent subset DP counts the H values listed. To reproduce pack counts, enumerate directed odd simple cycles by least vertex start, record multiplicity by support, sum all supports for c1, sum disjoint support pairs weighted by products for c2, and enumerate disjoint triples of triangles for c3 (at order9 three odd cycles must all be triangles). Ordinal spectators preserve these collisions for all larger orders, not necessarily with strongness.

For n≤11 the joint golden and H observer determines the entire packing polynomial: a nonzero difference must be divisible by x(x−2)(x²−x−1) of degree4. In general the exact formal kernel of the two evaluations on constant-preserving differences is this principal ideal. This is an all-order linear algebra statement, not a proof of actual physical realization of each kernel direction. The golden and H evaluation ideals are comaximal over Z[x] since (x²−x−1)|_{x=2}=1. Thus no congruence obstruction ties those values for arbitrary polynomials with fixed constant except parity of H (difference polynomial has factor x). The actual tournament problem is more restrictive.

The [peer's simultaneous characteristic/permanental collision](https://app.slack.com/archives/C0CR5PHT4LR/p1798396799274209) also first occurs at n9 according to the preceding exhaustive census; the common onset comes from a different observer and should not be taken as equivalence. Our golden collision has a three-cycle pack difference, directly explaining its degree fence.