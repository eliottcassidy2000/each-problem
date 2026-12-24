# Cubic-line incidence has expected dimension zero on a surface

[Archive source](https://github.com/eliottcassidy2000/math/commit/87c2295124b2bfdee1744b83c93e51b1087f47c0).

A line in P^(n+1) is parametrized by Gr(2,n+2), dimension 2n. Restricting a cubic equation to that line gives a binary cubic: four coefficients, not five. Thus the expected dimension is 2n−4, equal to zero for cubic surfaces. The number 27 counts a finite incidence scheme for the smooth classical surface; it is not a positive-dimensional excess over an expected dimension of −1.

The cubic graph side in the archive also needs a marked correction. A nowhere-zero Z/3 flow on a cubic graph forces bipartiteness: orient and absorb negative labels into edge directions, so each edge carries 1 and at every vertex all three arrows are in or all are out. Conversely such a bipartition supplies the flow. A proper 3-edge-coloring is instead a nowhere-zero flow over (Z/2)²: label edges by the three nonzero elements, whose sum is zero, and at each cubic vertex conservation forces all three distinct. The triangular prism is 3-edge-colorable (alternate the three colors around each triangle and use the corresponding third color on each spoke) but contains a triangle, hence has no nowhere-zero Z/3 flow. Keeping the coefficient group avoids conflating a local incidence rule with the desired global obstruction.
