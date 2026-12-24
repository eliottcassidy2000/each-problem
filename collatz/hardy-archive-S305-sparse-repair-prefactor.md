# S305: sharp polynomial price of finite-horizon sign repair

Source [S305 rare repair](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session305_collatz_core_changes_20261113/RARE_REPAIR.md). For ordinary shortcut Collatz, the exact asymptotic density q_n of starts with no strict descent in the first n steps equals the fraction of binary words of length n whose every prefix satisfies s_j≥pj, p=log(2)/log(3). The archive gives the exponential rate D=D(p||1/2). We sharpen to
```
q_n = Θ(n^(−3/2) exp(−Dn)), D=0.034688185232...
```
This is a finite-horizon source density, not a probability model on a fixed infinite trajectory or a proof of ordinary Collatz.

Let X_i be independent Bernoulli(1/2), S_k=Σ_{i≤k}(X_i−p). Irrationality of p (2^a≠3^b) ensures no zero partial sum at positive length. The [Sparre Andersen fluctuation identity (1954)](https://journals.msp.org/mscand/article/view/2916) applies to iid real increments:
```
Σ_{n≥0}q_n z^n = exp(Σ_{k≥1} Pr(S_k>0) z^k/k).
```
In particular if N_n counts the surviving named words, and T_k=Σ_{s≥ceil(pk)} binom(k,s), then logarithmic differentiation gives the exact all-integer recursion
```
n N_n = Σ_{k=1}^n T_k N_(n−k), N_0=1.
```
Thus the whole survivor process can be recovered from terminal binomial tail counts but NOT by assuming independent prefixes.

Set a_k=e^(Dk)Pr(S_k>0)/k. Standard Stirling bounds at s=ceil(pk) give c k^(-3/2)≤a_k≤C k^(-3/2). For completeness the ratio of adjacent binomial terms in that upper tail is ≤(1−p)/p<1, and the first term has size Θ(k^(-1/2)e^(-Dk)) uniformly in the rounding displacement [0,1). The coefficient b_n=e^(Dn)q_n is [z^n]exp(Σ a_k z^k). Lower bound b_n≥a_n is immediate. For u_k=k^(-3/2), k≥1, splitting j≤n/2 or j>n/2 gives
```
(u*u)_n ≤ 2^(5/2) ζ(3/2) u_n = K u_n.
```
Inductively a^{*r}_n≤C^r K^(r−1)u_n. Summing with factor 1/r! proves b_n≤u_n (e^(CK)−1)/K. This establishes both polynomial bounds without a nonlattice constant assumption. Irrational slope rounding can oscillate, so no claim of a single limiting prefactor.

Replay: 400 exact BigInt coefficient/DP checks through horizon400, comparing independently generated prefix-survival arrays with the terminal-tail recursion. At each n, the ceiling was verified by integer powers 3^s and 2^n. The scaled densities at n=50,100,...,400 were 6.643610, 7.661286, 8.583815, 8.918751, 9.449670, 9.394506, 9.955326, 9.840220 (illustrative only).

Three archive roots: S305 fair-split necklace minimum rotation; S304 mixed-sign guarded macro; S290 Catalan inverse ballot error. Weil's strict upper record first-exit count uses a different own-segment event with a free cyclic maximum; here the complete fixed-length survivor bank is a fluctuation identity, and the extra n^(-3/2) price follows without equidistribution or continued-fraction cutoff. Littlewood S230 root filtering likewise turns a whole-word statistic into a positive coefficient bank. No fixed ordinary orbit is excluded by this density estimate.
