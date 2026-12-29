# S51g transfer: the mandatory TT coefficient is a harmonic norm, not a universal 1/sqrt(2)

The [archived S51g](https://github.com/eliottcassidy2000/math/commit/a5de3e65c58d8b4c4b33a2dfb978601448f0932e) correctly found a mandatory column in every filling of the harmonic lifts, and observed 1/sqrt(2) at five vertices. The normalization does not persist at larger orders.

## Exact coefficient formula
Let H1(T)=0 and let a,b,c be its three bad vertices, ordered a→b→c,a→c. By the [primitive critical triangle theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/edf7e1046fa7b65e4b33008c6f72973131873ca9), a root-gauge integral cochain f kills all TT columns except abc, on which it takes +1 after sign choice. Its restriction to each deletion is a primitive cocycle generator. For a bad vertex v, let g_v be that restriction orthogonally projected away from gradients (the primitive harmonic representative), and let z_v=g_v/||g_v|| be the unit harmonic generator, zero-extended to the parent. In every real filling z_v=Σ_t α_t ∂t, pairing with f gives
    α_abc=f(z_v)=||g_v||.
Indeed f=g_v+gradient on that card, and z_v is orthogonal to gradients. Thus the coefficient is independent of all filling choices, positive with this chosen primitive sign, and generally depends on the card. For integer cycle representatives of the primitive generator (not unit harmonic), the same functional gives coefficient exactly +1. The old SVD sign freedom was a gauge choice, not eight distinct structural orientations.

For a root-gauge primitive indicator of a card of size N, let M be the number of its nonzero directed arcs, and D_i its signed divergence at vertex i. Since the underlying graph is complete, the squared harmonic norm is exactly M−(Σ D_i²)/N, using the complete graph gradient projection. This is a rational expression for the square of the archived coefficient.

## Explicit unbounded family
Take the archived mask 41 on 0,...,4 with arcs
    0→1, 2→0, 3→0, 0→4, 2→1, 1→3, 4→1, 3→2, 4→2, 4→3.
Its bad vertices are a=4,b=2,c=1; its good vertices are 0,3. The six TT boundaries form an integral basis of the graph cycle lattice (rank6): by the rooted presentation H1 is torsion-free, and unit elimination or the five-site census verifies rank6. Replace vertex 0 by a transitive p-fiber and vertex 3 by a transitive q-fiber, p,q≥1; the other vertices unchanged. The elementary transitive-module contraction preserves H1 in both path conventions, including on deletion cards. Exactly the same three old singleton vertices remain bad; every deletion inside a nonempty surviving good fiber retracts to the parent, and deleting an entire one-point good fiber retracts to the appropriate original good card.

The three positive cards are cyclic three-block modules with sizes:
    v=1: p,1,q+1;
    v=2: p,2,q;
    v=4: p+1,1,q.
For a cyclic three-block board of sizes (A,B,C), a primitive indicator cocycle is the all-one A→B interface, zero on others. Its norm squared before projection is AB, its divergence is −B on A, +A on B and zero on C. Hence harmonic norm squared is ABC/(A+B+C). All internal arcs can be taken transitive here; direct evaluation on one cross-block directed triangle is 1.

Consequently in the enlarged board the three compulsory coefficient squares are
    p(q+1)/(p+q+2), 2pq/(p+q+2), (p+1)q/(p+q+2).
At p=q=1 all equal 1/2, as archived. At p=2,q=1 they are 4/5,4/5,3/5, already refuting universality at order6. At p=q=t they are t/2,t²/(t+1),t/2, unbounded. This corrects the archived numerical claim while preserving the genuine integral primitive-column theorem.

## A simultaneous cone constraint
By the [three-or-four marked filling theorem](https://github.com/eliottcassidy2000/each-problem/commit/2cc37ed3d71e60820d542e07699e5ffc77f7e78e), every bad vertex has a primitive filling in its marked TT star using precisely 3 or 4 unit columns. Each such cone necessarily includes the common critical TT, with coefficient +1 after sign choice. Any two chosen cones share at most two TT columns: an overlapping TT must contain both cone roots, and a simple link cycle has only two edges incident to the other root. In particular the common critical TT is unavoidable even though every fill can be uniformly tiny.

Moreover the **middle bad vertex b always has tariff four**. A three-column cone corresponds to a link triangle that contains the other two bad vertices (because of the compulsory critical TT). For its class to be nonzero it must be a cyclic directed triangle in T-b. A vertex attached to a cyclic triangle in such a way that all three new triangles are transitive must dominate all three or be dominated by all three: for a mixed shore partition of the directed cycle, one cross arrow creates a cyclic triangle with the vertex. But b loses to a and beats c, so neither is possible. Thus b has no primitive triangular cone, and tariff4 follows. The outer two roots have tariff at most4; the full n≤6 fixed-board census found the pattern (3,4,3) in all 120 five-vertex and 4320 six-vertex triple-bad boards. We do not infer the extreme tariff3 universally from these finite counts.

This closes the normalization issue and pins the shared marked coefficient. It does not establish higher-dimensional vanishing or that the remaining shared columns can always be avoided.
