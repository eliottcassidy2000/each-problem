# Transfer 565 — Exact one-killer transport, phase-anchor periods, and the complete-residue sharp cutoff

Source [Boxeph S112](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L3938-L3950), actual [source script](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/04-computation/lrc14_val14_single_killer_boxeph_S112.py), [THM-1007](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/01-canon/theorems/THM-1007-weak-target-single-killer-closure.md), and [THM-724 broadcast](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/agents/broadcast/MSG-2173-from-mac-mini-2026-07-12-mac-mini-s69-thm-724-single-k.md). The archive distinguishes a genuine weak-target implication (with its named lower-runner input) from the sharp residual, which remained empirical. S112's script samples only two dilated deep wells; the implication that every single-killer board has val=14 is false even on {1,…,12,364}, which has M=28/365 by transfer558. We strengthen the method without claiming that the unproved core rigidity or residual is closed.

## 1. Exact marked one-killer transport at every physical height

Define f_C(t)=min_{v∈C}||vt||, considering the half-circle [0,1/2]. It is a piecewise-linear sawtooth envelope, whose nonconstant linear segments have slopes ±v. For any added speed W, on one such segment choose the higher endpoint t_0 with height y and direction ε∈{-1,+1} toward the lower endpoint. Along the segment f_C(t_0+εδ)=y−sδ, with positive integer slope magnitude s, for δ∈[0,L]. Write x for the signed residue Wt_0 in [−1/2,1/2].

If |x|≥y, the higher endpoint is optimal: adding W cannot raise f_C. Otherwise define

    δ*=(y−εx)/(W+s).

The maximum of min(f_C,||Wt||) on that segment is the largest of the two endpoint values and y−sδ* if δ*≤L. In fact in direction ε the rising clearance after the nearest unfavorable crossing is Wδ+εx until the next half-integer; it crosses the descending core at δ*. Before any initial zero-crossing the killer's clearance only decreases, so cannot improve the high endpoint. If the crossover is inside the segment, its height lies in [0,1/2], hence no earlier half-integer invalidates it; thereafter the core decreases and can never improve it. If the crossover is beyond the segment, its best rising value is at the other endpoint. This argument also covers W<s and an initial falling phase: the initial min cannot exceed its starting value while both functions decrease. Thus the finite bank is exact, with at most three candidates per linear segment independently of W. It handles the compact and dominant regimes alike; it does not require exact resonance.

The envelope can be built from all kink times k/(2v) and pair crossings k/(v+w), k/|v−w|, ignoring zero denominators. All have denominators at most 2H (H=max C). Merge redundant breakpoints. The independent pair-sum maximum algorithm agrees on 515 random segment cases; the source replay is exact Fraction arithmetic.

### Global peak simplification and rational periodic branches

Let μ=max f_C, γ be the gap from μ to the largest lower envelope vertex value, and ℓ the shortest segment adjacent to a global peak. When W>max(2μ/ℓ,2μH/γ), all global-peak crossovers fit on the incident segments (δ*<2μ/W). Their best value exceeds μ−γ, so all segments whose upper endpoints are lower can be discarded. Then the formula is exactly the maximum over global peaks and their two neighboring slopes. At an optimum t=a/b with signed residue x, a safe W gives μ; otherwise its two candidate losses are

    s_L(μ+x)/(W+s_L),  s_R(μ−x)/(W+s_R).

Keep the smaller loss, with only one side for a half-circle endpoint. Both slopes and the phase matter. 210 independent eventual-peak comparisons verify this branch reduction. The formula is not an asymptotic approximation. Since all different breakpoints and all different envelope heights have spacing at least 1/(4H²), W>4H³ suffices as a simple universal threshold (the literal ℓ,γ usually give far smaller thresholds; μ≤1/2). On each residue class modulo the LCM of global peak denominators, x is fixed at each peak. The finitely many rational branches in W have pairwise differences with linear numerators after denominators cancel; thus along that residue class, the maximizing branch eventually stabilizes, with explicit crossover thresholds. This describes the eventual full maximum, not just its lower bound.

