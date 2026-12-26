# Exact ordinary Collatz moments throughout the proven moving window

Let W(z)=z/μ(z) for units z, with μ(z) the least positive odd ancestor of 2z, and W=0 on nonunits. Average uniformly over 1≤z≤X. Let C be the positive Haar coefficient from the [renewal limit](https://github.com/eliottcassidy2000/each-problem/commit/f0024f93b32437e4a9d7de0a3e82b5ab9d508492) and [bounded-carry second moment](https://github.com/eliottcassidy2000/each-problem/commit/cf6bc6c7b77a4cae949d07199d059810fc0f2c44), so F(τ)~Cτ², C≥4/5625.

For every fixed 0<β<0.02011371438… (the [moving-window exponent](https://github.com/eliottcassidy2000/each-problem/commit/3a9c9550e350d7b26c8c711eed719c89ca2b17a5)), let K→∞ with K≤X^β. Then

| Order | Capped mean E_X[min(W,K)^s] | Hard-truncated mean E_X[W^s 1_(W≤K)] |
|---|---|---|
| 0<s<2 | converges to the Haar s-moment | same |
| s=2 | asymptotic to 2C log K | same |
| s>2 | asymptotic to sC K^(s−2)/(s−2) | asymptotic to 2C K^(s−2)/(s−2) |

In particular the ordinary critical mean capped at X^β is asymptotic to 2βC log X throughout this window, extending the [β=.01 argument](https://app.slack.com/archives/C0CR5PHT4LR/p1798298588061439). No uncapped assertion follows.

## Relative count rather than an absolute period error

Write q=log(2)/log(3), I=q log(2q)+(1−q)log(2(1−q)), and b=log(q/(1−q))/log 3. Take J=floor(log₂X), and R=floor((1−ε)log₃X) with fixed ε>0 small. For X^−β≤τ≤1/2 the proof of the moving-window bound supplies the following bounds on witnesses present only after R inverse odd steps:

* Noncooling targets, with ζ=min(τ/2,1/4): O(X e^(−IJ)τ^−b+sqrt(X)). These include the same parity-margin correction at all τ.
* Cooling targets with a large primitive owner: O((J+1)(τX+2^R)e^(−IR)), since there are at most J+1 targets per owner.
* Small primitive owners: O((J+1)sqrt(X)+1/τ), treating bounded owners with the global reciprocal bound.

All are o(Xτ²) uniformly: use β<I/[log(2)(2+b)] for the first, β<(1−ε)I/log(3) for the τX part of the second, and 2^R≪X^q, β<1/4 for the remaining terms. The inequalities are strict.

The finite guard of depth R is periodic modulo P=3^R=o(X). Its exact partial-period discrepancy is at most P F_R(τ), not P, because the guard contains exactly P F_R(τ) marked residues. Hence its discrepancy is o(Xτ²). Finally for the Haar late contribution use the first-crossing tilt: F(τ)−F_R(τ)≤τ²·P_tilt(H>R). At R the positive-drift walk D_R has mean (log₂3−4/3)R, uniformly linearly above log₂(1/τ) in this range. Chernoff shows P_tilt(H>R)=O(exp(−cR)). Consequently the empirical formal slope CDF is F(τ)+o(τ²), uniformly on the entire moving range.

## Physical ratio and moments

For any actual target, μ(z)/z≤λ(z). Conversely a shortest receipt from the least root has a distinct forward prefix, all prior odd sites at least μ(z), so the [reciprocal-height estimate](https://github.com/eliottcassidy2000/each-problem/commit/276f456272ab7e0ee4897e85b9ad7076f44ec340) gives λ(z)≤(1+o(1))μ(z)/z uniformly as μ(z) grows. Discard z<X^(3/4) and W>X^γ for fixed β<γ<0.02011371438…. The latter costs O(X^−2γ) by the previous moving-window upper bound, and on the remainder μ grows uniformly. Both losses are o(τ²) throughout the smaller window. Thus the physical tail is squeezed between F(τ) and F((1+o(1))τ), up to uniform o(τ²), for the small thresholds used here.

For t≥T large and t≤K the ordinary tail therefore equals (C+o_T(1)+o_X(1)) t^(−2). Integrate s t^(s−1) times this tail from 0 to K. For the hard cutoff subtract exactly K^s P_X(W>K), which is asymptotic to C K^(s−2). This is why the two supercritical coefficients differ. Integrability of t^(s−3) at infinity and the established fixed-window weak limit give the subcritical statement.
