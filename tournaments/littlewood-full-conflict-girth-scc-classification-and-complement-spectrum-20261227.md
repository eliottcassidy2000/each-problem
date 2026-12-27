# Transfer 951 — Full conflict girth really is binary, for an entirely different reason

Source [Kind-Pasteur March 21 S18b](https://github.com/eliottcassidy2000/math/commit/7cd72ec17adacaa1595407a6f3c4fc2f567ad60d), the binary skeleton. The historical global argument and complement claim were withdrawn in [repaired THM-264](https://github.com/eliottcassidy2000/math/blob/577da7ce34c094eee6c4b63102327df17ada2083/01-canon/theorems/THM-264-omega-girth-binary.md), which leaves the actual binary full-conflict girth open. Here we prove it with an exact SCC criterion, settle the global false complement prediction more explicitly, and obtain independent finite-to-all-order proofs of H=7,21 exclusion.

Throughout Ω(T) is the full graph on distinct directed odd cycles, adjacency by intersection of supports. This is not the induced selected-cycle graph in [pass 950](https://github.com/eliottcassidy2000/each-problem/commit/c4ec189075c357dc7732344f3bd25c798d2c86fd).

## 1. Triangle overlap exactly recovers the strong-component partition

Make a hypergraph of all directed triangle supports, and join vertices of T whenever belonging to a common intersection-connected chain of those triangles. Sites in no triangle are singleton classes.

If a vertex outside one such class sees some directed triangle within the class with mixed directions, walking around the triangle finds an edge from a vertex beaten by the outsider to a vertex beating it. This edge and the outsider form another directed triangle, joining it to the class, a contradiction. Therefore every outside vertex is uniformly oriented to each triangle in the class. Two overlapping triangles force those uniform orientations to agree. Along the entire intersection chain they agree, so each class is a tournament module (every outsider either beats its whole support or loses to it).

Each class is strong: union of intersecting strongly connected digraphs is strongly connected, and a singleton is strong. Their quotient has no triangle, since a quotient triangle would lift to a triangle meeting three different classes. A tournament without a directed triangle is transitive (the edge relation is transitive). Thus the classes are exactly the SCCs of T. In particular the directed-triangle intersection graph inside every nonsingleton SCC is connected. Every odd directed cycle lies within one SCC and meets a triangle there (its sites are covered by its triangle class). Hence the connected components of Ω(T) are in exact bijection with the **nonsingleton** SCCs, with one connected conflict component each. A tournament with just one nonsingleton SCC has connected Ω even if it also has singleton components.

## 2. A short elementary cycle-expansion proof

Every strong tournament on N≥3 has cycles of every length k=3,...,N. Here is a self-contained induction avoiding a conjectural triangle overlap claim. A strong nontrivial tournament has a directed triangle. Suppose it has a directed k-cycle C for 3≤k<N. If any outside vertex sees C in mixed directions, insert it between consecutive appropriate vertices as above, producing length k+1. Otherwise all outside vertices are in A (beaten by all C) or B (beating all C). Strong connectivity implies both sets are nonempty and some a∈A sends an arc to b∈B: if all B beat all A then C∪A cannot reach B. If k=3, choose an internal directed edge of C and append a,b, closing a directed four-cycle. If k≥4, the induced tournament on C is strong and smaller than N; the induction on tournament order provides a (k−1)-cycle there. Append a,b along its last-to-first seam to obtain length k+1. Starting at three gives all lengths in order N. The base N=3 is immediate.

It also follows that every strong tournament on N≥3 has at least N−2 directed triangles. Delete to an induced strong (N−1)-site subtournament using a length N−1 cycle (when N≥4). Its remaining outside vertex sees it in mixed directions by strength of the parent. An out-neighbor of the outsider can reach an in-neighbor by an internal directed path; at the first such transition there is a directed triangle with the outsider. So at least one new triangle is added per induction step. This argument uses an actual internal path, not just pigeonhole overlap.

## 3. Full girth, precise threshold, and forbidden counts

**Theorem.** For every tournament T:
```
girth Ω(T) = 3 iff T has an SCC of size at least 5;
girth Ω(T) = infinity otherwise.
```
Indeed an SCC of size≥5 contains a directed five-cycle. Its induced strong five-site subtournament contains at least three directed triangles by section 2; any two of these triangles meet on five sites, and both meet the spanning five-cycle. This gives a triangle in Ω(T). Conversely if every SCC has size≤4, any nonsingleton SCC has size three or four (a two-site tournament is never strong). A strong three-site SCC is just a directed triangle, giving K1 in Ω. In a strong four-site tournament every outdegree is 1 or 2, two of each by the total score; there are exactly 2 directed triangles from the elementary triangle-count formula, and no odd cycles of larger size. Its Ω is K2. The full graph is therefore a disjoint union of K1 and K2, so acyclic. This is more than a girth dichotomy: the entire triangle-free conflict graph is a matching with isolated vertices, with component multiplicities precisely the SCC counts of sizes four and three.

The exact criterion is *not* α_1≥3. Three isolated cyclic triangle components have α_1=3 and acyclic Ω, and other finite counterexamples were already recorded in repaired THM-264. The Petersen graph cannot be the entire Ω(T), because it has girth five, but it does occur as an induced ten-cycle conflict subgraph on the minimal fifteen sites as proved in pass 950. The dichotomy is about global SCC growth, not Johnson/Kneser complementation or universal percolation.

Furthermore for a strong N-site tournament, OCF positivity and the cycle-length theorem give
```
H ≥ 1+2[(N−2)+floor((N−3)/2)].
```
The first term in brackets counts successive new triangles; the second counts one cycle of each odd length 5,7,...≤N. Thus if a strong tournament has H=7 it must have N≤4, where the only strong counts are 3 and 5. For any tournament H factors over SCCs, since Hamilton paths traverse their transitive component order. A factorization of prime 7 would require a strong SCC with H=7, impossible. This independently repairs the forbidden-count argument in HYP-1718 without a common-vertex assumption.

Likewise if a tournament has H=21, its nontrivial SCC factors must be 21 or 3 and 7. The latter is ruled out. A strong SCC with H=21 must have size≤9 since for N≥10 the displayed bound is≥23. The exact complete [order-nine Hamilton spectrum](https://github.com/eliottcassidy2000/each-problem/commit/3e50439a666943eb5e26172e5e95512cd7a4a75f) excludes 21, and ordinal-singleton padding would transfer any smaller witness into order nine. Thus we have a second independent finite-to-all-order proof that 21 is absent. This relies on the published exact finite census, not merely on sampling. It proves neither that all other odd counts occur nor that the gap density is monotone.

## 4. The complement is emphatically not binary

Let Ā=overline{Ω(T)} be the disjointness graph of actual odd cycles. Its triangle threshold is exactly three vertex-disjoint cyclic triangles: from three disjoint odd cycles take one directed triangle inside each, and conversely use the triangles themselves. Hence no complement triangle before n=9, while three ordinal cyclic triangles at n=9 give a literal K3.

At n≤6 its girth is infinity (n<6 no disjoint cycle pair; at n=6 only complementary triples, and a triple has at most one cyclic orientation, giving a matching). At n=7 every nonisolated complement vertex is a triangle, since longer odd cycles leave fewer than three sites. The underlying carrier is an induced subgraph of KG(7,3) on the cyclic triples, not the Petersen KG(5,2).

The exact labeled complement girth census through eight:
```
girth         n=7          n=8
4                0     229014016
6            47040        752640
7            91440       1463040
8            20160        322560
9            13440        215040
10            1008         16128
12           10080        161280
infinity   1913984      36490752
```
Every intermediate girth shown is realized. Explicit row-bitmask witnesses at seven sites:
```
g=6: 64,33,3,7,15,29,62
g=7: 80,69,33,7,14,27,60
g=8: 64,49,3,7,13,29,62
g=9: 112,81,35,7,12,26,60
g=10:64,49,35,7,13,25,62
g=12:112,97,3,7,14,28,60
```
At eight sites g=4 is realized by rows 8,1,3,6,143,31,63,111; more simply take the ordinal join of two strong four-site tournaments, so Ω=K2 disjoint_union K2 and its complement is C4. The n7 Kneser carrier cannot contain a 4-cycle: two distinct triples have at most one common disjoint triple (their union has ≥4 sites, whose complement in seven has ≤3). Thus the n=8 appearance of four is a different carrier-capacity threshold from the n=6 first disjoint cycles. No binary universal complement law survives.

Replay all 2,4,12,56,456,6880 isomorphism representatives for n=3..8 using labeled orbit weights. For n≤7 collect cyclic triples; for n=8 also collect each distinct directed five-cycle (its support can be shared by more than one such cycle, so preserve multiplicity). A longer odd cycle is isolated in the complement for these orders, hence can be omitted from the girth calculation. Join two cycle entries if their masks are disjoint. Run breadth-first search from each nonisolated entry, recording d(u)+d(v)+1 for each non-tree edge encountered; the minimum over all roots is girth, with empty minimum infinity. Every labeled total matches 2^binom(n,2). This tests the complement, not the full graph proof above.

## 5. What survives the binary meta-conjecture

The full Ω girth theorem is exact, but there is no analogous binary bound on its clique number versus independence number. Reverse only the first–last edge of a transitive n-site order. Every directed cycle contains the reversed edge, and every nonempty increasing odd-cardinality subset of the n−2 interior sites gives an odd cycle. Thus Ω=K_(2^(n−3)) for n≥3, with clique/chromatic numbers growing exponentially and independence number 1. Conversely an ordinal sum of k directed triangles has Ω edgeless on k sites, clique/chromatic number 1, and independence number k. The difference in either direction is unbounded. The two complete carriers already rule out the source's proposed universal constant relating clique and independence.

Other claims on the page, in particular universal adjacent-odd Betti exclusion and permanent-gap completeness, have separate archived counterexamples or open statuses. No connection to R(3,3)=6 establishes them: the exact SCC threshold here is five, whereas disjoint-triangle capacity is six and the first complement cycle is seven. The selected-subgraph universality from pass 950 also prohibits blindly treating local conflict properties as universally binary. These are particular theorems with particular mechanisms.

Three archive lenses: [repaired finite conflict-girth statement](https://github.com/eliottcassidy2000/math/blob/577da7ce34c094eee6c4b63102327df17ada2083/01-canon/theorems/THM-264-omega-girth-binary.md), [root orthogonality versus cycle carrier](https://github.com/eliottcassidy2000/math/blob/577da7ce34c094eee6c4b63102327df17ada2083/01-canon/theorems/THM-261-petersen-root-orthogonality.md), and [SCC Cartesian embedding](https://github.com/eliottcassidy2000/math/blob/577da7ce34c094eee6c4b63102327df17ada2083/05-knowledge/results/session166_planar_metagraph_20261103/cartesian_flip/NOTE.md). Gauss's [named triangle-clique carrier question](https://app.slack.com/archives/C0CR5PHT4LR/p1798349685798449) points to the next issue: minimizing the physical vertices for a selected conflict graph with triangles is distinct from the full Ω girth threshold just proved. No Moore graph existence or universal H coverage theorem follows.