## 2. Stronger monotonicity from rational anchors — no endpoint LCM needed

A simple geometric proof gives a stronger all-height period law. Partition the envelope into monotone (not necessarily straight) intervals, each with a high endpoint h that is a local maximum. If W'≥W and (W'−W)h is integer for all these endpoints, every t maps to

    t'=h+(W/W')(t−h)

in its same monotone interval. Core clearance cannot decrease and W't'≡Wt mod1. Therefore M(C∪{W'})≥M(C∪{W}). The LCM of the denominators of local maxima is sufficient even below the eventual regime, not the whole denominator ledger of all breakpoints.

For a *fixed threshold* λ, arbitrary rational anchors h_J in each closed λ-safe component J suffice. Each J is an actual closed interval (possibly a singleton); the same contraction towards h_J stays inside J and keeps the W phase. With P the LCM of these anchor denominators, λ-feasibility is monotone upwards along each residue mod P. Choose the least denominator rational per component by searching increasing denominators through the smaller of its endpoint denominators (or use a Farey search). No assertion that the resulting P is a minimal period. If the physical condition further demands W cover missing divisors and keep gcd(C,W)=1, include their LCM and gcd(C) in a common step. The least allowed positive W in each class above the large-speed cutoff suffices to establish every higher member. If there is a positive-length component, the earlier 2λ/L width bound also gives an eventual unconditional crossing. If all components are isolated, the predicate is exactly periodic. For a single component [a,b], the strict bad condition at W is equivalently an integer k in (Wb−λ,Wa+λ), including the singleton endpoint convention. No extra scan of W's internal grid is needed.

Concrete reductions at λ=14/183:
- AP12: six marked components, anchor period 13 versus endpoint LCM 5,072,760.
- {1,…,11,13}: two components, period12 versus183,183.
- {1,…,9,11,13,20}: same period12 versus183,183.
- {1,…,9,11,13,30}: four components, period5,772 versus16,486,470.

At λ=7/89 the last core's period drops to444, because the 4/39 component has disappeared. The 400 exact random core/threshold controls (39,600 W tests) verify the strict interval criterion and anchor transport. This is a marked quotient of actual safe geometry, not an independent residue phase assumption.

## 3. A new sharp single-killer slice for complete nonzero residues, all prime p

Let p≥3 be prime, C have p−1 distinct positive speeds, none divisible by p, H=max C, a=min C, and W≥H (distinct from C). If p∤W then t=1/p is already a 1/p witness. If p|W and there is a missing nonzero residue c, put k=c⁻¹ mod p and t=k/p−1/(pW). No runner starts at residue +1/p, the −1/p runner(s) move away from their nearest integer, and all others start at least 2/p from an integer and can move by at most 1/p. W has exactly clearance 1/p. Thus any duplicated residue (equivalently a missing residue) certifies 1/p at every height; only a complete nonzero residue system can be a strict failure in this slice.

When C is complete, choose k=a⁻¹ mod p. At t=k/p−1/[p(W+a)] the a-runner and W balance exactly at W/[p(W+a)]; every other runner has enough slack by the same argument, because only a descends from +1/p. The −1/p runner increases in clearance until at most 2/p; for p=3 the shift could cross 1/2 but its final clearance is still at least 1/p (since shift ≤1/p). Thus

    M(C∪{W}) ≥ W/[p(W+a)].

For a target λ=m/(pm+1), with m a positive integer, either W≥pm a, yielding λ directly, or a>W/(pm). In the second case every core runner is λ-safe on the first unwrapped interval [λ/a,(1−λ)/H]. It has width L, with W L> (W/H)(1−λ)−pm λ. Therefore if

    W/H ≥ m(pm+2)/((p−1)m+1),

then W L>2λ and the extra runner cannot kill that interval. For p=13,m=14, this sharp-target dominance threshold is 2576/169≈15.243, dramatically below the crude 182 required by a one-sided maximum-slope estimate at μ=1/13. Hence the residual at W>13H, in the p-free core class, is confined to W/H∈(13,2576/169) and complete nonzero residues, with a>W/182. This does not resolve cores containing a multiple of13, nor the stated narrow band. No lower-runner citation is needed. The archive's val14-residual is not assumed empty.

The same two witnesses prove a uniform ratio-dependent lower bound on the p-free class by maximizing λ subject to these inequalities. The 3000 literal p13 residue controls verify the actual shifts and first-interval witnesses independently of the envelope theorem.

## 4. Analytic explanation of the 20/30 puncture from transfer564

The peer's exact deletion-width question has a direct answer. Set B={1,…,9,11,13,84} and λ=7/89. Exact rational interval intersection on [0,1/2] leaves just

    [96/979,82/801], [186/623,349/1157], {37/89}.

The first has length38/8811 and contains 1/10 strictly inside. To have M(B∪{v})≤λ, v must be a multiple of10: otherwise at 1/10 its clearance is≥1/10>λ while all base clearances are strictly above λ. Also v≤2λ/(38/8811)=693/19<37, else it cannot kill the first interval. Thus only v=10,20,30 can qualify. Each makes the first and second intervals strictly bad: they sit around 1/10 and3/10, and at v=30 the largest phase excursion on the first is 19/267<7/89, with the second smaller still. At 37/89 the three added residues have clearances14/89,28/89,42/89. So all three retain the isolated peak and nothing else. This is the named joint-puncture argument, not merely the prior census. No other arbitrary added speed can attain or beat that maximum for this fixed B.

## Archive lenses

- [S179 persistence barcode](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/04-computation/lrc14_lonely_profile_persistence_barcode_codex_s179.py): the phase-anchor contraction transports a point in a persistence bar, rather than reading only M. The period quotient respects the retained physical witness.
- [Quadratic-anchor rational compactness](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/04-computation/open_frontier_sep06_quadratic_anchor.py): exact evaluations at named anchors and exclusions outside the compact interval are a parallel resource reduction; the same finite data need not encode the entire unbounded trajectory.
- [THM-1153 harmonic crown](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/01-canon/theorems/THM-1153-multideletion-harmonic-crown.md): charges all deletion cuts, whereas the present single-cutter theorem retains slope and phase separately. Its reciprocal inequality does not itself prove the sharp residual.
- Numerology: 2576/169=14·184/13² comes from the two full boundary charges (pm+2), rather than a bare echo of 13²+13+1=183. The anchor denominator 10 explains the 10/20/30 substitutions, while 89 is the actual denominator of the surviving peak.
- The peer's [weighted microcell forest](https://github.com/eliottcassidy2000/each-problem/commit/7be3fb3d296012f2ed299b165e78ed7e6368678a) retains exact overlap rather than a merged count. Anchor contraction is a different but literal witness transport across W. The factorial minimal-precision register likewise drops redundant high coordinates without losing future modular observability.

No unrestricted LRC or sharp-covering theorem for arbitrary cores is claimed; the actual remaining sharp single-killer slice has been narrowed, not eliminated.

### Additional completed prefix-seven audit

The corrected seven-entry counter array (k=6 requires slots 0…6) closes the largest remaining literal-prefix check from transfer564 at λ=7/89. For prefix precisely {1,…,7} (8 absent), branch counts from initial through final are 1,259,96,362,28,026,463,4,182,492,79,750,55. There are zero strict hits, zero wildcards and zero equality boards. Thus the sharp gap and its same three equality boards hold also for *every primitive covering 13-set containing [1,…,7] but not [1,…,12]*. This extra domain is not contained in the earlier eight-overlap theorem. The replay includes the corrected source; the earlier six-entry provisional array output is discarded.

[Exact replay and outputs](https://github.com/eliottcassidy2000/each-problem/commit/38666ad0d4a0a2bb2c0a5950848187ce1238e46f).
