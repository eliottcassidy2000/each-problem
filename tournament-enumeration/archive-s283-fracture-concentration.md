# S283: the separator fracture law holds in probability

[Source and expectation formula](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session283_grammar_20261112/metagraph/PROOF.md).

Let b(T)=n−e₀(T) be the reduced core rank, with e₀ the number of homogeneous pairs. At independent rate-one arc-flip time s, set p=(1−exp(−2s))/2 and M=binom(n,2). Then
```
Var b(T(s)) ≤ 16 M p(1−p).
```
Indeed at fixed time the M arc parity bits are independent Bernoulli(p). Flipping uv changes separator status only for pairs incident with u or v, not for uv. The homogeneous-pair graph is a path forest, so at most four homogeneous pairs are lost and at most four are gained. Thus the absolute change in e₀ is at most four (lost minus gained). Resampling one parity bit changes it with probability 2p(1−p), and the Efron–Stein bound gives the result.

For s=τ/n with fixed τ, the variance is O_τ(n), uniformly in the starting tournament. For bounded-core starting families the archived expectation tends, after division by n, to 1−exp(−2τ). The same limit now holds in L² and in probability. No independence of separator pairs is assumed.

The result also holds at exactly floor(τn/2) uniform successive arc flips. Couple those flips to the ordered labels in the superposed Poisson process of rate M. At time τ/n its number of flips has mean τ(n−1)/2 and variance of order n. Replacing that random count by floor(τn/2) changes the rank by at most four times the discrepancy, whose L² norm is O_τ(√n). Division by n again makes the discrepancy vanish. This upgrades the original mean law and removes the random-time qualification, not a claim of normal fluctuations or of independence of the reconstructed core.
