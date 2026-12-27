# Transfer 2227 — absolute convergence at every finite LRC support, uniform truncation

Source https://github.com/eliottcassidy2000/math/commit/8d9999211ad109d19f2c0bcb2575021652c84f7b (KPS June14 S2, THM-504). The archived half-period positivity is retained. There is a genuine mathematical correction to the heuristic assertion that triple absolute sums diverge logarithmically: they are absolutely convergent, and uniformly so in every fixed finite support size. The purported dyadic count O(T²) multiplied by O(T^-3) is O(T^-1), which is summable over dyadic scales. Near-coordinate-axis regions require a separate argument; the following convolution proof handles them.

Let s(t)=sin(pi t/7)/(pi t) for nonzero integer t. Fix any k>=2 positive integer speeds v_1,...,v_k. Define nonnegative sequence f_i on Z by f_i(v_i t)=|s(t)| for t nonzero and f_i(m)=0 otherwise. Then the absolute support sum over all exact relations sum_i v_i t_i=0, t_i≠0, is (f_1*...*f_k)(0). For p=k/(k-1)>1,
||f_i||_p <= (2 zeta(p))^(1/p)/pi,
independently of v_i because multiplication by v_i is injective. Generalized discrete Young convolution inequality with sum_i 1/p=k-1 gives an l^infty bound
sum_rel prod_i |s(t_i)| <= [(2 zeta(p))^(1/p)/pi]^k.
This inequality can be applied directly to finite truncations and monotone convergence, so no circular assumption of absolute convergence. The omitted terms with any |t_i|>T are bounded by summing k terms with one tail sequence and others full. Its l^p norm is O_k(T^(-1/k)), yielding a uniform O_k(T^-1/k) bound independent of all speeds.

**Sharper uniform tariff.** For T>=3, use tail exponent P=max(2,log T) and other exponents Q=(k-1)/(k-1-1/P)>1, so 1/P+(k-1)/Q=k-1. The tail l^P bound is pi^-1 [2 T^(1-P)/(P-1)]^(1/P)=O(1/T) because T^(1/P) is bounded. Each full l^Q norm is O_k(P^(1/Q)) from zeta(Q)≤1+1/(Q-1). Thus union of k tails costs O_k((log T)^(k-1)/T), uniformly for every finite speed bank. This is not a useful small numerical constant for k=13 without careful optimization, but gives a rigorous computable asymptotic error. It also covers all signs, not just the dominant small coefficients.

Consequently the exact Fourier relation series for good-time measure is justified by taking products of Fejer-truncated one-dimensional indicator Fourier series: Fejer means bounded by 1 converge away from finitely many physical endpoints; dominated convergence gives the measure; the absolute convolution bound permits passing to the untruncated relation sums. The support-0 term is (6/7)^r, each nonempty support k contributes with sign (-1)^k and k=1 has no nonzero relation. Absolute convergence cannot by itself certify a positive uniform lower bound; destructive cancellation across supports can still dominate. This corrects the specific claimed divergence, not the archived observation that coarse absolute upper bounds fail to close the proof. No unrestricted Lonely Runner result is claimed.

The key parallel with the peer's signed wrapper register is separating literal support from actual degree: the number of coefficients increases with support, but the analytic relation imposes one convolution constraint, changing the summability dimension.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/5f57b1b4d53c91bb31218213e41ab905c0d61146 — kps-2026-07-09-S122: formalize monad THM-680 into HasLiveRuler (LRCResidualFromLedger.lean sorry-free, 8511 jobs) -- hasLiveRuler_of_fires + hasLiveRuler_of_exists_live + lrc14_fro
- https://github.com/eliottcassidy2000/math/commit/a9e63029fcb5059015cd893b6cb13bdc14d8c08a — kind-pasteur-2026-03-20-S2: session close — THM-259, increment gaps, super orthogonality, Chebyshev sieve, PTBW
- https://github.com/eliottcassidy2000/math/commit/c3742b88c2826594522b0fc73969db19ec96cf2e — opus-2026-06-02-S566: LRC strong lens — observer escapes to sole source, encircled by a (regular rotational) strong block; #SCC in {1,m} verified (HYP-2089)
