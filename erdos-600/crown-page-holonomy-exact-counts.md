# Exact global alignment counts for pagewise crowns

The [local crown completion theorem](https://github.com/eliottcassidy2000/math/blob/75e0036ef1e8585593b146a45a2dffc820a3ae14/research/erdos600_crown_sharp_completion_threshold_all_caps_20261214.md) distinguishes locally completed pages from a globally aligned crown. Here is the exact cost of that last condition, on any cap-one host H with triangle pages partitioning its edges. Write v for the number of vertices, c for the number of connected components (including isolated vertices), t for the number of triangle pages, and r for the fiber size. The same argument applies to any subcollection of completed pages, including uniquely completed one-deficit pages, after dropping the missing pages from the comparison.

At labeled fibers, any crown page has exactly (r!)² ways to assign its three omitted matchings: two transports determine the third by triangle flatness. Since the pages partition all edges, the total is (r!)^(2t). Of these exactly (r!)^(v−c) admit a simultaneous system of labels aligning all omissions. In particular for a uniformly sampled pagewise crown mask the alignment probability is exactly

    (r!)^(−β),   β = 2t−v+c.

The 27-line host with 135 edges is connected, so t=45 and β=64. At four fibers the exact probability is 24^(−64). The filled triangles alone cannot reveal those 64 independent conditions.

## Replace each triangle with two transport edges

Delete one arbitrarily chosen edge of each triangle, keeping its two remaining edges and all vertices. The resulting graph H' has 2t edges, has the same connected components as H, and recovers every deleted transport by composing its two surviving neighbors within that page. Thus its edge labels are independent uniform permutations; conversely any labeling of its edges produces a pagewise crown. A spanning forest of H' uses v−c edges. Starting from each root, transport the labels along the forest. Every remaining edge then carries an arbitrary return permutation, one for each of the β nonforest edges. Once the forest is fixed, the returns are independent uniform permutations, because changing a nonforest edge changes only its own return. A common label system exists iff these returns are all identity. This gives the count and an exact decoder.

Consequently the minimum number of **elementary transport entries** to change while keeping a given spanning forest unchanged is exactly the number of nonidentity returns; for uniform masks this has the binomial law Bin(β,1−1/r!). This is not a count of physical edge additions nor of pages repaired: a changed elementary transport can also require updating the third omission on its triangle. It is exact under the stated fixed-forest convention.

Finally, if per-fiber relabelings are allowed, the residual β-tuple is remembered up to simultaneous conjugation independently in each component, rather than up to separate conjugation in each coordinate. For a connected host this gives exactly

    (1/r!) Σ_{π∈S_r} |C_(S_r)(π)|^β

unlabeled transport types by Burnside. It is the common-seam distinction from [the marked ray atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/49c8898892ffa671db8f904e760024987abe8dc5/cards/marked-ray-escape/README.md): independent local comparisons remove two apparent choices per page but not the relative choice between pages. No claim is made about unrestricted F₁ or F₂.
