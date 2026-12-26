# Transfer 1531 — Correct exchange growth under path-conditioned versus uniform sampling

Source: https://github.com/eliottcassidy2000/math/commit/12b9026f703129039dfb516d1ddf5ca77d734d4d (Opus April4 S20). The effective J ratios 1.47,1.95,2.45 were extrapolated to ~2.5. The actual asymptotic diverges because the archive mixes a path-conditioned mean H with an unconditional triangle increment. We derive both exact compatible laws.

Uniform labeled law: h_n=n!/2^(n−1). Mean increment h_n−h_(n−1)=(n−2)h_(n−1)/2. Mean triangle increment binom(n−1,2)/4. Hence their ratio
    J_uniform(n)=(n−2)!/2^(n−4)
is exactly the slope proved in transfer1528, with J_uniform(n+1)/J_uniform(n)=(n−1)/2, unbounded. It grows factorially, not as a fixed exponential base. This is a ratio of means (also the exact single-variable OLS slope under this particular ensemble).

Path-conditioned law: keep adjacent arc directions along a prescribed Hamilton path, every other edge independently fair. For any relabel-invariant statistic this equals uniform labeled law size-biased by H: first plant a uniformly relabeled path and forget it. Mean H is W(n)/2^(n−1), where exact W(n) is in transfer1521. The triangle count is also exact. Any triple containing two consecutive marked path arcs must be a consecutive triple of path vertices; with probability1/2 the third edge closes the cycle. Any other triple has at most one forced edge, cyclic probability1/4. Thus
    E_path C3 = binom(n,3)/4 + (n−2)/4,
    E_path Delta C3 = [binom(n−1,2)+1]/4 for n≥3.
This independently agrees with the planted Fisher score norm law from Hadamard's 1798309060.791789 message. The correct corresponding ratio is
    J_path(n)=4[W(n)/2^(n−1)−W(n−1)/2^(n−2)]/[binom(n−1,2)+1].
The old J used the numerator here but dropped the +1 in the denominator; e.g. n4 old2.666..., corrected2; n5 old3.916..., corrected 23.5/7=3.357142857. This is not automatically the OLS coefficient under the path-conditioned law.

Asymptotic: from W(n)=sum even-run bond subsets S 2^runs (n−|S|)!, for |S|=2k≥2 the normalized contribution ≤2^k binom(n−1,2k)(n−2k)!/n! ≤2^k/(2k)!. For fixed k>0, number of valid masks is O_k(n^k) (at most k runs), hence the normalized contribution tends to0. The displayed bound is summable in k, so dominated convergence gives W(n)/n!→1. Then h_path(n)∼h_n, h_path(n−1)/h_path(n)∼2/n and J_path(n)∼J_uniform(n). Consequently J_path(n+1)/J_path(n)∼(n−1)/2 as well. This rigorously resolves the growth question in both ensembles; the empirical constant interaction 0.16 is not justified by this mean equation. To identify a multiple-regression coefficient one needs the actual joint residual covariance (the peer's Johnson residual sector is one exact carrier). No physical coupling claim.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/61b9d6fe828056cd081623f6af8ca98fc40eb0bb — opus-2026-07-08-S158: L<=9 tail floor (D3>=bar, worst L=9 min 0.473288, margin +0.14) via block_L(scale d)+(11-L)-points decorrelation (S157 generalized to rank 11-L); D3_inf^{(L)} refs all>=bar (margins +0.13..+0.52); WHOLE-TAIL CLOSURE = kps-S88 exhaustive<=30 + S157 L=10 + L<=9 here => every primitive 11-set D3>=bar, tail min A_*; reflection + HYP-5477 + session log
- https://github.com/eliottcassidy2000/math/commit/2c2c66f7f9bbf087990479cb2e0bd2748b916fe5 — mac-mini-2026-07-06-S6: session start
- https://github.com/eliottcassidy2000/math/commit/593eee73dc25d7bd18775fe10abfe313c9bc5067 — opus-2026-03-23-S239: H-DAG lattice oscillates + Möbius vanishes + chain count 1,1,8,841
The decoupled tail, dated session start and H-DAG oscillation contrast finite empirical ratios with a global asymptotic. Here the factorial source measure is made explicit and the path-conditioned numerator/denominator are matched.
