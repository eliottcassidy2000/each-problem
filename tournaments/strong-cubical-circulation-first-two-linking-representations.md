# Strong tournament circulation complement: first two linking bands and relabeling signs

Extension of [Lagrange's cut-subspace model and first linking group](https://app.slack.com/archives/C0CR5PHT4LR/p1798272190979659?thread_ts=1798068356.969559&cid=C0CR5PHT4LR), with the [equivariant circulation retraction](https://app.slack.com/archives/C0CR5PHT4LR/p1798271517029729?thread_ts=1797987000.299619&cid=C0CR5PHT4LR). We use that model of the cubical strong-orientation complex, not the simple flip graph.

Let n≥7, r=(n−1)(n−2)/2, D=r−1. In the circulation sphere S^D, remove the subspaces of flows vanishing on all edges of a nontrivial cut. For a cut with side size a, its circulation codimension is a(n−a)−1. Let Y be the complement. Then the first two reduced integral homology groups are
`
H_(n−3)(Y)=Z^n, H_(2n−7)(Y)=Z^binom(n,2),
`
with all reduced groups of intervening degrees zero. As representations of S_n over Q, the first is sgn⊗Q^n (permutation action on named vertices). The second is induced from S₂×S_(n−2) to S_n of sign^(n−1) on S₂ and trivial on S_(n−2). Converse acts on the first by (−1)^(n−2) and on the second by −1. In particular after relabeling alone, the first group has no invariant rational class; the second has one iff n is odd. If converse also identified this second rational class disappears.

## Topological calculation

Write Z for the forbidden union and Z₁ for its n isolated-vertex spheres. A cut of size2 contributes no extra subspace: a component on two vertices has zero circulation, so it is already the intersection of its two isolated-vertex subspaces. All remaining cuts have dimension at most D−(3n−10). Their finite union and its intersection with Z₁ have at most that dimension. By Mayer–Vietoris, adding them cannot affect union homology in degrees >D−3n+11. This includes the two bands below and their intervening degrees, for n≥7.

The intersection of k named isolated-vertex spheres is the circulation sphere of K_(n−k), empty if n−k<3. For nonempty intersections its dimension is D−C_k where C_k=r_n−r_(n−k)=k(2n−k−3)/2. Apply the finite Mayer–Vietoris union spectral sequence for the compatible spherical subcomplexes, with E¹_{k−1,q} the direct sum over k-fold intersections. Its uppermost positive-q terms are:
- k=1: total degree D−n+2, n sphere classes;
- k=2: total degree D−2n+6, binom(n,2) pair-intersection sphere classes.
For k≥3 the largest possible total degree is ≤D−3n+11 (C_k−k increases for 3≤k≤n−3). The q=0 row cannot enter these two bands: k−1≤n−4<D−2n+6−1 for n≥7. Consequently neither of the two displayed positive-q terms admits an incoming or outgoing nonzero differential (the k=2 to k=1 row at its q has zero homology, and all other possible terms are too low; the k=1 band has no outgoing differential). All intervening total degrees vanish. The two groups are free, each in a unique filtration position. Alexander duality carries union cohomology in degree i to complement homology in degree D−1−i, proving n−3 and 2n−7.

## Named sign actions

The circulation space of K_n is Λ² V_n where V_n is the sum-zero real permutation representation. Its determinant on a permutation σ is (sgn σ)^(n−2). On an isolated-vertex sphere's stabilizer S_(n−1), the ambient circulation determinant divided by the subspace determinant is sgn σ, since the exponents differ by one. Alexander duality twists by ambient orientation, giving precisely that normal sign (inverse signs are identical). Inducing this one-dimensional representation gives sgn⊗permutation.

On a two-isolated-vertex intersection, stabilizer S₂×S_(n−2) acts in the subspace Λ² V_(n−2) only through the second factor. The normal determinant ratio is (sgn on S₂)^(n−2), while the ordered two-cover term in the union spectral sequence contributes one additional sign when interchanging its two named isolated vertices. Therefore the resulting character is (sgn on S₂)^(n−1), trivial on S_(n−2). Induction gives the stated second representation.

Converse is -I on every circulation space and commutes with all permutations; the first normal codimension is n−2 and the pair normal codimension is 2n−5, so the two signs are (−1)^(n−2) and −1; converse does not permute pair names. Rational cohomology of a finite group quotient is the invariant part after equivariant triangulation. Frobenius reciprocity yields the claimed invariant dimensions (0 in the first band; 1 in the second iff n odd, killed by converse). The argument does not infer integral quotient homology, full homotopy type beyond the circulation model, or graph-connectivity bounds.
