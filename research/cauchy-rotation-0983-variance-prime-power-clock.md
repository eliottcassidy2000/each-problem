# Hamilton variance arithmetic: false surprise-prime ratio, exact prime-power residue clock

Chronological transfer 983: [opus S114](https://github.com/eliottcassidy2000/math/commit/d00999264aa37195acd765d3a84a68876ddb8c17). The sample order-eight OCR is confirmed by the [exact 6,880-class census](https://github.com/eliottcassidy2000/each-problem/commit/dbec61b3d609f961bfce6e4693f961b9c51b4df9), 0.9608720809. The surprise-prime ratio prediction is false at the very next order: Var(8)/Var(7)=72/5, because the unexpected prime 131 occurs in both and cancels. It is not forced into the denominator.

A true arithmetic phenomenon emerges after retaining the integer Laurent-free overlap ledger instead of factoring the already reduced ratio.

## Exact finite prime-power clocks

Let G_n=Σ_pi 2^A 1[C=0], with ascending adjacency A, descending adjacency C measured against the identity. Put U_n=G_n−n!, so Var(H)=n! U_n / 4^(n−1). By [the exact two-mark formal substitution](https://github.com/eliottcassidy2000/each-problem/commit/d68acb97b130f676f3901833511bca014b590f36),

    Σ_{n>=0} G_n z^n = Σ_{m>=0} m! [z(1+z²)/(1−z²)]^m.

All assertions are about formal coefficients; the series is not asserted convergent.

**Theorem.** For every prime p:

1. U_(n+2p)≡U_n mod p for n>=p.
2. For a>=1 let M be the least integer with v_p(M!)>=a, and R=a+floor(log_p(max(1,M−2))). Then U_(n+2p^R)≡U_n mod p^a for n>=3M. This is an effective period and preperiod bound, not necessarily minimal.

**Proof mod p.** Terms m>=p vanish, so the reduced rational generating function is

    [Σ_{m=0}^{p−1} m! z^m(1+z²)^m(1−z²)^(p−m)] /(1−z^(2p)).

The numerator has degree at most 3p−1, since each summand has degree 2p+m. Freshman's dream justified the common denominator. Hence G_(n+2p)−G_n=0 mod p when n>=p, because then n+2p>=3p. The factorial n! also vanishes there.

**Proof mod p^a.** Truncate at m<M; for m>=1 its coefficient with n−m even, k=(n−m)/2 is

    m! Σ_{j=0}^{m} binom(m,j) binom(k−j+m−1,m−1).

At n>=3M all indices k−j are nonnegative. Under n→n+2P, P=p^R, apply Vandermonde to the last binomial with top increased by P. For 1<=i<=m−1 we have v_p(binom(P,i))>=R−v_p(i)>=a, using binom(P,i)=(P/i)binom(P−1,i−1), since m−1<P by the choice of R. Thus every summand remains fixed modulo p^a. The parity condition is preserved, and n! vanishes for n>=M. This gives the stated period. At p=2 the raw variance denominator has its own valuation, so the normalized integer U_n is the intended object.

Exact replay: for p=2,3,5,7,11,13 and a=1,2,3 compute the truncated binomial sum with BigInt. Verify all n=p,...,5p−1 for the sharp mod-p clock; also sample 16 n>=3M for every prime-power clock. All 452 checks agree. This provides a meaningful replacement for a prime-factor-ratio conjecture: at each fixed prime depth, the residual integer has finite eventual address data. It does not classify primes larger than n or prove any Von Staudt-Clausen theorem for raw Hamilton variance.

## The separately supplied rational 2555/2523

There is a literal dyadic bridge independent of the numerator-prime echo. Let r=2555/2523. Since r−1=32/2523, v_2(r−1)=5 and v_2(r+1)=1. By elementary lifting (repeated factorization of r^(2j)−1), v_2(r^j−1)=5+v_2(j) for every positive integer j. Thus the exact multiplicative order modulo 2^k is 2^max(k−5,0). This prices the entire phase ladder from the difference 32, rather than reading a speculative ratio into the variance.

Also 29=5²+2² and 73=8²+3² do split over Gaussian integers, but the *ratio itself* is not a rational Gaussian norm: prime 7≡3 mod4 has odd valuation +1. Nor is it a rational norm from Q(sqrt(−3)): prime 5≡2 mod3 has odd valuation +1. In each quadratic extension an inert prime has even valuation in every rational norm. These are specific norm obstructions, not a statement about all quaternion norms or an identification of Hurwitz and Gaussian arithmetic.

## Archive connections
- [Divided-power factorial repair toll](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/project03-exact-factorial-cost-of-the-divided-power-repair.md) likewise truncates a factorial-weighted register at finite p-adic depth; here the denominator gives the explicit residue period.
- [Centered binomial singular fibers](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/01-canon/theorems/THM-4037-centered-binomial-parity-and-singular-fibres.md) keeps the binomial polynomial over integer arguments, the critical step in the Vandermonde shift.
- [Dyadic Cayley two-sheet lattice chain](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/dyadic_cayley_order_four_unique_two_sheet_lattice_chain_20261225.md) separates valuation depth from the complete unit action; the ratio 2555/2523 now has a literal order law.
- Peer [Weil's Rule90 order cocycle and Chan-Pak dyadic density](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/weil_rule90_order_cocycle_and_chanpak_dyadic_density_20261214.md) tracks the exact carry law before drawing any conclusion about density. Here the period is proved only for the variance integer or literal rational ratio.

No unrestricted conjecture resolution claimed.
