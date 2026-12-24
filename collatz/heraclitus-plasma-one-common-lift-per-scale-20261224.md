# Plasma one-orbit lift criterion: one common observation per scale suffices for every fixed start

Read actual [late_parities.tex L521–780](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p02_two_starts/late_parities.tex#L521-L780), including the erfc slope-tie conclusion, control of the intercept at a tie, exceptional large valuations, one-orbit lift test, and the beginning of the polynomial inverse theorem's Taylor/derivative read. The source's orbit test has a full finite sample of 4h=4·2^j lifts at each j. We derive a universal sparse-observation reformulation, conditional on that source theorem; no finite decision rule, proof of its premises, or Collatz convergence is asserted.

## 1. Random common lift bank

For h=2^j define a mismatch bit
    Z_j(x,u)=1[e_(h+j+1)(2^h u+x) ≠ e_(h+j+1)(2^h u+1)], 0≤u<4h.
Let p_j(x) be its full finite mean. The source proposition lifts_parity_criterion proves p_j(x)=O_x(j^(-1/2)) for visitors, p_j(x)→1/2 for misses. For the same fixed x it separates the two eventual full mean bands, not uniformity over x.

Choose only one U_j independently and uniformly on [0,4h) at each j, using the SAME random sequence U_j for every positive integer x. For fixed x, Z_j(x,U_j) are independent bounded bits across j, not across x. Hoeffding gives
    P(|Σ_(j≤J)(Z_j(x,U_j)−p_j(x))|≥t)≤2 exp(−2t²/J).
Thus almost surely for every fixed positive x simultaneously, the normalized empirical mismatch count tends to 0 for a visitor and 1/2 for a miss. For instance with t=sqrt(2J log(2J)) the exceptional probabilities for one fixed x are summable; countable intersection gives the simultaneous statement. The same inequality and union bound give a quantitative simultaneous error certificate for the first X starts, at any J, with no independence between starts required:
    P(max_(x≤X)|Σ(Z_j−p_j)|≥t)≤2X exp(−2t²/J).
There is no asserted uniform rate of convergence of the original p_j across these starts.

## 2. A deterministic computable universal bank

A completely specified (very slow) common sequence also exists, not relying on a random oracle. Split scales into blocks j=L,...,2L−1 for dyadic L=2^r. Put b_L=ceil sqrt(2L(r+1)). For each block choose the lexicographically first vector of integers u_j in their allowed ranges satisfying, for every x≤L and every block prefix L≤j≤2L−1,
    |Σ_(i=L)^j (Z_i(x,u_i)−p_i(x))|≤b_L.
This is a finite computable condition: the p_i are exact rational finite sums and b_L is an integer. It has a solution because for a random independently chosen block, each of the at most L² bad events has probability at most 2 exp(−2b_L²/L). Their union bound is <1 (for all L≥1), using b_L²≥2L(r+1). The block choices are made independently as mathematical searches, so concatenate the canonical choices. For any fixed x, only finitely many early L<x are uncontrolled. Summing complete dyadic blocks and the partial last block gives
    Σ_(j≤J) Z_j(x,u_j) = Σ_(j≤J)p_j(x) + O_x(sqrt(J log(2J))).
This establishes an equivalent form of Collatz under the cited source: **for every positive x, the fixed one-lift mismatch word has asymptotic density zero**. For visitors the deterministic bound on the empirical fraction is O_x(sqrt(log(2J)/J)); for misses it tends to 1/2 with no asserted effective convergence rate. Even the condition liminf empirical density <1/4 is equivalent to visiting. The same sequence works for all x; no x-specific adaptive choice, selection of a lucky late parity, or joint-row independence is required.

This is solely a tiny *observation budget* reformulation, not an efficient algorithm for finding u_j: computing the full p_j in the block-selection search may cost as much or more than the original test. Nor does a single observed mismatch bit at a particular scale certify either outcome. No finite stopping rule follows from the source's asymptotics.

The source also notes high-valuation alias phenomena and the Taylor derivative condition for polynomial inputs. The above construction deliberately samples only the literal valid lift range, rather than assuming an arbitrary odd multiplier or fixed affine shift has the same asymptotics.

## Archive connections
- [Phase parity preserves TV but not affinity](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/05-knowledge/results/harmonic_collatz_phase_parity_tv_not_affinity_20261210.md): a compressed observer preserves a specified test, not its entire likelihood. We only preserve the limiting binary visitor/miss separation.
- [Small-wall dyadic phase profile](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/research/erdos-collatz-small-wall-leading-dyadic-escape-profile.md): a genuine phase-dependent scalar surrogate need not control a fixed orbit. This uses the source's actual finite orbit-lift tests before sampling.
- [Source-floor shadows](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/05-knowledge/results/collatz_refinement_floor_shadows_20261005.md): a fixed-source positive floor yields a finite descent certificate, unlike the present asymptotic one-bit reading. Do not identify the two.
- The [conductor-relative covariance proof](https://github.com/eliottcassidy2000/each-problem/commit/ab2493c98b8aa0fe76e7ba9a0ffa1e995ccdcef3) and Lagrange/Ramanujan's multirow Gaussian laws retain row dependence; this simpler union-bound construction never assumes the simultaneous observations at one j are independent.