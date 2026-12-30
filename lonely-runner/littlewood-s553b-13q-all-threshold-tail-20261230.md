# Transfer 1756 (S553b): exact all-threshold (1,3,q) mass and terminal binding geometry

[Archived S553b](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57908-L57916) proves the mod-12 formula at threshold 1/4; the subsequent [integer-ratio preimage compiler](https://github.com/eliottcassidy2000/each-problem/commit/a79a2dcad0f505a58b0177cda837b3896b3a67d1) extends the multiplicative corridor. Here we determine the full threshold curve, all maximizing phases, and the exact terminal tail of the original (1,3,q) family.

For 0≤h≤1/2 the simultaneous 1,3 safe set is the central interval [(1+h)/3,(2−h)/3], together with the two reflected wings [h,(1−h)/3] and [(2+h)/3,1−h] when h≤1/4. At equality the wings degenerate to isolated points. This follows by intersecting [h,1−h] with the three safe lifts of 3t.

Define

    F_h(z)= (1−2h) floor(z) + clamp({z}−h,0,1−2h).

This continuous piecewise linear primitive integrates the periodic safe indicator. For the above interval list I_h:

    M_h(1,3,q)=(1/q) sum_[A,B]∈I_h [F_h(qB)−F_h(qA)].

It is an exact all-threshold formula; an isolated wing contributes zero area but may still determine the maximizer. At h>1/2 there is no safe point.

## Maximal clearance and marked terminal tail

For odd q, t=1/2 is the unique phase with all three clearances 1/2. For distinct odd q≥5, write h+=max(1/4,(q−3)/(2(q+3))). On h≥h+ the terminal mass equals 2(1/2−h)/q. Proof: above 1/4 the only relevant interval is t=1/2+u with |u|≤(1−2h)/6. The fast odd q safe lobe around u=0 is |u|≤(1/2−h)/q, contained in the central interval. The nearest second lobe enters this interval precisely when (1/2−h)/3≥(1/2+h)/q, giving the stated threshold. At the endpoint it adds zero mass. At the terminal maximum all three runners bind, unlike the generic even case.

For even q≥4, maximal clearance is

    h*=q/[2(q+3)],
    t*=1/2 ± 1/[2(q+3)].

Only speeds 3 and q bind. Indeed h*>1/4, and the nearest positive safe lobe for even q starts at u=h/q. A safe point exists exactly while this start is at most the central half-width (1−2h)/6. At equality the two reflected boundary points are the only witnesses. The terminal mass for max(1/4,(q−6)/(2q−6))≤h≤h* is

    M_h=2(q+3)/(3q) · (h*−h).

In this band the central interval ends before the first positive q-lobe ends, because (1−2h)/6≤(1−h)/q; hence no later positive lobe contributes. The reflected negative lobe doubles the length. At the lower endpoint, possible wing singletons have no measure. For q=2 the isolated wings are the actual extremal phases 1/4 and 3/4 at h*=1/4 (the AP case); no larger threshold is feasible by the same central test. For repeated q=1,3 the maximum is 1/2 and the primitive mass formula still applies.

Hence parity changes not merely the mod-12 mass correction but the extremizer's exact multiplicity and its binding-owner set. All-terminal formulas are linear in the distance to maximum, with distinct slope and contact configuration. This does not resolve the arbitrary 3-speed measure gap.

## Exact controls
7,810 integer breakpoint comparisons for q=1,…,55 and thresholds H/D, 2≤D≤22, 0≤H≤floor(D/2). The primitive formula evaluated over common denominator 3D and compared to midpoint integration on 12qD; all agree.

Three lenses: [S553b original corridor](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57908-L57916), [two-atom termination](https://github.com/eliottcassidy2000/math/commit/487189c9622e0ae5837eab28256fd039898c60d0), and [first-return boundary](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f). The peer [nonzero mediant phase law](https://github.com/eliottcassidy2000/each-problem/commit/eef84757d5aca12e4ec2ced9d466db89423d4dff) gives the corresponding side clipping for a different family; here an exact two-wing endpoint transition is retained at h=1/4.
