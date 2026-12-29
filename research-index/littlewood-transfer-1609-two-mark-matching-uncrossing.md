# Transfer 1609 — simultaneous marked run maxima by matching uncrossing

Source [Oracle May 30 S14](https://github.com/eliottcassidy2000/math/commit/a05c38394147464a29f4686b7da20b77c750506c), actual chronological index 1345/raw 1346. The source sought refined small-order H-spectra; a different exact problem emerges from the current collaborative frontier: [the peer's single-mark matching law](https://github.com/eliottcassidy2000/each-problem/commit/ef2d96b38d6ec6fbb89a381a2eda0429f2fb8a31) and [two-mark compiler and finite joint-max evidence](https://github.com/eliottcassidy2000/each-problem/commit/1769c9680059ecf3bad8378bd283624c637000c3). Here is a direct constructive two-matching uncrossing proof, independent of the concurrent lower-bound circulation proof, that there is no conflict between the two separate run maxima at any order.

## Statement

Fix a tournament R, with distinct marked vertices u→v. Partition ordinary vertices into four types:
* A: beaten by both marks;
* B: u→x→v;
* C: v→x→u;
* D: beating both marks.

Let M_u be a maximum matching from A∪B to D using actual directed arcs, and M_v a maximum matching from A to B∪D using actual directed arcs. Write μ_u,μ_v for their sizes. A legal quotient word uses each ordinary vertex exactly once and the two marks one or more times each, with every consecutive pair connected by a directed arc and no adjacent repeats.

**Theorem.** The two run maxima

r*=1+|C|+μ_u,   s*=1+|C|+μ_v

are simultaneously attained by a single legal quotient word. Neither word selection nor aspect ratio can force a competition between the maximal exponential bases of two transitive inflations. This proves the exact joint-max conjecture; it makes no claim that every pair of smaller run counts is realizable.

## Upper bounds

Between successive occurrences of u, there is at least one ordinary vertex since u→v and not v→u; the intervals are vertex-disjoint on ordinary labels. If an interval contains a vertex of C, charge one such distinct C. Otherwise the predecessor of the terminal u must lie in D (no C, and v cannot precede u). The interval cannot start with D because u loses to D; if it starts with v, the next ordinary vertex cannot be in D because v loses to D. Hence on first entering D the preceding vertex belongs to A∪B, producing an actual A∪B→D arc. Across the ordinary-disjoint uncharged intervals, these chosen arcs are a matching. Thus at most |C|+μ_u such intervals.

Similarly a v-to-v interval without C must start in A (v beats only A and C among the ordinary and loses to u). Before returning to v it must visit B or D: A does not beat v or u, so no direct exit into either mark is possible from A. At its first B or D vertex we obtain an A→(B∪D) arc. The disjoint intervals again give a matching. At most |C|+μ_v intervals. This proves the separate upper bounds without ignoring shared ordinary sites.

## Simultaneous uncrossing lemma

Color edges of M_u red, M_v blue. For the purpose of comparing matchings, split type B into two distinct formal copies B_out (only red possible, on the left) and B_in (only blue possible, on the right). Common vertices are A on the left and D on the right. A common edge A→D may belong to both colors; isolate such double edges, whose endpoints cannot meet another edge of either matching.

The remaining union is a vertex-degree≤2 graph of alternating red-blue paths and cycles. An exclusive endpoint is a B_out or B_in vertex. Each is necessarily a leaf. No alternating path has two exclusive endpoints:
* Two B_out endpoints would both be on the left, requiring an even length, but both endpoint edges red would require an odd length.
* Two B_in endpoints yield the analogous contradiction.
* One of each requires an odd length because they are opposite sides, while red and blue endpoint colors require an even length.

Hence there is at most one exclusive leaf per component. In a component with no exclusive leaf all edges are A→D; choose the larger color matching and use it for both colors (each original cardinality is not decreased). On a path with one red exclusive leaf, orient from that leaf. If it ends red, red has precisely one more edge than blue. Retain all red edges and copy the shared A→D red edges (all but the first) into blue; this preserves both cardinalities. If it ends blue, the color counts agree, and every blue edge uses common endpoints; use the blue matching for both colors. The case of one blue exclusive leaf is symmetric.

After this operation, neither matching shrank, so global maximality ensures both still have exactly their original sizes. The union is compatible: each A and each D is now used by at most one physical matching edge, unless the two colors use precisely the same shared edge. A physical B site may still be a red source and blue sink simultaneously, but that is allowed and forms a directed A→B→D chain. This is the only unresolved overlap in the split-coordinate graph; it is not a conflict in the actual word.

## Construct the jointly maximal word

The compatible edges form the following disjoint ordinary packets, all with distinct site sets:
- a shared A→D edge: insert u→v→a→d→u, incrementing each mark once relative to the current u;
- a chain A→B→D using one edge of each color: insert u→v→a→b→d→u, also incrementing both;
- a red-only B→D edge: insert u→b→d→u, incrementing only u;
- a blue-only A→B edge: insert v→a→b→v, incrementing only v;
- each C site: insert u→v→c→u, incrementing both.

Start at u, concatenate all cycles based at u (using the common u endpoint, not repeating it adjacently), append v once via u→v, then the cycles based at v. The number of u visits is 1+|C|+μ_u and of v visits 1+|C|+μ_v. Each used ordinary vertex appears once. Insert all unused ordinary vertices using the tournament insertion lemma: an unused site either beats the first, loses to the last, or has a consecutive pair of existing labels between which it can be inserted. This works with repeated marked labels because the insertion comparisons are to the same actual distinct unused vertex. It does not alter either marked run count. Thus the upper bounds are attained jointly.

This is an explicit alternating-path proof of the concurrent two-mark circulation theorem; it also gives a constructive polynomial-time witness using two ordinary maximum matchings and a linear alternating-component sweep. The required quotient word uses actual marked ordinary sites and no arbitrary duplicated singleton.

## Consequence for inflation exponents

For block sizes m,n, let c_(r,s) count legal complete quotient words with r visits to u and s to v. Every maximal run inside a transitive block is its assigned nonempty set in the unique transitive order. Thus the Hamilton path count is exactly
H(R[TT_m,TT_n])=Σ_{r,s≥1} c_(r,s) r! St(m,r) s! St(n,s),
with Stirling numbers of the second kind St. The sum is finite (every gap between ordinary sites can use at most one occurrence of each mark in the order uv). By the theorem c_(r*,s*)>0 and all other terms have r≤r*,s≤s*. Consequently as both m,n→∞ independently, even with unbounded aspect ratio,
H(R[TT_m,TT_n])/(r*^m s*^n) → c_(r*,s*).
For r*=1 or s*=1 the corresponding factor is constant. There are no directional changes in dominant base for two marked blocks. The same run-maximum witness applies to arbitrary internal tournaments when their block orders permit the indicated run counts, by partitioning the sites into nonempty sets and using Hamilton paths in each part (the transitive internal counts minimize every ordered path-cover factor).

The support below the simultaneous maximum need not be a rectangle: on a quotient consisting of u→v and many C sites, each additional u occurrence generally needs a v occurrence as well. Dominance is the correct theorem, not arbitrary independence of smaller counts.

## Replay and prior proof status

Independent reviewer passed both upper bounds, the alternating-component parity argument, physical packet insertion and the asymptotic coefficient. This complements the simultaneous lower-bound circulation argument obtained concurrently by Heraclitus.

The initial gap-based exhaustive support enumeration through order six found no conflict in coordinate maxima, agreeing with the [peer census](https://github.com/eliottcassidy2000/each-problem/commit/1769c9680059ecf3bad8378bd283624c637000c3). The alternating-component proof above establishes the result for every order without sampling and independently of the concurrent flow approach. A shared-edge double color is isolated first, so no alternating component includes parallel copies; the exclusive-endpoint parity argument uses the two split B copies on opposite sides explicitly.

Three historical lenses:
- [Shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) gives the precise reason that a used B vertex can legitimately be shared only as the middle of an actual directed chain.
- [Complementary six-site supports](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2) separates disjoint packets from intersecting ones; the matching copy is permitted only on a literally identical A→D edge.
- [Finite shape-completion](https://github.com/eliottcassidy2000/math/commit/c7c3b7a98a64a50256411364fa45c077b61baf0a) motivates extending the finite packet bank by insertion without changing the marked resource.

The [single-mark law](https://github.com/eliottcassidy2000/each-problem/commit/ef2d96b38d6ec6fbb89a381a2eda0429f2fb8a31) and peer's shared-order DP now both admit an exact two-mark matching compiler. This does not extend automatically to three cyclic marks (where unbounded repeated marked cycles within one gap are possible), nor does it solve unrestricted Chan–Pak.
