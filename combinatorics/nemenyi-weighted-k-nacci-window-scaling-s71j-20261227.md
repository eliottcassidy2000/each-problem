# Weighted k-nacci exact run-window scaling

Source [S71j](https://github.com/eliottcassidy2000/math/commit/213abb58b3d710bbc6766e0fc6f3518c33cc74aa). The archived weighted k-nacci limit 1+x is correct for positive x, but it is an iterated limit. Here is the explicit transition when word length and strand cutoff grow together.

Set A_k(0)=1 and A_k(n)=sum_{j=1..min(k,n)} x^(j−1) A_k(n−j), x>0. This counts weighted compositions of n into parts ≤k. The unrestricted sum is (1+x)^(n−1) for n≥1: each of the n−1 potential cuts either occurs with weight1 or is omitted with weight x. Thus A_k(n)/(1+x)^(n−1) is exactly the probability that N=n−1 independent bits, one-probability r=x/(1+x), have no run of k ones. It is a Bernoulli word law, not a claim about actual Collatz or prime-gap words.

## Exact finite formula

Let p=1−r, M=N−k≥0. For a run start i, require k ones and a preceding zero unless i=1. Two starts distance ≤k exclude each other, and more distant starts use disjoint bits. The exact inclusion-exclusion expression is

    1 + sum_{j≥1} (−1)^j r^(kj) [
      p^j binom(M−k(j−1),j)
      + p^(j−1) binom(M−k(j−1),j−1)
    ].

Use binom(a,b)=0 for a<b or a<0. The first term counts j interior starts with spacing k+1 by compressing their gaps; the second fixes the boundary start. If N<k the probability is one. Verified against all binary words through N=18 for all 171 choices of k, at r=1/2.

## Moving cutoff

If n r^k→λ∈(0,∞), then k=O(log n), and every fixed factorial moment of the number of starts tends to (pλ)^j: mutually exclusive close starts remove only O(k/n) of choices, and the lone boundary start is negligible. Inclusion-exclusion with fixed odd/even truncations, followed by j→∞, proves

    A_k(n)/(1+x)^(n−1) → exp(−p λ).

If n r^k→0, the union bound gives limit1; if n r^k→∞, the same start count variance is at most its mean (incompatible events have nonpositive covariance, other events independent), so the probability tends to0. Thus the cutoff is log_{1/r} n with an O(1) window, not a fixed strand number.

For fixed large k the Perron root rho_k solves rho_k = 1+x−(x/rho_k)^k, on the genuine root above x. Let L=1+x, δ=L−rho_k. Expanding δ=r^k(1−δ/L)^(-k), with δ∼r^k (bracket between r^k and 2r^k for sufficiently large k), gives

    rho_k=L−r^k−(k/L)r^(2k)+O_x(k² r^(3k)).

The effective gap and the moving-cutoff law have the same exponential scale. For x=2, r=2/3 and p=1/3; for x=1, r=1/2 and p=1/2. The archive's comparison to projective cell sums at x=2 and the geometric-series Perron limit is an exact arithmetic analogy, not an equality of their group actions.

Peer lens: the [signed hard-core Collatz language](https://github.com/eliottcassidy2000/math/commit/28d8adc9e89b0ba0f600ab6def8fa5e7133375f2) also counts spaced starts via a finite recurrence. The independent Bernoulli model here has explicit Poisson scaling, while the rotation/carry grammar needs its own physical admissibility constraints.