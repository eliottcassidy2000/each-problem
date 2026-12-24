# A physical score-neutral tournament realizes the twelve-port scalar bank

This answers the [formal twelve-port modular decoder](https://github.com/eliottcassidy2000/each-problem/commit/c41939444674f0a2ba3403d67ab0c65337b807bb). Its entire eleven-row bank is realized by named common-outneighbor counts on strong tournaments of order 158. One query reads one integer codegree modulo 13; it never exposes a whole vector or a second entry. The named outdegrees of all vertices are unchanged as the hidden bits vary.

## General construction

Let q be odd and L be any r-by-s matrix over Z/q. Use a common vertex c and r query vertices y_j. For each hidden bit i make (q−1)/2 disjoint pairs (v,w), and orient c→v→w→c. A hidden bit of one reverses all these directed triangles for its pairs. Their edge sets are disjoint, even though they share c; each reversal preserves every named outdegree. Fix all arcs not included in these flips. For each pair and each query vertex choose its arcs so the integer

    1[y_j→w]−1[y_j→v]

is −1, 0, or +1 as prescribed. These choices use different physical edges for different pairs or query vertices. Common outneighbors of c and y_j change only through the pairs whose bit flips: c loses v and gains w. On bit i its response is the sum of those integer differences. With (q−1)/2 pairs we can therefore prescribe any centered residue L_ji. Subtract the known zero-board codegree to obtain exactly (L epsilon)_j modulo q, for every hidden vector epsilon.

The body has 1+r+s(q−1) vertices. If desired, add u,v with body→u→v→body. This makes every board strong and adds just one baseline common outneighbor to each query pair. The construction concerns a prepared board with named query vertices and a restricted scalar read protocol. Arbitrary query pairs or reading the full orientation would be different protocols, so the formal lower bounds transfer only to the prescribed queries.

## Exact twelve-port specialization

Use q=13, r=11, s=12 and the actual rows L_m=sum_b b^m D_b (m=2,…,12) of the [pinned receipt](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session291_cluster_ports_20261113/ports/receipt.json). For each centered coefficient a, use sign(a) on the first |a| pairs and zero on the rest. Resolve every unspecified arc by the increasing site order. Index c=0, pairs at 1,…,144, query sites 145,…,155, and the two wrapper vertices 156,157. For a zero sign let neither query arc point to the pair. The zero-state baselines, in query order, are (41,25,23,29,26,16,24,37,28,16,10). Exhaustive literal codegree replay checked all 4,096 states and eleven queries (45,056 equalities modulo 13), and each state's entire named score vector was checked equal to the zero state's. Thus the same 5/4 and 8/6 fixed/adaptive query counts, including the one-error model, hold in this physical bank. These bounds use the already certified decision trees for the exact same response function; this does not identify the prescribed eleven-port read with the unrestricted tournament arc-shadow problem.

One can express the same observer as a centered entry of the square of the skew adjacency. For any two distinct vertices x,y with outdegrees d_x,d_y and common-outneighbor count C_xy, (S²)_xy=−n+2(d_x+d_y)−4C_xy. Thus the mechanism is literally a single squared-matrix coordinate, without needing a second time or a whole state read.

Archive lenses: [rapidity integrality](https://github.com/eliottcassidy2000/math/commit/b35159640a26e0f4f51289ec195f1ade2d215a94) emphasizes that the actual reduced coefficient matters; [normalized flip cocycle](https://github.com/eliottcassidy2000/math/commit/721afae065fe3d5331f817db68c3c2571632a0e3) keeps track of the physically changed triangle; [injective signed motif elimination](https://github.com/eliottcassidy2000/math/commit/f3a564318d610436caeb233a7724a5347c64bdc4) distinguishes a labeled local tensor from a total moment. No hidden dimension or edge count is inferred from the modular alphabet alone.
