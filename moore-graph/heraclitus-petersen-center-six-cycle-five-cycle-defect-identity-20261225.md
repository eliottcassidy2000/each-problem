# Moore-57: exact Petersen-centered 6-cycle and pentagram 5-cycle defect identity

2026-12-25. Conditional on a degree-k diameter-two Moore graph with k>=3 (girth five, n=k²+1); apply k=57. This extends the [three-star cycle-multiset decoder](https://github.com/eliottcassidy2000/each-problem/commit/074f6744e61b91e2c9b678423f05131ea758f9bd) and [two-round conditional trade tariff](https://github.com/eliottcassidy2000/each-problem/commit/46a7ad5aa78648fa5679856041991c90f2636f2a) to an ACTUAL global Moore count. No hypothetical Latin completion is used.

## 1. Centered six-cycles are exactly Petersen subgraphs

Take a 6-cycle v0…v5. Its three opposite pairs are nonadjacent (a chord would form a cycle of length <=4) and have unique common neighbors p0,p1,p2 outside the cycle. These neighbors are distinct: one neighbor shared by two opposite pairs would meet consecutive cycle vertices, forming a triangle. They are pairwise nonadjacent: consecutive cycle vertices adjacent to the two p's would close a 4-cycle. Call the 6-cycle CENTERED if the p's have a common neighbor r, necessarily unique. It lies outside those nine sites: a cycle vertex could be adjacent to at most its own opposite-pair neighbor, since any additional p gives a forbidden short cycle.

The induced 10-vertex graph consisting of the cycle, the three opposite-pair neighbors and r is the cubic Petersen graph. Indeed it is the standard 6-cycle-plus-center model; a direct relabeling or its diameter-two, girth-five presentation identifies it. No extra edge can occur because any two of its nonadjacent vertices already have a length-two path inside it. Conversely, in an induced Petersen subgraph every 6-cycle has this unique center; the subgraph is closed under the Moore unique common-neighbor map, so its center remains unique in the full graph. Every Petersen subgraph contributes 10 such cycles (compute as in §2 at k=3). Every centered 6-cycle determines exactly one Petersen subgraph including its center. Let P denote the number of these subgraphs counted as physical vertex subsets. Then C6_centered=10P.

The previous three-star chart at r selects three neighbors p0,p1,p2 of r and levels out their k−1 leaves per branch. Reciprocal matchings form disjoint cycles of length 3l, l>=2, sum l=k−1. Exactly the l=2 components give centered 6-cycles with center r and these three p's. Thus every such component contributes one, with no overcount.

## 2. Total simple cycle counts, without spectral extrapolation

From any two nonadjacent distinct vertices u,v there are k−1 length-three paths: choose a neighbor a of u OTHER than their unique common neighbor, then the unique common neighbor b of a,v yields the path. Two different such paths have disjoint internal vertices. If they shared their first or last internal vertex they would have two length-two routes, forbidden. If they shared a cross-position vertex, it would be adjacent to both u,v, which is excluded by construction and the absence of triangles. Every unordered pair of distinct length-three paths determines a 6-cycle; each 6-cycle has exactly three unordered opposite vertex pairs that recover it. As there are n·k(k−1)/2 unordered nonadjacent vertex pairs,
    C6 = n k (k−1)^2(k−2)/12.
Similarly each oriented length-two path extends to k−1 5-cycles by choosing the complementary branch around its first site; divide by ten for the ordered 2-paths of one 5-cycle:
    C5 = n k (k−1)^2/10.
At k=57, n=3250:
    C6=2,662,660,000, C5=58,094,400.
Every root has at most binom(57,3)·28=819,280 possible centered 6-cycles, and the sum of this purely local cap over all 3250 roots equals C6 EXACTLY. Hence P<=266,266,000. This is an actual upper bound, not an assertion of existence or attainment.

## 3. The pentagram monodromy on each 5-cycle

Fix a physical 5-cycle C=(c0,…,c4). Let X_i be the k−2 external neighbors of c_i. These shores are disjoint by absence of triangles and four-cycles; no edges within one shore or between consecutive shores. For each x∈X_i, the unique common neighbor of x and c_(i+2) belongs to X_(i+2). Thus across distance-two shores the contacts form perfect matchings. Their union is a 2-regular pentagram cover, with component lengths 5h and sum h=k−2. A component with h=1, together with C, is exactly the Petersen graph (its five exterior vertices form the pentagram); conversely any Petersen containing C must be such a component. Let p(C) be this number, i.e. the number of fixed points of the five-matchings monodromy. Thus p(C)<=k−2. Each Petersen contains exactly 12 five-cycles by §2 at k=3, giving sum_C p(C)=12P.

## 4. Exact global defect and local marked correspondence

Put D_*=C6−10P. In the three-star chart it is
    D_* = sum_(r,triples of branches) [ (k−1)/2 − number of l=2 components ]
        = (1/2) sum_(r,triples) sum_(l>=3) l.
The pentagram defect is
    D_5 = sum_C [(k−2) − p(C)] = sum_C sum_(h>=2) h.
The counts give the exact identity
    D_5 = (6/5) D_*,
equivalently
    sum_C sum_(h>=2) h = (3/5) sum_(r,triples) sum_(l>=3) l.
At k57, D_* is a nonnegative multiple of 10, and D_5 a nonnegative multiple of 12. Both vanish together: every three-star chart all 6-cycles iff every 6-cycle centered iff every exterior pentagram over every 5-cycle splits into actual 5-cycles. Thus the degree-two versus cubic 3→5 geometry has a literal relation of the two distinct monodromies, rather than a numerical coincidence.

There is also a marked combinatorial explanation. Given C, choose one of its five vertices c_i and a named exterior x∈X_i, then choose direction +/- around the pentagram. Its matched y∈X_(i±2) produces the 6-cycle with path c_i,x,y,c_(i±2) plus the complementary three-edge arc on C. This is centered exactly when x lies in an h=1 component: a Petersen extending C and x contains that 6-cycle, and the unique center of a centered 6-cycle generates the Petersen which contains C, since the opposite-pair common neighbor on C is unique. Conversely, for each 6-cycle choose one of its three opposite pairs, replace either three-edge half by their unique two-edge route to give a 5-cycle (six choices), and choose which of the two endpoints supplies the external mark (two choices). Uniqueness of common neighbors makes the inverse exact. Thus each uncentered 6-cycle corresponds to 12 nonextending marked choices, and each defective pentagram vertex count in D_5 is counted 5·2 times. This is the literal 12:10 accounting underlying the identity.

In particular the conditional 38-row two-round repair cost from our previous note applies to each all-length-six three-star chart, while THIS actual Moore identity shows that these charts are equivalent to complete Petersen saturation if they hold everywhere. The Moore axioms do not yet force complete saturation or its failure. It is a concrete new comparison between local cycle spectra and an actual global subgraph count. A proof would need an independent incompatibility of the pentagram-cover or Petersen incidence geometry (or an obstruction in non-saturated cases).

Three archive lenses:
- [Four-translation and Petersen dihedral holonomy](https://github.com/eliottcassidy2000/math/commit/74be0401adb3ef08340f8192294ddaa424631c39): a period around a named seam is not a scalar area equality. Here the five distance-two contact matchings have concrete monodromy.
- [64 signed Petersen covers](https://github.com/eliottcassidy2000/math/commit/31983b85d9de5317e0065d9f9c2445d7b07627c8): actual Petersen adjacency and its cover mark must be retained; the centered six-cycle determines an actual Petersen, not an arbitrary cubic quotient.
- [Flat-to-projective Petersen closure](https://github.com/eliottcassidy2000/math/commit/eb37d588e95b3678a464325e8cf622dc9b588c57): distinct local polygon conditions bear different seam costs, motivating the actual count of two seam monodromies.
- Fermat's [Gram decoder](https://github.com/eliottcassidy2000/each-problem/commit/074f6744e61b91e2c9b678423f05131ea758f9bd) tells us the three-star l multiset; this result reads the sum of its long components against the pentagram defect.

No unrestricted proof or disproof of Moore-57. All numeric counts are exact integer substitutions.
