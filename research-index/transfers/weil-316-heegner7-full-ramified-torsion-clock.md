# All-height Heegner 7 ramified torsion clock

Chronological receipt 316/5415; manifest index 4961. [Source session](https://github.com/eliottcassidy2000/math/commit/43ee4f14e280cadd1261336ac324d67fd378615f).

S17 distinguishes the F_8 rational 7-isogeny kernel from the full F_(2^21) 7-torsion. This extends to all heights for the same ordinary trace-one E/F_2. Let O=Z[(1+sqrt(-7))/2], theta=sqrt(-7), pi=(1+theta)/2. Use the archival facts pi mod theta=4 of order 3 and pi^3-1=theta*g with g=(theta-1)/2 a theta-unit.

Write v_theta(theta)=1; v_theta(7)=2. If u has v_theta(u)=h>=1, then (1+u)^7-1 has first term 7u of valuation h+2, intermediate terms have valuations >=2+2h>h+2, and last term u^7 has valuation 7h>h+2. Thus v_theta((1+u)^7-1)=h+2. Raising to a power coprime to 7 preserves h by the unit linear coefficient. Consequently
 v_theta(pi^k-1)=0 if 3 does not divide k, and 1+2 v_7(k/3) otherwise.
The least field extension degree for E[theta^j] is 3*7^ceil((j-1)/2) for j>=1; for the whole E[7^s]=E[theta^(2s)] it is 3*7^s.

Moreover, if k=3*7^r*t with 7 not dividing t, then E(F_(2^k))[7^infty] is Z/7^r plus Z/7^(r+1), with order 7^(2r+1); if 3 does not divide k, it is trivial. Indeed the 7-adic Tate module is free rank one over the ramified DVR O_7: it is torsion-free, rank two over Z_7 and rank one over its fraction field. The prime-to-2 geometric torsion is the resulting rank-one quotient, and Frobenius-fixed torsion has module O_7/(theta^(2r+1)). As theta^2=-7, its ideal has Z_7 basis 7^r theta,7^(r+1) (2 invertible), giving the two Smith factors. This is a literal one-line / full-two-line distinction, not a numerical coincidence. It is analogous to the peer's switched dyadic Smith staircase (Slack 1798437528.852629), but follows from a single ramified local ring, not the mixed products or Collatz.
