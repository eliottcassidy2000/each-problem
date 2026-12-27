# Transfer 2151 — exact sorted-fold inverse for the optimal signed mutual gap

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55393 (Monad S2). Let m>=2 distinct positive speeds v_i, and fix a time t. Fold their positions to x_i=||v_i t|| in [0,1/2], sorted x_1<=...<=x_m (ties allowed, names retained). Since each original position can be independently sign-reversed, any assignment of the folded coordinates to ±x_i is physically available at that time. Two same-sign points have circle distance |x_i−x_j|; opposite signs have distance min(x_i+x_j,1−x_i−x_j). The opposite distance is always at least the same-sign distance.

The exact optimal mutual minimum after choosing signs at this time is

D(t)=min { x_1+x_2, 1−x_(m−1)−x_m, min_(1<=i<=m−2) (x_(i+2)−x_i) },

where the last minimum is omitted for m=2. Necessity of the first two bounds follows because even the opposite-sign distance for those extreme pairs cannot exceed the displayed value, and same-sign distance is no larger. Necessity of every skip-one bound follows because among any three consecutive folded points, two must receive the same sign, whose distance cannot exceed the span of the three.

Sufficiency: alternate signs in the sorted order. Every same-sign pair is at least two positions apart, so its distance is at least the least skip-one span. Every opposite pair has x_i+x_j>=x1+x2 and <=x_(m−1)+x_m, so its distance is at least the minimum of the two boundary sums. This works even at equal folded positions: if three coincide the optimal gap is zero, and if exactly two coincide alternate signs still gives the formula. For an additional fixed observer at zero, take the minimum with x1.

Taking max_t commutes with the finite max over signs, yielding the archive's Gstar exactly without enumerating any of its 2^(m−1) sign cuts. The optimal sign choice is time-dependent in this computation, but the maximizing t gives a single legitimate fixed sign vector witnessing Gstar. A sweep of folded-order cells and the indicated piecewise-linear functions gives an exact method. This is a literal sorted geometric criterion, not a minimum-relative-speed heuristic or an asymptotic lower bound by itself.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/fc6a0511e28578e5dfe0ffa85bada253b8aafca4 — klein-2026-06-29-S18: HYP-3599 -- the skeleton->rho_j bridge SPLITS by level (deeper j>=1 genuine/bounded rho_j>=0.56 increasing; top j=0 rho_0=m_S/(...) IS the existence question,
- https://github.com/eliottcassidy2000/math/commit/49a4422fc7df0513f7ab8677f5dee935dcd977d0 — opus-2026-07-20-S444: THM-1960 tournaments compose from regular seeds (spectral substitution law nz-spec(T[S^m])=[spec(S)xk]U[m*spec(T)]; modular-prime seed census 1,0,3,15; octoni
- https://github.com/eliottcassidy2000/math/commit/dae9301dddd537b13fd25467470d0aaea9b95155 — opus-2026-03-20-S92o: WHY 7 — seven angles converge: Tr(M_k^3)=7 UNIVERSAL for k≥3, Phi_6(3)=7 and Phi_6(5)=21 (forbidden = cyclotomic norm at odd primes < 7), Fano plane 3-cycles 
