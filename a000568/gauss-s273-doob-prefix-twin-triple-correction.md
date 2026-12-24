# S273: the terminal class-uniform growth tilt reads twin pairs before cyclic triple modules

Status: exact first-cycle contribution and rigorous fixed-prefix asymptotic, plus 1,100 conditional-orbit checks. No new unrestricted A000568 recurrence or global spectrum proof.

Inherited [S273 Doob growth law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session273_tournament_foundations_20261111/orbits/PROOF.md). Fair labeled tournaments on N sites have law P_N; ordinary-class-uniform then uniformly relabeled law Q_N has density |Aut|/(1+delta_N), delta_N=E_P|Aut|−1. Prefix t on n sites has h_n^N(t)=E_P[|Aut(T_N)| | T_n=t]. The new result compresses the first nonidentity permutation band to two actual module registers.

Let τ₂(t) be the number of two-site modules (each outsider sees both sites equally, irrespective of the inner directed edge); let τ₃(t) be the number of directed cyclic three-site modules. Set p=2^(−2N+4). Then the contribution to h_n^N of all permutations with exactly one 3-cycle is EXACTLY
    2p [ C(N−n,3)+n C(N−n,2)
          +(N−n)2^(n−2) τ₂(t)+2^(2n−4) τ₃(t) ].
This is valid even for a growing prefix n≤N, with impossible terms zero. It is a statement about the band, not a uniform growing-prefix remainder estimate.

Proof: A particular 3-cycle imposes equality on its three directed comparisons to each external site, and cyclic orientation on the three internal arcs. Thus on all N named sites its probability of being an automorphism is p. Under a fixed prefix, group its known pair observations by actual pair orbits. If the support meets the prefix in zero or one site, no known pairs repeat an orbit, so its conditional probability remains p. The numbers of such supports are C(N−n,3) and n C(N−n,2). If two sites are in the prefix, their comparisons to every other prefix site must agree. This is exactly τ₂ (no restriction on their mutual arc, which is one of the three aligned internal arcs). Each of the n−2 external prefix sites places two known arcs in one orbit, increasing the conditional probability by a factor 2 relative to unconditioned; hence p 2^(n−2). There are N−n choices for the third site. If all three are in the prefix, cyclic orientation plus equal external incidences are necessary and sufficient. The fully known internal triangle gives factor 4, and n−3 external prefix sites give factor 4 each, hence p 2^(2n−4). There are two opposite 3-cycle generators per support, with the same event. Summing proves the formula. Each support counts two actual elements (this is an expectation of group order, not a union-event correction as in S270).

## Sharper fixed-prefix local-limit rate
For fixed n, with N→∞, put
    A(t)=2^(n−2)τ₂(t)−C(n,2),
    B(t)=2^(2n−4)τ₃(t)−C(n,3).
The actual prefix density obeys
    d(Q_N|_[n])/dP_n(t) −1
       = 2p [(N−n) A(t)+B(t)] + O_n(N^6 2^(−4N)).
Consequently for fixed n≥3
    TV(Q_N|_[n], P_n) ~ N 2^(−2N+4) E_Pn |A|.
This gains two powers of N over the generic whole-history delta_N scale Θ(N³2^(−2N)). At n=3, A=+1 on transitive triples, −3 on cycles, so the leading constant is 3/2. Thus the finite-horizon class-uniform prefix has a detectable but extremely small systematic twin bias.

Proof: τ₂ expectation is C(n,2)2^(−n+2) and τ₃ expectation is C(n,3)2^(−2n+4) from independent arcs. Subtract the unconditioned single-cycle contribution using Vandermonde's count over the four prefix intersections. The remaining Burnside band is nonnegative before subtraction. For fixed n, conditioning amplifies its unconditioned expectation by at most 2^C(n,2). In the source's [S271 envelope](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session271_predictive_tournaments_20261111/forecast/PROOF.md), any nonidentity odd-cycle permutation other than a single3 moves at least5 sites. The m=5 band consists of one5 cycle, with loss4N−12, and the m=6 band consists of two3 cycles, with loss4N−14. Their aggregate is O(N^6 2^(−4N)). For m≥7 the inherited convex envelope gives O(N max{N^7 2^[−7(2N−8)/3],N^N 2^[−N(N−1)/3]})=o(N^6 2^(−4N)). This bounds the centered remainder uniformly over the finite fixed prefix set. Division by 1+delta_N changes the leading expression by O_n(N^4 2^(−4N)), absorbed. Integrating absolute value gives stated TV, since A is nonzero with positive probability when n≥3 (transitive boards and a triangle followed by a transitive chain have different twin counts). At n≤2 the prefix is exactly fair by symmetry.

## Finite control
For N=6, all 1,100 named prefixes of order 0 through5, enumerate each possible 3-cycle support and test supplied orientations propagated around its signed pair orbits. Sum the exact probability multiplier 2^(number fixed prefix arcs−number touched pair orbits) and compare with the closed twin/triple expression. No disagreements. The fixed-prefix asymptotic is analytic, not a regression on these cases.

## Random archive lenses
- [S129 primitive block grades](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S129.md): a finite state retains exact marked incidence profiles before collapsing them to a clock. The two module grades are the leading physical completion register.
- [S187 gate response clocks](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S187.md): respond to named active components rather than an aggregate spectrum; the prefix correction sees pair equality constraints that scalar |Aut(t)| alone cannot supply.
- [S280 ancestry and paid width](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S280.md): distinguishing a hidden itinerary is different from reaching it; here the fixed horizon determines the weight of hidden future sites.
- Peer [Hardy's S3 pin-coordinate strata](https://github.com/eliottcassidy2000/each-problem/commit/a1632b51f616b4fe56308c5b65ddef3271be9d2e) distinguishes structural mask invariance from real automorphisms. Conditioning on that constrained coordinate set changes the pair equalities' probability; the present fair-prefix formula does not claim invariance under such conditioning. This answers why named orbit constraints matter before applying a tilt.

Next: derive analogous exact conditional second bands for 5-cycles and two 3-cycles crossing the prefix boundary, and determine growing-prefix ranges where the first band remains quantitatively informative. No horizon-free exact sampler or all-target Chan–Pak construction is claimed.
