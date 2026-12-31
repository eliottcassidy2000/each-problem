# Entropy obstruction for actual balanced seven-adic endpoint trees

2026-12-31. Complements [Lagrange's physical balanced-digit tree](https://github.com/eliottcassidy2000/each-problem/commit/5bb19fba40e6452de86f88550b226f76244fa70b) and [Parmenides's elementary quadratic-clock estimate](https://github.com/eliottcassidy2000/each-problem/commit/ae986b9ca1730e178dc6615af1d41a4310b8acc5). Here use the *classical* Schlickewei Subspace Theorem to sharpen the asymptotic exponent, including the simultaneous odd count. No reliance on Plasma's specialized inverse pressure or T4, no effective threshold.

Let K7={sum_{i>=0}d_i7^i : d_i in {-1,0,1}}, with equal digit product measure mu and the usual 7-adic metric. Its Hausdorff dimension is log_7 3. At marked level h, suppose a positive physical parent y and child x share the limit residue z mod7^h, and T^t(x)=y for a nonempty shortcut word having j odd letters. Neither physical size is bounded. The forward affine identity has a nonnegative integer word carry B_w:
    2^t y = 3^j x+B_w.
Consequently
    (2^t-3^j) z = B_w mod7^h.
The word fixes B_w; a congruence with a nonzero coefficient C has at most 7^v solutions mod7^h, v=min(h,v7(C)). In balanced digit cylinders even at most 3^v solutions: when the lower h-v digits are fixed, only the last v ternary digit choices remain. We will control v uniformly.

## Two-term smooth valuation bound

For every epsilon>0 there is K_epsilon such that for all t>=1, 0<=j<=t,
    7^v7(2^t-3^j) <= K_epsilon max(2^t,3^j)^epsilon.
This is a standard special case of the finite-place [Subspace Theorem](https://doi.org/10.4064/aa-31-4-389-398), or our [two-endpoint rough-height lemma](https://github.com/eliottcassidy2000/math/commit/8f27d86ac1d7189e3c3544794846fcc203f536ef) at x=z=1. For completeness: on the vector (A,B)=(2^t,3^j), use coordinate forms at infinity,2,3 and the independent pair (A−B,B) at 7. The exact product equals |A-B|_7 since A,B are 7-units and all their other prime factors are in {2,3}. Violations of the desired power bound lie in finitely many rational lines. On each line A/B is fixed, and unique factorization makes (t,j) unique; absorb these finitely many exceptions. The difference is never zero for t>=1. Uniformly over t<=Ch for any fixed C, this proves v7(2^t-3^j)=o(h). It is important to bound the SAME word's coefficient, not to assume independent residue labels.

## Joint sparse-word dimension and almost-sure clock

For constants C>0, eta>=0 let E_h be the set of balanced addresses admitting *any* nonempty return word with t<=Ch and j<=eta*h satisfying the marked congruence at level h. This enlarges the physical witness set, because we did not demand positivity or the actual intermediate states.

The number of allowable binary words is at most (floor(Ch)+1) times the cumulative binomial count at length floor(Ch) and odd-count bound floor(eta*h) (append zero symbols for an injection at each fixed length). Its base-2 logarithm is at most
    h F(C,eta)+o(h),   F(C,eta)=C h_2(min(eta/C,1/2)),
where h_2 is binary entropy with 0 log 0=0. Each word buys at most 3^o(h) balanced level-h cylinders by the valuation bound. Thus the set of addresses occurring in E_h for infinitely many h satisfies
    dim_H limsup E_h <= min(log_7 3, F(C,eta)/log_2 7).
Furthermore if F(C,eta)<log_2 3, mu(E_h)<=2^(-(log_2 3-F(C,eta))h+o(h)) is summable. By the first Borel-Cantelli lemma, for mu-almost every balanced address, eventually **no physical endpoint lift of that address** can have such a short sparse word, regardless of construction. The quantifiers are simultaneous over choices of lifts because the union is over words and congruences, not over selected trees.

In particular permit any odd count, so F=C. Taking a countable sequence C increasing to log_2 3 proves the unconditional sharp-in-this-count lower bound
    liminf_{h->infty} H_h/h >= log_2 3 = 1.5849625...,
    liminf_{h->infty} (sum_{i<h} H_i)/h^2 >= (log_2 3)/2 = 0.792481...
for almost every balanced address and every physical digit-preserving lift with nonempty macro words H_h. This improves the elementary 1.01303 coefficient without asserting matching construction. Rational exceptional addresses may behave differently.

For fixed C>=log_2 3 let eta_*(C) be the unique value in [0,C/2] satisfying C h_2(eta_*/C)=log_2 3. Almost surely on the subsequence of macro lengths <=Ch, liminf j_h/h >= eta_*(C). For C=13.528198907... (the source-conditional synchronized clock), eta_*=0.213746080... . These numerical values are evaluations of the explicit entropy equation, not independent upper coverage claims. If odd count is fixed, or j_h=o(h) along the linear-time subsequence, the corresponding limsup exceptional set has Hausdorff dimension zero: apply the displayed bound for arbitrarily small eta>0. Thus a finite-odd-depth macro controller cannot realize almost every balanced digit address with linear time per digit, even if arbitrary even waits are admitted. This is stronger than the finite-word rational-fixed-point observation; the word lengths and coefficients may change with every refinement.

This result prices the *actual endpoint digit* condition, not arbitrary labels attached to a regular ternary tree. The latter can retain positive raw parity dimension without contradiction. No global Collatz convergence follows.

## Archive joins

- [Collatz tape positions as distinct strong Hamilton totals](https://github.com/eliottcassidy2000/math/commit/655ea22ac6a918646582b6fe1b0cf86bce7ac3fd) keeps the separate seven-adic rail/readout; here the residue actually constrains every macro.
- [Reset phases and rational-address boundary](https://github.com/eliottcassidy2000/math/commit/57fd8b198e570a7833e422f52975dcef0ab1a42c) turns a prescribed finite word into an arithmetic source chosen afterward, not an arbitrary fixed source; the entropy bound charges the same prescribed word.
- [Literal sevenfold Collatz-27 filler](https://github.com/eliottcassidy2000/math/commit/6c15c9de0aaf3310776c08a5f5b836e4c59e30c2) separates finite cylinder coverage from capacity of the next digit. Here the prime-supported divisor bound is the missing per-word digit-capacity tariff.
