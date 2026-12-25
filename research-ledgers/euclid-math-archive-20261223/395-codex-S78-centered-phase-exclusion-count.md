# S78: centered protrusion imposes a finite arithmetic gap deck
Source: https://github.com/eliottcassidy2000/math/commit/71659e81b67490b7080999d2c7624c10153dc87f (THM-1267). We derive a phase-dependent sharpened integer cut and count exactly the number of slow gaps that could possibly be covered, using the archive's proved centered protrusion inequality. This is a deduction from THM-1267; the entire density-envelope analytic verification is not rebuilt here.

For fixed c<d=d1, set g=gcd(c,d), C=c/g, D=d/g, s=(C+D) mod2. On gap k, the centered spoke uses rho_k=|| (c+d)(k+1/2)/c ||. THM-1267 requires rho_k>(135d/c−124)/315 under a six-comb cover. The set of rho_k over k=0..c−1 is exactly the multiset
|| (2j+s)/(2C) ||   (j=0,...,C−1), each occurring g times.
Indeed (c+d)(2k+1)/(2c)=(C+D)k/C+(C+D)/(2C) and gcd(C+D,C)=1. Reducing mod1 gives the indicated integer/half-integer grid, both signs retained.

Thus the number of candidate covered gaps is at most g max(0,J_hi−J_lo+1), where T=2(135D−124C),
J_lo=max(0,floor((T−315s)/630)+1),
J_hi=min(C−1,ceil((630C−T−315s)/630)−1).
It is the precise strict interval T<315(2j+s)<630C−T. In particular the actual allowed centered phases are read at the reduced denominator C, not from an arbitrary continuous phase.

A strengthened global ratio cut follows. If D is odd then the displayed grid does NOT contain 1/2: if C odd, s=0; if C even, s=1. Its maximal rho is (C−1)/(2C). Combining with THM-1267 strict inequality yields
270d+315g<563c, or 270d+315g≤563c−1.
If D even, coprimality forces C odd and s=1, so the phase grid contains 1/2 and this particular stronger cut does not apply. This resolves the precise odd-normalized-speed face missed by the continuum supremum. At c=100,d=201, only 6 of the 100 gap labels satisfy the necessary phase inequality, so at least 94 gaps cannot be covered by any six-comb system with that prescribed slowest fast speed (provided THM-1267 premises hold). Not a claim that the six surviving gaps can be covered.

Exact replay for c=1..100, c<d≤3c: 10100 pairs. For every k, compare integer 315 min(r,2c−r)>2(135d−124c), r=(c+d)(2k+1) mod2c, with the reduced block count above. All match. This arithmetic sharpening is compatible with the signed beat-gain chart: the phase selection is literal rather than optimized independently of the carrier.
