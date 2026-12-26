# S90k transfer: true neutral scissors components at low H, and the literal truncated octahedron

Pass 682, index418/raw419. [Source S90k](https://github.com/eliottcassidy2000/math/commit/30c931d145aa0ecf08d9707aba388349da24f89a) conflates equality of (H,β₁) with connectedness by neutral single-arc flips, and checks only a triangle polynomial. This transfer separates these notions and classifies the *actual labeled neutral components* for every n and H≤13. At H=5 the core graph is literally the truncated octahedron graph, not just a metaphor.

## Definitions and finite base

A neutral move reverses one named arc while keeping the integer Hamilton path count H unchanged. The neutral graph is the induced labeled hypercube graph at a specified H; an additional β₁ constraint can restrict its edges further. This is different from ordinary unlabeled tournament isomorphism and from equality of the full odd-cycle packing polynomial P_T(x).

Exact subset-endpoint DP on all labeled tournaments of orders 3–6 (8+64+1024+32768=33864 boards) gives these strong-board counts in the relevant range:
- order3: H3, two labeled boards;
- order4: H5, 24 labeled boards;
- order5: H9,240; H11,120; H13,120; H15,64;
- order6: minimum H15, with 1440 attaining it. No strong board of order6 has H≤13.

For reproducibility use lexicographic pairs i<j, bit1 means i→j; outmasks from these bits. Initialize D[{i},i]=1, update D[S+j,j]+=D[S,i] whenever i→j and j∉S; H=Σ_i D[V,i]. Strongness is forward and reverse reachability from vertex0. Flood-fill each H fiber across its bit-flip neighbors. No numerical linear algebra is needed.

Core neutral-component sizes:
| H | core size d | number of labeled components c | size of each |
|---:|---:|---:|---:|
| 3 | 3 | 2 | 1 |
| 5 | 4 | 1 | 24 |
| 9 | 5 | 1 | 240 |
| 11 | 5 | 30 | 4 |
| 13 | 5 | 120 | 1 |

The H11 components are squares (degree2 on each four-board component); H13 and H3 are isolated. H9 core has 120 degree2 and 120 degree4 vertices. The results below explain the H5 and H9 graph structure, rather than just the flood-fill counts.

## Exact all-order component law

Every tournament decomposes uniquely as an ordinal sum of strongly connected blocks, and the Hamilton count is the product of their H values: every Hamilton path must pass through these blocks in their ordinal order. Strong tournaments have directed cycles of each length from three to their full order. For completeness a short elementary extension proof starts from a directed triangle; an exterior vertex with mixed adjacency to a current cycle can be inserted at an incoming-to-outgoing transition. If all exterior vertices have uniform adjacency to the cycle, strongness forces an arc from a vertex dominated by the cycle to one dominating the cycle. Replace one vertex of the current cycle by these two along that arc, extending its length by one. Thus every strong tournament on ≥6 vertices has a strong six-vertex subtournament. Hamilton counts are monotone under adding a site: each old Hamilton ordering can insert the site somewhere (an end or a switch between the two orientations), and distinct old orders stay distinct after insertion. Hence the finite six-site minimum 15 excludes every larger strong SCC from H≤13.

A single flipped arc across two different SCCs either swaps two adjacent singleton blocks or merges the whole interval of SCCs between its endpoints into one strong block. Indeed reverse the external arc and use internal strong paths and all forward mixed contacts to see mutual reachability throughout the interval. Therefore:
- For H=1 the entire transitive labeled permutation graph (adjacent swaps) is connected.
- For H=3,5,11,13 the board has exactly one nonsingleton core of the listed size, and all others are singleton spectators.
- For H=9 there are two possibilities: one strong five-site H9 core, or two disjoint directed triangle SCCs in ordinal order.
- No H7 occurs in any order. No other positive odd H≤13 exists.

Any neutral flip in these boards must stay inside the core(s), or swap adjacent singleton spectators in one common run. Crossing over a core merges it with extra sites, making too large a strong component for the fixed H. Crossing only singleton sites nonadjacently creates a new strong block with H>1 and so changes the product. Splitting a core also cannot keep H: in the small orders listed, the only proper strong components have smaller H and no two nonsingleton blocks fit inside a d≤5 core. For the two-triangle family splitting either triangle loses a factor3. These arguments also forbid movement of the partition or ordinal position of any core. Consequently component names are literal: which labeled vertices belong to the core, which core neutral component, and which singleton labels lie on either side. Within a fixed component every combination of the local neutral path and the adjacent-swap paths is possible.

**Count formula.** At a sole-core H with order d and c listed above, there are exactly c·binom(n,d)·2^(n−d) connected components; a component with a left spectators and b right spectators has size (core component size)·a!b!, with a+b=n−d. For the two-triangle alternative at H9 there are an additional

    4 binom(n,3)binom(n−3,3)·3^(n−6)

components for n≥6, since the two named triples are ordered, each has two orientations, and every spectator goes to one of three runs. A component with run lengths a,b,c has a!b!c! vertices. These components never touch the sole-core ones, even when H and β₁ tie.

All these formulas are interpreted as zero when the core does not fit. The product/component laws match exact n=3..6 flood fills (including H9 at order6: 12 components of size240 plus 80 isolated double-triangle boards).

## H5 core: actual truncated octahedron

Each strong four-board has exactly one directed Hamilton cycle (4 path rotations, H=5), and exactly one Hamilton path p that does not close to a cycle. Relabel to its position order. All 24 such paths arise by relabeling a fixed strong four-board with trivial automorphism (alternatively six arc checks on the template). On the path-index set S4 an exhaustive check of the six possible flips of *one template* shows the neutral moves act on the right by

    g₁=[2,3,1,0],   g₂=[3,1,2,0],   g₃=[3,2,0,1]

in zero-based notation (a four-cycle, a transposition, its inverse four-cycle). For replay, lex mask4 has the named nonclosing path [2,0,3,1]; reversing edges [0,2],[1,2],[1,3] gives exactly the three permutations above relative to that path, and other reversals leave the H5 fiber. Relabeling extends the single-template calculation to every board.

Put w₀=[3,2,1,0], the order-reversing permutation, which is even. Map the path permutation p to p w₀^(parity(p)). This is a bijection: parity is unchanged, and repeating the map is identity. Each g_i is odd and g_i w₀ is an adjacent transposition. For p even, its three neighbors therefore become swaps of adjacent positions in the image order; for p odd they become the reversed list of those same three generators. Thus this is an exact graph isomorphism with the permutation graph under adjacent swaps, the 1-skeleton of the order-four permutohedron, i.e. the truncated octahedron. The transitive H1 graph at n4 is the very same abstract graph but an entirely different neutral component.

This provides the requested concrete polyhedral comparison: a named path parity gauge, not an identification based on the fact that 24 appears twice. It also proves H5's component connectivity without having to extrapolate its size from the census.

## H9: the β₁ split is a genuine graph cut, not a complete invariant

At n5 all 240 H9 boards are strong. The 120 β₁=1 boards are the near-transitive single portal cores. With ordered portal endpoints (u,v) (meaning v→u, u→middle→v), the other three vertices are transitive. The six internal orders form a hexagon under the two adjacent middle swaps; there are 20 choices of ordered endpoints. The remaining 120 H9 boards have β₁=0. Each has exactly two neutral neighbors, both portal boards; each portal board has two neighbors in its own hexagon and two β₁=0 neighbors. The cross moves from the portal template 0→1→2→3→4 with reverse edge 4→0 (lex mask1015) are reversing [0,2] and [2,4], where 2 is the middle site's median. The two intermediary boards each attach to exactly one other portal hexagon, with endpoint chains respectively (1,0),(0,4) and (0,4),(4,3). One-template relabeling shows after contracting the 20 portal hexagons and suppressing the β₁=0 intermediate degree-two vertices, the graph is the graph of ordered pairs (u,v) joined when they concatenate to a directed two-edge path with three distinct sites, with each adjacency doubled. There are 60 such distinct edges (each twice), hence 120 intermediates. The ordered-pair graph is connected (shift along a directed path in the complete bidirected five-site digraph, avoid immediate reversal). Lifting these connections plus the hexagons proves the whole H9 core is connected.

But requiring both H and β₁ neutral leaves **120 isolated β₁=0 boards and 20 hexagons at β₁=1**. Thus equality of the alleged two-component Dehn invariant is not sufficient even at order five. At n≥6 the singleton spectators of a sole core make the first homology vanish, so the same 240-connected core is not separated by β₁ of the entire board. The directed flag complex is a join over ordinal blocks; its join with a singleton is a cone. These statements about β₁ can be checked over F₂ from the transitive triple boundaries (equivalent to the standard GLMY first boundary by the integral two-shortcut difference identity proved in [pass676](https://github.com/eliottcassidy2000/each-problem/commit/f7fceea4d08965c87e231d093032c1169229d04b)). No higher-dimensional GLMY equality is implicitly used.

## Full polynomial and all-degree homology do not define the same hierarchy

The full odd-cycle packing polynomial P on a five-site H9 board is 1+4x (no two disjoint odd cycles on five vertices; P(2)=H). Both β₁ values occur, so P does NOT determine β₁ even there. The old source counted triangles only and did not prove its claimed hierarchy.

At n=6 compare a padded H9 core against a two-triangle ordinal join. Their H=9 and β₁=0 agree, but the first has P=1+4x whereas the second has P=(1+x)². At all n≥7 pad both boards by singleton sources so both standard GLMY complexes are contractible by the digraph source homotopy, and both directed flag complexes are cones: identical entire integral homology profiles, H=9, different P. These are explicit infinite counterexamples to the source equivalence of polynomial and all-Betti equality. They also lie in different neutral components by the all-order law. Conversely equality of full P is much weaker than isomorphism even at n5, and does not imply a named path of P-neutral moves.

Verification: full H and strong counts on all 33,864 boards of orders3..6; exact F₂ TT ranks and neutral degree/components on all 1,024 order5 boards; one-template strong4/portal flip inspection and all 120 portal-bridge pairings. A candidate search for n7 was stopped since the general component proof already covers every order using the finite six-site base; no n7 census is claimed.

Three archive lenses:
- [Three notions of the lonely-set fiber](https://github.com/eliottcassidy2000/math/blob/82d086e6d81b7e407aa2faea726d0be42725f5c4e/07-reflections/three-notions-of-sameness-are-the-lonely-sets-fiber.md) distinguishes equinumerosity, equidecomposability and equidistribution, exactly the ambiguity here.
- [Metagraph adjacency](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0) retains the named move; the parity-corrected H5 path gauge gives a literal permutohedral chart.
- [Tiling independence polynomial](https://github.com/eliottcassidy2000/math/commit/3dc71a69ec7daf1d45a4dca651e8ebeb32cea4d8) retains a graded obstruction lost by H; the two-triangle vs padded-core example shows that even adding homology may not recover it.
- [Peer's H-gradient trap census](https://github.com/eliottcassidy2000/each-problem/commit/629abd8d7194ae0f77bc87b4ba06fbf5cdcc636b) treats nondecreasing paths and their barriers; our theorem is instead about level-set connectivity, including exact components that are not distinguishable by scalar H. Neither solves general ascent.

Next: H15 is the first value where a strong five-core, a strong six-core and a product 3·5 can all coexist. A cross-component flip may then merge two cores without leaving the scalar fiber; classify the resulting component transport and whether any genuine scissors invariant survives it.
