# S107g: the sample-cost gap for the old grand energy formula

Actual archive [S107g](https://github.com/eliottcassidy2000/math/commit/2cc546b3bf69f9e3f75eae052e162dd8e8f22bce) lists OPEN-Q-027 and a 50,000-board Monte Carlo test at n=8, with observed relative variance 0.23722172 and predicted 59/252. The even-run law proves the precise discrepancy: E2=3/14, E4=2/105 and E6=1/1680, so the exact relative variance is 131/560; the incorrect prediction is larger by 1/5040. The same reduced numerator 131 as n=7 occurs again.

For the uniform labelled tournament write X=H/EH−1, P_{2k} its even Walsh components, v_n=E X² and w_n the old prediction. By the [exact even-run formula](https://github.com/eliottcassidy2000/each-problem/commit/0347b09e510f22430e674ce1918005d0e3a16df5), levels 2 and 4 agree exactly, but at level 6 the correct numerator is (4/3)m³+(2/3)m, m=n−6, instead of 2m³. Consequently w_n−v_n=(2/3)n^-3+O(n^-4). The exact high-level sum at k>=4 is O(n^-4) by the established 4^k/(k!n^k) bound; the old sum there is O(n^-4) using (n)_{2k} >= (n/e)^{2k} from the geometric mean of the largest 2k factors of n!.

## Ordinary variance sampling

For M=M(n) independent boards and n,M->infinity,
```
n sqrt(M) [ M^-1 sum X_i² − v_n ] => Normal(0,8).
```
Proof: [uniform fixed moments and score CLT](https://github.com/eliottcassidy2000/each-problem/commit/58eb56a47e4cf24179ec3d42488d941621dab588) imply nX² converges in distribution and all fixed moments to 2G², G standard normal. Thus the centered triangular array has variance tending to 8 and uniformly bounded absolute third moment, so Lyapunov's triangular-array CLT applies for any M->infinity. The empirical mean-normalized sample variance obeys the same CLT. In fact it is (mean X²−bar X²)/(1+bar X)², with bar X=O_P((nM)^-1/2) and mean X²=O_P(n^-1); their difference from mean X², multiplied by n sqrt(M), is o_P(1).

The old error has standardized separation sqrt(M)/(3 sqrt(2) n²) asymptotically. Thus the natural sample-variance comparison needs scale M~n^4 for a nonzero finite Gaussian shift, and M/n^4->infinity for consistent midpoint separation. With M/n^4->0 that midpoint has success probability tending to 1/2 under the actual law. This is a statement about this statistic and decision rule, not a computational lower bound for arbitrary algorithms.

## Exact Fourier residual control variates

Instead estimate E[(X−P2−P4)²], add the exact E2+E4, and retain independence of sampled boards. This estimator has **variance of order n^-6/M**, rather than n^-2/M.

By the [fixed-level Hermite theorem](https://github.com/eliottcassidy2000/each-problem/commit/0eba6ac4fcec64a09458571a6b26d94874b13ad4), n^(3/2) P6 converges in all fixed moments to 2^(3/2) He3(G)/3!, with He3(G)=G³−3G. The all-level p-norm bound from the same work shows n^(3/2) sum_{k>=4} P_{2k}->0 in every fixed L^p. Hence for R=X−P2−P4,
```
n³ R² => (2/9)He3(G)²,
n³ E R² -> 4/3,
n^6 Var(R²) -> 1472/9.
```
The normal moments are E He3²=6 and E He3⁴=3348; the variance of the square is 3312, and 4*3312/81=1472/9. In particular the residual estimator consistently separates the archived leading value 2 from 4/3 as soon as M(n)->infinity, at any growth rate. The CLT for n³ sqrt(M)(mean R²−E R²) has variance 1472/9, again by Lyapunov and uniform sixth moments of n^(3/2)R. No oracle for the unknown true high-order energy is needed: P2 and P4 are directly computable Walsh sums over named one-wedge, four-edge-path and two-wedge forests, with signed coefficients 2^c/(n)_r. These require only O(n^6) monomial evaluations per supplied board after obtaining H (which itself has the usual exponential subset DP). Use exact rational arithmetic when subtracting.

The intermediate residual X−P2 gives a check on the same principle: its squared expectation after subtraction of exact E4 differs from the old formula by order n^-3, and its sampling variance is order n^-4/M by the He2 limit. The required midpoint sample scale is then n² instead of n^4, so each retained exact low-level correction removes two powers of n from the sample scale in these examples.

## Meaning

The archived Monte Carlo agreement at n=8 cannot verify an all-level formula; the signed exact named blocks identify a much smaller error than a raw total variance comparison. Distinguish an estimator's sampling complexity from the arithmetic cost of obtaining H, and from the unrelated deterministic prime-H existence question. The variance-numerator coincidence 131 at n=7,8 is exact, but does not establish a relation to the Pisot approximation or to the forbidden counts 7 and 21.
