# Universal tournament faces: score-cut criterion, exact forced closure, and GF(2) completion dimension

This extends the [seven-site optimal flip-face atlas](https://github.com/eliottcassidy2000/each-problem/commit/62deb65e24c160acc28a84266a2f9bc772c24f56) and [fixed-score capacity theorem](https://github.com/eliottcassidy2000/each-problem/commit/fd574f0227e14942fb98b3ea3bf4b035bd0da609). Universal means that the same named partial orientation F has a completion in every tournament isomorphism class, not that every completion has a designated score or Hamilton count. The following is an exact all-order test of one necessary layer and a closure law for its surviving free comparisons.

## Exact fixed-score cut law

Let F be a partial tournament orientation on n named vertices. Seek a completion with prescribed outdegrees d_i (nonnegative integers summing to binom(n,2)). For S a vertex subset, define τ(S)=Σ_{i∈S}d_i−binom(|S|,2), the required number of outgoing edges across the cut. Write f_out(S) for the number of already fixed arcs leaving S. A completion exists if and only if
   f_out(S) ≤ τ(S) for every S.
Equivalently also require f_in(S)≤|S|(n−|S|)−τ(S), which is the complementary subset inequality.

Proof: each free undirected edge must assign one outgoing-degree unit to one of its endpoints. Residual demands b_i=d_i−d_F^+(i) sum to the number of free edges. The bipartite unit-source edge-to-endpoint network has an integral feasible assignment precisely when Σ_{i∈S}b_i≥|E_free(S)| for every S (Hall/mincut, with the total equality). Subtract the fixed internal edge count from both sides; this is exactly the displayed inequality. Singleton conditions also enforce nonnegative demands. Necessity alternatively follows directly by summing degrees across the cut.

For odd n, a universal F must admit a regular completion, so τ(S)=|S|(n−|S|)/2. This is an all-order necessary cut law, not a sufficient condition for universality.

## Exact forced closure and affine dimension

Fix any one feasible completion T. Let R have only its oriented free arcs; fixed arcs are omitted. An individual free arc can be reversed in some other completion with the same d if and only if its endpoints are in the same strongly connected component of R. Indeed a directed cycle of free arcs can be reversed as a whole without changing any named degree. Conversely the differences between two completions on changed free arcs form a balanced directed subgraph of the original completion; its arcs decompose into directed cycles. This argument retains the actual orientations, not just a marginal score profile.

Equivalently the physically forced free comparisons are exactly the free edges crossing at least one tight directed cut f_out(S)=τ(S), oriented toward S. Tightness forces this orientation. Conversely for any free arc u→v between distinct SCCs, take S to be all vertices reachable from v in R. This S contains v but not u and no free arcs leave S, so it is a tight cut and certifies the forced arc. Thus saturation has a complete converse, computable from ONE feasible completion without enumerating its entire fiber.

Let e_int be the number of free arcs within SCCs of R, and c be the number of SCCs (including isolated vertices). The affine hull of the completion fiber over GF(2), using XOR of unordered edge masks, has dimension exactly
   e_int−n+c.
The same dimension holds over the real signed-flow coordinates. All differences live in the cycle space of the undirected graphs internal to the SCCs; each directed cycle produces a valid alternative completion. To see these directed cycles span the whole cycle space even integrally, choose an integral positive circulation on each strongly connected free component by summing directed cycles containing each edge. Add a sufficiently large multiple of that circulation to any signed integral circulation; the result is a nonnegative integral circulation and decomposes into directed cycles, as does the added multiple. Taking the difference gives generation, which also reduces modulo2. The dimension is the ordinary cycle rank of the internal free graph, hence the formula. This is span dimension, not a claim that every XOR mask in the resulting subspace is feasible, nor that many independent cube bits can all be set freely.

## Seven-site exact census of the marked regular subfiber

Used the literal 51 canonical nine-fixed-arc DAG masks in the source, and independently enumerated all 2²¹ orientations of K7, finding 2,640 labeled regular tournaments. At every one of the 51 masks, counted the actual regular completions, recovered all forced bits from the intersection/union, computed the free directed SCCs of the first completion, and independently Gaussian-eliminated all XOR differences of regular completions.

|regular completions|number of masks|
|---:|---:|
|4|2|
|5|8|
|6|6|
|7|23|
|8|2|
|9|4|
|12|2|
|13|4|

|extra forced free arcs|number of masks|
|---:|---:|
|0|17|
|2|10|
|3|18|
|4|2|
|5|4|

|GF(2) affine dimension|number of masks|
|---:|---:|
|3|4|
|4|18|
|5|12|
|6|17|

All 51 forced counts and ranks agree with the theorem. The twelve nominal free arcs never give twelve independent score-preserving coordinates within a regular fiber: its affine span dimension is 3 through 6. In particular all four full fixed-backbone masks have 13 regular completions, no further forced free arcs and affine dimension6. The universal-face quantifier does not conflict with the previously proved fixed-score capacity because it is not a score-conditioned cube.

For scale, there are binom(21,9)=293,930 all-forward nine-edge masks, of which 97,077 admit some regular completion (the weaker cut law). A second necessary all-order obstruction comes from SCC-block tournaments built of cyclic triples and singleton components. For **each** ordered composition of n with parts1 and3, a fixed DAG F must admit a linear extension split into those consecutive blocks, with any internal triple's fixed arcs forming a directed subpath (no vertex of internal indegree or outdegree2 and no directed triangle in a DAG). Equivalently one may take the ideal DP over consecutive blocks, matching each block's actual internal arcs into the specified component. The criterion is exact for those special tournaments because all cross-component arcs are forced forward. At n7 intersecting the regular bank with all eight such nontrivial ordered block tournaments leaves 63,243 masks, still far above the actual universal 387. This independently demonstrates that neither simple cut saturation nor the elementary triangle-block selector proves universality.

## Numerical and structural echoes, explicitly distinguished

At the numerical 3→5 transition, the four/five/six/seven unlabeled tournament counts 4,12,56,456 have the decompositions 2², 4·3, 8·7, 8·57 when listed at orders3,5,6,7 as applicable (4 is order4, not order3: the order3 count is2). More precisely A000568 at orders4–7 is 4,12,56,456. Their actual first aliquot successors are 3,16,64,744 respectively. For 8p with p odd prime the successor is 7p+15, since σ(8)=15; this gives 56→64. At 456=8·3·19 the extra atom makes σ=15·4·20=1200, so s=744, not an extrapolation from the prime case. The actual divisor-board dimensions τ(56)=8 and τ(456)=16 record the distinction. These are exact arithmetic echoes, not a Moore-graph existence theorem. The twelve free arcs, twenty underlying patterns, 51 directed patterns and 456 tournament classes are separate marked levels of the atlas.

Three archived mechanisms: [F=U+S divisor board](https://github.com/eliottcassidy2000/math/commit/b1ab43f9839b59323b803576b65e380fc56e13a1) counts valid directions; [balanced-cut transition](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-3803-flip-rank-balanced-cut-shape-n6-transition.md) is now accompanied by an exact score-constrained forced-edge closure; [Paley bridge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-640-the-paley-bridge.md) tests the actual cycle carrier. The [peer's fixed-score capacity](https://github.com/eliottcassidy2000/each-problem/commit/fd574f0227e14942fb98b3ea3bf4b035bd0da609) and [Hamilton path-blocker equality atlas](https://github.com/eliottcassidy2000/each-problem/commit/3d0fa57b1a56a58800082398cea7a7089b4d7643) distinguish supplying admissible slots versus the Hamilton count. A path to Chan–Pak would require realizing specific counts under such actual allowed switches, not just spanning their edge differences; ordinary Collatz convergence likewise does not follow from the numerical echoes.
