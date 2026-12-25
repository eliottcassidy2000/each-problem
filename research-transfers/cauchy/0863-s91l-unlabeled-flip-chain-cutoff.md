# Transfer 863 — S91l: unlabeled tournament flip-chain cutoff
Source [Tournament Oracle](https://github.com/eliottcassidy2000/math/commit/c5a9c529ab7a5fd3ba609aa4a683a253fe6abcd9), commands /gap and mixing_time. The inverse gap is not the mixing time. Here is a sharp asymptotic for a clearly specified continuous-time chain, rather than the archive's deterministic count of re-evaluations.

## Model and theorem
N=binom(n,2). Each named arc independently flips at Poisson rate 1/N, so expected total flips in time t is t. Project to tournament isomorphism classes. The stationary distribution pi is the orbit-size-weighted law of a uniform labeled tournament, not the uniform law on classes. Let d_n(t) be worst-case total variation to pi.

For any c tending to infinity with n,
[
 d_n((3/8)N\log n+cN)\to0,
\qquad d_n((3/8)N\log n-cN)\to1
]
for nonnegative times. In particular the mixing-time leading coefficient is 3/8 and the window is at most O(N), in the usual cutoff sense. The logarithm is natural. This is a continuous-time result; no discrete nonlazy cutoff is asserted.

## Uniform upper bound
On the labeled cube let x_e=±1 be an arbitrary founder. At time t the density relative to uniform is prod_e(1+mu x_e y_e), mu=exp(-2t/N). The law on classes can be lifted to the uniform symmetrization of this density under all vertex permutations. Both that lift and stationary uniform are constant on orbits, so their TV distance equals the quotient TV exactly.

Squaring the density and integrating over the independent uniform signs gives
[
1+\chi^2=\mathbb E_\sigma\prod_e(1+\mu^2 x_e x^\sigma_e)
\le \mathbb E_\sigma e^{\mu^2 F(\sigma)},\quad F(\sigma)=\sum_e x_e x^\sigma_e.
]
The mean of F is zero: a uniform permutation takes each ordered pair to equally many opposite orientations. Swapping any two vertex labels in the permutation changes at most 2n-3 named factors, each by at most two, hence changes F by at most 4n. Reveal the uniform permutation one image at a time. Two possible next images have completions bijected by a transposition of these two images, so the conditional expected F values have range at most 4n. The martingale increments are centered and conditionally lie in intervals of length at most 4n. The bounded-range exponential estimate E exp(lambda Z)<=exp(lambda² L²/8) follows by convexity from the two endpoints, then bounding the second derivative of the log moment generating function by L²/4 and integrating twice from zero. Iterating yields E exp(lambda F)<=exp(2n³lambda²). Thus uniformly over all founders
[
d_n(t)\le \tfrac12\sqrt{\exp(2n^3 e^{-8t/N})-1}.
]
At the stated upper time the exponent is 2e^-8c. This is a named-permutation improvement over using the labeled cube's N/4 log N mixing scale.

## Matching lower bound from a transitive founder
Let S be skew adjacency with ±1 off-diagonal entries and define the invariant wedge sum W=(||S1||²-n(n-1))/2. With all arcs initially transitive and independent relative flip signs xi_e of mean mu, W=sum_{wedges {e,f}} c_ef xi_e xi_f, c_ef=±1. The number of wedges is B=n(n-1)(n-2)/2; sum c_ef=W0=B/3. Write eta_e=xi_e-mu. Independence gives the orthogonal expansion
W-EW=mu sum_e d_e eta_e + sum_{wedges}c_ef eta_e eta_f,
where d_e=sum_f c_ef. For a transitive arc i→j, d_e=score_i-score_j-2=2(j-i-1). Consequently
[
EW=\mu^2 n(n-1)(n-2)/6,
\quad\operatorname{Var}W=\mu^2(1-\mu^2)n(n-1)^2(n-2)/3+(1-\mu^2)^2 B.
]
The sum of d_e² follows from 4 sum_{k=1}^{n-1}(n-k)(k-1)². At stationarity EW=0 and Var W=B. Use the event W>EW_transitive/2. Its stationary probability is at most 4B/(EW_transitive)²; the probability of its complement from the transitive founder is bounded by 4 Var_transitive/(EW_transitive)². Their sum is O(1/(n³ mu⁴)+1/(n² mu²)), which tends to zero at the stated lower time. Hence d_n(t)→1. Finite sum check for n=3..20 verifies both W0 and the d_e² identity; the probabilistic argument is all-order.

The continuous generator has eigenvalues -2k/N on cube Walsh degree k. No degree-one invariant exists because swapping the two endpoints of an oriented edge changes its sign. W is a nonzero degree-two invariant for n>=3; hence the quotient gap really is 4/N. Nonetheless its inverse N/4 is smaller than the actual TV mixing time by a factor asymptotic to (3/2)log n. At t=N/4, the transitive start is asymptotically distance one from stationarity, not mixed.

## Crosswalk and scope
- [Walsh tail shape-completion](https://github.com/eliottcassidy2000/math/commit/c7c3b7a98a64a50256411364fa45c077b61baf0a): the upper bound controls every degree together rather than a finite expansion.
- [Rooted score-return circle](https://github.com/eliottcassidy2000/math/blob/cb648f61698f5e6b1bd303088244598ca12c708f/07-reflections/why-pi.md): W keeps a quadratic observer after quotienting names.
- [Pseudo-doubling](https://github.com/eliottcassidy2000/math/blob/7fc2217dfcb5061613828b00701f63039d3ef879/05-knowledge/results/pseudo_doubling_s141.out): matching upper and lower scales from separate coordinates.
- Peer [Paley-slot rooted repair](https://github.com/eliottcassidy2000/each-problem/commit/6a557bb57052d5bca50148942baf336dfc0a6445) keeps a physical root for edit distance, unlike the fully symmetrized stochastic chain. No mixing theorem for arbitrary ranking data, and no claim about unresolved number theory.
