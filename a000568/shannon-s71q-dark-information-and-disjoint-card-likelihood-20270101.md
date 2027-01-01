# Transfer 646: dark information and disjoint-card planted likelihood

Read actual [opus S71q](https://github.com/eliottcassidy2000/math/commit/483a25d3d5d27a0c1bf7a8f12e4d5f59f3f15ff5), script symbolic_abstract_S71q.py (1188 lines, especially Part 3). The proposed constant 27% information fraction is a small-order observation and impossible asymptotically.

Let T be uniformly random on n labeled sites, H=H(T), m=binom(n,2), mu=n!/2^(n-1). The information about T retained by H is exactly its discrete entropy Ent(H) in bits, since H is a deterministic function. At once Ent(H)<=log2(n!), hence Ent(H)/m=O(log n/n)→0; the dark information fraction tends to one. This holds separately for odd and even n. The stronger quantitative bounds below use the [proved exact Walsh variance and smooth Gaussian replacement](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38).

Upper: H is odd, so set X=(H-1)/2 and add independent uniform noise on [-1/2,1/2]. The continuous entropy of X+noise equals the discrete entropy of H (disjoint unit cells); variance is Var(H)/4+1/12. Gaussian maximal entropy (from KL nonnegativity) gives
```
Ent(H) <= (1/2)log2(2 pi e (Var(H)/4+1/12))
       = log2(mu) - (1/2)log2 n + (1/2)log2(pi e) + o(1).
```

Lower: in the source CLT proof, F=sqrt(n/2)(H/mu-1) differs by an L2 error O(n^-1/2) from its degree-two polynomial P. The replacement comparison for P and the corresponding Gaussian quadratic form has error O(n^-1 ||f'''||_infty) for smooth f, uniformly in translates. In the Gaussian model the difference from a centered and scaled chi-square on n-1 degrees of freedom has L2 norm O(n^-1/2), by the diagonal correction. The latter variable has a uniformly bounded density for n>=4, by the explicit gamma density and Stirling. For an arbitrary center x use a smooth bump equal to one on [x-delta,x+delta], supported in [x-2delta,x+2delta], third derivative O(delta^-3), bounded by one. Markov on the two L2 errors and Gaussian comparison give
```
sup_x P(F=x) <= C(delta + 1/(n delta^3) + 1/(n delta^2)).
```
Take delta=n^-1/4: the largest atom is O(n^-1/4), hence Ent(H)>= (1/4)log2 n-O(1). This is not a local limit theorem and does not prove exact entropy order.

## Exact disjoint-card dependence under the planted Hamilton path law

From [S71p planted law](https://github.com/eliottcassidy2000/each-problem/commit/427745ac96e899f1907bdc4b17c89f43be1a67aa) P has likelihood H/mu relative to counting U. Weil's [marked four-card reply](https://app.slack.com/archives/C0CR5PHT4LR/p1798767706928979) keeps the literal triangle wings. There is a closed expression for arbitrary marked induced card T_S of size k: let P_r(T_S) count ordered covers of S by r nonempty directed paths (singletons allowed). Then
```
E_U[H/mu | T_S] = (n-k)!/n! sum_r binom(n-k+1,r) 2^(k-r) P_r(T_S).
```
Indeed a compatible permutation consists of k marked sites in r consecutive marked runs, plus the n-k unmarked sites in arbitrary order. Choose r of their n-k+1 gaps and place the ordered path cover there. Exactly k-r arcs have already been revealed, and all other required arcs contribute their fair probabilities. This covers both parities and all marked sizes, including k=n.

In particular let A_1,...,A_j be vertex-disjoint marked triples and C_i indicate their being directed triangles (rather than transitive). For n>=3j, under the planted law the exact joint success probability is
```
P(C_1=...=C_j=1) = 4^-j sum_{s=0}^j binom(j,s) 6^s/(n)_{2s}.
```
Proof by Walsh support: each triangle indicator has constant 1/4 and three signed degree-two wedges of magnitude 1/4. With signs chosen outward at their middle vertex, the coefficients are -1/4 because a cyclic triangle has opposite outward signs. The normalized path coefficient for a forest of s disjoint two-edge wedges is (-1)^s 2^s/(n)_{2s}: each wedge is one oriented contiguous path with two orientations, contracting selected edges leaves (n-2s)! orders. Multiplying coefficients and counting 3^s named wedge selections proves the formula. Under counting U the triple indicators are independent. Under P they are STRICTLY positively correlated even on disjoint vertex banks:
```
Cov(C_1,C_2) = (9/4)(1/(n)_4 - 1/(n)_2^2)>0, n>=6.
```
This asymptotically behaves as 9/n^5. More generally represent the joint all-success moments as E[(1+6/Y²)^j]/4^j for Y gamma(n+1,1), using E[Y^(-2s)]=1/(n)_{2s}. The gamma factor exceeds one in the small-Y tail, so it is a moment identity, NOT by itself a genuine Bernoulli mixture. All-success events on disjoint collections of marked triples have strictly positive covariance by the monotonicity of their gamma polynomials. This is stronger than the finite null intersection rule for these two banks, but does not establish general association, infinite extendibility, or Borel P5 representation.

Archive: [complete lex-context path cover](https://github.com/eliottcassidy2000/math/commit/9d31c1f01af809b73750454cd539ccdc322fa81d), [polynomial hidden wall fibers](https://github.com/eliottcassidy2000/math/blob/14cde3f65cd176d4515efad9c869fddb61d84dd9/research/gilbreath_cap_two_exact_wall_fibers_and_constant_stack_20261213.md), [marked Gram volumes](https://github.com/eliottcassidy2000/math/blob/c5451c74a294133f71ff791d5501bd2b51f94e93/research/shannon-bsd-joint-volume-tournament-replication-and-marked-fifth-vertex.md). The source's symbolic language/HP presheaf does not change the information bound, nor is a sheaf of induced Hamilton paths automatic (restriction can break adjacency).
