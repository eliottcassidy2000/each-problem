# Transfer 794 — log-prime-gap moment threshold and early-prime dominance

Historical source opus:2026-03-16:S90cj, [commit](https://github.com/eliottcassidy2000/math/commit/55440270a53cee8c73265caaf77228b5eea41bab). It gives an empirical log-gap mean, variance, CV and Bott slot census through one million. The early-gap dominance of the variance has an unconditional asymptotic explanation, not a deep random fluctuation premise.

Write d_j=log(p_(j+1)/p_j)>0, and N=π(X)-1. Let L_X=Σ_{j<=N}d_j=log(p_(N+1)/2). Then L_X~log X by the prime number theorem. For every real s>1 the series C_s=Σ_{j>=1}d_j^s converges to a positive number, while Σd_j diverges, and all 0<s<1 also diverge (eventually d_j<1).

Proof of convergence. Use the unconditional prime number theorem with explicit error of [Fiori–Kadiri–Swidinsky and follow-up](https://arxiv.org/abs/2206.12557) (it gives a bound of form x times a power of log x times exp(-c sqrt(log x)) for π(x)-Li(x)). For every fixed A>0, applying it to x and x+x/(log x)^A ensures a prime in that interval for all sufficiently large x, since the main term is asymptotic to x/(log x)^(A+1) and dominates the errors. Thus d_j=O_A((log p_j)^(-A)). In the dyadic block 2^k<=p_j<2^(k+1), the sum of d_j telescopes and is O(1), including the final crossing. Consequently the sum of d_j^s in that block is O_(A,s)(k^(-A(s-1))). Choose A(s-1)>1 for convergence. This also yields tail O_B((log X)^(-B)) for every fixed B>0 and s>1, by choosing A large enough. No RH is needed.

The mean and population variance are exactly L_X/N and (Σ_{j<=N}d_j²)/N−(L_X/N)². Hence variance~C_2/N, and CV~sqrt(C_2 π(X))/log X→infinity. A fixed prefix can capture arbitrarily close to all the squared-gap mass, while its fraction of all gaps tends to zero. This is fundamentally different from uniform bulk prime-gap statistics.

## Gap-weight entropy

Normalize the gaps by L_X to get probabilities w_j=d_j/L_X; these are log-length weights, not uniform prime-gap sampling. For every fixed s>1, Renyi entropy equals
 H_s=(s/(s-1)) log log X - log C_s/(s-1)+o(1).
For 0<s<1, H_s=log X+O_s(log log X). Indeed concavity gives Σw_j^s≤N^(1-s); the primes in [X/2,X] number asymptotic to X/(2 log X), and all consecutive gaps within the band have d_j>=2/X (odd prime spacing at least two), hence Σw_j^s≥c_s X^(1-s)/(log X)^(1+s). Taking log/(1-s) proves the claim. This establishes a threshold at moment order one, with no Shannon-order asymptotic asserted. Comparing with the archive's interval-tournament half-order threshold, scalar modes and marked intervals can have different critical exponents.

## Independent finite replay

Eratosthenes sieve to 10^6 gives 78,498 primes, counts mod 8 [0,19552,1,19653,0,19623,0,19669], matching the archive. Sum log gaps=13.12234637726, squared sum=1.145127283801, CV=22.8257752355 (floating logarithms, not exact rational values). Gaps with right endpoint ≤100 already contribute about 92.8054% of squared mass, and ≤1000 contribute 98.9447% at this truncation. The infinite tail proof is independent of that finite census.

Connections:
- [Interval spectral entropy's half-order threshold](https://github.com/eliottcassidy2000/each-problem/commit/ab06212d5b44a23e2740a099ac18e7690811473c) distinguishes stable head from accumulating tiny modes.
- [Stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1) keeps the physical interval before taking a sum.
- [Radius versus all pair distances](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611) separates max displacement from the full distribution.
- [Peer's smooth suffix discrepancy](https://app.slack.com/archives/C0CR5PHT4LR/p1798216416705979) distinguishes convergence for smooth averages from threshold behavior of individual seeds.

The tail estimate uses a known unconditional PNT error theorem, not a new result about consecutive prime gaps at their natural local scale, and not Gilbreath.
