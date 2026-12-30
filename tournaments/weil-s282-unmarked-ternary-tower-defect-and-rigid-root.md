# S282 / transfer 652 — complete unmarked symmetry after a ternary tower defect or rigid one-root observation

Source stable S248, November 10, index5299 (652/5415), frozen math pin 7aa86d85a019c1b5744e217af7c38e608234b470. Read [recursive symmetry synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session248_recursive_symmetry_20261110/SYNTHESIS.md) and [modules proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session248_recursive_symmetry_20261110/modules/PROOF.md). That source explicitly left the full unmarked automorphism group open, because its marked tree group might be smaller or a defect could acquire new symmetries. Both issues are settled for single arcs and for the two rigid root colors.

## 1. Cyclic triangle degree recovers the entire unmarked hierarchy

Define R_d=C3[R_(d-1),R_(d-1),R_(d-1)], R_0 a singleton. Label its 3^d vertices by ternary addresses; each arc is decided by its first differing digit. For two distinct vertices x,y with common prefix of length l, the number of directed triangles containing both is exactly 3^(d-l-1). Indeed the third vertex must belong to the third child of their least common ancestor. A vertex outside this ancestor has uniform orientation to both; a third vertex in one of their two children cannot form a triangle, since the cross orientations are uniform. Conversely every vertex of the third child makes a directed triangle. Thus the triangle-incidence number recovers l and hence all equivalence relations “same length-j prefix”. Every unmarked automorphism preserves all of them. On each internal node the three cyclic children are rotated, and conversely every independent set of such local rotations preserves the first-difference tournament.

Therefore the entire Aut(R_d) is exactly the marked wreath group G_d, with order 3^M, M=(3^d-1)/2. This is an intrinsic reconstruction, independent of a chosen labeling. The pointwise stabilizer of a named set S is the direct product of the full tree groups on the maximal unoccupied subtrees: at each occupied internal node its rotation is fixed, and the unaffected subtrees move independently. In particular its order is 3^(M-a(S)), the inherited occupied-prefix formula, now for the full group.

## 2. Entire unmarked one-arc flip classification

R_d is regular of order n=3^d, degree (n-1)/2. Reverse an arc x→y. The original tail x has the unique smaller score and head y the unique larger score; all other vertices remain regular-score. Thus every automorphism of the modified tournament fixes x,y individually, and restoring the uniquely identifiable arc recovers R_d. Consequently
Aut(R_d^e)=Aut(R_d)_{x,y}
as actual permutation groups; there are no new automorphisms.

Moreover any isomorphism between two defect boards must restore their distinguished arc and hence is an automorphism of the original. Since G_d is transitive on arcs with each fixed common-prefix length l, the full unmarked set of one-arc defects has exactly d isomorphism types, with group order 3^(M-2d+l+1), l=0,...,d-1. All these types are distinct even just by automorphism order.

The group structure is explicit: each of the l shared ancestor levels leaves two free full subtrees, the branching level leaves one, and each level below the branching leaves four (two at each occupied branch), omitting trivial depth-zero factors. Thus for d=3 the group orders are 3^8,3^9,3^10 exactly, not only inherited lower bounds. A uniformly directed reversed star of size r≥2 is similarly recoverable: its center has a unique score deviation of magnitude r, leaves deviations 1, so the modified group's full automorphisms are precisely the original stabilizer of the center and the set of leaves. The r=1 case is the previous theorem. No claim for arbitrary multiple-edge defects.

## 3. A regular parent forces the newborn to be fixed

General lemma. Let U be a tournament of order 2m+2 having a vertex x whose deletion is regular R of order 2m+1. Every original vertex has full degree m or m+1. Any second regular deletion y must have the identical incidence as x to every z outside {x,y}: in U-y each such z must have degree m, so z→y iff its full degree is m+1, equivalently z→x.

There are at most two regular-deletion vertices. If three existed, two of them y,z different from x would have identical incidences to every vertex outside {x,y,z}; in U-x they would be twins off their mutual arc, so their degrees would differ by exactly one, contradicting regularity. Thus every automorphism preserves a candidate set of one or two vertices; in size two it cannot exchange them because the internal arc is oriented. In particular it fixes x. This proof only uses actual tournament scores and literal incidences.

Apply to R_d plus an observing root. Every unmarked automorphism fixes the root, restricts to the full G_d, and is exactly a coloring stabilizer. The inherited binary recursion gives just two orbit types with trivial stabilizer at every depth, A_d and B_d, so their underlying extended tournaments are now proved **fully rigid**. At d>=2 there cannot be a second regular-deletion vertex in a rigid extension: its existence would mean the root duplicates a vertex v's incidences to all other parent vertices. Then every element of Aut(R_d) fixing v preserves the root color, and that subgroup has order 3^(M-d)>1. Hence the newborn is uniquely identifiable in both rigid extensions. Since the distinct A/B colored types are inequivalent under G_d, their unmarked extensions are also inequivalent for d>=2. At d=1 the two colored types have the same underlying four-vertex tournament (one vertex insertion on C3 with outdegree one/two yields the unique strong order-four type); the two candidate deletions are fixed individually.

This removes both caveats in the source's rigid-root construction. Precisely two underlying fully rigid extensions of R_d exist up to isomorphism for d>=2, if “extension” means adjoining one root with arbitrary incidence. The arithmetic charge survival theorem of the source is a separate assertion for multiple modules and arbitrary quotient orientations; it is not automatically a full symmetry classification of those larger constructions.

## Exact n=9 control

Direct enumeration of all 362,880 permutations preserving the actual arcs found 81 (pair-triangle counts alone preserve the hierarchy but do not determine cyclic orientation). Reversing any arc yields the unique low/high degree marks. Enumerating the old endpoint stabilizer gives the full defect group sizes 3 for the 27 cross-top arcs and 9 for the 9 bottom arcs. Independently enumerating the old permutations with color preservation for every 9-bit tape gave 162 rigid labeled colors, two inequivalent orbits of size81; all 162 passed a separate twin-candidate check. The regular-parent lemma gives full rigidity, with no other regular deletion, without testing all 10! permutations.

## Three archive roots and peer connection

* [Relative good-vertex architecture](https://github.com/eliottcassidy2000/math/commit/f22f76c31092bfbf790d177a1c96917ef4ba75c6) illustrates why a named deletion can carry a structural constraint absent from the Betti rank.
* [Arc-flip rank orbit covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6) gives a different orbit observer; here the changed scores identify the restored arc itself.
* [Cycle support versus homology](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be) distinguishes a named triangle-incidence invariant from a scalar count.
* The peer's [affine cyclic homogeneous path polynomial](https://github.com/eliottcassidy2000/each-problem/commit/b49d1900424242b3e331df9f967fd5ebf751d921) similarly keeps the source's named shift marks; our triangle degree reconstructs the marked hierarchy without access to its coordinates.

Next: multiple mixed-sign edge defects, where score cancellation can hide the marks; or an exact classification of global symmetry in multiple tower modules with one arbitrary root. No Hamilton-spectrum or general automorphism-tower termination claim.
