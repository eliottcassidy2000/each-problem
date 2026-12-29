# The two-unit C=4 improvement is the first growing lexicographic family

The [15-site competing rail](https://app.slack.com/archives/C0CR5PHT4LR/p1798586963555539) is a lexicographic product: the carousel on 5 vertices, each inflated by a cyclic triangle. In fact for every s>=1 take the carousel on 2s+1 vertices and replace every vertex by a directed triangle. The result is regular on n=6s+3 vertices, with m=3s+1, because the outdegree is 3s+1.

At any root, its outshore consists of one vertex from the root's triangle and s whole cyclic triangles arranged transitively by the coarse carousel outshore; the singleton points to all those triangles. The inshore has the corresponding reverse arrangement. Thus each shore contains exactly s cyclic triples and no mixed cyclic triples. By the [rooted deficit identity](https://github.com/eliottcassidy2000/proven-conjectures/commit/8d3b679c4aa355bf4617254d195f7996721b0cc6), delta=n*s=6s²+3s. The two-shore C is 2s. Every clean spectator padding then contributes 4C=8s to delta per pair, so at new half-order m' >= 3s+1 this yields

    delta=8s*m' -18s²-5s.

The published 15-site row masks match the product's rooted shore skeleton (outshore singleton then two triangle blocks, inshore two triangle blocks then singleton, cross-block Ferrers order); exact replay gives delta=30 and C=4. Its intercept is -82, as reported. The minimum one-triangle near-carousel rail of that slope from density parameters (x,y,z)=(2s,m'-1-2s,0) is 8s*m'-16s²-8s. The difference (single flip minus product) is 2s²-3s, positive for every s>=2. Thus the improvement grows quadratically along even C, not just at C=4. The product does not claim to minimize the intercept for any s>2. At s=1 it loses by one to the competing single-flip rail.

This identifies a literal module-level mechanism rather than a new cross-window search. Padding is justified by the proved clean-cut slope. These are disjoint triangle-packing count rails, not Hamilton path extrema.