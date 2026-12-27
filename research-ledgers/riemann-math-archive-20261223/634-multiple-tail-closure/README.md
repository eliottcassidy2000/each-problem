# Transfer 634/5047: exact interval envelope and all-multiple multi-killer closure through five

Source [THM-1015 / klein-S317](https://github.com/eliottcassidy2000/math/commit/6bcaeebf39d8cda29d4060345659cbb1a177a7ea) gives a reciprocal-sum interval survival condition and the covering ladder. [631](https://github.com/eliottcassidy2000/each-problem/commit/595b8c2a67e6c48ca59a4ae7c739e7624b685711) already proves the general single-killer AP ladder; [633](https://github.com/eliottcassidy2000/each-problem/commit/a75e554a2852ace12058871672a62c79f0867fff) solves the no-multiple branch of the level-13 chart for at most four extras. This transfer supplies the exact phase-free tail envelope, and closes the complementary all-multiple proper-core family for two through five arbitrary-height extras at the STRONGER floor 1/13. Mixed orders still need work, though an exact lift criterion covers a further stratum.

## 1. Individual interval charge, no approximation
For bad width alpha=2delta<1 and a time interval of length L, the exact largest possible bad measure of one speed k, over the placement of the interval, is
    [alpha floor(kL)+min(alpha,{kL})]/k.
Split the scaled interval into floor(kL) full periods and one residue piece; the full periods contribute exactly alpha each, and the residue can meet at most min(alpha,residue) of the bad arc. This upper bound is attainable by placement. Thus it is strictly sharper than the source's alpha L+alpha/k.

For r extras with r alpha<1, define
    J=floor((r-1)alpha/(1-r alpha)), T_r=r alpha(J+1).
Whenever min extras times L exceeds T_r, their total bad charge is strictly less than L, and some open subinterval survives. To prove it, the individual maximal bad fraction on a period cell with kL=s+j, 0<=s<1, peaks at s=alpha, where the value is alpha(j+1)/(j+alpha). These peaks strictly decrease with j (unless j=0, still valid). The last peak with value >=1/r is precisely j=J. On its falling side the level 1/r is crossed at kL=T_r, and all later peaks are lower. This is the sharp threshold for the individual-envelope sum certificate, not necessarily the threshold for literal joint coverage.

At level 1/14, for r=2,3,4,5,6 the exact thresholds T_r are 2/7,3/7,8/7,15/7,36/7, rather than r/(7-r). At level 1/13 the corresponding thresholds are 4/13,6/13,16/13,30/13,132/13. Strict inequality assures positive measure, hence a time strictly good for every runner (discard finitely many boundary points).

An exact complete half-circle core atlas for [1,19] at level 1/14 gives minimum longest half-circle interval lengths 6/1463,15/2464,13/1568,17/1596,1/76 for core sizes 11,10,9,8,7 respectively. The new sufficient min-k thresholds are 209/3,352/5,1792/13,3420/17,2736/7. These are conservative because intervals crossing 1/2 are only read on one side. They apply to EVERY core subset in the indicated box, and need no sample or covering assumption. The source's advertised smaller numeric thresholds do not follow for all cores from its stated L_P reciprocal certificate; we do not rule out those thresholds by some stronger method. At level 1/13 for [1,12] the minimum longest half-circle interval lengths are 1/156,1/130,1/104,1/78,1/52, giving improved min-k thresholds 48,60,128,180,528.

## 2. All-multiple branch: a complete finite recursion, not an initial height cutoff
**Theorem.** Let r in {2,3,4,5}, P any (13-r)-subset of [1,12], d>=1, and k_i=13d m_i with distinct positive integers m_i. Then M(dP union {k_i})>1/13.

Scale by d, so the chart is P plus the positive multiples 13m_i. Maintain the literal union G of positive-length good intervals at delta=1/13. Begin with the nonempty G of the core, and process multipliers in increasing order. For a prefix with largest chosen multiplier m0, let L be its longest positive component on [0,1/2], and let s be the number of extras remaining. The entire remaining infinite tail is closed as soon as the next multiplier exceeds floor(T_s/(13L)). Otherwise enumerate every integer multiplier m0<m<=that bound, intersect G with the exact good arcs of 13m, and recurse. If G ever loses positive-length components, report the actual prefix as unresolved; if not, every finite branch terminates at depth r. All rational interval intersections are exact. There is no unproved assumption that a fixed global height cutoff suffices.

The exact complete counts by added multiplier depth are:
r=2: 20,11; max multiplier cutoffs by depth 3,6.
r=3: 91,32,0; max cutoffs 4,4,2.
r=4: 704,122,7,0; max cutoffs 9,5,4,1.
r=5: 2462,4149,10,0,0; max cutoffs 13,18,9,3,0.
No prefix loses its positive-length interval. Thus the entire infinite all-multiple family for r=2..5 is settled at the strong level. No claim for the r=6 branch in this report.

There is also a direct small-spread proof. Choose a missing core speed p from [1,12], choose b mod13 so p b has residue -1, and move positively from y=b/13. Every potentially binding core runner then has increasing, not decreasing, distance; all others start at >=2/13. For 0<=tau<=1/156 (normalized time), no core runner becomes bad: distance can drop by at most 12 tau, and the increasing active runner stays within the safe band by the same bound. Let m_min be the smallest multiplier. At tau=1/(169 m_min), all extras 13m have phase m/(13m_min), so if m_max<=12m_min the chart succeeds directly. This witnesses the exact common-origin interval rather than replacing it with a generic independence assumption.

## 3. Mixed branch with an adequate lift order
Suppose r<=5 as above, and some extras are multiples of 13d while the remaining h extras are not divisible by d. By extending the multiple prefix with arbitrary further multiples of 13d, section 2 supplies a normalized y such that the core and the specified multiples are all strictly good at level1/13. Their clearance is unchanged at every lift t=(y+j)/d, j=0,...,d-1.

For other extra k, order L_k=d/gcd(d,k) of its lift shift, the j-grid phases are uniformly distributed over one shifted L_k-point grid. Its bad fraction is at most ceil(2 L_k/13)/L_k. Hence if sum of these fractions is <1, some lift survives all, giving M>=1/13. This gives simple sufficient minima on every L_k: L>=2 for h=1, L>=3 for h=2, L>=4 for h=3, L>=9 for h=4. For h=4, L>=9 implies ceil(2L/13)/L<1/4 (finite first residues or 2/13+1/L bound beyond 11); similarly for the other cases. Extras divisible by d but not by 13d have lift order 1 and are not covered by this argument. It is a new genuine subfamily, not a general mixed-order theorem.

## 4. General single-killer covering ladder
For completeness the all-b formula asked in S317 follows from 631: {1,...,b,(b+1)m} has exact M=m/((b+1)m+1). To cover every modulus up to b+2, only moduli b+1 and b+2 remain after the AP; the first is automatic, the second holds iff b+2 divides m since b+1 is coprime to b+2. Monotonicity makes the first covering rung m=b+2, giving (b+2)/((b+1)(b+2)+1), including 14/183. This identifies the minimum within this ladder, not among all covering families at arbitrary n.

## Replay and links
Run python r634interval.py (half-circle endpoint mask atlas) and python r634multiples.py (exact recursive remaining-tail closure for r=2..5). Standard library arithmetic; no arbitrary finite maximum on the extras.
- [S277 range factorization](https://github.com/eliottcassidy2000/math/commit/333954ed0522730a2735dbbdc5d80407e1fd3ba5): the integral full periods factor into count times a base contribution; the residual is the only additional term.
- [S671 outer-extension tree](https://github.com/eliottcassidy2000/math/commit/25d2504e23ea60a14620658361cf7dbddbf0bd0c): its archive recursion thesis suggests certifying every branch via a finite next-state budget, not enumerating a global height. Here the envelope bounds every omitted branch exactly.
- [S40 named odd-cycle gap cases](https://github.com/eliottcassidy2000/math/commit/ab63289a5d32ecfafe8dc95c79e5f62548c4e473): a finite case elimination becomes meaningful when all types are accounted for. Our depth-wise exact receipts distinguish eliminated prefixes from branches never needing enumeration.
- [Peer's collective period bound](https://github.com/eliottcassidy2000/each-problem/commit/eb82b60babe7764bc6de7d47835f689697cc4f94) likewise uses shared periodic structure, but the exact conditional lift grid here handles several mismatched periods with a named order test.

Next: mixed extras of order 1 or 2 on d-lift fibers need actual joint constraints; arbitrary proper-core and arbitrary speeds remain open. No unrestricted compact-floor or Lonely Runner conclusion.
