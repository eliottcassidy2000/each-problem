# C010 — unmarked half-deck transport is an exact Riemann-hypothesis interface

Source: owner-supplied conversation, lines 4501–5000 (chunk 10), read in full. In addition to the A5/Petersen spectral split and the AGL1(5) pair-field Euler-factor identity, these lines ask to remove the designated origin from the archived Möbius tournament edit energy. We use the [archived ordinary strong-height construction](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/riemann_tournament_edit_fractal_20261130/README.md) and its analytic argument, but remove both the quadratic all-pairs bank and the physical matching labels. This is a new equivalent target, not an independent proof of RH.

## Exact sparse, unmarked criterion

Let f(0)=0, f(n)=M(n) for n>=1, N=2^k, h=N/2. Let A and B be the two empirical multisets of f(j), respectively j in [0,h) and [h,N). For p>=1 define
```
D_p(k) = min_pi sum_{i=0}^{h-1} |f(i)-f(h+pi(i))|^p
d_p(k) = (D_p(k)/h)^(1/p).
```
The minimum is over bijections of the equal-sized halves. For scalar real f, sorted-to-sorted pairing is optimal: replacing crossed pairs by uncrossed pairs cannot increase the sum for the convex cost |x-y|^p. This is precisely the one-dimensional p-Wasserstein distance of the normalized empirical measures. It requires neither the original time labels nor the choice of origin inside either half; a global additive shift changes no read. The archived designated tournament distance on the interval between a matched pair is exactly the absolute difference used here: build the same equal-length (+/-) cell tapes on that interval. Monotonicity of their strong Hamilton heights proves the distance, not any global minimum over arbitrary arcs.

**Theorem.** For every fixed p>=1, RH is equivalent to d_p(k)=O_epsilon(N^(1/2+epsilon)) for every epsilon>0. Thus p=1 suffices: the total of optimally matched absolute interval differences is O_epsilon(N^(3/2+epsilon)). Only N/2 interval reads per scale, not binom(N,2), and their names can be forgotten after computing the two empirical decks. In fact any matching at every scale gives an equivalent growth condition, even if chosen adaptively after seeing the heights.

Proof: set r_p(k)=(N^-1 sum_{j<N}|f(j)|^p)^(1/p). For every pairing, take the length-N vector consisting of the old half repeated, with the second copy in the chosen permutation order. Its normalized Lp norm is r_p(k-1). The difference vector has zero first half and the chosen matching differences on the second half. Minkowski gives
```
r_p(k) <= r_p(k-1)+2^(-1/p)d_p(k).
```
This holds for the minimizing pairing as well. Iteration starts at r_p(0)=0. A geometric series therefore gives r_p(k)=O(N^alpha) whenever d_p(k)=O(N^alpha), alpha>0. Conversely any pair bank has d_p(k)<=2^(1+1/p) r_p(k), by Minkowski. For r_1<=r_p, this yields sum_{j<N}|M(j)|=O(N^(3/2+epsilon)). On successive dyadic intervals the absolute Mellin contribution of M(floor x)x^(-s-1) is then O(N^(1/2+epsilon-Re(s))). Hence s times the integral converges locally uniformly and is holomorphic for Re(s)>1/2. It is 1/zeta(s) for Re(s)>1 by partial summation and continues it; no zero with Re(s)>1/2 exists. The functional equation gives RH. Conversely the classical Littlewood bound under RH gives |M(n)|=O_epsilon(n^(1/2+epsilon)); hence every matching satisfies the stated bound. The same Mellin argument shows any actual zeta zero with real part beta>0 forces limsup log(1+d_p(k))/log N >= beta, using alpha positive in the geometric-series step. No numerical verification is needed for the analytic implication.

A further exact variant compares only the empirical whole-half distributions with an arbitrary coupling, not just literal bijections: a doubly stochastic coupling is a convex combination of permutations (or a minimum-cost integral transportation solution), so its minimum cost is identical. This explicitly distinguishes information lost by projecting a named transport register from information retained by the aggregate norm.

## Physical read and limitations

1. The original root-square energy contains more data than needed. Even the p=1 optimal pairing among half-deck distributions suffices for the analytic criterion. Computing that minimum still reads the decks; this is not an algorithm estimating it without arithmetic information. A single global translation of all f-values is harmless, while independent shifts for each scale can erase real growth.
2. The argument works for a coefficient tape whose Dirichlet series has absolutely convergent initial half-plane, with f its partial sums: any bound d_p=O(N^alpha) yields holomorphic continuation of the series to Re(s)>alpha by the same proof. In particular the local inverse Euler polynomials from the four-dimensional nonconstant root representation of the golden affine quintic can supply signed integer multiplicity cells, not only +/-1. For inverse Artin functions the conclusion concerns the specific reciprocal function; cancellation between different factors is possible and this alone gives no generalized RH theorem.
3. At alpha=0 the cumulative bound is O(k), not uniform. This logarithmic loss is real: f(n)=floor(log2 n)+1 for n>=1 has optimized/ranked half-decks whose difference costs are bounded in Lp for every fixed p (the old half geometrically distributes the number of levels back), but r_p(k) grows with k. The weighted ancestor norm is sharp in needing a positive exponent for a uniform geometric summation.
4. No Mertens or transport cancellation estimate follows merely from the encoding, the golden quadratic field, or the integral Petersen eigenvalues.

## Replay

Python exact exhaustive 7,380 ordered pairs of arrays of lengths 1..4 over {-1,0,1}: sorted cost matched the full permutation minimum, and the difference of L1 masses never exceeded that cost. Original Möbius values generated by a prime sieve through 2^18: 18 dyadic checks gave D_1 <= natural matched cost and root L1 <= twice preceding root L1 + D_1. At N=262144, sorted D_1=2732777, natural D_1=7794889, root L1=10709159, previous root L1=4400541. These are finite checks only.

## Transfer lenses

* [Finite coefficient tape and recursive tournament edit fractal](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/riemann_tournament_edit_fractal_20261130/README.md): literal interval edit budgets.
* [Physical source slice](https://github.com/eliottcassidy2000/math/blob/8d7e425689ea32750a64d6c2aa4737169bc9db28/05-knowledge/hypotheses/HYP-2120-lrc-perspectives-source-slice.md): use a selected slice instead of all pairs.
* [Orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418): quotient weights preserve some observables but not arbitrary marked ones.
* [Tail shape completion](https://github.com/eliottcassidy2000/math/commit/c7c3b7a98a64a50256411364fa45c077b61baf0a): the omitted scale bound is a separate analytic obligation.
* Hadamard/Euler/Kaczynski's recent ternary error-correcting query banks retain named errors. Here a norm inequality survives the optimal forgetting of matching names, which is a different task. Can a few arithmetic windows estimate the Wasserstein read with certified error at the required scale?
