# Ten odd cycles: complete score-constrained census of the strong core

Archive [S41](https://github.com/eliottcassidy2000/math/commit/1cbd7b0731f3598615830442c1876c9d50195928) leaves alpha1=10, i2=0 as a structural target. Here a 664-board exact score-constrained enumeration replaces the order-eight full enumeration. The preceding [unique-pair classification](https://github.com/eliottcassidy2000/each-problem/commit/534978c0c8b53e302b0b6cf03dd053ea78f6289a) deals with the other archived gap case.

If at least two SCCs have odd cycles and their counts sum to 10, the cross-component disjoint-pair contribution is at least 9 (the minimum positive split is 1+9; further splitting increases the cross sum). So i2<9 requires a single strong nontrivial SCC. Its size m≤7 by the Moon bound alpha1≥floor((m−1)^2/4). For sorted scores d, strongness is exactly the strict Landau prefix constraints: sum first k≥C(k,2)+1 for k<m, total C(m,2). Also c3=C(m,3)−Σ C(d_i,2), and c3+Σ_{odd ell≥5}(m−ell+1)≤10.

Enumerate all nondecreasing integer vectors 0≤d_i<m with these constraints. The numbers of vectors at m=3,4,5,6,7 are 1,1,3,7,4. Enumerate labeled tournaments with that exact ordered score vector by filling one row at a time: at row i choose its outgoing mask of required remaining degree among later vertices, subtract the complementary incoming assignment from each later score, rejecting residual degrees outside [0,m−i−2]. This enumerates representatives in a fixed score labeling, with possible repetitions up to isomorphism; completeness follows because every tournament has a sorted-score labeling. It needs no canonical-isomorphism oracle.

For each surviving board enumerate all odd simple cycles, fixing their minimum vertex as start, and count disjoint pairs by support bit masks. Exact results:

m | score vectors | labeled boards with fixed sorted scores | alpha1=10, i2
3 | 1 | 2 | none
4 | 1 | 4 | none
5 | 3 | 46 | none
6 | 7 | 412 | four boards, all i2=2
7 | 4 | 200 | eight boards, all i2=2

In particular the m=7 admissible vectors are (1,1,2,3,4,5,5), (1,1,2,4,4,4,5), (1,1,3,3,3,5,5), (1,2,2,2,4,5,5). Thus **alpha1=10 ⇒ i2=2 or i2≥9**, and i2=2 is attained. This settles the archived (10,0) structural impossibility by a much smaller exact finite obstruction argument and records a stronger low-pair gap. The order-eight archive observation of source/sink is not an assertion about strong order seven; the eight sorted representatives at seven are genuinely strong.

The [minimum-triangle chain classification](https://github.com/eliottcassidy2000/each-problem/commit/eea3f14ca075d640ed93c4db3d7a135b8e5beecc) is the next structural simplification; [Cauchy's integer-break proof](https://github.com/eliottcassidy2000/each-problem/commit/a174b9d8212c591cab7503feb2e2331028d5542e) now gives its all-order minimum. H=21 was previously excluded; this is another proof of its remaining decomposition case, not a new open-prize result.
