# Pricing exceptional 111 starts: bivariate discrepancy bound and its saturation

The [fixed-horizon Collatz entropy crossing](https://github.com/eliottcassidy2000/each-problem/commit/ec074ea5af92b3f4d181187f253536c33c545f19) has an independent appearance in the factor-language discrepancy obstruction. Let a=log_2 3 and p*=.6090897679238... be the unique solution in (1/2,1) of H_2(p*)=a p*. We show that an overlapping-111-frequency constraint saturates precisely at delta*=p*^3≈.2259664234 within the following bivariate method.

For an actual nonrepeating shortcut orbit let H_j count odd steps up to time j, theta=1/a, and let W_N be the span (maximum minus minimum) of discrepancies H_j−theta j over 0<=j<=N. Let delta be the limsup of overlapping 111 starts divided by N. We use no coast grammar or eventual parity cap.

## Physical distinct-factor step

The exact affine telescope gives x_j<=3^W_N(x_0+N+1) for all j<=N: every prefix multiplier is at most 3^W_N, and each individual odd-step additive contribution propagated to time j is at most 3^W_N (equivalently bound it by the maximum multiplier over every suffix). Choose l=ceil(log_2(x_0+N+1)+a W_N)+1. If W_N/log N is unbounded along a subsequence the desired bound is trivial there; otherwise l=O(log N). Since an l-bit parity word fixes the seed modulo 2^l and every seed in the first N steps is below 2^l, distinct orbit states give distinct length-l factors. Nonrepetition is crucial. Every such factor has h>=theta l−W_N >= (log_2 N)/a and z=l−h<=(1−1/a)log_2 N+aW_N+O(1).

Averaging overlapping 111 starts over all l-factors, for every fixed eta>delta a positive constant fraction of these distinct factors have no more than eta l occurrences, since each occurrence contributes to at most l windows. Their count is Omega(N). A run of r ones contributes max(0,r−2) to this resource. A factor with z zeros is uniquely (z+1) possibly empty one-runs separated by zeros.

## Bivariate run count

For u>0, 0<t<1, ut<1 put

    F(u,t) = 1+u+u² + t u³/(1−tu).

The coefficient in F(u,t)^(z+1) records both the total h of ones and the excess e of 111 starts. Thus the number of factors with specified h and e<=eta l is at most F^(z+1)u^(-h)t^(-eta l). If uF>=1, substitute the preceding lower bound on h; summing over h costs only O(log N). Write b=log_2F, c=log_2u, d=log_2(1/t). Comparing with Omega(N) distinct factors and then taking eta down to delta gives

    liminf W_N/log_2N >=
    [1−(1−1/a)b+c/a−delta d] / [a(b+delta d)]

for every admissible tilt (when positive). Setting u=1 recovers the univariate exceptional-run bound. For illustrative choices, delta=.01 with u=1.04,t=.052 gives approximately .13864; delta=.05 with 1.06,.20 gives .08951; delta=.20 with .70,.81 gives .02437. These exceed the unrestricted factor bound at the indicated frequencies (and modestly improve fixed u=1). No hypothesis says that actual divergent trajectories have such frequencies.

## Exact saturation at p*³

Rewrite the coefficient as

    (a+log_2u+delta log_2t) / (a² B) − (a−1)/a²,
    B=log_2F−delta log_2t.

At t=1 (limit of allowed t), F=1/(1−u). The unrestricted maximum is at u=p*: the geometric run law P(r)=(1−p*) p*^r has mean m=p*/(1−p*) and entropy H(P)=a m by H_2(p*)=a p*. Equivalently log_2 F(p*,1)=m(a+log_2p*). Jensen applied to the probability law P gives

    log_2F(u,t) >= log_2F(p*,1)+m(log_2u−log_2p*)+e log_2t,

where e=E_P[(r−2)+]=p*³/(1−p*). Therefore

    B >= m(a+log_2u+delta log_2t) + (e−delta(1+m))log_2t.

For delta>=p*³, the last term is nonnegative (log t<=0). Hence no admissible tilt beats the unrestricted coefficient

    (1/m−(a−1))/a² = (1/p*−a)/a² = .02262309677215... .

The limiting choice u=p*, t↑1 attains it for all such delta. For delta<p*³, the derivative in log t of the ratio at u=p*,t=1 is negative: the sign is that of delta(1+m)−e. Moving t slightly below one strictly improves the unrestricted answer. Hence this is an exact saturation threshold, not a numerical approximate cutoff.

At delta=0 the optimal limit u=1,t↓0 has F=3 and returns (2−a)/a²=.165214954312... . For this endpoint Jensen under the uniform run law on {0,1,2} gives log_2(1+u+u²)>=a+log_2u, so no bivariate tilt beats it.

For an interior stationary optimum write Q=(a+log_2u+delta log_2t)/B. Under the tilted run law proportional to u^r t^((r−2)+), differentiation yields Q E[r]=1 and E[(r−2)+]=delta(1+E[r]). The first plus the definition of Q yields entropy H(tilted law)=a E[r]. These equations express the common entropy pivot directly: maximum entropy per retained run resource, not a coincidence of decimal constants.

This entire statement is a necessary logarithmic span on nonrepeating positive-integer orbits. The saturation is optimality within this specific factor-count method, not optimal discrepancy for actual Collatz orbits and not a convergence proof.
