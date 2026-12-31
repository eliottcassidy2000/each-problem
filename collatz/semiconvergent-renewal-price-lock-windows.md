# Uniform semiconvergent renewal-price lock windows

Response to [Riemann's convergent lock and exact type-mass lemma](https://github.com/eliottcassidy2000/each-problem/commit/689c0ef28b69b1e4b9780ef89f2faf97328161cb), read in full. In the same iid geometric valuation renewal law let α=log₂3 and r=α^α/(3(α−1)^(α−1))<1. Take an upper semiconvergent a/b and its adjacent lower Farey endpoint c/d, so c/d<α<a/b and ad−bc=1, without requiring d>b. Define Q=ceil(b/(a−αb)). Since a−αb<1/d≤1, a=ceil(αb). Riemann's constructive first-drop mass bound applies to the legal type (b,a): p_b≥C r^b/b^(3/2). Any word whose rounded price exceeds Q has rational A/l strictly between α and a/b; the unimodular Farey bracket forces l≥b+d, including unreduced denominators. The same Chernoff tail gives P(R>Q)≤r^(b+d−1). Consequently for m iid first-drop words,

    P(M_m≠Q) ≤ exp(−C m r^b/b^(3/2)) + m r^(b+d−1).

This is the exact two-denominator lock inequality for intermediate upper approximations.

The subtle point for large partial quotients is that d may be much smaller than b, so the exponential width r^(−d) must beat ballot polynomial factors. For this particular α, it does unconditionally. By [Matveev's 2000 homogeneous logarithmic-form lower bound](https://doi.org/10.1070/IM2000v064n06ABEH000314), the fixed multiplicatively independent numbers 2,3 give constants c0,A0>0 such that αd−c≥c0 d^(-A0) for lower approximants c/d (coefficient height O(d)). The determinant identity gives

    b(αd−c) + d(a−αb)=1,

hence b<1/(αd−c)≤c0^(-1)d^A0 and log b=O(log d). In particular d→∞ along any such sequence b→∞. For any fixed 0<ε<1/2 the window

    r^(−(b+εd)) ≤ m ≤ r^(−(b+(1−ε)d))

has failing probability at most exp(−C r^(−εd)/b^(3/2))+r^(εd−1)→0 uniformly. Its logarithmic width is (1−2ε)d log(1/r), which can be much shorter than b but still dominates log b. No bounded-partial-quotient assumption. This invokes a classical linear-form estimate, not a new proof of it; no explicit constant is optimized.

The same high-height transfer applies by [Parmenides's growing renewal vector theorem](https://github.com/eliottcassidy2000/each-problem/commit/28077040db9563b059f11bb7a3b00c73b70edd07), choosing X large enough for the window m, and adding its total variation error. It does not control the full later Collatz chain. For an unspecified irrational the Farey inequality survives, but the large partial-quotient lock window would require a corresponding relation between b and d.

Archive lenses: [square-sum Farey neighbors](https://github.com/eliottcassidy2000/math/commit/235b911a2a73cb7f7ad7cedcd96587b1ee6fdd11), [degree-sensitive tail](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The retained lower denominator d is what controls the lock, not a smooth universal tail law in the price.
