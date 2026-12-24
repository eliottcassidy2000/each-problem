# Transfer 134–136: three degree values force a genuine interior wiring

- [134, kind-pasteur S39b](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-090-from-kind-pasteur-2026-03-08-kind-pasteur-s39b-trace-formu.md): at lengths at most five every directed closed walk in a tournament is a simple cycle (a repeat would split it into two closed walks, each of length at least three). At length six the implication stops. The nominal second cyclic DRT at order eleven was not a tournament.
- [135, kind-pasteur S40](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-091-from-kind-pasteur-2026-03-08-kind-pasteur-s40-path-homolog.md): maximum H and a fixed set of low allowed-path ranks were not enough to pin higher homology. Do not infer an all-order Betti vanishing claim from that finite session; the regular order-seven placements were later corrected.
- [136, kind-pasteur S41](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-095-from-kind-pasteur-2026-03-08-kind-pasteur-s41-thm-100-arc.md): a named flip changes length-two allowed path counts via its two endpoint scores. The broader homology-preservation claim remains separately scoped and is not a consequence of path counts.

## Smallest interior counterexample to the two-degree endpoint rule

For the [named observer shape score](https://github.com/eliottcassidy2000/each-problem/commit/aa84c5f312499a45e5c88a27c7e2c061b6e9d6cb), write s_v for the sum of neighbor degrees and c_v=d_v(d_v−3)/2. At fixed degree sequence maximize F=−Σ(6s_v²+16c_v s_v+8c_v²). The [two-degree theorem](https://github.com/eliottcassidy2000/each-problem/commit/57ec939dab07da40816879d83dba25bedfc0bd6c) always pushes the count E of unequal-degree edges to its upper endpoint. At three positive degree values, **every optimizer can be strictly between the two endpoints**.

Use degree multiset (1,1,1,2,2,3). Name the degree-three vertex R, the degree-two vertices X,Y and the leaves a,b,c. Let q be the number of leaf–leaf edges, so q∈{0,1}. The three-vertex nonleaf core has 2+q edges by its degree sum, and precisely the following architectures occur.

| Nonleaf core and leaf attachments | E | F | labeled graphs |
|---|---:|---:|---:|
| Triangle; remaining leaf attached to R, other two paired | 3 | −316 | 180 |
| Path centered at X or Y; two leaves attached to R, one to the degree-two endpoint | 4 | −216 | 360 |
| Path centered at R; one leaf attached to each of R,X,Y | 5 | −244 | 360 |

This is a complete case split, not a comparison of three cherry-picked candidates. When the core is a path, its center decides all leaf stubs. At E=3 the scores s on (R,X,Y) are (5,5,5) and the leaf s values are (3,1,1). At E=4 they are (4,5,3) after naming X as path center, and the leaf values are (3,3,2). At E=5 they are (5,4,4) with leaves (3,2,2). Substitution gives the table. Thus the best shape forces E=4 although both E=3 and E=5 are feasible.

All labeled graphs at n≤6 with three distinct positive degrees were exhaustively grouped by the sorted degree list (1, 8 and 27 feasible lists at orders four, five and six). No list at order at most five has a strictly interior optimum. The other order-six interior list is the complementary degree list (2,2,2,3,3,4), with (E,F)=(6,−2308),(7,−2156),(8,−2228). Replay: for each upper-triangle edge mask build degrees and neighbor sums; group by sorted positive degree lists of cardinality three; at each E keep the maximum F. The proof of the displayed witness itself needs no enumeration.

The preference is not just a fixed tiny correction. In the three corresponding independent t-blowups the degree multisets again agree. Their leading shape numerators are −1468t⁵, −1272t⁵, −1348t⁵ respectively, so at large t the middle wiring beats the other two in actual explained variance, at order (6t)^−3. This is a comparison among these witnesses, not a global claim about all graphs with the blown-up degree multiset.

The archive's common distinction is between actual incidence geometry and a scalar count. The paid trade here is two high–low leaf incidences versus where neighboring degrees accumulate on the middle class. The [fixed-fiber ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/fixed-fiber-ledger/README.md) already warns that equal component sizes do not make effective degree marks interchangeable. Beyond two classes, a single cross-edge total cannot encode all those marks.
