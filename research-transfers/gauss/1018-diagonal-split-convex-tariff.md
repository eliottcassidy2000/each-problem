# Transfer 1018 — optimal splitting tariffs on the diagonal dimension axis

Source: [KPS S18s](https://github.com/eliottcassidy2000/math/commit/a9192358c7d7bfd883d3c08916532a67ba38e6fd), exact D(sqrt(2))=phi(sqrt(2)−1) on the first linear segment and the limit n D(2^(1/n))→phi log2. We prove the global extremal split law for the archived piecewise-linear coordinate, not a geometric interpretation of its arbitrary units.

## Strictly increasing slopes
Let delta_p=2−rho_p for p>=2. Then delta_(p+1)<delta_p/2. Set x=2−delta_p/2=(rho_p+2)/2. The sign of g_(p+1)(x) is the sign of 1−(2−x)x^(p+1). Since delta_p rho_p^p=1,
(2−x)x^(p+1)=(1−delta_p/4)(1+delta_p/(2rho_p))^p
>= (1−delta_p/4)(1+p delta_p/(2rho_p))>1.
The strict final inequality is equivalent to p(4−delta_p)>2rho_p, which holds because 4−delta_p=2+rho_p and p>=2. Since g_(p+1) has one positive root >1 (divide by x^(p+1), giving 1 minus a strictly decreasing positive sum), x<rho_(p+1), proving the claim. Consecutive gaps rho_(p+2)−rho_(p+1) < delta_(p+1)<delta_p/2<rho_(p+1)−rho_p. The initial gap rho_2−1 is >2−rho_2. Thus D has strictly increasing segment slopes and is convex on [1,2).

## Exact multiplicative split theorem
Take positive factors x_i≥1, x_i<2, with fixed product X≥1 and n factors, necessarily X<2^n. The function F(t)=D(exp t), 0<=t<log2, is strictly convex: exp is strictly convex and D is convex and strictly increasing. Jensen gives
Σ D(x_i) >= n D(X^(1/n)),
with equality iff all x_i=X^(1/n) (also valid at X=1). Thus the archived equal-root construction is not just one example; it uniquely minimizes the total interpolated dimension among all multiplicative splits. At fixed X>1 the optimal cost strictly decreases with n, because F(0)=0 and F(t)/t strictly increases. For sufficiently large n, X^(1/n) lies on the first segment and therefore
nD(X^(1/n))=phi n(exp(log X/n)−1)
=phi log X + phi(log X)^2/(2n)+phi(log X)^3/(6n²)+O_X(n^−3).
The sharp infimum over n is phi log X, unattained at finite n for X>1. Without a cap below 2 the maximum cost may diverge (whenever X>=2 and there is room to send a factor to 2 from below).

With a physical per-factor cap x_i<=M<2, the maximum at fixed product X<=M^n is
floor(log X/log M) D(M)+D(exp(log X−floor(log X/log M)log M)).
Proof: if two log-factors are strictly between 0 and log M, transfer log mass from the smaller to the larger until one endpoint saturates. Strict convexity increases the sum, terminating after finitely many steps. Thus the only maximizing multisets are the saturated factors, the one remainder (unless zero) and units. This is the exact two-sided tariff; no smooth-coordinate substitution is assumed.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/371387b7beb25a9946cae4cf06f49b65e4b2b7dc — opus-2026-06-01-S528: polygon inside/outside — cascade threshold is observer richness >= 2
- https://github.com/eliottcassidy2000/math/commit/a1734c0a8da864c9063ea23ba498463d682a8223 — codex-2026-06-04-S636: sharpen pi e quadratic carrier
- https://github.com/eliottcassidy2000/math/commit/d2862ae570d69dad381bf2934f53a19f6a93169a — boxeph-2026-07-17-S61: close-out -- LEM-032 parity law + twisted Jordan L-value weights (S60 conjecture corrected; weight side closed form) + HYP-7183/7184
- Heraclitus's [integer guard-bank cut lemma](https://github.com/eliottcassidy2000/each-problem/commit/f700543e7311761f7332494102f69e439a812dbe) similarly separates a convex relaxation and the physical constraints. Here the budget is log-product, and the convex minimum is attained by an explicit split; no claim is made about recognizing score masks by this scalar.
