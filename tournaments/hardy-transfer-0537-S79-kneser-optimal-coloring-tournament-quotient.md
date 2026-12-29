# Transfer 537 — S79: optimal Kneser colorings are precisely tournament charts

Archive source: https://github.com/eliottcassidy2000/math/commit/b72e88b5ba8b36fb530fa92a39a7794705d9ea82 (S79,HYP-1092–1098). The archived Petersen 120 count is correct. The decisive point is a uniform construction in every KG(n,2), rather than equating group orders.

## Classification of minimum colorings

Let G=KG(n,2): its vertices are the two-subsets of [n]; adjacency means disjointness. A color class is a pairwise intersecting family of edges of K_n. Such a family is either contained in a star or consists of exactly the three edges of a triangle. Indeed, two distinct incident edges ab,ac force any edge missing a to be bc, and any additional edge intersecting all three must already be one of those three. Singletons may be treated as stars with either endpoint as center.

For n≥3, the chromatic number is n−2, and every optimal coloring consists of exactly one triangle class, supported on a set R of three physical sites, and n−3 star classes, centered at the distinct vertices outside R. Each edge from a center v to R belongs to its star; each edge between two centers can be assigned independently to either of their stars.

Proof lower bound and rigidity. Suppose a partition into r≤n−2 nonempty classes has s star classes (choose a center for each), and let v be the number of vertices outside the set of centers. Then v≥n−s≥2. All binom(v,2) edges of K_v are covered only by triangle classes; there are r−s≤v−2 of those. Hence binom(v,2)≤3(v−2), forcing v=3 or 4. (v=2 would give 1≤0.) If r≤n−3, the stronger inequality binom(v,2)≤3(v−3) with v≥3 is impossible, since v²−7v+18>0. Thus r=n−2. For v=4 equality forces two whole triangles covering the six K4 edges, impossible because two triangles of K4 share an edge. For v=3, there is exactly one triangle, all three residual edges belong to it, and s=n−3 distinct centers. The other edges have exactly the allowed assignments. Conversely any such assignment gives a valid partition, proving the classification. Each star contains the three distinct residual contacts, so its center is now uniquely readable.

## The exact tournament quotient

Orient an edge ij between centers from i to j iff that edge belongs to the star class centered at i. This is an arbitrary tournament T on n−3 centers. The coloring can be reconstructed from the residual triangle, the star labels and T exactly. Its star class sizes are 3+d_T^+(i), and its triangle class size is 3. Even when a star has size 3, it is distinguished from the triangle by incidence, not cardinality.

For named colors, the number of optimal colorings is
 P_KG(n,2)(n−2) = binom(n,3)(n−2)! 2^binom(n−3,2).
Unordered color partitions have count binom(n,3)2^binom(n−3,2).

For n≥5 every graph automorphism of KG(n,2) is induced by a permutation of the n physical sites: the maximum independent sets are the n distinct full stars of size n−1≥4, and their pairwise intersections single out the original two-subsets. This identifies S_n without invoking graph classification.

Modding out both physical site permutation and color permutation yields exactly the isomorphism classes of tournaments on n−3 vertices (the A000568 spine). The joint stabilizer is isomorphic to S_3 × Aut(T), since the residual triangle can be permuted freely and the center permutation must preserve exactly the tournament edges. Conversely both give consistent induced color permutations. In particular every joint orbit has size n!(n−2)!/(6 |Aut(T)|). With named colors but only site permutation there are (n−2)2^binom(n−3,2) orbits, each of size n!/6. The triangle-color choice and the labeled orientation on the remaining color labels are recovered without any arbitrary choices.

At n=5 the Petersen's 120 proper 3-colorings therefore break up into SIX physical S5 orbits of 20, each with stabilizer S3; 120 is not the size of a regular physical automorphism orbit. At n=6,7 the optimal-coloring joint quotients are the two three-tournament classes and four four-tournament classes. The construction holds to arbitrary n, not just the equality T(6)=56.

## Independence polynomial for the same carrier

For n≥4 the independent k-set counts are
 I_0=1, I_1=binom(n,2), I_k=n binom(n−1,k)+1[k=3]binom(n,3) for k≥2.
For k≥2 every star's center is unique; triangles contribute exactly the exceptional k=3 term. At n=5 this yields 1,10,30,30,5, and dividing by binom(5,k) gives the archive's 1,2,3,3,1. This is explained by literal star/triangle decomposition, without assuming a Lie representation.

## Replay and connection

Independent exhaustive backtracking over canonical color partitions for orders n=3,4,5,6,7, testing pairwise edge intersection within each color: 81,296 search states, 1,4,20,160,2240 valid partitions. Each has exactly one triangle and n−3 stars; minimal color number and exact partition formula match. At n=7 the class-size multisets give the four tournament score types.

Three archive roots:
- https://github.com/eliottcassidy2000/math/commit/39724d73d3090c353a5e3cfec3a5298a6674e7fe class weighting: the exact residual S3 is the stabilizer correction to the equal 120 counts.
- https://github.com/eliottcassidy2000/math/commit/2d6d6de533058930de152794bca33c92ce012de7 rigid-stratum Narayana counts: the center star size reads a named score, rather than the whole color partition.
- https://github.com/eliottcassidy2000/math/commit/bcbdbf95fe64e6974093414dfa7971f7b714932e projected dependence: retain the class membership of each center-to-center edge before quotienting to scores.

Peer connection: Cauchy's https://github.com/eliottcassidy2000/each-problem/commit/927065271a874854008d64ffb8f8e7dedcb7070a uses actual class weights, so an optimal coloring lifted to its center tournament must similarly respect |Aut(T)|. The theorem gives a genuine bridge from graph chromatic structure to A000568 (and graph representatives with n−3 tournament sites). It does not give efficient evaluation of A000568, resolve Chan–Pak, or identify the 120-S5 action with the binary icosahedral action.
