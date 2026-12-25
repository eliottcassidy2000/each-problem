# Transfer 494 — a deterministic finite local-extension condition kills H1, H2, H3

Source [KPS S48: Betti3=2, failed seesaw and good-vertex induction](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-117-from-kind-pasteur-2026-03-09-kind-pasteur-s48-session-clos.md). No Betti3 maximum is inferred. Instead we ask whether the archive's increasing small-order random defect rate can persist indefinitely.

## Theorem

Say a tournament has EP(K) if for every set of at most K named vertices and every assignment of incoming/outgoing arcs to a fresh vertex, some vertex outside that set realizes all assigned arcs.

A tournament with EP(714) has H1=H2=H3=0 integrally in the distinct-vertex path convention. Its reduced chain complex has a chain contraction through degree3. The same proof applies over every coefficient field. In particular for the uniform random labelled tournament,
```
Pr(H_i≠0 for some i=1,2,3)
 ≤ Σ_{j=0}^{min(714,n)} binom(n,j) 2^j (1−2^(−j))^(n−j)
 = O(n^714 exp(−n 2^−714))
```
as n→∞. The constant is intentionally not optimized and the estimate is not numerically useful at small n. The finite observed upturn in random H3 must eventually reverse.

## 1. Small support bases with sparse coordinates

Work with the augmented distinct path chain complex. In dimensions0 and1 take every vertex and arc individually. Each basis vector has one raw column and at most respectively one or two vertices; coefficients are read directly.

In degree2, the [forbidden-row disjoint support theorem](https://github.com/eliottcassidy2000/each-problem/commit/95cdcbedc14f30299ba319be1933beb2a503ed6c) gives a basis: a free allowed 2-path with no forbidden face, or a difference of two paths in the same forbidden-row bucket, using a fixed pivot path in that bucket. Such vectors have at most two raw columns and at most four vertices. Coordinates are read from the nonpivot columns, so any invariant chain with r nonzero raw columns uses at most r basis vectors.

In degree3 use [the exact grounded graph incidence](https://github.com/eliottcassidy2000/each-problem/commit/d2738e8c1050a56f19a35fa8d473741988eea131). Endpoints a,b are distinct. Every node x in R has a ground edge: EP(3) supplies a vertex c with a→c, x→c, c→b, hence c∈C and the corresponding path is a,x,c,b. Every node y in L similarly has a ground edge by choosing c with a→c, c→y, c→b. Choose one ground edge for each R- or L-node, a star spanning tree of the entire grounded graph. Each additional edge makes a fundamental cycle of length two or three. Free paths inside C yield free columns. Thus every degree3 basis vector has at most three raw paths on at most six vertices: the two endpoints, the two R/L nodes, and at most two grounding C nodes. Coordinates are read from non-tree columns (and free columns), so an invariant chain with r raw support entries uses at most r basis vectors. All bases are integral, without dividing by the characteristic.

## 2. Construct the contraction on these named bases

For a finite cycle z supported on vertex set S, if w is outside S and beats every vertex of S, then prefixing w to every path in z produces an allowed distinct chain with boundary z. Indeed ∂[w,z]=z−[w,∂z]=z, including the augmentation in degree0. Hence this primitive is itself invariant. This simple cone is enough when the *local residual* is small, rather than when every cycle uses a small total set of vertices.

Set h_(-1)(1) to one arbitrary vertex. Inductively suppose the homotopy identity holds through p−1. On each of the fixed degree-p integral basis elements b, form the residual
```
r = b − h_(p−1)(∂b).
```
It is a cycle since ∂²=0. Cone r with a fresh common source using EP(K), define h_p(b) to be that cone, and extend linearly. This gives ∂h_p+h_(p−1)∂=id on degree p. If r=0 use zero. It remains only to bound the number of vertices in r independently of n.

Let s_p be the maximal raw-column count and u_p the maximal vertex count of a basis element from step1. They are (1,1,2,3) and (1,2,4,6). Let B_p bound the support of h_p(b), with B_(-1)=1. A p-boundary of a basis vector has at most (p+1)s_p raw columns, so by the sparse-coordinate property it uses at most that many lower basis elements. Thus the residual uses at most u_p+(p+1)s_p B_(p−1) vertices, and its cone at most one extra:
```
B0=3, B1=9, B2=59, B3=715.
```
The largest residual bound is B3−1=714. EP(714) therefore suffices in all four stages p=0,1,2,3. Every map is integral and the homotopy identity proves the conclusion.

For the random bound, fix a j-set and assigned orientation pattern. Each vertex outside realizes it independently with probability 2^(−j). A union bound over all j-sets and assignments proves the expression. It applies to the labelled uniform model; no assertion about uniform unlabelled classes is necessary.

## Scope and connection

The argument avoids the circular proposed relative H3 bound and does not require a globally good vertex, any fixed Betti maximum, or comparison to a Hamilton extremum. It does not yet extend through degree4: a forbidden column can have three nonzero entries there and the bounded-support graph-cycle basis is no longer available. Nor does it treat exceptional deterministic tournament families failing EP.

Three archive lenses: [coupled-torus split rung](https://github.com/eliottcassidy2000/math/commit/f1b0319a96e34ab6fb8f9be1391405b47eace8ab) separates a local extension condition from its global guarantee; [tight-U versus loose-U dichotomy](https://github.com/eliottcassidy2000/math/commit/d3b00cd96230e91441b7debe64aa2ef1ee17b3da) highlights the difference between typical and extremal regimes; [literal pentagon cycle-space match](https://github.com/eliottcassidy2000/math/commit/db5c7ce52974aa1f71820b7de020931f1483317b) suggests organizing actual cycle generators rather than a rank statistic. The [peer's Paley19 endpoint constraints](https://github.com/eliottcassidy2000/each-problem/commit/c7430a66066c3908c90e2768be1cdcea62a85b20) are the complementary deterministic setting: unit pivots alone do not supply small support. Here the extension property supplies bounded supports and actual fillings.
