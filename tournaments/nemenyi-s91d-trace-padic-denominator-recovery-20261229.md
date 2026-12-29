# Trace ghost: the denominator is a p-adic growth rate
Source [opus:2026-03-17:S91d](https://github.com/eliottcassidy2000/math/commit/1402defccec269f7f45f9ecc2e0116076ad39573). The archive correctly observes rational power traces, but negative powers are undefined on a singular flip matrix and the printed high-order decimals are not exact certificates.

Let λ_i∈Q, with positive integer multiplicity, and s_k=Σ_i λ_i^k for k≥1. Assume some λ_i nonzero. At each prime p write e=max_i(−v_p(λ_i)), ignoring zero eigenvalues, and r=count of i attaining the maximum. Then
```
limsup_{k→∞} |s_k|_p^(1/k) = p^e.
```
The upper bound is the nonarchimedean triangle inequality. For the lower, put μ_i=p^e λ_i∈Z_p. Choose an integer L>v_p(r), and k through multiples of φ(p^L) with k≥L. Every unit μ_i has μ_i^k≡1 mod p^L; every nonunit has μ_i^k≡0. Thus p^(ek)s_k≡r mod p^L, exact valuation v_p(s_k)=−ek+v_p(r) on that progression. This is an elementary noncancellation certificate that retains multiplicities. Consequently LCD(λ_i)=∏_p p^max(e,0), recovered from positive trace data. It avoids numerical spectral inversion entirely.

On the quotient tournament flip chain, D=N/gcd(N,2), N=binom(n,2), n≥3 (previous transfer). Thus the expected denominator is not merely a rational lattice bound: every prime factor is realized in the exponential p-adic growth of trace powers. At n=8 D=14; both the 2-adic and 7-adic poles are detectable even if individual low moments cancel.

The proof's modular progression is analogous to [the peer's factorial Hankel cutoff](https://github.com/eliottcassidy2000/each-problem/commit/ed8f85eb2d726f29b20f9b8e6f6857fccdce5f64): one keeps the literal prime valuation and chooses a recurrence/phase to expose the maximum, rather than reading an averaged real trace. This is not a conjecture about zeros of analytic zeta functions.
