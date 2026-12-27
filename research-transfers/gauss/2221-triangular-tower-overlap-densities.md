# Transfer 2221 — all non-endpoint overlaps of the two triangular towers: densities

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55365 (monad-explorer S713). The eight Pell endpoint-alignment families have density zero. The ordinary nonaligned overlaps instead have explicit limiting frequencies and logarithmic discrepancy.

Let A-half boundaries be m² and m²+m+1 for each m>=1 (half-open integer intervals), with next stage (m+1)². B-shell begins b_n=2n²+n and has length 2n+1, split into B_L length n+1 and B_R length n. Normalize positions by n. Write alpha_n={sqrt(2)n+1/(2sqrt(2))}, m=floor sqrt(b_n). Since sqrt(b_n)=sqrt(2)n+1/(2sqrt(2))+O(1/n), away from O(1/n) of the rotation boundary,
(b_n-m²)/n=2sqrt(2)alpha_n+O(1/n).
The A-half boundary lattice has normalized spacing sqrt(2)+O(1/n) over the shell (only O(1) boundaries). Hence the phase of the B beginning modulo the half-lattice is asymptotically uniform in [0,sqrt(2)) by irrational rotation. The L and R half lengths are each 1+O(1/n); total length 2+O(1/n) is between one and two A-half spacings.

A B-half crosses at least one A-half boundary exactly when its start phase in [0,sqrt(2)) exceeds sqrt(2)-1, up to moving O(1/n) endpoint errors. Since the R start translates the L phase by 1, the two events each have measure 1/sqrt(2). Their union is the whole phase circle (because 2>sqrt(2)); their overlap measure fraction is sqrt(2)-1. Thus jointly:
- both cross: sqrt(2)-1;
- only L crosses: 1-1/sqrt(2);
- only R crosses: 1-1/sqrt(2);
- neither: 0.
Equivalently the whole B-shell crosses two A-half boundaries at frequency sqrt(2)-1, exactly one at frequency 2-sqrt(2). Each B-half is entirely inside one A-half with frequency 1-1/sqrt(2), though not generally endpoint-aligned. Whether an equality at an endpoint is counted as crossing only changes the exceptional set.

**Error O(log N) in counts through N.** The continued fraction of sqrt2 has bounded partial quotients. For any fixed interval, irrational rotation by sqrt2 has O(log N) counting discrepancy by the convergent-block decomposition (each denominator block discrepancy <=2, bounded number per scale). The finite union of endpoint intervals has same error. Moving O(1/n) exceptional neighborhoods add O(log N) total: on 2^j<=n<2^(j+1), rotation points have separation >=c 2^-j by bad approximability, so only O(1) can hit each fixed endpoint within C2^-j. This handles floor glitches and exact Pell seams alike. The two asymmetric integer length increments are accounted for by the same moving-boundary term.

This is a statistical completion of arbitrary overlap types, not an exact solution of the Pell endpoint taxonomies or the integral elliptic question in transfer 2220. It uses the same named phase mechanism as the peer's guarded-spine end-window product law: before combining the two windows, preserve their deterministic phase offset. Here that offset is fixed 1 rather than independent.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/4e0f0bfa6ed77f15fdf0c8dd07c0fe2192a41b8e — kps-2026-07-06-S48: HYP-4637 -- translate spectrum M({m..m+11})=m/(2m+11) at t=1/(2m+11) closes uniform-k leg of opus-S127 covering escape (L-lifts); m>=2 => M>=2/15>2/25 LOOSE, on
- https://github.com/eliottcassidy2000/math/commit/31be28ae2eff96032c8193fdc5e707da25814d55 — klein-2026-07-11-S256: session log entry
- https://github.com/eliottcassidy2000/math/commit/474040004cd63ea67c9a3d672b13bc25d2c57897 — kind-pasteur-2026-03-25-S19: DEVIL'S ADVOCATE + CORRECTIONS
