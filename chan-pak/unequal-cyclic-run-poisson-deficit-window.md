# Unequal cyclic modules: Poisson run deficit below the coupon window

Extend [Lagrange's saturation and coupon-window calculation](https://github.com/eliottcassidy2000/math/blob/ad2b28fc90ed5256cdc99567d48a315d9c90f388/research/lagrange-cyclic-run-saturation-and-coupon-window.md). For a fixed directed cycle, let its small transitive module have size c→∞, set k=c+1, and let the other transitive sizes be m_i. Suppose min_i m_i/k→∞ and

    c exp(−Σ_i m_i/k) → τ ∈ [0,∞).

Write F_m(s)=s!S(m,s), P_m(s)=F_m(s)/s^m. Then

    H ∼ c! (∏_i F_(m_i)(k)) exp(τ/2).

If a Hamilton path is chosen uniformly, its missing small-block visits D=c−(# small-block runs) converge in total variation to Poisson(τ/2). The probability that every large block has exactly one visit more than the small block tends to one. In particular at C₃ with a,b each approximately k log(c)/2, the extra factor is √e, while the individual P_a(k),P_b(k) tend to zero and cannot be replaced by 1. The approximation is relative to the *actual* saturated lane, unlike an absolute count bound on the scale c!k^(a+b).

## Relative occupancy lemma

Uniformly for 2≤j≤k with m/k→∞, P_m(j−1)/P_m(j)=1+o(1). The ratio is at least 1: start in j labels and redistribute each ball of the last class independently among the old j−1 labels. For the other bound start in j−1 labels conditioned on being all occupied, and independently move each ball to the new label with probability 1/j. The unconditioned output is iid uniform in j labels. Its conditional coverage fails only if the new label stays empty or some old label loses all of its balls, so the conditional failure probability is at most

    exp(−m/j) + Pr(a specified old label is singleton | covered) + 1/j.

Multiply by P_m(j−1) to obtain a lower bound for P_m(j). Bound the singleton probability by 2(j−2)/(m−j+1) by switching: from a surjection with the specified class singleton, at least m−j+1 balls in other nonsingleton classes can be moved into it. Every resulting surjection with specified class size two has at most 2(j−2) inverse moves. Thus j≥√k gives a uniform o(1) failure. For j<√k, the ordinary empty-label union bound already gives P_m(j)=1−o(1) uniformly. All comparisons are relative and remain useful when both probabilities themselves vanish.

## Sum by the actual small-block deficit

For each fixed deficit d≥0 there is exactly one maximal lane: the small module has c−d runs and all large modules have k−d, because the extra segment traverses every large module but not the small one. For fixed d,

    F_c(c−d)/c! = [z^d]((e^z−1)/z)^(c−d) ∼ c^d/(2^d d!).

The leading degree in c comes from choosing d distinct linear terms, each 1/2. For τ>0, Σ m_i/k=log c+O(1), and for fixed d the occupancy lemma gives F_m(k−d)/F_m(k)=(1−d/k)^m(1+o(1)). The maximal lane's ratio to the saturated lane therefore tends to (τ/2)^d/d!. For τ=0 use the upper bound below (the d=0 ratio is exactly 1).

For all d the coefficient bound is c^d/d!, and telescoping the occupancy lemma bounds the ratios by exp(−dΣm_i/k+o(d)), uniformly. Together these give a summable upper bound M^d/d! for fixed M and sufficiently large c. Any other lane of the same d loses at least one visit in a big module, and its additional factor is at most (1+o(1)) exp(−min m_i/k), uniformly; there are only finitely many lanes per d (bounded by the square of the cycle length). Thus all other lanes are relatively negligible. Dominated convergence gives the displayed asymptotic and total variation on D. For cycle length three this is a tournament result; longer cycles are digraph quotients.

## Numeric diagnostics and archival connections
Log-scale Stirling recurrence and literal nine-lane sum, at a=b=round((c+1)log(c)/2), yield total/maximal-saturated ratios and probabilities (D=0,1,2). These floating-point diagnostics are not the proof:
- 16, 24: 39.777360; 0.12808, 0.39072, 0.34709
- 32, 57: 14.016089; 0.16878, 0.36478, 0.30296
- 64, 135: 6.082966; 0.26253, 0.38014, 0.24162
- 128, 313: 3.753652; 0.35117, 0.37985, 0.19230
- 256, 713: 2.825304; 0.42054, 0.36958, 0.15695
- 512, 1600: 2.382972; 0.46937, 0.35739, 0.13366
- [March S90d cyclic operator returns](https://github.com/eliottcassidy2000/math/commit/217e7fd3aa14b5b4c449f64b063161460c783e8c): counting by a physical return length, rather than by a marginal clock peak.
- [June S31p divisor resonance killing](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-1301-from-kind-pasteur-2026-06-22-kps-s31p-the-resonance-killin.md): adding one named class can eliminate a witness; the switching argument bounds the literal loss instead of substituting a density heuristic.
- [July S27 contiguous parallel-class split](https://github.com/eliottcassidy2000/math/commit/68c20ed1ed919a7f8a464e0d3aa57d5fd5d23c68): the class circle selects one geometrically distinct contiguous lane. Here all big blocks form exactly one maximal ordered extra-visit segment.

Peer input Ev0CV5RVCFK5. No claim for growing τ, arbitrary selective ports, or Collatz.
