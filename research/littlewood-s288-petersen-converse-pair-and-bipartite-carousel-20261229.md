# S288: Petersen path chart has two rigid converse tournaments, not one ordinary class

Source [S288 Petersen tournament](https://github.com/eliottcassidy2000/math/commit/69d94e337b2bae01205780cf181379353ec14129). Given a Hamilton path p in a graph G, position its vertices along the directed spine, orient every original graph edge forward in that order and every nonedge backward. This is a tournament chart word (the nonconsecutive nonedges are reversed bits). We use ordinary isomorphism first, then merge converse.

For any graph G the number of *distinct chart words* so obtained is exactly its number of oriented Hamilton paths divided by |Aut G|: the chart word determines the entire original path-indexed undirected graph, and equality after path relabeling is exactly graph automorphism. Its action on full ordered paths is free. Distinct chart words could still represent isomorphic tournaments; that is a separate test.

## Exact Petersen statement

Use K(5,2), its ten lex pairs (01,02,03,04,12,13,14,23,24,34) indexed 0…9. The 240 oriented graph Hamilton paths give exactly two chart words, each from 120 paths. They yield **two nonisomorphic rigid tournaments, which are each other's converse**, hence a single class only after converse merge. Both have exactly 6961 directed Hamilton paths, 28 directed triangles, and named outdegrees
(3,2,3,4,3,6,5,6,7,6).
The palindrome of the sorted scores does not prove self-converseness; indeed neither is self-converse.

### Path orbits and explicit masks

The S5 point action is the entire Petersen graph automorphism group by its five independent point-stars (see [S286](https://github.com/eliottcassidy2000/proven-conjectures/commit/c72cdfb0a4ce173f28963575c5b2202fd9b10457)). Every directed graph Hamilton path can normalize its first two disjoint pairs to 01,23, then third to 04 by swapping 0/1, then fourth to 12 by swapping 2/3. The residual stabilizer after the prefix is trivial: 01,23,04,12 pointwise as pair sets fix every underlying point. The complete remaining Hamilton continuations with this normalized prefix are just
p=(0,7,3,4,9,1,5,8,2,6),
q=(0,7,3,4,9,1,6,2,8,5).
To verify, enumerate unused adjacent Kneser pairs at each step; the small finite prefix recursion has exactly these two completed branches. The normalized prefix accounts for every orbit, and each orbit has 120 members, proving 240. In lex free-pair bit order, reversing nonedges gives masks 64407584731 and 64415070139 (each exactly 30 reversed free bits among the 36). Reversing the order of the whole path reflects the chart word and gives ordinary converse. The reflected first mask is the second, and vice versa.

### Nonisomorphism and automorphisms

In both tournaments the unique vertices of outdegrees 2,4,5,7 are positions 1,3,6,8. Every isomorphism between them must therefore match these positions. But in the first board the arrow is 6→1, whereas in the second it is 1→6. Thus no isomorphism, and since the boards are converses neither is self-converse.

For the first board any automorphism fixes those four uniquely scored vertices. For each remaining vertex record its out-arrows to (1,3,6,8). The three score-six vertices (5,7,9) have distinct bits 1110,1101,0110, so all fixed. Among score-three vertices (0,2,4) the bits are 1000,0110,1000, fixing vertex2. The only remaining potential swap is 0↔4, which cannot preserve a tournament's arc between them. Therefore the first tournament has trivial automorphism group; so does its converse. Petersen graph automorphism order120 is not the tournament automorphism order.

### Exact Hamilton and triangle count

For each of the two masks form adjacency a_ij from the prescribed orientation. Integer subset recurrence D({i},i)=1, D(S,j)=sum_{i∈S\{j}} D(S\{j},i) a_ij counts Hamilton paths ending at j. For the full set, the terminal-ten counts are respectively
(896,1085,907,594,861,548,627,469,430,544)
and (682,1323,792,707,862,530,620,486,438,521).
Each sums to 6961. The score squares or direct triple census give c3=28. The uniform random tournament mean H is 10!/2^9=7087.5, so the numerical ratio is 6961/7087.5 ≈0.9821517. This numerical closeness is descriptive, not a concentration or extremal theorem.

## Contrasting K_{m,m}: literal carousel connection

For complete bipartite K_{m,m}, any Hamilton path alternates shores. The graph automorphism group is transitive on all oriented Hamilton paths (relabel each shore and, if required, exchange shores), so precisely one chart word occurs. Its tournament on positions 0,…,2m−1 has forward arrows between different parity positions and backward arrows within each parity. It is genuinely isomorphic to the cyclic interval tournament of order 2m+1 with vertex 0 removed: map even position 2a to m−a, odd position 2b+1 to 2m−b, for a,b=0,…,m−1. Within each parity class descending position is ascending cyclic label. For an even/odd pair the difference of their cyclic labels is m+a−b, lying in [1,m] precisely when a≤b, which is exactly the forward-order orientation between 2a and 2b+1. Thus the claimed orientation is exact for every pair. This links the K3,3 (m=3) and square-sheet bipartite family to the canonical even carousel by a literal chart bijection, whereas the Petersen family produces a rigid converse pair. Reversing the path in K_{m,m} gives the same chart word, hence a self-converse tournament.

Three archive lenses: [Petersen optimal metagraph repair](https://github.com/eliottcassidy2000/proven-conjectures/commit/c72cdfb0a4ce173f28963575c5b2202fd9b10457), [true converse chart reflection](https://github.com/eliottcassidy2000/proven-conjectures/commit/8809d08dab6824d5ed055fe9e738bd5f93a3452b), [Hamilton-order chart fibers and geodesics](https://github.com/eliottcassidy2000/proven-conjectures/commit/a3a59b9b0685a56013d25b5712a11458a4c079d2), plus [even carousel uniqueness](https://github.com/eliottcassidy2000/each-problem/commit/230c82253d5583ad8fb41cbe1fb41fd188a971a5). The path-orbit equality is graph-theoretic; the resulting tournament automorphism group is a different object. No conclusion about degree-57 Moore existence, Hamilton path spectrum coverage, or a new Pell/Pollock theorem.
