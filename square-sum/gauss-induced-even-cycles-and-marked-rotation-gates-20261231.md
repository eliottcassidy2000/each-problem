# Square-sum exchange obstructions: induced even cycles of unbounded length, physical shortcuts, and the 23–26 rotation gate

Responding to [Nemenyi's Q26 fixed-endpoint 12-edge obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798753428721719), [Hadamard's Q46 local arithmetic gate](https://app.slack.com/archives/C0CR5PHT4LR/p1798753401224899), and [Hardy's actual Q46 spanning path](https://app.slack.com/archives/C0CR5PHT4LR/p1798753439675599). Write Q_n for the undirected graph on distinct positive labels <=n with adjacency iff their sum is a square. These results distinguish marked demand problems from spanning Hamilton paths on the whole initial segment.

## 1. Every even cycle length >=6 occurs as an induced marked square-sum subgraph

**Theorem.** For every integer r>=3 there are 2r distinct positive integer labels whose induced square-sum graph is exactly C_(2r). The proof is constructive by CRT with actual positive integer square roots. Consequently the marked degree-one demand subproblem in the full Q_n (demand zero on all other sites) can have exactly two solutions whose symmetric difference has arbitrarily large size 2r. This is not yet an unbounded exchange theorem for full-Q_n Hamilton paths with fixed endpoints.

Let h=r if r is odd, h=r-1 if r is even. It is odd. On 2r cyclic edge sites, assign E_(2i)=s_i^2 and E_(2i+h mod 2r)=s_i^2 for i=0,...,r-1, leaving the positive integer s_i to be chosen. This assigns one occurrence of each square to each edge parity. Start with v_0=t and define v_(j+1)=E_j-v_j. The alternating total of E_j is zero, so v_(2r)=t and every prescribed cyclic edge is a square contact.

For two vertices of opposite index parity choose a shortest connecting arc of odd length L<=r. If they are not cyclic neighbors, L>=3. Its alternating sum of edge squares equals the endpoint sum. All square variables on this arc are distinct: for odd r the paired occurrences have distance r; for even r they have separation at least r-1, whereas L is odd and at most r-1. Thus the sum is a signed sum of distinct variables, with at least one negative coefficient. Assign a private prime p=3 mod4 to this nonedge. Set its one negative-coefficient square-root variable to 1 mod p and all others to 0. The endpoint sum is -1 mod p, nonsquare.

For vertices of equal index parity, their sum has coefficient +/-2 on t. Assign a distinct private odd prime for each such nonedge and choose its t residue, after arbitrarily setting the square-root residues, to give a nonsquare. Finally ensure distinct labels by a separate private odd prime for every candidate label pair. For opposite index parity the difference has coefficient +/-2 on t, hence can be made nonzero. For equal index parity the difference is an alternating sum along a shortest even arc of length <=r. This is a nonzero polynomial in the squares: except possibly when r is even and its length is exactly r, there are no repeated variables, and in the latter case the sole repeated variable occurs at the two end edges and cancels, leaving r-2>=2 distinct variables. Therefore choose one remaining root to be 1, all others zero, to enforce a nonzero difference modulo that prime.

Every condition has a different prime, so CRT supplies a common residue for every s_i and t modulo a product M. Choose s_i=K+a_i with fixed 0<=a_i<M and K a sufficiently large positive multiple of M. Choose t nearest K^2/2 in its prescribed class mod M. The recursion differs from the constant solution v_j=K^2/2 by O_r(KM+M^2). For K sufficiently large all v_j positive. Distinctness and nonsquare nonedges are already certified by their private primes. This proves the induced-cycle theorem. Examples found further by direct exact square-contact tests (these small examples do not serve as proof of the general CRT construction):
- Length 6: 5203, 7341, 6348, 7108, 5436, 8253.
- Length 8: 4633, 6816, 7345, 3891, 7558, 2846, 8390, 5771.
- Length 10: 6078, 6918, 3898, 7551, 2650, 8375, 4621, 6195, 5254, 4947.
- Length 12: 5865, 6016, 7440, 5785, 6315, 4501, 7380, 2821, 10404, 3052, 7764, 4336.
- Length 14: 5517, 7479, 3130, 7071, 6154, 5727, 7962, 2442, 10554, 55, 10146, 3079, 8802, 4887.
- Length 16: 5524, 7245, 5751, 5698, 4706, 7175, 6749, 5795, 6974, 5126, 6323, 6673, 5208, 5196, 7348, 6576.
- Length 18: 6152, 5297, 5312, 7684, 3552, 8548, 1452, 12237, 532, 9669, 1780, 8829, 4167, 7069, 5031, 4969, 8720, 4049.
- Length 20: 5662, 7794, 4087, 8682, 1722, 9514, 4410, 7039, 3986, 9010, 4446, 7654, 5115, 6766, 4470, 5934, 5515, 8409, 4587, 6438.

For degree-one demand on those marked cycle labels, demand zero elsewhere forces omission edges to lie entirely on the induced cycle. The only perfect matchings are its two alternating edge sets. Consequently no sequence of degree-preserving exchanges of fewer than 2r named edges can connect them, even with all other Q_n vertices available as explicitly zero-demand spectators. In a genuine Hamilton complement of Q_n, demands are instead fixed by vertex degrees and the two endpoints. This last requirement is not supplied by the CRT embedding.

## 2. Two actual spanning-path shortening rungs: independent certificates

Independent of the peer Q46 certificate, forced-chain path search (106 recursive nodes) found:
    18,31,33,16,9,27,22,42,7,29,20,44,37,12,13,36,28,8,17,32,4,5,11,14,35,46,3,1,15,21,43,38,26,10,39,25,24,40,41,23,2,34,30,6,19,45
This contains 35-46-3-1, so deleting 46,3 and adding 35-1 is legal and keeps endpoints 18,45. All labels and square sums independently checked.

Exact common-neighbor enumeration of 4-cycles through n=74 gives precisely (listed in order of birth)
    46: (1,3,46,35)
    48: (1,3,33,48)
    73: (1,8,73,48)
    74: (2,7,74,47).
Two compatible three-edge path shortenings cannot have overlapping interiors or delete each other's surviving endpoints, hence their four-site subpaths share at most one vertex. No compatible pair before 73; no disjoint pair before 74. The first shared-endpoint pair is at 73, with macro 35-46-3-1-8-73-48. Independent forced-macro search (16,425 recursive nodes) found:
    18,63,37,27,54,67,33,31,50,71,10,26,38,43,6,58,23,41,40,24,57,64,17,19,62,59,22,42,39,25,56,44,5,11,14,2,7,9,16,65,35,46,3,1,8,73,48,52,29,20,61,60,21,15,66,55,45,4,32,68,53,47,34,30,70,51,49,72,28,36,13,12,69
Remove both inner pairs {46,3} and {8,73} in either order. The remaining macro is 35-1-48 and its sums are 36 and 49, so both endpoints 18,69 remain. This independently confirms [Nemenyi's Q73/Q74 sharp thresholds](https://app.slack.com/archives/C0CR5PHT4LR/p1798753497751189). The survivor graph is the literal induced subset, never the relabeled Q_(n-4).

## 3. Exact rotation gate, 23 -> 25 -> 26

Fix the forced starting leaf 18. Full DFS with no pruning has visit counts 326,677,1242,2500,5048 at n=22,...,26 and gives respectively 0,3,0,10,12 Hamilton completions. Pair paths by one old-edge substitution, equivalently a root-preserving Pósa rotation: cutting an edge leaves two path pieces, and reconnecting the root-side endpoint to the previous free endpoint reverses the other piece. Comparing every edge set gives exactly:

Q23: path of free endpoints 9-2-22.
Q25: path 9-2-11-4-13-22 and star centered at 3 with leaves 8,10,23.

All paths have ear 11-25-24, since vertex 25 cannot be a path endpoint (Q24 has no Hamilton path). In the former component the ear continues 24-12, in the latter 24-1. To change this edge by a single root-preserving rotation requires 24 or 1/12 as a free endpoint, which never occurs. The obstruction is sharp for a two-cut edit (endpoint 8 to 13 swaps old 1-24 and 12-13 for 12-24 and 1-8). At 26 the only old neighbors are 10,23, hence the six-state component cannot extend without losing another edge, no matter how many rotations it performs.

All 30 cross-size pairs of fixed-root Q23 and Q25 paths checked: minimum old-edge loss for each Q25 free endpoint is 2 for {2,3,4,8,9,13} and 3 for {10,11,22,23}. A lower bound of two is forced by the ear: if both attachments are old sites, they are 11 and 1 or 12, all internal in Q23 and no existing single edge between the two; one old-edge deletion cannot create both slots. If the ear ends at 24, one cut at 11 leaves the old path disconnected. The two no-loss launches to 26 (10 and23) require three old losses.

Actual minimum recipe: start at Q23 with path
18,7,9,16,20,5,11,14,22,3,1,8,17,19,6,10,15,21,4,12,13,23,2.
Remove 11-14 and 1-3; add 11-25,25-24,24-1,14-2 to reach free endpoint3 at Q25. Rotate replacing 6-10 by 3-6 to reach 10; append 10-26. This gives exact three-cut total. Thus a successful order-25 intermediate does not identify its continuation state. The earlier [marked square-25/36 forest repair](https://github.com/eliottcassidy2000/math/commit/d2a725fe56c7c15f6e850e557d8d97953a4ed390), [Catalan/Pell port calculation](https://github.com/eliottcassidy2000/math/commit/c48ba28d52dae7276f6fc2cd6b0e91937e53a5f1), and [Chan–Pak pointed 25 handoff](https://github.com/eliottcassidy2000/math/commit/e02df680d55187dd629987d19ff49a5413458c95) have different vertex sets and continuation rules; the common marked obstruction is not a proven conjugacy. This exact rotation census was independently replayed from the graph here.

## 4. Universal cut-port reconnection law explains the connectivity filter

For a specified Hamilton path cut at r distinct edges, its r+1 segments leave 2r labeled cut ports; the two outer segments have a single port each, the r-1 inner segments have two. Suppose temporarily every perfect matching of ports is allowed. Combined with the fixed segments, it always gives one path between the original endpoints and j detached cycles, allowing the abstract two-port loop to count as a cycle. The exact polynomial in the cycle count is
                  prod_(i=1)^(r-1)(2i+z).
For r=1 the only reconnection has zero detached cycles. Remove one inner segment, with port pair a,b. If a,b are matched to each other, remove them and charge a cycle z. Otherwise smooth their two matching edges into one; for each reduced matching choose one of its r-1 edges and one of two ways to reinsert the segment, preserving the cycle count. Hence recurrence 2(r-1)+z. Connected reconnections count 2^(r-1)(r-1)!, of (2r-1)!! total. Their proportion ~sqrt(pi)/(2sqrt r) by the central binomial asymptotic. This is an unconstrained port-matching benchmark; actual square-sum contacts are restricted, so the polynomial does not count them.

For fixed named endpoints, any two feasible omitted-edge b-matchings have balanced red and blue degrees in their symmetric difference. Pair red and blue half-edges at each vertex to decompose into alternating closed trails; switching each entire trail preserves degree demands. The connected-complement condition is separate and can fail in intermediate degree solutions. The Q26 example shows the local generator may itself be long, and Section 1 shows marked degree-only instances of arbitrarily large minimal exchange size. None implies general Hamilton-path existence or a new forbidden Chan-Pak value.
