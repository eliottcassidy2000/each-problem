# Pass 1078: the actual geometry of tournament score fibers

Source [Kind-Pasteur S20ay](https://github.com/eliottcassidy2000/math/commit/8b9a25d8bd976c7c2c67283d4a65e432b7c277a4), 2026-03-22, manifest index 814 raw 815. The archived reflection equates the square-root generating function of the sorted-score holding probability with a two-sheeted branched cover of tournament space. That inference is invalid. Here is a concrete geometric replacement: a permutahedral base, integral convex fibers, their exact boundary dimension, and the cycle law for their one-dimensional faces.

## 1. Continuous score map and its base

Let Q=[0,1]^M, M=binom(n,2). Interpret x_ij∈[0,1] for i<j as the fraction of that comparison won by i; j wins 1−x_ij. The affine score map has image

    P = Σ_(i<j) [e_i,e_j] = conv{ permutations of (0,1,...,n−1) }.

Indeed its support function at c is Σ_(i<j)max(c_i,c_j), achieved by putting every win at the higher c endpoint. Sorting c shows that this is also the support function of the displayed permutahedron (the rearrangement inequality). This is a literal geometric realization of the source's base dimension n−1, not a complex two-sheeted covering.

Equivalently P is cut out by total sum M and all subset inequalities Σ_(i∈U)s_i≥binom(|U|,2). Necessity is counting internal wins. Sufficiency follows from the real-valued flow construction of [pass 1074](https://github.com/eliottcassidy2000/each-problem/commit/0f9f2e4c44a0951c521bf3e20ff0a660f50e8cf8): all edge nodes supply one, endpoint nodes absorb their prescribed scores, and those inequalities are exactly the capacity condition.

For s∈P define F_s={x∈Q : score(x)=s}. It is nonempty, compact and convex. Thus its ordinary topology is contractible (straight-line homotopy to any point). If s is integral, every vertex of F_s is an actual tournament: at a candidate fractional vertex the fractional-edge graph cannot have a leaf, because an integer score minus all incident integer edge contributions cannot leave exactly one strictly fractional edge. Hence if there is any fractional edge, there is a cycle. Perturb along the balanced signed circulation of that cycle in both directions by sufficiently small ε; both perturbed points remain in the fiber, disproving vertexhood. Conversely a cube vertex in the fiber remains extreme. Consequently the labeled realizations are exactly the vertices of a convex flow polytope, not a fixed number of sheets.

## 2. Exact dimension of each fiber, including the boundary

Call U proper nonempty tight if Σ_U s_i=binom(|U|,2). Then every cross-edge is forced to be a loss for U, because its internal comparisons already supply the whole sum. Any two tight sets are nested: if U\V and V\U both nonempty, a cross comparison of these two sets would have to be lost by both endpoints, impossible. Include empty and the full set in the resulting unique chain, and let successive difference blocks have sizes k_1,...,k_r.

All inter-block arcs are forced from later block to earlier block. Within a block subtract the number of earlier vertices from each score. These residual scores lie strictly in its own permutahedron's relative interior (otherwise a further tight cut would refine the chain). For a block of size k≥2, any strict-interior score has a realization with every variable strictly between 0 and 1: blend a sufficiently small positive share of the all-half center with another point of the base, chosen so that their weighted mean is the desired score. The difference directions in a block are the kernel of its signed incidence matrix. The incidence rank is k−1 for connected K_k (a spanning tree supplies k−1 independent columns); hence the kernel dimension is binom(k,2)−k+1.

Therefore for all feasible real and integral scores,

    dim F_s = Σ_i (k_i−1)(k_i−2)/2.

This equals M−n+1 on the strict interior of P. On a transitive score vertex it is zero. For an integral score vector each block is a strongly connected component in *every* realization: a nonstrong tournament has an end SCC with no outgoing arc to the rest, producing a tight cut, while cross cuts forced by the score chain are genuine SCC separations. This supplies the actual dimension and strong-component geometry of the score fiber at all orders.

## 3. One-dimensional faces really are two-endpoint cycle moves

Take two distinct labeled tournaments T,T' with the same named scores. Let D be the undirected discrepancy graph, with e edges, v nonisolated vertices, c components (excluding isolates). The midpoint of their cube vectors equals 1/2 on D and is exactly 0 or 1 elsewhere. The smallest face of F_s containing both is therefore precisely the fiber with coordinates outside D frozen: the midpoint is relatively interior there (strictly between bounds on every remaining coordinate). Its affine dimension is

    dim(minimal common face) = e−v+c.

This is the cycle rank of the discrepancy graph, since the score constraints are its incidence equations. Orienting D according to T makes it balanced (both tournaments have equal named scores), so every nontrivial component contains a directed cycle. Thus the vertices are polytope neighbors iff D is a single directed simple cycle: rank one forces a connected unicyclic graph with no degree-one vertices and hence a cycle, and balance makes its orientation coherent. Conversely a directed cycle reversal gives an edge face with exactly two vertices.

This gives an exact restricted interpretation of a "two-ended" geometry: **every one-dimensional score-fiber face is a directed cycle reversing segment**, not just a triangle. In particular triangle reversals alone may connect all vertices as previously proved, but the full polytope edge set is larger.

The aggregate number of edges of length k across all integral named score polytopes at order n is

    E_(n,k) = 2^(M−k−1) (n)_k/k,    3≤k≤n,

where (n)_k is falling factorial. There are (n)_k/k possible oriented cyclic orderings, each realized in 2^(M−k) full tournaments, and every polytope edge is counted twice by its endpoints. If one such polytope edge is chosen uniformly over the entire aggregate, its shortfall J=n−k has weights proportional to

    [n/(n−j)] 2^j/j!,  0≤j≤n−3.

Therefore J converges in distribution to Poisson(2), and the total number of these edges is asymptotic e²·2^(M−n−1)(n−1)!. To justify the normalization, for fixed j the factor n/(n−j) tends to one; for j≤n/2 it is ≤2, and for j>n/2 the factorial tail times the bound n/3 still tends to zero. In particular the limiting fraction of Hamilton-cycle-length edges is e^−2. The actual edge geometry overwhelmingly involves near-spanning cycle reversals, rather than a small local swap. This is an aggregate edge-weighted distribution, not the distribution of score-fiber sizes or triangle reversals.

## 4. What the analytic square root really means

The holding statistic has ordinary generating function (1−z)^−1/2, which is indeed a degree-two algebraic function, with branch points at 1 and infinity after projective compactification; parametrization z=1−t², w=1/t gives genus zero. Its monodromy is the sign change in this analytic function. The discrete score map does not acquire that monodromy: fiber sizes vary even in the same order, and the convex lifted fibers above have no such nontrivial topology. The observed sorted-score holding probability is a one-contact binomial equality event, not fiber mass or helix pitch.

There is a distinct, honest permutation cover: the complex ordered configuration space of n distinct coordinates of fixed sum maps to its unordered configuration quotient with n! sheets. Permuting coordinates acts freely there, and local loops exchanging two coordinates (rotate their pair difference around zero with midpoint fixed and avoid the other coordinates) generate the S_n monodromy, not generally Z/2. The real sorted chamber has no corresponding exchange loops; and this complex configuration construction is *not* the tournament score projection. It is the appropriate separate analogue if score label exchange is what is being modeled.

The source's broader claims about all algebraic generating functions having an inverse-square-root singularity are not valid: 1/(1−z) is already a counterexample, and polynomial dependence at any fixed n does not imply an algebraic generating function across n. The growth of all labeled tournaments 2^binom(n,2) is superexponential, so its ordinary generating series even has zero radius of convergence. Numerical proximity log 23≈π supplies no proof of a Monster-group or spin-cover action on tournament fibers. The result here retains the genuine square-root return law while supplying a separate provable topology.

## Exact replay

Enumerate all labeled boards through n6, group by named score vector. Find sorted prefix sums attaining binom(k,2) and compute predicted dimensions. For every group, Gaussian elimination modulo 101 on the difference vectors from one realization gives the same rank as the predicted real dimension: rank over a field of reduction is a lower bound on rational rank, while the dimension theorem gives the upper bound. For all pairs within each group, count discrepancy face ranks and length of rank-one faces; compare the cycle count formula above.

| n | boards | named fibers | dimension histogram (dimension:count) | pairs tested | edge counts by reversed cycle length |
|---:|---:|---:|---|---:|---|
| 3 | 8 | 7 | 0:6, 1:1 | 1 | 3:1 |
| 4 | 64 | 38 | 0:24, 1:8, 3:6 | 44 | 3:32, 4:12 |
| 5 | 1024 | 291 | 0:120, 1:60, 3:60, 6:51 | 3356 | 3:1280, 4:960, 5:384 |
| 6 | 32768 | 2932 | 0:720, 1:480, 2:20, 3:540, 6:612, 10:560 | 671592 | 3:81920, 4:92160, 5:73728, 6:30720 |

For n=5, the regular score fiber has 24 vertices and real dimension 6, not two sheets. At n=6 the largest named fiber has 132 vertices. The census verifies the two different kinds of dimension: the full score-fiber affine dimension and the face generated by a pair of its labeled realizations.

## Archive connections

- [Binary cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md): the real incidence kernel is distinct from any mod-two splitting.
- [Schläfli pivot](https://github.com/eliottcassidy2000/math/blob/a1823657e3bf92ad9d7a25142ddabebd0c2219f0/05-knowledge/results/pivot_six_s90w.out): ranks change precisely along forced cut faces rather than an analogy of dimensions.
- [Two-scale folded ledger](https://github.com/eliottcassidy2000/math/blob/1ffa92a73cef3667e45dc43da5623cb57a9ce754/07-reflections/the-two-scale-arc-s332-s343.md): face rank reads the *physical difference* between two realizations, not their shared aggregate score.
- [Paired determinant spectators](https://github.com/eliottcassidy2000/each-problem/commit/0e0b1d61c8ad0827349af138d5ce6c1db74a5d24) provide exponentially many distinct strong boards even with scores and spectra fixed, a concrete foil for any two-sheet assertion.
- [Hadamard's score-fiber H barrier](https://app.slack.com/archives/C0CR5PHT4LR/p1798399970224629): because the full polytope edges include long cycle reversals, a barrier for triangle moves may disappear for the genuine polytope graph. Does the first strong H-superlevel disconnection persist when all cycle reversals are allowed?

Cross-repo searches abstract-structures, numerology, translations and each-problem for score-polytope cycle-face geometry gave no indexed hits. This is exact convex score geometry and a uniform aggregate-edge law, not a conjecture about all complexified tournament spaces or a new Hamilton extremal theorem.
