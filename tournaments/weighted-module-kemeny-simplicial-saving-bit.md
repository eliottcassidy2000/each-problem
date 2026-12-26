# Exact weighted module reduction for simplicial tournament repair

For tournaments of order at least four, the [simplicial ranking classification](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/01-canon/theorems/THM-220-simplicial-redei.md) and [endpoint repair law](https://github.com/eliottcassidy2000/each-problem/commit/53939295c6e1de73a4a8c3ec2db116925c49a5b6) say that the minimum simplicial repair R(T) is the Kemeny backward-arc optimum K(T), less one exactly when some Kemeny-optimal order has its extreme arc backward.

Let T=Q[M_1,...,M_r], r≥2, a substitution into nonempty modules, with all intermodule arcs uniformly dictated by Q. Give quotient arc i,j cost w_i w_j, w_i=|M_i|. Let K_w(Q) be its weighted optimum.

**Theorem.**
1. K(T)=sum_i K(M_i)+K_w(Q).
2. K(T)−R(T)=1 iff some weighted Kemeny-optimal order of Q has its extreme arc backward. In particular the internal tournaments of the modules do not affect the saving bit. Equality of module weights or transitivity of the modules is not necessary.

Proof: sample independently one uniformly random representative of each module in any fine order. The expected weighted quotient backward cost equals the total cross-module backward cost of that fine order. Its intra-module cost is at least sum_i K(M_i). The lower bound is attained by making optimally ranked modules contiguous in a weighted optimal quotient order. For any fine optimum both lower bounds must be tight, so EVERY possible representative choice is a weighted optimum (the expectation is a finite positive-weight average of values bounded below by K_w).

If a fine optimum has backward extreme pair in distinct modules, sample those representatives to obtain backward extremes of a weighted optimum. If both extremes belong to the same module M, hold the other representatives fixed in their induced order U. Choosing the first or last representative from M gives two weighted optima (M,U) and (U,M). Let z be the last of U. In (U,M) the arc z→M must be forward, because swapping two adjacent vertices with a backward arc strictly reduces the positive weighted cost. Hence the extreme pair M,z of (M,U) is backward. Conversely, expand any weighted optimum with backward extremes into contiguous optimally ranked modules. The fine extremes again have a backward arc. Apply the endpoint law.

## Computation and a nonuniform-weight warning

For any induced subset S of quotient vertices, the weighted subset recurrence is
```
D(empty)=0
D(S)=min_v∈S [ D(S\{v}) + w_v sum_(u∈S\{v}, v→u) w_u ].
```
For endpoints i,j with j→i, test
```
D(Q\{i,j})+w_i w_j+
w_i sum_(u≠i,j, u→i)w_u + w_j sum_(u≠i,j, j→u)w_u = D(Q).
```
This gives all named quotient endpoint reads; the cost of the endpoint theorem is a fine edge (one), not the quotient weight w_i w_j. Given a modular decomposition of prime width at most r, compute K bottom-up with this weighted recurrence on each prime quotient of size ≤r; transitive quotients have zero cross cost and no backward-extreme optimum. The root quotient test gives R; the work is 2^O(r) times a polynomial in n, with no bound on the number or size of the substituted modules. This is an exact optimization result, not a count of all optimal shuffles.

Independent subset-DP comparison on 1,520 unequal random inflations of 2–5 modules, module sizes 1–3 and total order ≤11, verified both identities. Further, mask 41 on five labeled sites (lexicographic i<j bits, 1 means i→j), from the endpoint source, has unweighted K=2 and no saving. With weights (2,1,1,1,1) it has K_w=3 and a backward-extreme weighted optimum. Hence even doubling just one singleton into a transitive two-site module can change the saving bit. In particular it is the weighted named quotient, not the abstract unweighted isomorphism class, that carries the repair register.

Next test: count all fine optima by the language of module words for which every distinct-label full subsequence is a weighted optimal quotient permutation; the theorem only needs existence. If K−R=0 the near-transitive targets at cost K may come from ordinary orders at cost K+1 and need a separate one-extra-cost register.
