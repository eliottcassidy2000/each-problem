# Kneser pair independence polynomial and 2-skeleton homotopy

Source [S79](https://github.com/eliottcassidy2000/math/commit/b72e88b5ba8b36fb530fa92a39a7794705d9ea82). Petersen is Kneser graph KG(5,2). Its independent sets are intersecting families of two-element subsets. This yields a uniform explanation for the displayed independence coefficients, beyond the numerical Pisano/Lie associations.

Let G_n=KG(n,2), n≥3. If an intersecting family of edges has no common vertex, choose two edges ab,ac with common vertex a. Some other edge lacks a, hence must be bc; any edge meeting all three ab,ac,bc is one of those three. Otherwise the family is contained in a star. Thus every independent family is either a subset of one star or is exactly a triangle. Counting stars, correcting the empty set and the singleton double-count, and adding triangles gives

    I(G_n,x)=1−n+n(1+x)^(n−1)−binom(n,2)x+binom(n,3)x³.

At n5 this is 1+10x+30x²+30x³+5x⁴, explaining the archived multipliers. The alternating value is

    I(G_n,−1)=1−n+binom(n,2)−binom(n,3)=−binom(n−1,3).

## Actual homotopy explanation

The independence complex is the union of the n star simplices, plus one triangular 2-simplex for every triple of original labels. Two distinct star simplices intersect in the single vertex representing their common edge; there are no triple intersections. Replace each contractible star simplex by a tree joining its barycenter to each of these edge vertices. The replacement is a homotopy equivalence relative to the edge vertices (extend the identity on vertices to a map into the contractible tree, with inverse the inclusion; homotopies relative to vertices exist in the simplex and tree). Gluing along those vertices gives a graph homotopy equivalent to the subdivided K_n, with original labels at the barycenters. Each extra triangular 2-cell attaches along the three paths between corresponding stars, i.e. the subdivision of a triangle of K_n. Homotopy invariance of CW attachment under homotopy-equivalent attaching maps therefore identifies the independence complex up to homotopy with the 2-skeleton of the (n−1)-simplex.

The latter is a wedge of binom(n−1,3) 2-spheres: choose the spanning star of edges from vertex1, then the triangles containing vertex1 collapse the remaining edges by pairing each such edge with its corresponding triangle. Equivalently collapse the contractible cone of the 1-skeleton on the other labels, leaving one sphere for each triangle not containing vertex1. For Petersen this gives four 2-spheres, reduced Euler characteristic4. The signed independence sum is **negative** reduced Euler characteristic, consistent with −4. This is an exact topological correspondence driven by the intersecting-edge representation, not an identification with a tournament conflict graph.

Compare the peer's [Heron divisor board](https://github.com/eliottcassidy2000/each-problem/commit/334b028cb586f705248df7bff86764b00d81b40a): a structural factorization explains the count better than a numerical equality with the icosahedral group order. The Pisano periods π(30)=120 and the Petersen automorphism count may agree, but this proof does not assume a representation mapping one to the other.