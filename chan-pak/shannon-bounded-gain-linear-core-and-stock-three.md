# Every bounded positive Hamilton birth has a linear physical core

Rotation 314, [S7 swap polynomial / complement-pair analysis](https://github.com/eliottcassidy2000/math/commit/376b0fb1e57a47bd29b2b9e15bd9f9f030008013). The finite OCF verification and failed uniform pairing are historical; the all-order odd-cycle formula is supplied by [Grinberg–Stanley](https://arxiv.org/abs/2307.05569). This extends the [gain-two](https://github.com/eliottcassidy2000/each-problem/commit/dce6f5f82030b074c833f324439d761008f68287) and [gain-four](https://github.com/eliottcassidy2000/each-problem/commit/21351596271e95cedfc6650afec0f377ebfc26ad) classifications to all bounded gains, using literal ports, as demanded independently by [the double-exception inner-board counterexample](https://github.com/eliottcassidy2000/each-problem/commit/5ca9f80b04c2344994ea914259ab7d89a4136851).

## Theorem
Let U be any tournament, and add a single vertex r with Hamilton gain 2w>0. There is an induced subboard on at most **3w old vertices plus r** retaining both H(U) and H(U+r). All removed spectators lie in no directed triangle of U+r. In particular H(U)≤(3w)!. For any induced extension (any number of added vertices) with a positive gain at most 2w the same numerical obstruction H(U)≤(3w)! holds. Consequently the first positive gain in an unbounded nested induced construction must diverge; for H large it is at least (2/3-o(1)) log H/log log H. This is an obstruction to bounded additive induced extension, not to realization by independent tournaments.

## Linear core proof
Let S be the out-neighbors of r and T its in-neighbors. By the odd-cycle packing formula,

    w = sum_{P} H(U−V(P)),

over directed simple S→T paths of odd positive length. Write t for their number, k for the number of cross arcs S→T, and l for the number of length-three paths. Then k+l≤t≤w. Each summand is a positive odd integer.

1. Put into a set M the vertices of every length-one and length-three path in this bank. The k cross arcs contribute at most 2k vertices. Each length-three path contains at least one cross arc, so contributes at most two additional names. Hence |M|≤2(k+l).
2. Flag a source c∈S of a cross arc whenever it has exactly one predecessor in S and that predecessor y is outside M. Flag a target d∈T whenever it has exactly one successor in T and that successor y is outside M. Put these outside names into F. No cross arc c→d can have flags at both ends: the two outside names would give the path predecessor→c→d→successor, contradicting their absence from M. Assign each flag any incident cross arc. This assignment is injective since each vertex represents at most one flag and no arc can have two flagged endpoints. Thus |F|≤k.
3. Pick one cross arc a→b. Its stock h=H(U−{a,b})≤w−t+1. Put into C all vertices on directed triangles inside U−{a,b}. The positive odd-cycle formula there gives at most (h−1)/2 triangles, so |C|≤3(h−1)/2.

Every old directed triangle is inside M∪F∪C:
- those avoiding a,b are in C;
- a triangle on one shore through a (respectively b) gives a length-two path ending at a (starting at b); append a→b (prepend a→b) to get a length-three path in M;
- a mixed triangle uses some cross arc c→d. Its third name y, if in S, is a predecessor of c and, if in T, a successor of d. If y lies outside M then it must be the unique such predecessor/successor: given another z, the arc between y,z gives a length-three crossing path including y. Hence y is in F. 

Triangles containing r use cross arcs and thus their old vertices are already in M. All triangles of the enlarged tournament are retained in K∪{r} for K=M∪F∪C. A tournament vertex in no directed triangle lies in no directed cycle: its in-neighbors all beat its out-neighbors, so there is no path from an out-neighbor back to an in-neighbor. Therefore all odd cycle packs, and their weights, are unchanged after deleting the spectators. This proves both H identities. The size bound is

    |K| ≤ 2(k+l)+k+3(w−t)/2 ≤ 3t+3(w−t)/2 ≤ 3w.

Note that the **short** path bank alone is enough for the physical core; longer odd paths can be numerous but are not needed to identify the triangle carrier. The retained graph includes every directed cycle, not just the triangles used to identify it.

For an arbitrary strict induced extension, add the remaining vertices in any order. Monotonicity and evenness imply a first positive jump 2v with 1≤v≤w; its base has the same H as U, so H(U)≤(3v)!≤(3w)!. The asymptotic lower bound follows from log H≤3v log(3v); if 3v>log H it is immediate, otherwise replace log(3v) by log log H.

## Gain six: the mixed-stock branch is fully classified

If w=3, the only two possibilities are three unit stocks or a single stock three. The latter means just one crossing path, necessarily its unique cross arc a→b, with H(U−{a,b})=3. There is exactly one cyclic triangle in that complement, and no other odd cycles, by OCF. Any tournament with exactly one cyclic triangle is its ordinal sum with singleton components: an outsider with mixed contacts to a cyclic triangle necessarily forms a second cyclic triangle (follow the cyclic boundary between contacts), and all other vertices form a transitive tournament. The all-one-way contacts to the triangle must respect that order, else another triangle occurs.

As in the gain-two theorem, absence of a length-three crossing path permits at most one same-shore exception: a has at most one S predecessor (a source there), b at most one T successor (a sink there), and not both. The complementary triangle cannot straddle the shores, since all remaining cross arcs run T→S. 
- No exception: U has exactly one cyclic triangle block, and a,b are consecutive singleton positions on one side of it. For a fixed base with prefix length p and suffix length q, the number of such masks is max(p−1,0)+max(q−1,0); H(U)=3.
- One exception: U is the ordinal sum of two cyclic triangle blocks and singleton gaps, with one triangle in the complement and the other formed by a,b and the unique exception (which must be a singleton in the complement). Each choice of active triangle gives exactly six masks (three directed arcs and two exception types). Thus every such fixed base has exactly 12 stock-three masks and H(U)=9.

This concludes the single-stock branch. In the three-unit branch h=1, so C is empty; the whole base and root compress to ≤9+1 vertices. That is a finite classification target (not done here). The general proof gives a substantially smaller physical bank than the naive bound from all path lengths.

## Reproducible finite controls
For every labeled U of order 2..6, compute Hamilton counts of all subsets by the usual end-vertex dynamic program. Enumerate odd positive length simple paths by DFS, storing their vertex bitmask, length, and complementary Hamilton count. For every nontrivial root mask compute w,t,k,l, M, F, and C as above. Check that every old triangle is covered, every flag gets a distinct incident cross arc (or simply check flag count≤k), |M|≤2(k+l), |K|≤3w and H(K)=H(U). The control selected 0<w≤6; it checked 2,063,284 masks total and 152,606 successful budgets in this range. Max retained core size and mixed gain-six counts at n=5,6:
- n=5 max core sizes for w=1..6: 3,4,5,4,5,5; stock-three branch H=3 count 80.
- n=6 max core sizes: 3,4,6,4,6,6; stock-three branch H=3 count 1440, H=9 count 960.
All passed the linear-core and complementary H checks in the executed JavaScript control. The proof does not depend on checking large n.

## Three independent archive lenses
- [S506b LRC arc criteria vector](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59062-L59071): a scalar score alone cannot preserve contact shape; retain literal short paths and the flagged endpoint.
- [Monad S5 unit-distance product deficit](https://github.com/eliottcassidy2000/math/commit/1be4556f53b827b02633e5dfa84501581b3fcf1f): a one-point perturbation can be intrinsically incapable of supplying a desired fixed gain. This is a structural analogy, no unit-distance theorem is transferred.
- [S55 cat-map modular commutator](https://github.com/eliottcassidy2000/math/commit/94ca0ec61ee2dcbc97ee6c98b0bf3a05bf4dc77f): preserve actual projective/lattice exceptional register, not just a scalar trace. Here the exact distinct flag assignment to physical cross arcs is what prices the exceptional names.

Next classify the three-unit gain-six bank up through its certified nine-old-vertex cutoff; seek sharper uniform compression via the actual strongly connected components rather than factorial H bound.
