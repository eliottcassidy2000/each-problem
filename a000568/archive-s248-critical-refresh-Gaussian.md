# The first tournament growth mode has a Gaussian limit

Source: [math Session 248, growth oscillator](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session248_recursive_symmetry_20261110/OSCILLATOR.md). It identifies centered cyclic-triangle count as the first nonconstant support ladder. This note recovers its static large-order law directly from the degree sequence.

For a uniform labeled tournament on n vertices let X_ij=+1 if i beats j and −1 otherwise, so X_ji=−X_ij, and let S_i=Σ_(j≠i)X_ij. Writing C for the number of cyclic triangles gives

    C−binom(n,3)/4 = −(Σ_i S_i²−n(n−1))/8.

Indeed each transitive triple is counted once by its source, so C=binom(n,3)−Σ_i binom(d_i,2), where d_i=(n−1+S_i)/2 and Σ S_i=0. The right-hand side is −1/4 times a sum of edge-variable products over the n·binom(n−1,2) unordered wedges, each signed by its center. Different wedges are orthogonal, agreeing with the archived variance.

It follows that the normalized triangle mode tends to a standard normal. Here is a direct moments proof. Expand the lth moment of the wedge sum in the independent undirected edge signs. A term is nonzero only when every edge variable occurs an even number of times. Make a multigraph whose vertices are those edge variables and whose edges are the l wedge occurrences. Each degree is positive and even. In a connected component with j wedge occurrences and v variable vertices one has v≤j; the original tournament edges underlying it form a connected graph, hence have at most v+1≤j+1 original vertices. The component has j≥2, so j+1≤3j/2, with equality only at j=2. Thus after division by the normalization of order n^(3l/2), the only surviving configurations are pairs of identical wedges on disjoint original vertex triples. Every other fixed overlap type loses a positive power of n; for fixed l there are finitely many types. The paired configurations contribute the Gaussian moments: their sign squares are one and the number of pairings of l occurrences gives (l−1)!! for even l (odd moments vanish in the limit). The Gaussian law is determined by these moments.

The law here is for the orbit-mass weighting of tournament classes, equivalently independent fair labeled arcs. It does not follow for a single fixed tournament, or from the oscillator spectrum without a separate moment argument. This is a one-time result; the archive's decay factor alone does not identify the full time process.
