# GLn Division: the missing Euler constant and a 69→46 piece exponent

Pinned [constantterm/gln 9924a353](https://github.com/constantterm/gln/tree/9924a353b78b2920c20fdf585ae0e302d6206451). Continued [RibbonCutting audit](https://github.com/eliottcassidy2000/each-problem/commit/bc42abaea8a19b4132f5333685d6d1ba54310192): read complete actual GaussianModel/Foundations/PlanarCrossing/Division/{Main.lean (214 lines), Defs.lean (82), Pieces.lean (187), Euler.lean (227), Stage.lean (215), Ranks.lean (184), EdgeIncidenceWire.lean (81)}. Line counts include trailing newline. At least five additional detailed modules beyond the previous ledger (60+ cumulative). Separately read current peer ribbon decoders, especially [Cauchy's connected frame-coordinate decoder](https://github.com/eliottcassidy2000/each-problem/commit/f71a675c259a5004edab13d587541ca398e87f71), which builds on Hadamard's descending owner reconstruction and [the named boundary bank](https://github.com/eliottcassidy2000/each-problem/commit/b05dccdb85eb36f53f60410b7950b11ba8bc855c). New mathematical proofs and exact replays, not a Lean patch or clean transitive kernel audit.

## 1. The literal Euler proof contains a stronger componentwise girth law

The source [Euler.card_pairs_le](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Division/Euler.lean) selects one physical paired edge for each adjacent pair P of distinct connected classes in T. Write J for this **simple graph**, vertices the labels T, edges P (isolated vertices allowed). Its theorem bounds |P|<=3(|T|+γ), where Handles γ is the given linear obstruction on the wire diagram. This can be sharpened without interpreting the abstract diagram as an embedded manifold.

Read the literal Face family: phi assigns binary colors to ports, satisfies Turns at each vertex, and can differ across a mate pair only if the pair is internal to a class or one of the representatives in P. The projection to the two named ports per edge of P is closed under all binary pointwise Boolean functions, by turns_op, including constants. A finite Boolean subalgebra of F₂^(2|P|) consists exactly of indicators of unions of its atoms: identify coordinates which agree on every member; isolate any one equivalence class using intersections of literals distinguishing it from each other class. Thus every admissible boundary is a linear combination of the atom boundaries. For a selected edge, delta is XOR of its two side colors.

Each atom boundary is an even subgraph of J. Indeed sum phi(d)+phi(mate d) over all ports in one old class. The sum is zero by the vertex Turns equations; within-class paired terms cancel in pairs; every unselected boundary has color difference zero by Face. Hence only selected edges incident to that class remain, with even parity. This is the global version of the source another_port argument.

For a connected component J_i of J with n_i vertices, e_i edges and girth g_i if cyclic, restrict the Boolean algebra to its 2e_i named side coordinates. (Restriction preserves the same atom partition after intersections with those coordinates.) Define a dual multigraph on these atoms: each selected edge connects the two atoms containing its side coordinates. If its sides lie in the same atom it gives a loop that contributes zero to delta. Every non-isolated dual vertex after loops are dropped contributes a nonzero even subgraph of J_i, containing a cycle; hence has degree at least g_i. If A_i is the number of these active vertices, e_i' the nonloop edge count, and d_i the number of nontrivial dual connected components, then
```
g_i A_i <= 2 e_i' <= 2 e_i,
rank(delta_i) = A_i − d_i.
```
The equality is the ordinary binary incidence rank of the dual graph, proved by a spanning forest and the fact that incidence rows sum to zero on each component. If some atom boundary is nonzero, d_i>=1, so rank(delta_i)<=2e_i/g_i−1. If none is nonzero, rank=0 also satisfies this inequality for cyclic J_i (e_i>=g_i). In a tree component rank=0, since its only even subgraph is zero.

The actual Euler proof associates to each selected edge a chain f_e using that representative and paths within its two classes, with ends(f_e)=e_A+e_B, and no other selected external edge in its support. The map from binary edges to these physical chains is injective on the named crossing-edge reads. A cycle x of J maps to a cycle on the full diagram; if Λ kills it, Handles supplies a Face assignment whose boundary reads are exactly x (the support clause in the original proof is crucial). Consequently the codimension of the space of such valid boundaries within the cycle space is at most γ. Let b_i=e_i−n_i+1 denote cycle rank on component i. The global boundary image has dimension at most Σ rank(delta_i), even if the actual atom signatures correlate separate components. Therefore
```
Σ_i (b_i − rank(delta_i)) <= γ.
```
Every tree contributes zero. It follows that the stronger **componentwise girth budget** is
```
Σ_{cyclic i} [ (1−2/g_i)e_i − n_i + 2 ] <= γ.
```
Each summand is allowed to be negative; the underlying b_i−rank(delta_i) is always nonnegative. In particular a connected cyclic J satisfies (g−2)e <= g(n−2+γ). A connected arbitrary simple J with n>=3 satisfies e<=3(n−2+γ), since trees meet that bound directly. For general J one may charge e<=3Σ_{n_i>=3}(n_i−2)+#(two-vertex components)+3γ, because nontrivial tree components of size >=3 also meet their per-component bound. This recovers the usual sharp 3n−6 bound (γ=0) from the literal color register, and the sharper girth bound when selected pairs have no short cycles. The improvement comes from the exact relations between Boolean atoms, not from postulating a surface genus; one must not equate γ with the genus of an arbitrary macro drawing. It implies the unchanged weaker Sparse hypothesis needed below.

## 2. Charge only stationary edges: cut shrink 23/24 → 17/18

Use the literal [Division.Stage Move](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Division/Stage.lean) with **no change in its threshold 12, ranks or choices**. The current partition has n original vertices, class masses m_A=|A|+g Σ_{B≠A} link(A,B), and directed cut C=Σ_{A≠B} link(A,B). Write π for the idempotent Move, T for stationary classes, U for moving classes, n_U for the sum of their original vertex counts, M for their outgoing cut incidence, and S for Σ_{A in U} link(A,π(A)). Then exactly
```
Σ_A m_A = n+gC,
Σ_{A in U}m_A = n_U+gM <= 12gS,
C−C' >= 2S,
C <= 2M+C_T
```
where C' is the new directed cut and C_T counts only directed edges with both ends stationary. The second inequality is Move.leans, the third uses idempotence (each moving-to-root edge disappears, counted both directions), and the fourth counts each edge incident to a mover twice at worst. Unlike the source Move.cut_le, apply the weighted light-graph bound only to the stationary induced graph. For a stationary adjacent pair A,B the class of lower full rank (mass first, then identifier) cannot qualify to move to the other fixed class by Move.best. Its mass is therefore >12g link(A,B) and is the lower mass. Thus
```
12g C_T <= Σ_{A,B in T adjacent} min(m_A,m_B)
        <= 6[Σ_{A in T} m_A + γQ]
        = 6[n+gC−n_U−gM+γQ].
```
The second inequality is the source sum_min_le (layer cake) applied to T, not all classes. Assume every mass <=Q as in the source. Combining the last two displays,
```
2gC <= 4gM+n+gC−n_U−gM+γQ
gC <= 3gM+n−n_U+γQ <= 36gS+n+γQ−4n_U
18g C' <= 17g C + n + γQ − 4n_U.
```
This improves the actual recurrence 24gC'<=23gC+n+γQ, retaining the same fixed-point term. The negative vertex refund is exact in this proof; no claim of global sharpness of the new constant 18.

## 3. Charge internal pairs back to the mass: growth 13 → 11

For a stationary receiving class B, let U_B={A:π(A)=B,A≠B}. Its new mass is the sum of the old masses minus g times all directed edges between the merged classes. In particular each A-to-B edge contributes a double refund, so
```
m'_B <= m_B + Σ_{A in U_B} [m_A−2g link(A,B)]
     <= m_B + 10g Σ_{A in U_B} link(A,B)
     <= 11m_B−10|B|.
```
This proves m'_B<=11m_B, replacing the source's bound 13m_B. Nonreceiving labels have mass zero. The two refunds (cut and growth) rely on actual paired incidences, not on the abstract owner history without a physical mate.

The existing parameters were s=17(k+2), Q=2^(69(k+2)), obtained by rounding 13 to 16 in the growth estimate. At g=2^k, singleton masses <=1+3g<=2^(k+2). The improved proof works with the alternate resource reservation
```
s_new = 13(k+2), Q_new = 2^(46(k+2)).
```
Indeed 2·17^13 <18^13 exactly and 2·11^13 <2^46 exactly. The initial directed cut<=3n; the new recurrence (ignore its favorable negative refund) yields
```
g C_s <= n + γQ_new + (17/18)^s 2^(k+2)n <= 2n + γQ_new.
```
Meanwhile every intermediate mass <=2^(k+2)11^s <=Q_new. Thus the same stage construction, same Move existence and descending uniqueness of Ranks.Solves.unique, and unchanged connectivity proof of Move.conn give the mathematical piece bounds with 13 rounds per k+2 and 46 bits per k+2 of size exponent. With literal source constants left alone, the stronger inequalities apply to the existing run as-is. To use the smaller reservation requires changing Par.s, Par.Q and corresponding Par.d and downstream numeric estimates; this is a scoped alternative mathematical resource construction, not an assertion the unchanged Lean declaration already uses those smaller parameters. The 46 exponent improvement is separate from the boundary-only storage algorithms, which save bits per realized piece at any chosen Q.

## 4. Replay and source context

- Enumerated all labeled simple graphs of orders 1..6 of max degree≤3, g=1,2,4,8, and four actual descending stationary-root moves each, starting at singleton classes. 206,576 stage checks, all agree with the strengthened cut and mass bounds (including the refund); 97,246 with moving vertices. The weak Sparse bound holds at these small sizes independently of planarity. This replay is a check of the arithmetic inequality, not a proof of Handles for those arbitrary graphs.
- Over all connected simple graphs of orders 2..6, two seeded cyclic orders of darts per graph, computed actual face successor orbits, their dual incidence rank, and γ=e−n+1−rank(delta). All 54,950 marked rotation instances meet the strengthened connected Euler law and every cyclic case meets the girth law (183 girth equalities). This is a finite rotation model verifying the combinatorial register, not a computation of the upstream Lean proof.
- Source Division/Pieces.lean proves exact Labels.only by raw paired mates, unique vert records and the global Ranks.Solves.unique; its local inside test ensures all class members lie in the current piece. Main.piecesClaim uses actual Move.conn and the preserved mate recoding to derive Linked; the ghost counterexample in our earlier note never claimed a valid complete tame union. It is therefore consistent with the three partner boundary-decoders.

Three archive lenses: [weighted Gilbreath fold tiles after zero contraction](https://github.com/eliottcassidy2000/math/commit/4ff75e369d8111208db5fca19c8a3fe4f15b45f3) retains actual multiplicity and pays only unreleased seams; here the moved pairs receive a double refund. [Lonely profile layer-cake framing](https://github.com/eliottcassidy2000/math/commit/d17a63ddc0d61295cc82defbe3bc5af8fff38549) was a provisional archive hypothesis, but its layer-cake mechanism suggests changing the bank before summing the threshold slices; here the stationary light inequality is proved. [Erdős 151 light-dual contraction](https://github.com/eliottcassidy2000/math/commit/a4197a8a07622669024b45e318739e204af7816b) retains named boundary signs after merging faces, which parallels the Boolean atom incidence rank in Euler. The peer's [smaller macro surface handle register](https://github.com/eliottcassidy2000/each-problem/commit/d1924582b353a6ed5f2968f6249d808821286d88) independently lowers the handle input geometrically; this pass lowers the internal division overhead for the same abstract Handles and Sparse conditions.

Next: actually audit the remaining compressed planar nearSpan/ribbon consumers under the alternate parameters, then the charged-bit models/faithful code/Weil transport. These source-level bounds do not establish RH, Langlands, or a successful independent Lean kernel run of the modified source.
