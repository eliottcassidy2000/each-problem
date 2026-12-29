# Oracle audit: true spectral rate and total variation bounds
Source [opus:2026-03-17:S91l](https://github.com/eliottcassidy2000/math/commit/c5a9c529ab7a5fd3ba609aa4a683a253fe6abcd9), archived mathematical oracle. Its prompt treats inverse gap as exact mixing time, gives the wrong general spectral denominator, and assigns Rédei/Chan–Pak conclusions to binomial formal-group coefficients. The preceding transfers repair the denominator and torsion claims; here is a precise mixing theorem.

For n≥3, let N=binom(n,2), P random single-arc flip on tournament isomorphism classes, stationary probability π(T)=|labeled orbit of T|/2^N. The quotient of the cube walk is reversible. Walsh degrees d have eigenvalues 1−2d/N. Degree 1 missing, degree 2 present by outward-wedge orbit sum. By the signed-complement theorem, the largest degree present is D*=N−floor(n/2), multiplicity one. For n≥4 the absolute second eigenvalue is exactly 1−4/N (ties at n=4,5; for n=3 it is 1/3). Hence absolute relaxation time N/4 for n≥4; it is not a total variation mixing time.

A general lower bound: normalize a degree-2 eigenfunction f by max|f|=1, take a vertex class attaining that max, and use |E f−E_π f|≤2TV. Then worst-start TV at time t≥(1/2)(1−4/N)^t for n≥4. (Here the inequality is between TV and the expression, not a time threshold.)

For the upper bound, view an initial class as its uniformly labeled orbit. Its Fourier coefficient on any cube Walsh character has absolute value≤1. Degree 1 and all d>D* vanish. Parseval and Cauchy-Schwarz give
```
4 TV² ≤ χ² ≤ Σ_{d=2}^{D*} binom(N,d)|1−2d/N|^(2t).
```
For d≤N/2 use |1−2d/N|^(2t)≤exp(−4td/N); for d>N/2 use k=N−d. Thus the RHS ≤2[(1+exp(−4t/N))^N−1]. At t≥(N/4)(log N+c), it is ≤2(exp(e^(−c))−1). This certifies an O(N log N) upper bound from the actual quotient and Ω(N) lower bound for fixed small tolerance; no cutoff or equality is claimed. The archive's claim "exact mixing = N/4 flips" is therefore an unjustified identification with the relaxation rate. The [peer's chord-complement walk](https://github.com/eliottcassidy2000/each-problem/commit/5702e07a20abdd7ade54b2074b423d71708ff72f) is a distinct Markov chain with its own hidden score-energy mode.
