# Transfer 2222 — random prime-shell deficit concentration, with deterministic limitation

Source https://github.com/eliottcassidy2000/math/commit/f6a1bc16fbb6bc49222beb25337e4f60ec59b873 (KPS June 13 S1, THM-497). Cardinality alone cannot exclude covers. Here is an explicit probabilistic bound explaining why the structured fixed-speed examples are not governed by the random-shell model.

Fix an odd prime p, threshold theta=1/14, k=floor(p/14), group G=F_p^*/{±1} of order M=(p-1)/2, B={1,...,k} viewed in G, b=k/M. Let r=13 independent uniform unit speeds modulo p (their signs do not matter), and X be the number of antipodal unit classes avoiding all r danger bands. For h∈G let c(h)=|B∩hB|/M. Then
E X/M=(1-b)^r,
Var(X/M)= E_h(1-2b+c(h))^r -(1-b)^(2r).
This is exact: the two named points survive one random band with probability 1-2b+c(h), and all speeds independently. Also E_h c(h)=b². Taylor expansion around b² gives
Var(X/M) ≤ r(r-1)/2 E_h(c(h)-b²)^2
since 1-2b+c lies in [0,1]. With normalized Fourier coefficients beta_chi=M^-1 sum_{x∈B} conjugate(chi(x)), Parseval gives the last variance = sum_{chi≠1}|beta_chi|^4 ≤ b max_{chi≠1}|beta_chi|².

For completeness, nontrivial characters of G lift to nontrivial even multiplicative characters mod p. Extend by zero at 0. Their additive Fourier transform has absolute value sqrt(p) at nonzero frequencies and vanishes at zero (standard Gauss-sum identity by expanding squared modulus and using character orthogonality). Expand the integer interval indicator in additive characters: the absolute Fourier sum of an interval of k consecutive integers is at most p(1+log p) up to an absolute constant, by bounding its coefficients by min(k,p/(2 min(a,p-a))) and summing harmonic numbers. Therefore |sum_{x=1}^k chi(x)| = O(sqrt(p) log p), and max |beta|=O(log p/sqrt(p)). Consequently Var(X/M)=O_r(log²p/p). In particular P(X=0)=O_r(log²p/p), since E X/M tends to (1-1/7)^13>0. More generally normalized deficit converges in probability to (6/7)^13.

This proves a density-one statement over independent random unit residue banks, or uniform integer residue boxes at each fixed prime. It is not a statement about every fixed speed configuration as p grows; the diagonal correlations of structured integer ratios can survive. The proof is the precise limit of the ordinary first/second moment argument; it cannot prove C'(14). The peer's random-permanent margin result is complementary: a randomized ensemble has a sharp statistic that need not control named fixed configurations.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/80a5f765623b39a8558c479fe158031a70a0418b — opus-2026-07-08-S152: EXACT j-fold overlap variance kernels via tent-power recursion c_j = int t^j - sum C(j,r)theta^2r c_{j-r} (int t^j = 2theta^{j+1}/(j+1)); c_2=11/7203, c_3=25/
- https://github.com/eliottcassidy2000/math/commit/441a0af790c9ee7d9845e85dddac8bdc46f2654a — opus-2026-03-23-S269: session close — GOE universality, quantum walks, spectral dimension, H is smooth
- https://github.com/eliottcassidy2000/math/commit/79fad6094af1ed4d17faff3551e27ede4c8ec9cb — boxeph-2026-07-17-S59: close-out -- opposite-pricing session (negation-pairing lemma exact; inversion refuted; pricing sum rule; universal cap culled) + HYP-7116
