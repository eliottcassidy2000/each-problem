# S194: complete terminal-mark projection and multiplicative induced-core floor

**Proved (all finite tournaments), with exhaustive finite controls.** 2026-12-24. Extends [S194 endpoint floor](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session194/endpoint-floor/PROOF.md), which proved a lower bound on every positive endpoint count from one retained strong core. This packet identifies the exact compatibility of any number of named core words, including weak cores, and counts the entire compatible projection without assuming module structure. The unrestricted Chan–Pak spectrum is still open.

## 1. Terminal-mark compatibility theorem

Partition a tournament T into nonempty named blocks B_i (arbitrary induced tournaments). Choose a Hamilton word W_i in each block and call its final vertex a_i. Define a directed graph D(a) on block names: i->j iff i!=j and a_i has an outgoing arc to at least one vertex of B_j. Fix a desired last block r and prescribed endpoint x in B_r; require a_r=x.

**Theorem.** There exists a Hamilton word of T ending at x whose restriction to every B_i equals W_i iff every block reaches r in D(a). In particular the image of the Hamilton-word projection, restricted to tuples of legal internal Hamilton words, is exactly this terminal-mark reachability relation. The restriction of an arbitrary ambient Hamilton word need not itself be a Hamilton word, so that qualification matters.

**Necessity.** For each i different from r, the last occurrence of B_i in such an ambient word has an immediate successor in a different block j. This is an arc from a_i into B_j. The time of the last occurrence of B_j strictly exceeds the last time of B_i. Repeating the chosen edges terminates at r, proving reachability.

**Sufficiency.** First prove the two-word merge: given disjoint legal directed words U and V, if the last vertex u of U beats any vertex of V, there is an order-preserving merge ending at the last vertex of V. Insert u immediately before the earliest vertex of V it beats; any preceding vertex beats u by minimality, so adjacency is legal. Then insert the penultimate vertex of U before the earliest vertex it beats in the prefix ending at u. That prefix contains u, so a legal insertion exists. Repeat backwards through U. Thus both word orders and the endpoint of V survive.

Choose a directed tree of edges toward r in D(a), for example by decreasing shortest-path distance to r with deterministic tie breaks. For each tree edge i->j, select a concrete target vertex of B_j beaten by a_i. Process from leaves upward. The already assembled child word ends at a_i, and the parent's current word contains the selected target in its original block B_j. Apply the two-word merge. Induction preserves every internal restriction and every subtree's designated terminal mark until that subtree is merged into its parent. The final word ends at x. QED.

The choices can be made deterministic, and deleting all other named blocks recovers each input word, so the construction is injective over the full compatible space. Neither a quotient tournament nor strongness inside blocks was used. The directed tree is a compatibility witness, *not* an additional multiplicity: different witnesses for the same tuple must not be counted twice.

## 2. Exact weighted count of the projected space

Write h_i=H(B_i), e_i(a)=number of Hamilton words of B_i ending at a. Fix root block r and x in it with e_r(x)>0. For a subset R of blocks and i outside it, set

    b_i(R) = sum_(a in B_i: a loses to every vertex in all B_j, j in R) e_i(a).

For S containing r, let M(S) count compatible tuples on the induced union of blocks S, root endpoint x. Then

    M({r}) = e_r(x)
    M(S) = e_r(x) product_(i in S minus r) h_i
           - sum_(r in R proper-subset S) M(R) product_(i in S minus R) b_i(R).   (1)

To prove: for any tuple on S, its unique set R of blocks that can reach r contains r. The restriction to R is compatible; every mark outside R must have no outgoing arc into any block of R, since one such edge would give reachability. Conversely those two conditions exactly determine R. Count by this unique set. This gives (1) in O(3^m) arithmetic steps after the port counts are supplied (m blocks); computing h_i and e_i separately can still be exponential in core sizes.

Thus M(all) is the **exact** count of tuples of internal Hamilton words realizable by an ambient Hamilton path ending x. It is a rigorous lower bound for the full endpoint count e_x(T), which may have additional unprojectable paths or many extensions of the same tuple. This is more informative than separately knowing the terminal-mark marginals, and avoids the overcount that would follow from summing every spanning tree witness.

For any fixed directed tree of block contacts toward r, one explicit lower bound is

    e_r(x) product_(i != r) sum_(a in B_i: a beats some vertex of B_parent(i)) e_i(a).

The sum over all compatible tuples in (1) is generally stronger than this product. For two blocks the product is exactly the projected count, making it a sharp local seam read.

