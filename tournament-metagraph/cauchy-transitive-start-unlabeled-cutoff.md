# Exact cutoff of the arc-flip metagraph from the transitive class

Transfer 1462, [opus S17](https://github.com/eliottcassidy2000/math/commit/ff5e2080649b4536725cf95fce6ea1e244c4a092), whose numerical MCMC mixing claim at n=6 does not specify a uniform asymptotic clock. We give an exact all-order continuous-time result for the physical one-arc-flip chain projected to isomorphism classes, from the transitive class. It is not the targeted Hamilton-biased MCMC chain.

Set M=binom(n,2). Independently flip each labeled edge at Poisson rate 1/M, so total flip rate is one. On the class quotient the stationary distribution is the pushforward of the uniform labeled tournament, proportional to 1/|Aut|. Let μ_t be the class distribution at time t from the transitive class and π its stationary law. Then

t_n=(3M/8) log n

is a total variation cutoff, with window O(M) in the sense that lim_(c→−∞) liminf_n dTV(μ_(t_n+cM),π)=1 and lim_(c→+∞) limsup_n dTV(...)=0. Moreover at fixed c the chi-square divergence has the explicit limit

χ²(μ_(t_n+cM)||π) → exp(e^(−8c)/18)−1.

This clock is 3/4 of the labeled hypercube cutoff (M/2)log n in this rate convention; forgetting labels genuinely speeds the transitive-start mixing.

## Exact quotient chi-square

For a fixed labeled transitive orientation, independent edge signs at time t have bias ρ=exp(−2t/M) relative to their initial signs. Averaging the initial labels over all n! permutations gives a permutation-invariant distribution on labeled boards. Its likelihood ratio relative to the uniform labeled law is constant on every isomorphism class, hence its chi-square equals that on the quotient exactly.

Write u=ρ² and let I_n be the inversion count of a uniformly random permutation of n. Expanding and averaging the product of two likelihoods gives the exact formula

1+χ²(μ_t||π) = E[(1+u)^(M−I_n)(1−u)^I_n]
              = (1−u²)^(M/2) E exp[atanh(u)(M−2I_n)].

Indeed two transitive orders disagree exactly on the inversions of their relative permutation. I_n is a sum of independent uniforms on {0,…,j−1}, j=1,…,n (insert the j-th largest element at its independent uniform position). Hence Var(I_n)=n(n−1)(2n+5)/72, and Var(M−2I_n)~n³/9. At t=t_n+cM, u=n^(−3/2)e^(−4c). Each centered summand of M−2I_n is symmetric and bounded in magnitude by j−1. The log moment-generating function at v=atanh(u) is the sum of v²Var/2 plus a uniform O(Σ(vj)^4)=O(1/n) for fixed c, by Taylor expansion of the symmetric bounded summands. The prefactor (1−u²)^(M/2) tends to one. This proves the stated chi-square limit, and Cauchy–Schwarz bounds TV by one half the square root.

## Lower bound: the score-energy observer

Use the permutation-invariant statistic Q=||S1||² with S the skew signs. Write S1=ρ b+ξ where b is the transitive score vector (coordinates n+1−2i) and ξ is the centered random score vector. The mean shift from stationary is

E_t Q−E_π Q=ρ²[||b||²−n(n−1)]=u n(n−1)(n−2)/3.

A uniform variance bound is Var_t Q=O(n³+u n⁴). To check it, expand Q=ρ²||b||²+2ρ b·ξ+||ξ||². In b·ξ each independent centered edge contributes with coefficient b_i−b_j, hence variance≤Σ_(i<j)(b_i−b_j)²=n||b||²=O(n⁴). In ||ξ||², the diagonal terms are a sum of M bounded independent squares, and the cross terms are a sum of O(n³) products of two distinct independent centered edge signs. Different unordered pairs of distinct edges give orthogonal products, and each product is uncorrelated with any diagonal square. Thus Var(||ξ||²)=O(n³); using Var(X+Y)≤2Var X+2Var Y proves the bound. At stationary u=0.

At t=t_n+cM for fixed c<0, the mean shift is asymptotically e^(−4c)n^(3/2)/3. The ratio of the sum of both variances to the squared shift is O(e^(8c))+o(1). The threshold halfway between the means, Chebyshev on each side, gives the lower bound for TV in the c→−∞ limit. This statistic descends to the quotient, so no labeling information is used.

For comparison, at a fixed labeled initial state 1+χ²=(1+ρ²)^M and the independent edge-sum observer gives cutoff at (M/4)log M~(M/2)log n. The quotient's different cutoff is governed by the n³ inversion variance, not the n² number of physical edges.

## Scope and connections

- This is the physical uniform labeled flip chain and its class quotient, not a chain with uniform mass on isomorphism classes. It specifies the starting class and clock precisely; no worst-case-class or arbitrary Hamilton-targeted mixing claim follows.
- The [exact Gibbs cut/cycle covariance](https://github.com/eliottcassidy2000/each-problem/commit/d200d9b11bff7b781912f26854f9fb2e07db8cc8) gives a related score observer, but its Gibbs ensemble is different from this dynamical law.
- The [two-apex multiplicity result](https://github.com/eliottcassidy2000/each-problem/commit/cf224027fcef1990a8b6759ab4223d9272964441) distinguishes orbit count and H-observer count. Here the quotient likelihood retains exactly one statistic of *two* founder orders, their inversion overlap, while score energy supplies a lower-bound test. It suggests studying other founders via their random-relabeling overlap distributions. No Chan–Pak or Gilbreath resolution follows.
