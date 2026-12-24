# Deletion ratio Pareto front and cyclic two-apex wrapper: exact minima through order nine

Pass 305/5413, actual41 raw42, [KPS S18g](https://github.com/eliottcassidy2000/math/commit/6c63e0b5b8b0959e957758748d0684999fff876d). The archive's deletion ratio R(T)=Σ_v H(T−v)/H(T) first ceases to be minimized by an H-maximizer at n7. We classify the complete Pareto front through n9, find an exact common mechanism among the n7,8,9 minimizers, and prove R→2 uniformly on all regular tournaments using the existing weighted-apex asymptotic.

## Exact finite Pareto fronts

A point dominates another when H is at least as large and R at most as large, with one strict. Write each pair below as (H, numerator Σ H(T−v)); comparison of R uses exact cross products.
* n=3: (3,3)
* n=4: (5,8)
* n=5: (15,21)
* n=6: (45,66)
* n=7: (189,315); (175,287); (135,215); (123,195)
* n=8: (661,1132); (577,980); (573,956); (477,756)
* n=9: (3357,5949); (3267,5661); (2823,4857); (2721,4581); (2535,4245); (2163,3549).

The minimizers at n7,8,9 are each a UNIQUE ordinary class with respective R=195/123,756/477,3549/2163 (about 1.5854,1.5849,1.6408). For n9 the unique global max (H3357) instead has R=5949/3357≈1.7721. At n8 among the six max classes H661, numerators are 1132,1180,1168,1168,1188,1188, so even that top scalar H does not fix the deletion ratio. At n6 the ratio chooses one of two max classes, exactly H45 with uniform deletion H11.

For n≤8 enumerate every ordinary class as in prior passes and compute all subset Hamilton counts by endpoint DP. At n9 use all 1,761,280 apex extensions of the 6880 old classes; the H and its deletion numerator are BOTH quadratic functions of the new apex mask. In the [endpoint register](https://github.com/eliottcassidy2000/each-problem/commit/bd562b702232f248cc3235260b2ae6a1bbc072bf), define the linear endpoint vectors and W_ij for the old set V and also for each V−v (using the same old full-subset DP). Summing the eight smaller registers gives the numerator polynomial plus constant H(V), which is the deletion of the new apex. Evaluate all masks, retain the minimum numerator at each H, then scan decreasing H by exact ratio comparisons. This covers all tournaments without n9 canonicalization until ties. The three tied minimum presentations at n9 canonicalize to the same ordinary class 17578112. Direct endpoint DP independently confirms deletion deck (175,457,457,457,457,457,457,457,175).

## Common mechanism: a cyclic two-apex wrapper

For any old tournament A, add x,y with A→x→y→A. Both ports are forced: x's only outneighbor is y, y's only inneighbor is x. A Hamilton path either starts at y and ends at x with a full old Hamilton path between, or traverses x→y consecutively with old paths on both sides. Thus
  H(W(A)) = H(A) + Σ_{S⊆V(A)} H(A[S]) H(A[V−S]).
Set H(empty)=1. Every deletion of either port leaves a source/sink cone and has H=H(A). Each old deletion is W(A−v). This exact wrapper structure describes all three unique minimizers n7,8,9:
* n7 inner order5/H15 (nonregular H-max chamber), convolution108, parent123.
* n8 inner order6/H45 (low-R type), convolution432, parent477.
* n9 inner order7/H175 (NOT global H189), convolution1988, parent2163.
This is an observed exact small-order minimizer family, not a proof of global R-optimality for general n.

Introduce physical packing polynomial P_A(z,x)=Σ_{C disjoint odd-cycle collection} z^{#uncovered sites} x^{#cycles}; H(A)=P_A(1,2). The convolution is **P_A(2,4)**: color each old covered cycle and each uncovered site by its assigned shore, giving 2^{#cycles+#uncovered} choices in addition to the original 2^{#cycles} weight. Also Σ_v P_{A−v}(z,x)=∂_z P_A(z,x), because a deletion can be applied at each uncovered site and removes exactly one z. Hence
  R(W(A)) =
   [2P_A(1,2)+∂_z P_A(1,2)+∂_z P_A(2,4)] /
   [P_A(1,2)+P_A(2,4)].
This is an exact all-order bivariate identity explaining why the two-apex wrapper prices covered cycles differently from the parent count. It also generalizes the archived deletion-sum identity beyond the x=2 slice.

## Uniform regular asymptotic: R loses its discriminating power

For every sequence of regular tournaments T_n, even with nonquasirandom macro-modes, R(T_n)→2 uniformly. This follows from [Divoux–Wang Props4.1 and5.1](https://arxiv.org/html/2610.23755v1) and the [weighted-apex deduction](https://github.com/eliottcassidy2000/each-problem/commit/094cece203a187d1ccad7b2fc812f0a80e62a8e6). More explicitly:

For T regular let S be the skew sign matrix. Its singular values come in pairs, so ||S/n||op≤sqrt(n(n−1)/2)/n<1/sqrt2. The augmented uniform-apex matrix on M=n+1 sites is J_M+K, where K is zero at the apex and S/M on original sites. It is doubly stochastic and bounded entrywise by 2/M. For any T−v, perform the same weighted-apex construction (now M=n); row/column defects have l∞ O(1/n), l² O(n^−1/2). Proposition4.1 gives Sinkhorn log scalings with l² O(n^−1/2), l∞ o(1); total scaling exponent o(1) because the original total mass is exactly M and defects are small. The centered matrix B differs in Frobenius norm by o(1) from the retained skew block and has tr B=o(1). Padding dimensions, the two normalized skew blocks differ by O(n^−1/2) in Frobenius norm (a single row/column plus normalization change). They have uniformly bounded Frobenius norm and operator norm ≤1/sqrt2+o(1). Thus the two determinant ratios of Proposition5.1 agree up to 1+o(1): use the convergent trace-log series, with trace differences for degrees ≥2 controlled by the Frobenius perturbation and geometric operator factor; degree1 traces are both o(1). Apex normalization gives identical mean-normalized path counts up to factor 1+o(1), uniformly in the deleted site, so H(T−v)/H(T)=(2/n)(1+o(1)). Summation gives R→2.

In particular regular quasirandom and cyclic interval tournaments, whose normalized H limits are e and cosh(1)/cos(1), have the same deletion-ratio limit. This is a deduction from existing asymptotic estimates, not a new Szele theorem. It shows that this variational statistic is insensitive to leading extremal differences across regular families.

Three archive lenses: [S18g deletion ratio](https://github.com/eliottcassidy2000/math/commit/6c63e0b5b8b0959e957758748d0684999fff876d), [two-apex packing padding](https://github.com/eliottcassidy2000/each-problem/commit/4e3a95334390d44bb1d2e6c870e605b9251b0a0b), [Paley deletion spectral stability](https://github.com/eliottcassidy2000/each-problem/commit/ac0992dc3ccf34f752598cf5f75edfb02c73a56f). The [Hamilton-weighted factorial moment law](https://github.com/eliottcassidy2000/each-problem/commit/c4180e548c50f843326d82eea5346dc15ac94a66) likewise marks uncovered sites rather than only cycle count. No general R lower bound or classification of large-order minimizers claimed.
