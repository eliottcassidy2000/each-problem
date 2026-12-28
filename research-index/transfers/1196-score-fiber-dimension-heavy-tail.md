# Transfer 1196 — a heavy-tailed score-fiber dimension loss

Source [Opus March 22 S202, permutohedron merger](https://github.com/eliottcassidy2000/math/commit/04223af50cca998c5608fabf4973cda7cb2daef4). The permutohedron is the affine image of the orientation cube, but its lattice points are named scores, not sorted sequences or isomorphism classes; its lattice-measure volume is n^(n-2), not an unqualified factor divided by (n-1)!. The [forest and giant-block law](https://github.com/eliottcassidy2000/each-problem/commit/c25e30333790d96413555ef0d648ea622fe36f3b) and [Gauss's exact fiber dimension](https://github.com/eliottcassidy2000/each-problem/commit/ddb7055dd3c788d3321386563da538362616dd59) already cover the basic lattice counts and strata. Here we establish the finite-n moment asymptotics of the fiber dimension loss, which differ from the behavior suggested by its tight giant block.

Fix an integer q>=1 (dilation), choose a named lattice point uniformly from q times the n-vertex permutohedron, and let b_1,...,b_R denote its unique ordered minimal-face blocks. These are the SCC sizes of every realizing tournament at q=1. The real fiber in the edge-share cube has dimension sum_i binom(b_i-1,2), where the singleton and two-site terms are zero. Define D_n to be its loss relative to binom(n-1,2), and C_n=sum_(i<j) b_i b_j. Direct algebra gives

    D_n=C_n+1-R.

**Theorem.** For every fixed positive integer q,
    E D_n/n -> 2/q,
    Var D_n / n^(5/2) -> sqrt(2*pi)/(2q).
Moreover D_n/n converges in distribution to S, the size outside the giant block in the earlier limit theorem. Its mean converges, but its limiting variance is infinite. Thus the actual finite-n variance is of higher than quadratic order even though D_n/n is tight. This samples uniform named scores, not random orientation masks or tournament classes.

## Exact marked sequence identities

Write U(z)=sum_(j>=1) j^(j-2) z^j/j!, A(z)=U(qz)/q, L=exp A, I=1-exp(-A), so L=1/(1-I). The coefficient of L is the score count divided by n!, and I represents one interior face block. Let J_s=(z d/dz)^s I. The generating weights for C_n and C_n² are

    E C_n [z^n]L = [z^n] L³ J_1²,
    E C_n² [z^n]L = [z^n](L³ J_2² + 6 L⁴ J_2 J_1² + 6 L⁵ J_1⁴).

For the first mark, choose two different blocks in their physical order; a selected vertex in each multiplies its count by its size, leaving three free ordered sequences. For the square, two unordered block pairs either coincide, share exactly one block, or are disjoint. The first case chooses two vertices (with repetition) in each block. In the second case, on three ordered blocks choose the shared block in three ways and the order of the pair observations in two. The third case has three pairings and two orders on four ordered blocks. The powers of L insert independent unmarked sequences in all gaps. These are exact identities without assuming block independence conditioned on total size. Also
    E R [z^n]L = [z^n] L² I = [z^n](L²-L),
so E R remains bounded by the forest asymptotics.

## Coefficient proof

Use the critical scale rho=1/(e q), replace z by rho z and put a0=1/(2q), p=exp(-a0), c=1/(q sqrt(2*pi)). By Cayley/Stirling and the earlier subexponential convolution argument, the scaled coefficients of A, L, I are respectively asymptotic to c n^(-5/2), c exp(a0) n^(-5/2), c p n^(-5/2). Also L(1)=exp(a0) and J_1(1)=p/q: z A'(z) at the critical point is 1/q by the rooted tree equation. In this section evaluations at 1 are after rescaling.

Thus J_1 has summable coefficients asymptotic to cp n^(-3/2). Its square has coefficients asymptotic to 2(cp)(p/q) n^(-3/2). Convolving with the faster-decaying L³ multiplies by L(1)³ (split at both ends and bound the middle by a summable tail). Divide by [z^n] L to obtain E C_n~2n/q. Since E R=O(1), this proves the first assertion.

The crucial change at the second moment is J_2, whose coefficients are asymptotic to cp n^(-1/2) and hence are no longer summable. Their self-convolution tends to (cp)^2 pi: split away the two endpoints and apply the Riemann integral integral_0^1 dx/sqrt(x(1-x))=pi, controlling both endpoint strips by O(sqrt(epsilon)) using the uniform n^-1/2 bound. Convolving this bounded convergent sequence with summable L³ multiplies its limit by exp(3a0). Therefore

    [z^n] L³ J_2² -> exp(3a0) (cp)^2 pi = exp(a0) c² pi.

The coefficients of J_1², J_1⁴ decay O(n^-3/2) and are summable; those of L^k decay O(n^-5/2) for fixed k. The coefficients of L⁴ J_2 J_1² tend to zero (indeed O(n^-1/2) by splitting), and those of L⁵ J_1⁴ tend to zero. Hence E C_n² / n^(5/2) -> c pi=sqrt(2*pi)/(2q). Since R<=n and E C_n=O(n), the difference between E C_n² and E D_n² is O(n²); subtracting (E D_n)² likewise changes nothing at scale n^(5/2). The second moment comes precisely from two marked vertices in *each of two distinct blocks*, including macroscopic splits. No independent giant-tail approximation is used in the coefficient proof.

## Distribution and moment cutoff

The prior giant-block theorem gives n-B_max=O_P(1) and the total outside size converges to S with generating function p² L(rho z)^2. On any event of bounded outside size j, C_n=(n-j)j+O(j²), R=O(j+1), proving D_n/n=>S. Applying the same coefficient asymptotic to p² exp(2A(rho z)) gives

    Pr(S=j) ~ 2c j^(-5/2),
    Pr(S>=j) ~ (4c/3) j^(-3/2).

The positive moment cutoff is exactly 3/2, including divergence at equality. The limit's mean 2/q agrees with the proven finite expectation limit. The above second-moment proof is stronger than simply inferring divergence from this limiting tail; weak convergence alone does not compute a finite-n variance scale.

## Numerical coefficient check

Scale all series by rho before expansion. A_1=e^-1/q and A_n/A_(n-1)=e^-1 (n/(n-1))^(n-3) for n>=2. The recurrences nL_n=sum_(j=1)^n j A_j L_(n-j), nI_n=nA_n-sum_(j=1)^n j A_j I_(n-j) allow stable coefficient evaluation. Convolve to evaluate the displayed exact formulas; table lists E D_n/n and E C_n²/n^(5/2), the latter having the same limiting constant.

| q | n=100 | n=500 | n=1000 | limits |
|---|---|---|---|---|
|1|1.95569,1.47652|1.99135,1.36531|1.99569,1.33419|2,1.25331|
|2|.98137,.64986|.99635,.63984|.99818,.63638|1,.62666|
|3|.65501,.41346|.66438,.41704|.66552,.41742|.66667,.41777|

These numerical checks are not substituted for the analytic asymptotics.

## Archive lenses

- [Stationary Smith inspection moment cutoff](https://github.com/eliottcassidy2000/math/commit/e19a6157f6886983ebea8cda60e51743bed7d0ed): exact existence of a limit can coexist with divergent moments. Here we also obtain the finite-size variance constant.
- [Farey AP hole interactions](https://github.com/eliottcassidy2000/math/commit/c1eff0228c0f14e5ed46af8682df740e5246f2cd): named pair-interaction types, not summed marginal counts, support the decisive decomposition. Here two marks on each of two blocks dominate.
- [Weighted Ferrers gap heavy tail](https://github.com/eliottcassidy2000/math/commit/854a30a3a596cf331ab06f1b54adf661ff4d7cc8): two independent geometric ends are already a useful architecture, but a new coefficient analysis is needed to identify the physical finite-size moment. Our limit has power-law block sizes inside its geometric number of small blocks.

Scope: uniform integer lattice points, fixed q, real cubical score fiber dimension. No tournament Hamilton, Collatz or other open conjecture follows.
