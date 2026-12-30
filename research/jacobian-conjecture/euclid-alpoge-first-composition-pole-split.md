# First composition pole split at the new divisor

Use the [finite normalization](https://github.com/eliottcassidy2000/each-problem/commit/d7a58c6b018d739a9a1d6cc388aef3f25bf9d98d). This is a local calculation over the generic missing divisor of the outer application of the map in the normalization of the second iterate.

In the outer chart take w=1/x_outer, r=w+y_outer, G=g_outer. The intermediate point has coordinates (A,B,C)=(w⁻¹,r−w,−3rw+5w²−Gw³). In K(r,G)((w)), an inverse of the inner map has cubic parameter t satisfying 2t³−w(r−w)t²+2wt−wC=0. Coefficient orders from degree zero through three are (2,1,1,0). The Newton polygon slopes are −1 and −1/2 with lengths one and two. Set D=1−Bt+3At². The coordinates of the inner source are x=t/D, y=B−3At, z=D(AD²−y²(D+3)).

- Unramified sheet: t/w tends to −3r/2 by Hensel, D tends to 1, y tends to 11r/2, wz tends to 1. Normalized discrete orders of (x,y,z) are (1,0,−1).
- Ramified sheet: valuation 1/2 cannot occur in the base, so the remaining two roots form one totally ramified quadratic factor. Here t²/w tends to −1, D to −2, and wy² to −9. Thus wz tends to −26. With uniformizer t the orders of (x,y,z) are (1,−1,−2).

These give exact monomial orders on the two sheets; sums with tied orders still need leading residues. This describes extensions of one generic boundary valuation, not all boundary divisors or an iteration law at higher depth.
