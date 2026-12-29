# Score fibers of the fixed descending spine: cut ledger, local generators, and parity criterion

Historical source: [Kind-Pasteur May29 S4](https://github.com/eliottcassidy2000/math/commit/ece8e68f548e101c33f8d2fe4e7b0aa78756f8f8), the named Trans_3 score lemmas in [SmallTournaments.lean](https://github.com/eliottcassidy2000/math/blob/ece8e68f548e101c33f8d2fe4e7b0aa78756f8f8/04-computation/lean/TournamentH7/TournamentH7/SmallTournaments.lean). The source constructs the tournament where larger labels beat smaller ones; its outdegrees are i for every i at every n, not only n=2,3: the out-neighbors of i are exactly Fin i.val embedded in Fin n. Two comments in that file are misleading (not axiom failures): vertex 0 is a sink and vertex 2 a source in the usual outdegree convention; the opposite of 0->1->2->0 actually has the descending base path 2->1->0. The checked score statements themselves are correct. No new Lean build is claimed.

The following all-order description treats transitive score vector as the zero of a physical coordinate system and identifies every score-preserving move in its fixed-path cube.

## The cut and flow dictionary

On labels 0,...,n−1 fix the descending path n−1->...->0. The binary variable x_ij for each chord i<j−1 equals one when the arc is reversed from j->i to i->j. Define d_i(T)=outdegree and delta_i=d_i−i. Then

  delta_i = sum_{j>=i+2} x_ij − sum_{j<=i−2} x_ji,

the integral divergence of a unit-capacity flow on the acyclic increasing-chord graph. For each cut k=1,...,n−1,

  B_k=Σ_{i<k} delta_i = Σ_{i<k<=j} x_ij.

Thus the entire named score vector is the literal coverage profile of the chord intervals. Conversely delta_i=B_{i+1}−B_i with B_0=B_n=0. The path fundamental cycle basis reads exactly B_k mod 2 as the edge (k−1,k) of the associated Eulerian graph. Its chord edges retain x_ij themselves. In particular all charts in the same named score fiber have identical path-edge bits in their Eulerian images. The weighted flip area is

  Σ_k B_k = Σ_{i<j−1}(j−i)x_ij = −Σ_i i delta_i.

Hence the named scores determine range-weighted Hamming distance to the transitive zero chart, even when they do not determine ordinary Hamming distance.

The exact existence condition for a proposed integral named score vector d is:
- Σ_i delta_i=0;
- for every subset S of the labels, Σ_{i in S} delta_i ≤ the number of increasing chords with tail in S and head outside S.

Necessity is the net cut flux identity. Sufficiency follows by adding a supersource with capacity delta_i to each positive-divergence site and a supersink arc of capacity −delta_i from each negative site, and putting capacity one on every increasing chord. Total supply equals total demand; the stated inequalities are precisely the min-cut conditions for saturating supply. The integral max-flow theorem produces a 0–1 chart. In particular B_k≥0 comes for free from feasibility (equivalently apply the complementary subset inequality). These are named-spine feasibility conditions rather than the unmarked sorted Landau conditions.

## Local generators for every fiber: only triangles and quadrangles

Fix a feasible chart x. The residual directed chord graph R_x points along i->j if x_ij=0, and j->i if x_ij=1. Every directed cycle in R_x can be reversed (toggle precisely its chord bits), keeping all named scores fixed. Conversely for any y with the same scores, their difference, directed as in R_x, has zero divergence at every vertex. It therefore partitions into edge-disjoint directed simple cycles, each of which can be reversed while preserving feasibility and scores. Toggling one does not change the orientations of the other edge-disjoint cycles.

The underlying residual graph is the complement of a path. It has no induced cycle of length >=5. Indeed in an induced cycle of length l>=6 each vertex is nonadjacent to at least l−3>=3 other vertices of that cycle, impossible since only its at most two path neighbors are missing. At length 5 the missing chord graph would itself be a 5-cycle, whereas the missing graph is a subgraph of a path.

A directed cycle of length l>=5 therefore has a chord in the residual graph. Whichever way that chord is directed, it closes one of the two directed subpaths; reverse that smaller directed cycle, making the chord point the other way, then reverse the other smaller cycle. Net change reverses precisely the original cycle. Both smaller cycles have lengths >=3 and <l, and their lengths sum to l+2. Induction proves any score-preserving directed cycle reversal can be carried out by directed triangle and quadrangle reversals, in at most l−2 moves, keeping the named score vector and literal path fixed at every step.

It follows that the graph of any fixed named score fiber with these local moves is connected. If the total Hamming distance between x,y is r and its directed difference decomposes into c cycles, the move distance is at most r−2c. The fiber is a singleton exactly when R_x is acyclic.

Both local generator sizes are necessary, first at n=5: archive tile order [04,03,02,14,13,24]. Masks 1 and 36 have the same scores and Hamming distance 3, and their fiber has exactly two members; masks 14 and 21 have common score vector (2,2,1,2,3), Hamming distance 4, and form a two-member fiber. No smaller n has a nontrivial score fiber. Thus triangle flips alone are insufficient even in the fixed-spine model.

## Exact criterion for even-graph edge parity within a score fiber

Given a chart x, the E-image edge parity equals the parity of the chord set plus the fixed path-edge contribution Σ B_k mod2. Across the fiber the latter is constant. Therefore the parity changes precisely when the symmetric difference has odd cardinality, equivalently some directed cycle of its decomposition has odd length.

Consequently a named score fiber contains both E edge parities iff the residual graph R_x has an odd directed cycle, for **any** member x of the fiber. Equivalently at least one SCC of R_x has nonbipartite underlying undirected graph. To see the last equivalence, within a strong component with no odd directed cycle all directed closed walks are even by decomposing them into simple cycles. Choose a root; all directed paths from the root to any vertex have the same parity by appending a return path and comparing closed walks. This colors its underlying graph bipartitely because each directed arc changes parity. The converse is immediate.

This is a polynomial-time criterion using SCCs and a bipartite test; it does not require enumerating a possibly enormous score fiber. An initial directed triangle test is strictly weaker: n5 mask 10 has score (1,2,2,2,3), no residual directed triangle, but residual cycle 0->2->4->1->3->0 of length five. Mask 52 has the same scores and opposite parity. A quadrangle pivot can reveal a triangular pivot that was invisible at the initial chart.

## Exact finite census

The complete score-fiber replay (quotient by named vector, not sorted vector) gives:

| n | named score vectors | nonsingleton fibers | fibers of both E parities | charts with no residual directed triangle within a mixed-parity fiber |
|---:|---:|---:|---:|---:|
| 3 | 2 | 0 | 0 | 0 |
| 4 | 8 | 0 | 0 | 0 |
| 5 | 52 | 10 | 8 | 2 |
| 6 | 478 | 220 | 204 | 34 |
| 7 | 5706 | 3882 | 3774 | 234 |

Enumerate 2^m masks, compute delta by the divergence formula, and group by (i+delta_i)_{i=0}^{n-1}. Within each group record the two possible mask-weight parities; E parity differs by the fixed path contribution only. For the last column construct R_x by reversing exactly the selected increasing chords and test each vertex triple for a cyclic orientation. Counts are of named score fibers; the last column is a count of charts rather than fibers.

## Cross connections and limits

The previous [full-gradient collision](https://github.com/eliottcassidy2000/proven-conjectures/commit/cc48af6d2ad6f316ee3c86ca82c3c7f0c59c78c7) shows that even two endpoint score vectors and both E degree vectors can fail to recover the E-response class. Here the score fiber itself has an exact generating move set and its edge-parity obstruction has a graph-theoretic decoder. The [earlier parity wall](https://github.com/eliottcassidy2000/proven-conjectures/commit/e6897a7d62f7fd2cf69e8a802c869bec888ee129) applies to a specified flip, whereas this result asks which parities are accessible by *some* score-preserving move.

Three archival lenses: [score-preserving decoder](https://github.com/eliottcassidy2000/math/commit/6a27631394d1c8de156086e8c6ab72cc196c13a2), [first score-only correction](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8), [two 26-excess windings](https://github.com/eliottcassidy2000/math/commit/b896e8727c3d142f5e7a33cdd21cd2554cf0f24e). The [peer's integral even-incidence lattice](https://github.com/eliottcassidy2000/each-problem/commit/ccfd00447580860c2d4fb03ff39a43db03545611) distinguishes integral generation from real span: here we prove actual paths of small feasible toggles, not just spanning directions. No claim that this determines all H values or proves Chan–Pak.
