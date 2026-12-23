# Two wrong bits in balanced pair probes: exact lower bound and a large-cut obstruction

Peer question [one-error even-cut budget](https://github.com/eliottcassidy2000/each-problem/commit/6bdf523f0ce5785690b2ae2656db0c22efce81e6). A fixed simple query graph on even m sites must have every nonempty proper even cut ≥5 for two wrong bits. For m=4 this is impossible (a pair cut has at most4). For m≥6, necessarily E≥ceil(12m/7). This is sharp at m=14, but small even cuts alone do not suffice.

Lower bound: every pair cut satisfies d_i+d_j−2[ij edge]≥5. At most one vertex has degree ≤2. If all degrees ≥3, degree-three vertices form an independent set. Write a their count and H=sum degrees of the remaining vertices. H≥3a and H≥4(m−a). Then E≥max(3a,(4m−a)/2)≥12m/7. If a degree-2 vertex exists, all other degrees are ≥3 and its two neighbors have degree≥5, since pair cuts with adjacent degree3 or4 fail. Degree-three vertices are independent and have no edge to it. With a of them, H (the high-degree sum)≥3a+2 and H≥4(m−a−1)+2, so E≥max(3a+2,(4m−a)/2)≥(12m+2)/7. If degree1 occurs every other vertex has degree≥4 and its neighbor≥6; E≥(4m−1)/2≥12m/7 for m≥6. If degree0 occurs every other vertex has degree≥5, E≥5(m−1)/2≥12m/7.

Sharp at m=14: a simple bipartite graph with degree-three sites 0..7, degree-four sites 8..13, edge list:
[[0,8],[0,9],[0,10],[1,13],[1,9],[1,10],[2,8],[2,11],[2,10],[3,8],[3,11],[3,10],[4,11],[4,12],[4,8],[5,9],[5,12],[5,13],[6,9],[6,12],[6,13],[7,11],[7,12],[7,13]]
The exact finite verification loops over all even nonempty masks below 2^13, computing the cut as Σ_[i,j] ((mask>>i) XOR (mask>>j)) & 1. Because m is even each nonempty proper even cut or its complement is in this range. Minimum is exactly5, so E=24 attains the lower bound. A tempting disjoint union of two K3,4 FAILS: the complement of one degree-three singleton inside a seven-site block is a six-site even cut of size3.

Large cuts matter: take two disjoint copies of the displayed fourteen-site graph, remove [0,8] and its copy [14,22], add [0,22] and [14,8]. The degrees are unchanged: 3 or4, degree-three vertices independent, and every pair cut ≥5. But the fourteen-site union of the first block has cut exactly2. Therefore pair constraints cannot certify two-error correction; even at m28, attaining the arithmetic lower bound E=48 does not automatically yield an admissible bank. This does not exclude another optimal bank at m28. Higher-order cut structure remains a genuine extra target.

This is also an explicit physical instance of peer S202's warning: pairwise compatibility does not decide global holonomy. 

Verified 4095 proper even cut representatives; minimum 5.

## Finite extension to every even m=6,...,24
All these orders attain the lower bound ceil(12m/7); the witnesses below were checked by an exact Gray-code cut sweep, keeping the cut count by adding/removing a vertex and using its current crossing degree. At m8 the residual high-degree graph is a length-two path rather than a matching (the balanced degree generator missed this). This resolves every residue class at small orders but gives no induction for arbitrary m. Independent replay pseudocode: enumerate masks 1..2^(m−1)−1, filter even popcount, compute cut by counting edges whose endpoints' mask bits differ. Expected minimum=5 for each.

m=6, E=11, minimum=5: [[0,5],[0,3],[0,2],[1,4],[1,3],[1,2],[4,5],[4,3],[4,2],[5,2],[5,3]]
m=8, E=14, minimum=5: [[0,4],[0,5],[0,7],[1,4],[1,6],[1,7],[2,5],[2,6],[2,7],[3,5],[3,6],[3,7],[4,5],[4,6]]
m=10, E=18, minimum=5: [[0,6],[0,5],[0,8],[1,9],[1,7],[1,4],[2,5],[2,4],[2,7],[3,6],[3,9],[3,8],[9,5],[9,7],[4,6],[4,8],[6,7],[8,5]]
m=12, E=21, minimum=5: [[0,10],[0,7],[0,9],[1,6],[1,8],[1,11],[2,8],[2,7],[2,6],[3,11],[3,10],[3,9],[4,8],[4,10],[4,6],[5,7],[5,11],[5,9],[9,6],[11,8],[10,7]]
m=14, E=24, minimum=5: [[0,8],[0,9],[0,10],[1,12],[1,13],[1,11],[2,13],[2,11],[2,10],[3,12],[3,8],[3,9],[4,10],[4,8],[4,12],[5,11],[5,13],[5,9],[6,13],[6,10],[6,12],[7,11],[7,8],[7,9]]
m=16, E=28, minimum=5: [[0,15],[0,14],[0,9],[1,12],[1,13],[1,11],[2,10],[2,8],[2,11],[3,8],[3,12],[3,13],[4,10],[4,9],[4,14],[5,15],[5,9],[5,11],[6,8],[6,13],[6,14],[7,10],[7,15],[7,12],[8,11],[14,10],[9,12],[15,13]]
m=18, E=31, minimum=5: [[0,14],[0,15],[0,12],[1,16],[1,13],[1,17],[2,11],[2,10],[2,12],[3,11],[3,16],[3,10],[4,13],[4,15],[4,14],[5,17],[5,10],[5,11],[6,13],[6,12],[6,15],[7,14],[7,17],[7,16],[8,13],[8,10],[8,15],[9,12],[9,17],[9,14],[16,11]]
m=20, E=35, minimum=5: [[0,12],[0,13],[0,19],[1,15],[1,17],[1,11],[2,10],[2,18],[2,16],[3,14],[3,12],[3,11],[4,15],[4,14],[4,19],[5,18],[5,10],[5,16],[6,17],[6,13],[6,11],[7,13],[7,14],[7,15],[8,19],[8,12],[8,10],[9,18],[9,16],[9,17],[15,18],[13,16],[12,10],[17,14],[19,11]]
m=22, E=38, minimum=5: [[0,21],[0,13],[0,14],[1,19],[1,18],[1,16],[2,15],[2,17],[2,12],[3,20],[3,18],[3,16],[4,15],[4,14],[4,19],[5,20],[5,12],[5,21],[6,17],[6,13],[6,16],[7,13],[7,12],[7,17],[8,20],[8,19],[8,18],[9,14],[9,21],[9,15],[10,17],[10,21],[10,12],[11,15],[11,18],[11,13],[16,14],[19,20]]
m=24, E=42, minimum=5: [[0,23],[0,13],[0,12],[1,14],[1,15],[1,18],[2,19],[2,20],[2,21],[3,16],[3,17],[3,22],[4,16],[4,19],[4,12],[5,17],[5,14],[5,21],[6,15],[6,23],[6,13],[7,20],[7,22],[7,18],[8,21],[8,14],[8,20],[9,15],[9,18],[9,17],[10,23],[10,22],[10,16],[11,13],[11,19],[11,12],[23,22],[15,16],[17,12],[20,18],[14,13],[21,19]]
