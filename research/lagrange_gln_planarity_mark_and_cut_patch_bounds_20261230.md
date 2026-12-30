# Two source-level GLn bounds: tour marks and Cut patches

2026-12-30, continuation of the boundary-history dictionary lemma (031741292261004753b70c99e27780c8f375b877). Source read at constantterm/gln 9924a353b78b2920c20fdf585ae0e302d6206451. No compiled Lean patch or independent proof of Seed.claim.

## 1. LabelledPlaneGraphStatement constant 76 -> 16

Actual source: [PlanarityCertificate/Main.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/PlanarityCertificate/Main.lean) counts arbitrary triples of ports using two independent complete Mark records per edge. [SpanningTreeTour.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/PlanarityCertificate/SpanningTreeTour.lean) defines Mark=(depth,up,time,height,seen), TreeAt and cross. [SimpleGraphs.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/PlanarityCertificate/SimpleGraphs.lean) defines the step relation. [Nested.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/PlanarityCertificate/Nested.lean) defines rise. [Soundness.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/PlanarityCertificate/Soundness.lean) gives Locally and sound.

Keep the source's exact Valid filter, and additionally impose the symmetric depth constraint |depth(d)-depth(mate d)|<=1 on every internal port. In the actual global certificate this holds because TreeAt.near applies on both ends (the paired disc has both mates). Thus existence of the old complete labels, soundness, tightness and uniqueness are all preserved by shrinking the bank.

A nonempty local list of length t<=3 with e internal ports can be recovered from:
- positions of its internal ports, and actual leg names (b choices each);
- orientation bit at every internal port;
- one common local depth (<B), by TreeAt.same;
- mate depth (at most three choices relative to the local depth), mate up bit, and mate's time,height,seen (<B,<B,<b) for every internal port.

No own time,height,seen or up bit is needed. Indeed TreeAt.up identifies the first lower-depth internal mate, so all own up flags are fixed, and thus Branch and cross. At any branch slot d, the next slot's own triple is determined by Step from the specified mate triple: time rises by one unless the next slot is leg 0, whose time=0; height is unchanged for a branch; seen is unchanged. At every nonbranch slot the following triple is determined from the current triple (rise on a chord is fixed by comparison with the supplied mate time, and seen increments mod b at a leg). If any branch exists, start immediately after a branch and walk around the ordered list. Otherwise TreeAt.ex forces leg 0, whose own triple is (0,0,0), so start there. Depth and up reconstruct the remaining fields, and the sign bit places each pair of endpoint marks in the edge label. This determines the literal port list, not just a multiset of mark types. Invalid data may be discarded. Loops only impose additional equalities on the redundant specified records.

Consequently the number of local labels with t slots and e internal slots is at most

    binom(t,e) * B * b^t * (12 B^2)^e.

Summing e and t gives

    #N <= B * (u + u^2 + u^3),  u = b(1+12 B^2).

(The list cannot be empty by TreeAt.ex; leg sign is fixed by Passes.legs.)

Take B=4M as in the source. M=0 yields empty bank, vacuous soundness/completeness since b>=1. For M>=1 set n=M+b+1>=3. Then u>=193, so

    #N <= 8 * 193^3 M^7 b^3
        <= 8 * 193^3 (7/10)^7 (3/10)^3 (n-1)^10

by weighted AM-GM. For n>=5 the ratio n^16/(n-1)^10 is increasing and at n=5 exceeds the displayed constant. An exact integer comparison is

    5^16 * 10^10 > 4^10 * 8 * 193^3 * 7^7 * 3^3.

At n=3, M=b=1 the direct bank bound is 28,905,996 < 3^16. At n=4, the two bounds are 230,647,352 and 3,642,789,912 < 4^16. Hence n^16 bounds the dictionary uniformly. The global size bound remains 4M<=16M. All other original LabelledPlaneGraphStatement requirements remain unchanged. Thus C=16 works in the actual statement, compared to source C=76. This is an upper bound, not optimality of 16. Enumerated 19,701 pairs M,b for 3<=n<=200 via exact integer arithmetic, independently confirming the polynomial bound; the proof is all-size.

## 2. CutClaim uses 2Q+2 rather than 4Q

Actual [Cut/Tilings.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Cut/Tilings.lean) isPatch_count counts one variable per original tile plus one per loose boundary port. Its hypothesis 4*n<=Q is used only for its variable-number bound, and can be replaced with the literal n+B.length<=Q. All compatibility and gluing arguments are untouched. See [Cut/Shapes.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Cut/Shapes.lean), [Cut/Count.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Cut/Count.lean), [Cut/Main.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Cut/Main.lean).

For a piece with n vertices, E internal matched wires and total degree D<=3n, the loose count is exactly D-2E, because projected signed ports are Nodup. Linked implies connectedness of the internal mate graph (each repeated wire label must occur precisely with opposite signs). E>=n-1, including loops, and the cycle rank beta=E-n+1 gives

    n+B.length = n+D-2E <= 2n+2-2 beta.

In particular the same shape dictionary and fillers satisfy IsPatch with 2Q+2 for n<=Q. The source's shape count is already bounded by (M+b+1)^Q (|Z|+1)^Q, hence by (M+b+|Z|+1)^(2Q). The total number of shapes, size M*Q and counter-family bounds all fit the new common 2Q+2. The actual cut inequality does not change; same local fills, same Over/bijOn_tiles and total_eq. Source's CutClaim proof therefore needs constant 2Q+2, not 4Q. There is also the finer shape-by-shape bound above. Trees with all degrees three counting loose ports attain n+B.length=2n+2; lowering the bound further needs a different patch representation, not just improved connectivity counting.

The previous division compression concerns topology-history labels in the *shape*; this new bound concerns the actual per-tile filling variables. Cut.Count does not identify the actual input tile IDs merely from the shape boundary: a fixed shape can have several choices of internal code assignments or actual tile IDs. The two compressions must not be conflated.

## Archive connections

- [Ribbon tournaments and bounded-span transfer](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/ribbon_tournaments_bounded_span_transfer_20261104.md): named state transitions along a ribbon, rather than independent labels at every visit.
- [Deficiency-three boundary Dyck grammar](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/deficiency_three_20261020/boundary.md): nesting height is a transported coordinate, not free at every slot.
- [Forest-port one-round audit](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/04-computation/ak_k1_forest_port_one_round_independent_audit_thm3875.py): actual mate and forest incidence determines which ports can be counted independently.
- Peer's sharp Plane multiplicity bound 166c8dd745d8d7b27697c4a99d6312b0f80a4680 prices the next stage of the same pipeline; peer's general arbitrary-permutation ribbon gauge explains a separate macro seam saving.

These are source-accurate elementary lemmas reducing construction constants. They do not imply the full source's arithmetic conclusions without all its intervening lemmas.
