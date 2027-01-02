# Exact eventual 1/L error law for equally shifted dense-cover observers

Source [S86c bounded shifted-grid census](https://github.com/eliottcassidy2000/each-problem/commit/441a06ba786697e0a4408717bc3488ec2ebbf768), and [S86b marked gap law](https://github.com/eliottcassidy2000/each-problem/commit/1671261ddd0030e6ba33b0531c98ea078548aa3f). This gives a theorem for every fixed finite integer speed bank, independent of its diameter except for a finite periodic coefficient.

Let E be a fixed set of k distinct integer speeds; the phase cloud is {e t mod 1:e in E}, time t mod 1. Let q>=2. Denote by D the event that every gap has length <=1/q, and D_L the event that all L grids with origins j/(qL), 0<=j<L, have every one of their q bins occupied (half-open convention). Work outside the finite boundary points when integrating. D is contained in D_L.

Scale the circle by q. If (a,b) is an actual consecutive gap with excess h=b-a-1>0, an empty bin occurs in one of the L shifted grids exactly when the interval (a,b-1] contains a point of (1/L)Z. Thus D_L iff every positive excess gap satisfies
    floor(L(b-1)) - floor(L a) = 0.
This includes the original anchored shift; it is not averaging across shifts. In particular if D_L holds, all gaps have length strictly below 1/q+1/(qL) or equal at a boundary convention (an interval of length 1/L always has a lattice point).

## Uniform bound

Let Delta be the set of DISTINCT positive differences between speeds in E. If t belongs to D_L minus D, some consecutive gap has length in (1/q,1/q+1/(qL)]. Its oriented endpoints differ by an element of +/-Delta. Each phase difference {d t} with nonzero integer d is Lebesgue-uniform on [0,1). Taking a union bound over the two signs for each DISTINCT d gives
    measure(D_L minus D) <= min(1,2 |Delta|/(qL)).
This can be much smaller than the bound from all ordered vertex pairs. For consecutive E of size k, |Delta|=k-1, so the error is at most 2(k-1)/(qL). For any fixed measurable safe event G, the contamination measure G intersect (D_L minus D) is at most the same bound. The exact shifted observer hierarchy along divisibility is inherited.

## Eventual exact law with periodic coefficient

For every fixed E,q, there exist a positive integer M and computable rational nonnegative coefficients c_0,...,c_(M-1) and finite L_0 such that for ALL integers L>=L_0,
    measure(D_L minus D) = c_(L mod M)/L.
This also holds for contamination G intersect (D_L minus D) whenever G is a finite union of intervals with rational endpoints, for example the literal safe event for any fixed bank of integer runner speeds.

Proof. Partition the time circle at all collisions of phases and all times that an oriented pair separation equals 1/q (including wrap). These are rational times with denominators dividing qd for some d in Delta. On every resulting open cell, the order of distinct phase labels is fixed, and every consecutive gap has affine lift with slope nonzero integer (unscaled), and constant sign of excess. The maximum gap of the cloud is continuous even through collisions (coincident sites simply yield a zero gap). Consequently for sufficiently large L all times in D_L outside D lie in one-sided neighborhoods of boundary points of D. Indeed on a compact set away from D the continuous maximum gap is strictly above 1/q. More concretely, in each nondense cell choose one positive excess gap; if the cell abuts a dense boundary then its excess must vanish at that endpoint and its outward slope has magnitude >=1. This gives distance at most 1/(qL) from that endpoint for D_L, whereas cells not abutting D have a positive minimum gap-excess maximum and are excluded at large L. Isolated points of D are handled on both sides. Choose L_0 high enough that all these neighborhoods are disjoint and the only possibly offending gaps in each are those with limiting length exactly 1/q and outward positive slope on that side. Such L_0 is effective using the rational cell endpoints and affine inequalities; a cell entirely contained in D contributes no error.

At one such endpoint t_0 and chosen side sign e=+/-1, write t=t_0+e u/L, 0<u<1/q. In scaled coordinates each limiting active gap (a_i,b_i) has a_i(t_0)=b_i(t_0)-1. Its two scaled-by-L interval endpoints are
    L a_i(t_0)+ e q e_i u,    L a_i(t_0)+ e q e_j u
where e_i,e_j are the literal endpoint speeds on that side. Subtract the common integer part of L a_i(t_0) to test whether the interval contains an integer. Thus the entire joint no-hit event in u is a finite intersection of elementary linear floor tests depending on L only through the fractional parts {L a_i(t_0)}. Every a_i(t_0) is rational. Taking M=q*lcm(Delta) suffices to fix all these fractional parts by L mod M (indeed lcm(Delta) already suffices after scaling by q). The measure in u is a rational length, computable by sorting the finitely many affine crossings with integers; summing over sides and multiplying by 1/L proves the claim. For G with rational interval endpoints increase L_0 to prevent any new G boundary inside these neighborhoods, other than t_0 itself; keep only the included sides. This gives the same periodic exact law. QED.

No global maximizer assertion follows: the coefficient depends on the actual marked speed bank and time-side incidences. The result shows the extra shifted-grid error is a finite arithmetic boundary register, not an uncontrolled measurable approximation.

Three archive lenses: [winding resultants](https://github.com/eliottcassidy2000/math/commit/c9647b290e026bd03afc2dfeffc7337276f3d98b) keep the actual lifted endpoints; [finite rational-time bank](https://github.com/eliottcassidy2000/math/commit/6d91ee00282b2881fcf5d48d2cd6b17f0238487c) separates exact rational breakpoints from approximation; [dyadic carry](https://github.com/eliottcassidy2000/math/commit/22f96ed9468f62d23a6b63cb086a7891836ea55d) motivates a uniform error tariff depending on named differences. See [marked-read atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/2026-12-12-shannon-marked-reads-and-common-witnesses.md).
