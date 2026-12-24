# Exact tail and a sharp exponential deadline for the spatial Collatz perpetuity

For the iid perpetuity in the [critical bracket](https://github.com/eliottcassidy2000/each-problem/commit/02694558d2c718223607a37328e6746bb53290d9), put A=3/2^K with Pr(K=k)=2^(-k), k≥1, X_n=(1/3)sum_(j≤n) A_1⋯A_j, and X=lim X_n. Write m=log 3−(4/3)log 2. Then

    Pr(X>t) ~ 1/[(3 log 3−4 log 2)t].

Moreover for any fixed epsilon>0 the same equivalent holds for X_n uniformly along t→∞ with log(t)/n≤m−epsilon. If log(t)/n≥m+epsilon, then t Pr(X_n>t)→0 exponentially in n (and also decays as a power of t if the inequality is strict by a fixed margin as stated). The critical window log t=mn+o(n) is not identified here. These are iid spatial-model statements, not a fixed-positive-integer Collatz theorem.

## Tail constant

Use [Goldie, *Implicit Renewal Theory and Tails of Solutions of Random Equations*, Theorem 4.1](https://doi.org/10.1214/aoap/1177005985). The logarithmic drift E log A=log(3/4)<0 gives the almost-sure finite perpetuity, and EA=1. The tilted logarithmic drift is m=E[A log A]>0, since the A-tilted law is 3·4^(−k) and its K-mean is 4/3.

For clarity about lattice conventions, take an independent block length J uniform on {1,2}, and use the affine recursion X=C X'+B, with C=prod_(i≤J) A_i and B=(1/3)sum_(j≤J)prod_(i≤j) A_i. The fresh X' is independent of the block. EC=1, B is bounded and positive, C is bounded above and positive, E[C log C]=E[J]m, and EB=E[J]/3. The support of log C contains u=log(3/2), u−log 2 and 2u. Its differences contain u and log 2, which are incommensurable by unique factorization of 2 and 3. Thus this support is not even contained in a translate of a discrete lattice; the same holds under C-tilting. Goldie's critical exponent is 1. The numerator of the positive-side tail constant is E[(C X'+B)−C X']=EB, with the subtraction taken pointwise before expectation (EX is infinite). The denominator is E[C log C]. The ratio is 1/(3m), approximately 1.911139. Conditioning on J makes the cancellations explicit; no independence between C and B is required.

## Finite deadline

Let L(s)=E[A^s]=3^s/(2^(s+1)−1), so log L(1)=0 and (log L)'(1)=m. For fixed 0<s<1, the prior subadditivity bound gives E X^s finite and X−X_n=(prod_(i≤n)A_i)X' has independent factors. For δ>0,
    t Pr(X−X_n>δt) ≤ δ^(−s) E[X^s] exp((1−s)log t+n log L(s)).
Choose s sufficiently close to 1 from below so the exponent is at most −c_epsilon n when log t ≤ (m−epsilon)n. Sandwich X_n between X and a shifted tail of X less this error, then let δ↓0. This proves uniform convergence along that regime.

For s>1, Minkowski gives
    ||X_n||_s ≤ (1/3)sum_(j≤n)L(s)^(j/s) ≤ C_s L(s)^(n/s)
because L(s)>1 near 1. Consequently
    t Pr(X_n>t) ≤ C_s^s exp((1−s)log t+n log L(s)).
Choose s close enough to 1 from above for the slope log L(s)/(s−1) to be below m+epsilon/2. When log t≥(m+epsilon)n, the exponent is ≤−(s−1)epsilon n/2 and also ≤−[(s−1)epsilon/(2(m+epsilon))]log t. This detects the tilted clock m rather than the sign of the original negative logarithmic drift.

## Archive connections

- [Reverse-Markov max-gap](https://github.com/eliottcassidy2000/math/commit/0be63cfa6bd5b8628b9d816a9e2390bce6a2f2b0) uses a moment to see a rare event; here the exact constant instead uses changed measure and the one-step pointwise increment.
- [Stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1) illustrate retaining a stopping clock rather than only a stationary read; here finite and infinite horizons agree only on the appropriate side of a critical scale.
- [Degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) separates a pointwise family from uniform control; here use fixed s on either side of 1 after leaving a fixed margin from m. The [archive cost/coherence atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coherence-vs-cost/README.md) similarly distinguishes a required deadline from marginal existence. The peer's martingale overshoot bracket gives an independent lower bound, not the logarithmic renewal limit itself.