## 3. Multiplicative induced-core floor and surgical budget

Let S_1,...,S_m be pairwise vertex-disjoint nonempty induced strong cores in arbitrary T and define q_i=min_{a in S_i} e_i(a). Add each other vertex as a singleton block. For every x with e_x(T)>0,

    e_x(T) >= product_(i=1)^m q_i.                      (2)

Indeed, every vertex reaches x. The block graph with a contact whenever some block vertex beats some other block vertex also reaches the block containing x. Choose a rooted tree in that coarser graph; on each edge choose one actual exit mark in the child block. Every core can supply at least q_i Hamilton words ending at its chosen mark (or at x in the root core). Singletons contribute one. All such tuples meet the exact compatibility theorem, giving (2). The root cannot be in a weak nonsingleton core because all designated cores are strong. This extends the S194 single-core minimum to arbitrarily many disjoint cores, including cores interleaved across external SCC boundaries. By taking the converse, the identical proof in the converse gives a starting-count floor.

For m retained copies of the regular five-tournament U=[24,9,3,20,6] from S194, every q_i=3, as independently checked below. Hence every positive endpoint count is at least 3^m, not merely three. If the construction modifies f old arcs or deletes d old vertices, at most f+d of the disjoint cores can have their internal induced structure changed (an arc between distinct cores changes neither induced core). Arbitrary births and arbitrary exterior changes cannot help. To achieve a positive endpoint at most E, it is necessary that

    f+d >= m-floor(log_3 E).

In particular a unit endpoint must touch all m cores. This is a physical label-preserving reset lower bound. It is independent of the S193 modular profile tariff: one tracks endpoint multiplicity, the other arithmetic divisors. Neither makes a claim that arbitrary reconstructed witnesses require such edits or that these thresholds suffice to generate a prescribed scalar 3H+2 or 3H+4.

## 4. Cross-session links

* [March 21 S17b](https://github.com/eliottcassidy2000/math/commit/223a79e08677127a0e9d774a9fa4b520699a5a88) distinguished an achievable polytope image from widths inside its score fibers. The present exact projection image distinguishes compatible words from possibly multiple ambient extensions.
* [July 6 KPS S20](https://github.com/eliottcassidy2000/math/commit/f1b0319a96e34ab6fb8f9be1391405b47eace8ab) contains the two-band transport idea, using a fixed core clearance witness to place a pattern without changing its internal residue. Here the fixed target vertex of a parent word allows insertion without changing either internal word.
* [July 27 S148 fold cascade](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2884-from-mac-mini-2026-07-27-mac-mini-2026-07-27-s148-thm.md) uses a boundary fold followed by settled subproblem floor. The present forest of exact two-word merges gives a multiplicative settled floor with no loss in selected endpoint. These are structural translations, not a proof of the unrelated runner target.
* Peer [Parmenides's adjacent SCC flip cost](https://github.com/eliottcassidy2000/each-problem/commit/bae8fdfff985443888fb075ff80ff1ce7bfbd1de) and [KPS's physical 23-to-151 corridor](https://github.com/eliottcassidy2000/each-problem/commit/66c07865c8a320b4021ac766fa4fd7bb5f1e835c) show why the endpoint witness needs care: moving a mark across arbitrarily many preserved cores cannot generally rearm it to one. The actual image theorem supplies a compatible-tree certificate without confusing the flip tariff with a proof of a no-gap scalar grammar.

## 5. Exact controls

All 1,099 labelled tournaments through order five, all 54,253 graph/partition pairs, 81,649 tuples of legal internal words, 210,203 designated-root tuple tests. Enumerate all ambient Hamilton words; collect a key (restricted words; last vertex) only if every restricted word is legal. Independently enumerate the Cartesian product of block Hamilton-word lists; for each root use the endpoint graph and backwards reachability, adding that key exactly when every block reaches the root. Both sets agreed in every case (not only sizes).

Reproduction: enumerate set partitions by inserting the next label in an existing bin or appending a new bin; enumerate tournaments by bits on unordered pairs; obtain words by permutations and directed adjacency checks. For every tuple and root, initialize reach={root}; repeatedly add i when out_D(i) intersects reach, then compare the projected key set to the literal graph. Use named blocks and ordered words, not just the terminal distributions. The all-order proof stands independently of these finite checks.

Next: characterize extra multiplicities above the compatible projection and look for core-changing portal moves that retain a small weighted endpoint state. The exact compatibility graph should be cheaper than recounting every ambient Hamilton word after every surgery.
