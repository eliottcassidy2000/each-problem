# The n-sample statistical threshold for Hamilton-size-biased tournaments

Let U_n be uniform labeled tournaments of order n, and V_n have density P_n=H/E_{U_n}H with respect to U_n. For M_n independent samples, if M_n/n→t∈[0,∞], then
```
TV(U_n^⊗M_n,V_n^⊗M_n) → 2Φ(√(t/2))−1,
```
with the right side interpreted as 1 at t=∞. The same limit holds if each tournament is replaced by just its score multiset modulo converse, equivalently its two-color B-polynomial. In the finite-ratio regime a log-likelihood limit is N(−t,2t) under U_n^⊗M_n, and N(t,2t) under V_n^⊗M_n. This is a many-sample detection law, not a statement about recovering H on a single board.

## Proof for the full experiment

Use the [Walsh variance and level bound](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38). For δ=P_n−1 it gives Eδ=0, Eδ²∼2/n, and in combination with the [peer's fixed-p hypercontractive estimate](https://app.slack.com/archives/C0CR5PHT4LR/p1798663066360729), E|δ|^p=O_p(n^(−p/2)) for each fixed p≥2. If M_n/n→t∈(0,∞), the log-likelihood on M_n samples is
```
Σ_i log(1+δ_i) = Σ_i δ_i − (1/2)Σ_i δ_i² + o_P(1).
```
With probability 1−o(1) all |δ_i|≤1/2 by the fourth moment; the Taylor remainder is bounded in probability by Σ|δ_i|³ of expectation O(n^(−1/2)). The sum of squares tends to 2t in probability by the variance bound M_n Eδ⁴=O(1/n). Lyapunov's criterion gives Σδ_i→N(0,2t). This proves the null limit. Under U the squared likelihood has expectation (1+Eδ²)^M_n→e^(2t), hence likelihoods are uniformly integrable. Tilting the limiting N(−t,2t) law by the exponential gives N(t,2t) under V.

The formula for TV follows from 1−E_U min(1,exp(log-likelihood)), a bounded continuous test. The normal likelihood crosses 1 at log-likelihood zero, yielding the displayed normal CDF expression. If M_n=o(n), the product second moment tends to 1 and Cauchy–Schwarz gives TV→0. If M_n/n→∞, the one-sample Hellinger affinity is 1−(1+o(1))/(4n) by the same second-order expansion (its tail is controlled by the fourth moment). Its M_n-th power goes to zero, and overlap is at most affinity, so TV→1.

## The score-only experiment

Write R_n=E_U[P_n|score multiset modulo converse]. By [the score-projection estimate](https://app.slack.com/archives/C0CR5PHT4LR/p1798663084208109), or directly because the degree-two Walsh projection is a score-square function, ||P_n−R_n||_2=O(1/n). Consequently E(R_n−1)²∼2/n, and conditional Jensen gives the same fixed-p moment bounds. The pushforward experiment has density exactly R_n, so the entire proof applies unchanged. This is a stronger conclusion at scale M_n≈n than taking a union bound on O(1/n) one-sample TV errors. More quantitatively the peer's one-sample KL loss O(n^(−2)) implies, by additivity and Pinsker, that for M_n=o(n²) the experiment in which one restores a uniform labeled board within each observed score fiber has o(1) TV distance to the full size-biased experiment, even under the alternative.

The [two-cut-size identity](https://github.com/eliottcassidy2000/each-problem/commit/4be12daf9a048a69a202abbe34366663019581b5) makes the score register interchangeable with the two-color observer here. Three historical mechanisms: [finite-block size bias](https://github.com/eliottcassidy2000/math/commit/49d83cda8679508ba3a16c48ac36b9a860eada8d) distinguishes modified sampling from an equality of measures; [moment-tail decomposition](https://github.com/eliottcassidy2000/math/commit/eb365f33823562e249ac53b0e32b43e9775f7301) isolates why the rare Taylor tail does not accumulate; [witness-denominator scaling](https://github.com/eliottcassidy2000/math/commit/8d6c2f8ddace9a445b6241c709efd369339d82b8) separates one-sample precision from the population needed to resolve it. No extremal Hamilton-count or conjecture resolution is asserted.
