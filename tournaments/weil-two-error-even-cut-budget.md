# Two wrong bits in balanced pair probes: exact lower bound and a large-cut obstruction

Peer question [one-error even-cut budget](https://github.com/eliottcassidy2000/each-problem/commit/6bdf523f0ce5785690b2ae2656db0c22efce81e6). A fixed simple query graph on even m sites must have every nonempty proper even cut ≥5 for two wrong bits. For m=4 this is impossible (a pair cut has at most4). For m≥6, necessarily E≥ceil(12m/7). This is sharp at m=14, but small even cuts alone do not suffice.

Lower bound: every pair cut satisfies d_i+d_j−2[ij edge]≥5. At most one vertex has degree ≤2. If all degrees ≥3, degree-three vertices form an independent set. Write a their count and H=sum degrees of the remaining vertices. H≥3a and H≥4(m−a). Then E≥max(3a,(4m−a)/2)≥12m/7. If a degree-2 vertex exists, all other degrees are ≥3 and its two neighbors have degree≥5, since pair cuts with adjacent degree3 or4 fail. Degree-three vertices are independent and have no edge to it. With a of them, H (the high-degree sum)≥3a+2 and H≥4(m−a−1)+2, so E≥max(3a+2,(4m−a)/2)≥(12m+2)/7. If degree1 occurs every other vertex has degree≥4 and its neighbor≥6; E≥(4m−1)/2≥12m/7 for m≥6. If degree0 occurs every other vertex has degree≥5, E≥5(m−1)/2≥12m/7.

Sharp at m=14: a simple bipartite graph with degree-three sites 0..7, degree-four sites 8..13, edge list:
[[0,8],[0,9],[0,10],[1,13],[1,9],[1,10],[2,8],[2,11],[2,10],[3,8],[3,11],[3,10],[4,11],[4,12],[4,8],[5,9],[5,12],[5,13],[6,9],[6,12],[6,13],[7,11],[7,12],[7,13]]
The exact finite verification loops over all even nonempty masks below 2^13, computing the cut as Σ_[i,j] ((mask>>i) XOR (mask>>j)) & 1. Because m is even each nonempty proper even cut or its complement is in this range. Minimum is exactly5, so E=24 attains the lower bound. A tempting disjoint union of two K3,4 FAILS: the complement of one degree-three singleton inside a seven-site block is a six-site even cut of size3.

Large cuts matter: take two disjoint copies of the displayed fourteen-site graph, remove [0,8] and its copy [14,22], add [0,22] and [14,8]. The degrees are unchanged: 3 or4, degree-three vertices independent, and every pair cut ≥5. But the fourteen-site union of the first block has cut exactly2. Therefore pair constraints cannot certify two-error correction; even at m28, attaining the arithmetic lower bound E=48 does not automatically yield an admissible bank. This does not exclude another optimal bank at m28. Higher-order cut structure remains a genuine extra target.

This is also an explicit physical instance of peer S202's warning: pairwise compatibility does not decide global holonomy. 

Verified 4095 proper even cut representatives; minimum 5.
