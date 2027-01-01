# The exact six-dual envelope for four moments of seven-sector coverage

Actual source mac-mini S7-angleA, THM-537, pinned c9d5330a8941904c73cd122f3a57b621bee6eb58. The explicit fixed (1,2,4,5)-root majorant of THM-534 is valid for every cluster, but the source's unqualified identification of the OPTIMAL four-moment LP U4(E) with that fixed functional is false. Its bounded AP cross-validation remains correct.

## Six exact candidates
Let h_i=P(N=i) for empty-sector count N in {0,...,6}; let U4 be the maximal possible h_0 among distributions matching the first four binomial moments. By finite LP duality U4 is the minimum expectation of a polynomial g of degree <=4 with g(0)>=1 and g(i)>=0 for i=1,...,6. Normalize g(0)=1: scaling down any g(0)>1 preserves feasibility and weakly improves objective. The resulting four-dimensional polyhedron is pointed because a polynomial of degree<=4 vanishing at 0,...,6 is zero. The objective is bounded below and a feasible vertex optimum exists (standard finite LP). At a vertex four different lattice constraints must be active; these are four different positive roots. A normalized polynomial with four positive roots has positive leading coefficient and changes sign between the first two and last two; neither interval can contain an integer. Hence each pair is consecutive. Conversely every such root choice gives a feasible vertex. All six are
(1,2,3,4), (1,2,4,5), (1,2,5,6), (2,3,4,5), (2,3,5,6), (3,4,5,6).
Thus exactly
U4 = min_{1<=a, a+2<=b<=5} E[(N-a)(N-a-1)(N-b)(N-b-1)/(a(a+1)b(b+1))].
This is independent of physical realizability. Each polynomial is a valid uniform upper bound; the minimum is the adaptive exact bound. Strong duality identifies U4 with the minimizing dual, not one fixed feasible polynomial.

## Physical witness
E={0,1,8,11,29,35,39,40}. Exact occupancy histogram on [0,1] with common denominator D=24384360:
h_i numerator = (526639,5665587,10839133,6172981,853078,239855,87087).
Replay: choose D=lcm(7e:e in E nonzero), sweep exactly the integer positions jD/(7e) for j=1,...,7e-1, maintaining sector occupancy and summing successive lengths in the empty-count register. The six candidate values in order above are
400643/8128120,
12310241/243843600,
439057/5541900,
8385869/121921800,
81207703/1097296200,
47066653/365765400.
All are compared by integer products. The first is uniquely minimal; the fixed AP dual (second) is strictly larger.

For an independent primal certificate the following distribution on 0..4, with masses at 5 and 6 zero, matches every original polynomial moment through degree4:
(400643/8128120, 297028/3048045, 2859433/4064060, 290951/24384360, 1679329/12192180).
It is obtained by taking the original expectation of the five degree-4 Lagrange cardinal polynomials at nodes0..4. Every mass is nonnegative, their sum is1, and their expectations match those of every polynomial of degree<=4 by interpolation. This attains the first dual value exactly.

The original AP certificate is thus not refuted AS AN UPPER BOUND or as a bounded maximizer. The original all-cluster optimal-identification claim is corrected to a six-piece lower envelope. The witness lies far below cap_8; it does not refute AP maximality or prove unrestricted LRC. In an additional exhaustive integer-breakpoint geometry sweep (floating accumulation of lengths), all 170544 anchored 8-point shapes with max<=22 selected the old dual; this illustrative bounded check does not claim exact minimality of the new witness.
