# A simultaneous power-orbit comparison outside a small exceptional set

Continue the [density-one dyadic cutoff-shell comparison](https://github.com/eliottcassidy2000/each-problem/commit/e1fd8b8f94f26d76c7881aee5dbc380449113926) for the integral and fractional versions of the [Erdős #142 dossier means](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5). Put
```
B_j = sup over 2^j <= N < 2^(j+1) of
      max over p=2,3 of (1/N) sum_(n0<=n<=N) |E_p^f(n)−E_p^g(n)|.
```
Here f,g and E_p are as defined in the linked note. That proof gives sum_(J<=j<2J) B_j=O(sqrt J log J) for the actual progression-free quantities, with no assumption of a candidate profile.

Let λ range over 2^a3^b, a,b nonnegative integers. Fix β,γ>=0 with β<1 and β+γ<1/2. Except for a set of t∈[1,2] of Hausdorff dimension at most (1/2+γ)/(1−β), the following holds simultaneously for all sufficiently large such λ:
```
|log_2 N−λt| <= λ^β  implies
(1/N) sum_(n0<=n<=N) |E_p^f(n)−E_p^g(n)| <= λ^(−γ)
for both p=2,3 and every integer N in that window.
```
For β=0, applying the same argument separately to each fixed threshold 1/k and taking a countable union gives ordinary convergence of the difference, with exceptional dimension at most 1/2. The integer N may be selected adaptively inside the window. This lets the square and cube ladders reuse a single typical seed and does not identify either limiting signed mean.

Proof: for fixed λ, the possibly relevant j lie in [λ/2,4λ] for all large λ. The existing shell estimate and Markov show that at most O(λ^(1/2+γ) log λ) of those j can have B_j>λ^(−γ). For one such j, the seed t has to lie in [(j−λ^β)/λ,(j+1+λ^β)/λ], of length O(λ^(β−1)). The sum of their s-dimensional costs over all λ is finite for s>(1/2+γ)/(1−β), because sum_(a,b>=0) (2^a3^b)^(−δ) log(2^a3^b) converges for every δ>0. The limsup cover gives the claimed bound. The fixed-threshold version uses the same cover with constant depending on k. None of this excludes sparse exceptional physical cutoffs, proves that an actual extremizer's local deficits are regular at every scale, or determines the leading constant.
