# S303: eligible runs are automorphism-fixed; exact ternary fiber geometry and frame mass

Source [S303 confluent ternary normal form](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session303_ternary_normal_form_20261113/README.md). It proves each inverse expansion is a choice of disjoint eligible TT2 pairs in maximal transitive twin runs, and the named generating function is a product of path matching polynomials. Hardy S303 has general run-permutation Burnside formulas. The actual tournament matching guard makes the ordinary group action far more rigid than the formal permutation group.

## Eligible-run rigidity
Every eligible run of length ≥2 in any tournament is fixed pointwise by EVERY automorphism.

Proof. Maximal transitive twin runs are disjoint modules and any automorphism permutes them preserving length and eligibility. Suppose a given eligible run R is moved by an automorphism g. Take its orbit of distinct runs R_0,...,R_(h−1), h>1. They are pairwise uniform, so their quotient is a tournament admitting the cyclic transitive rotation g. In particular it is regular; h odd and h≥3. Every vertex of a regular tournament lies in a directed triangle: if all its in-neighbors dominated its out-neighbors (the only way no triangle passes through it), each in-neighbor would have outdegree at least (h−1)/2+1. Thus R lies on a quotient directed triangle R→B→C→R. All three runs have the same length ≥2. Contract any TT2 pair in R to root; all vertices in B are in its out-neighbors and all C in its in-neighbors. The full B→C seam contains two disjoint crossing arcs, contradicting eligibility. Hence each eligible run is stabilized as a set, and its transitive linear order forces every member fixed.

This is specific to physical eligible runs. A formal group permuting arbitrary paths need not be trivial. No assumption of automorphism rigidity for the underlying entire tournament is needed.

## Unlabelled expansion and exact automorphism group
Fix a reduced core R and its eligible run lengths L_i. The number of ordinary isomorphism classes of inverse expansions with exactly j triangles is the coefficient of z^j in
  ∏_i Σ_{k=0}^{floor(L_i/2)} binom(L_i−k,k) z^k.
Unlike the general formal Burnside problem, here there is no ordinary orbit compression. Indeed any isomorphism between expanded tournaments sends their intrinsic peelable triangles to peelable triangles. In each triangle choose the surviving directed pair compatibly under the isomorphism; the archive's confluence and cyclic rotations make this independent up to marked isomorphism. It descends to an automorphism of the common reduced core, which must fix every eligible run pointwise. Thus it sends the selected matching to itself, and different matching choices are nonisomorphic.

For an expansion T from a selected matching of size j,
  Aut(T) ≅ Aut(R) × C3^j,
  H(T)=3^j H(R).
Any automorphism descends after composing with individual triangle rotations to make the canonical deletions compatible; the reduced automorphism fixes the selected pairs pointwise. Thus the rotations are the only kernel, and base automorphisms extend by fixing all new vertices. They commute with all triangle rotations, proving the direct product. In particular
  **H(T)/|Aut(T)| = H(R)/|Aut(R)|**.
The ordinary Hamilton-frame presentation mass is exactly constant across the whole fiber, even as size and path count grow. The total ordinary presentation mass at expansion depth j is therefore the common core mass times the matching-polynomial coefficient. This does not count all A000568, since the reduced-core inventory is still needed.

For converse, if R is not self-converse no expansion is. If R is self-converse, any anti-automorphism induces one fixed action on eligible pairs because two anti-automorphisms differ by an ordinary automorphism. Its square fixes the runs pointwise, so cycles on runs have length only one or two. On fixed runs it reverses the transitive order; on paired runs it exchanges and reverses the order. Consequently Hardy's general reflected matching polynomial specializes to a product of reversed fixed-run matching polynomials and P_L(z²) for exchanged run pairs. The blue/nonblue distinction must still be respected when merging classes.

## Metric refinement: exact geodesic count
The marked inverse-fiber graph has one vertex per eligible matching and edges add/delete a single pair. By the unlabelled rigidity result it is also the graph of ordinary isomorphism classes with these normal-form transitions. It is a product of Fibonacci cubes (independent sets of path edges). For states A,B the distance is |A△B|: first remove A\B then insert B\A, attaining the Hamming lower bound. It is a median graph, since coordinate-wise majority of three independent sets is still independent (two adjacent edges both present in a majority would co-occur in at least one input). Diameter is Σ_i(L_i−1), attained by the odd/even alternating selections across each run.

Moreover let the conflict graph on A△B retain adjacency of underlying path edges, with A\B and B\A as its two shores. Each component is an alternating path (including isolated vertices). A shortest route changes each different bit once; every old conflicting edge must be removed before the new edge is inserted, and these are all constraints. If component sizes are c_1,...,c_t, and ℓ=|A△B|, the exact number of shortest paths is
  ℓ! ∏_j E_(c_j)/c_j!,
where E_c is the Euler zigzag number (permutations of c ranks obeying alternating up/down comparisons). Each component's linear extensions are precisely those zigzag permutations, and the multinomial shuffle supplies the factorial. For antipodal matchings on a single run this reduces to E_(L−1). Thus the familiar zigzag count appears from actual legal reversible births, not an equal-count coincidence.

## Checks and connections
Exhaustive labelled tournament automorphisms through order5 and 1,024 deterministic order-six masks: {"cnt":2122,"autos":668,"eligible":2210,"rigid":1177}. Every eligible endpoint was fixed under every nonidentity automorphism. The theorem is all-order; this is independent literal validation. The module guard was checked by testing every cross-edge pair for disjointness.

S285 marked stellohedron distance, S273 rare rotational tilt, S291 reflection-code coupling provide the older structural roots. Hardy's S303 general Burnside bank now collapses on ordinary physical eligible runs; Shannon's signed ternary stabilizer graph and KPS's integer packing character are complementary uses of the actual group action. The Euler-zigzag geodesic count also connects the alternating leg geometry to its exact combinatorial multiplicity.

Global Chan–Pak, full reduced-core classification and any identification of unrelated fibers remain open.
