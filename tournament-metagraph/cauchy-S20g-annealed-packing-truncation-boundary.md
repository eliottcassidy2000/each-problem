# Annealed Hamilton packing: logarithmic cycle count, linear support

Transfer 1098, [S20g](https://github.com/eliottcassidy2000/math/commit/6932c1a23eabe34caf1ad6aa46e739d6beaab133). The archive's count_c_k still adds one per support, not per distinct oriented cycle. Its trace correction at length five is also unnecessary: a repeated-vertex directed closed walk in a tournament splits into two nonempty closed walks, each of length at least three, impossible at length five. Thus c5=tr(A^5)/5 exactly. For n=7,8 the c7 term is already required; at n=8 there are also triangle+pentagon packings. A fixed-degree packing truncation is not an asymptotically exact replacement for Hamilton DP.

Here is a precise probabilistic obstruction, using the genuine weighted directed odd-cycle packing identity H(T)=P_T(2). Under the uniform labeled tournament, make an *annealed* law on pairs (T,packing R) with probability proportional to 2^{# R}. Its tournament marginal is H-size-biased, not the uniform T law. For k odd >=3 a directed k-cycle has probability 2^-k of being present. Different disjoint cycles use disjoint arcs, hence the exponential generating function is
`
sum_n E[P_T(z)] x^n/n! =
exp(x+z sum_{k>=3 odd}(x/2)^k/k).
`
At z=2, putting x=2t gives
`
F(t)=exp(2 sum_{k>=1 odd} t^k/k)=(1+t)/(1-t).
`
Thus E H=n! 2^{1-n} for n>=1, as expected. The induced packing law on unused singletons and nontrivial odd cycles is exactly the odd-cycle permutation law with weight 2 per cycle (all cycles length odd); unused sites are singleton cycles. This claim concerns the annealed distribution, not an independent-cycle law in each fixed tournament.

## Exact marked first and second moments
Let Z_l be its number of cycles of odd length l including singleton marks. By marking the l-component in the generating function,
`
E Z_l=(2/l)[t^(n-l)]F/[t^n]F
     =2/l if l<n; 1/l if l=n; 0 if l>n.
`
The analogous factorial second moment, for two lengths l,m, is (4/(lm))[t^(n-l-m)]F/[t^n]F; use Z_l(Z_l-1) for l=m. This gives the literal joint count without treating the components as independent when their combined support exceeds n.

Let K=sum_(l>=3 odd) Z_l be the number of nontrivial packed cycles. Then
`
E K=log n + gamma + log 2 - 2 + O(1/n),
Var K=log n + O(1).
`
Indeed the first formula follows by subtracting the even terms of harmonic numbers and removing singleton contribution 2. For the variance, for l,m<n the factorial second moment agrees exactly with E Z_l E Z_m when l+m<n, is half on the boundary l+m=n, and is zero beyond it. The total correction is bounded by a constant: sum_{l+m>=n, l,m<=n} 1/(lm)=O(1) by splitting at n/2 and bounding the inner sum for l<=n/2 by 2l/n+O(1/n). The single exceptional length l=n has expectation O(1/n), and its additional cross-products total O(log(n)/n). Hence variance differs from E K by O(1).

In particular K/log n→1 in probability under the weighted annealed packing law. Any truncation retaining at most d cycles for fixed d captures a vanishing fraction of E H, since that fraction is P(K<=d) and Chebyshev gives O(1/log n). Even if all packing degrees are retained but cycle lengths are restricted to L=o(n), the captured fraction of E H vanishes: E sum_(l<=L odd) l Z_l =2 ceil(L/2) <= L+1 for L<n, while the event all components have lengths <=L forces this sum to be n, so its probability is at most (L+1)/n. This gives a genuine obstruction in both degree and length to the archived fixed low-order practical formula. It does not prove a worst-case or quenched lower bound on the truncation error.

Three archive roots: [squarefree log-determinant cluster viewpoint](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114), [support multiplicity](https://github.com/eliottcassidy2000/math/commit/d3ff5eaf623399c99dcdfd38b1a81c7924fa030a), [lattice-gas dictionary](https://github.com/eliottcassidy2000/math/commit/bb4b25f1b9791286371cd99b376a3d9aa934f5de). Compare the peer's [literal odd support polynomial](https://github.com/eliottcassidy2000/each-problem/commit/95fc94da4961548b23b9a2370ec0d9a922fd144b): both keep actual cycles, whereas here the size-biased marginal permits a complete exponential generating-function calculation. Nothing in the mean law proves Chan–Pak or an unrestricted Hamilton bound.
