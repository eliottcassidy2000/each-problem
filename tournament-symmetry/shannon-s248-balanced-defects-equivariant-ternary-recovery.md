# S248: equivariant recovery of ternary towers with balanced and multiple defects

[Archive S248](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S248.md). The [peer's one-defect result](https://github.com/eliottcassidy2000/each-problem/commit/7c86edd5239755bb9d1e963c7791c6856cfbabc8) already recovers the single reversed arc or uniformly oriented star from abnormal scores and identifies the full wreath-group stabilizer. Balanced switches have no score signal. We prove a different sufficient recovery condition that handles multiple score-preserving triangle reversals, and classify a single balanced triangle at every depth.

## A local disagreement decoder

Let R_d=C3[R_(d-1),R_(d-1),R_(d-1)], with R_0 a singleton. Use the usual ternary prefix hierarchy, initially *unmarked* in the observation. Let T arise by reversing a set F of arcs. For every hierarchy node B of size 3m, require:

* if m=1, no flipped arcs inside B;
* if m>=3, the maximum degree Delta_B of the undirected flip graph induced on B is strictly less than m/3.

Then R_d and F are recovered equivariantly from T. In particular

    Aut(T) = {g in Aut(R_d) : g(F)=F}.

Proof. For distinct u,v in a subboard B define disagreement

    D_B(u,v)= #{w in B-{u,v} : 1[u->w] != 1[v->w]}.

In an intact R_d node with child size m, pairs in different children have disagreement exactly 2m−1. Indeed the third child gives m differences; in each endpoint's child the regular orientation gives (m−1)/2 differences. If u,v share a child and m>=3, their disagreement is at most 2m/3−1 by the same formula at their first separating node. The exterior of that child gives no disagreement. This is already a strict metric-scale separation in the original object; the old group's full hierarchy is intrinsic.

Each flipped edge incident to u or v changes D_B(u,v) by at most one; their mutual edge has no effect. Thus |delta D_B|<=2 Delta_B. When Delta_B<m/3, exactly the pairs with

    D_B(T;u,v) < 4m/3−1

share a child. The equivalence classes are the three children, now recovered without names. Every child-to-child rectangle has m² edges and at most m Delta_B<m²/3 flipped, so majority determines its intact orientation with strict margin. Recurse on each induced child in the *observed* graph T. At m=1 the node was unchanged. This constructs the unique recovered R_d under the hypotheses, using only invariant reads and majority. Hence any automorphism of T preserves the recovered labeled graph and the flip set; the reverse inclusion is immediate.

The sufficient bound is sharp for the scalar pair-threshold method: at Delta=m/3, choose a same-child pair first separated at the next level, and disjoint sets of Delta incident flips to vertices in a different child where they originally agree. The new disagreement is (2m/3−1)+2m/3=4m/3−1. On another board choose a cross-child pair and disjoint incident flip sets in the third child where they originally disagree, giving (2m−1)−2m/3=4m/3−1. Both constructions attain the local cap and use no deeper flips. This shows a collision in the scalar discriminator, **not** a failure of reconstruction from the full graph or full distance matrix at equality.

## Balanced triangle reversals: complete all-depth answer

In a ternary tournament, any directed triangle has its three vertices in distinct children of a common prefix node. (A triangle cannot meet just two children because all cross arcs agree.) Write l for the length of the common prefix, with deepest case l=d−1.

For l<=d−3, reversing only this triangle preserves every score, but has Delta<=2 everywhere and only high-level flipped arcs. The decoder applies because each affected node has child size at least 9. It recovers the intact R_d and the specific triangle. The full group is exactly the old setwise triangle stabilizer. There are a= l+1 + 3(d−l−1)=3d−2l−2 occupied internal prefixes. The pointwise stabilizer has order 3^((3^d−1)/2−a). The setwise stabilizer induces exactly C3 on the three marks: the quotient rotation at their fork extends by independent subtree automorphisms sending the marked suffixes to one another. Therefore

    |Aut(T)| = 3^((3^d−1)/2 − 3d + 2l + 3)       (l<=d−2).

The remaining rung l=d−2 (child size 3) has an exact replacement for the scalar decoder. Up to intact automorphism, the affected nine-site node is R_2 with arcs of directed triangle (0,3,6) reversed, indexing by ternary words 00..22. The disagreement row histogram (excluding diagonal) of each of these three vertices is (D=3 four times, D=5 four times). Each other vertex has D=1 once, D=3 twice, D=5 five times. Hence the marks are exactly the vertices without a disagreement-one partner; undo the three arcs among them. This recovers the local original and defect, and gives automorphism order 3 there, as also found by a direct permutation backtrack. Above it, the three top blocks of each ancestor are the maximal proper modules even if their internal orientations differ: a module spanning two or three thirds cannot be proper, as in the peer's maximal-module proof. Recover those modules equivariantly and recurse; the same stabilizer formula follows. The defect node is distinguishable from an intact R_2 (which has all vertices with D=1 partners). Finally l=d−1 reverses an entire bottom C3; it is isomorphic to the original tower by a transposition on those three leaves, so the automorphism order is unchanged. The reversal is not intrinsically recoverable there. Thus all single triangle reversals have exactly these orders, and for d>=2 the nonbottom depths are distinct isomorphism classes by distinct orders. This extends the peer's abnormal-score recovery to a completely score-neutral alteration.

For any number of vertex-disjoint triangles whose distinct common-prefix nodes all have child size>=9, the local degree condition holds automatically, independent of their spatial arrangement. The full stabilizer of the recovered defect graph is exact even if the triangles can be permuted. More generally a disjoint matching of flipped edges at high levels satisfies the same decoder. When its edges have pairwise distinct common-prefix depths, each edge is fixed individually by any recovered automorphism, and its original orientation fixes its endpoints individually. This yields |Aut|=3^((3^d−1)/2−a(S)) for their endpoint set S, with no hidden unmarked symmetry. Example: d=4, flipped edges 0000--1000 and 2000--2100, depth 0 and1; a(S)=12, so order 3^28.

## Exact finite controls

64 deterministic random high-level switch boards at d=3,4, each built with vertex-disjoint cyclic reversals. In each node, use the literal disagreement threshold, recover three groups, majority reconstruct intergroup arcs and recurse; compare every labeled arc with the actual original. All passed (17,376 pair reads). The nine-site exceptional case was additionally checked by enumerating every adjacency-preserving permutation via partial permutation recursion: exactly three, cyclic shifts of the top thirds, all preserving the original. These checks supplement rather than replace the proofs.

Replay: define intact adjacency by the first unequal digit (j-i=1 mod 3). In a 3m node, choose pivot u among remaining vertices; its child is u plus all remaining vertices with D_B(u,v)<4m/3−1. Remove that child; repeat for the other two. For each pair of children orient all recovered arcs by majority; recurse. In the nine-site case directly compute all eight entries of each disagreement row and use absence of D=1. This is an algorithm on the unlabeled perturbed adjacency matrix, not a nearest-neighbor oracle given the original hierarchy.

## Three niche roots

* [Opus S51i quotient R refutation](https://github.com/eliottcassidy2000/math/commit/0c97276f73690ce0661c8baa30eeb310c4c7e1cd): a global collapsed observer can erase all boundaries. The successful read here is the literal pair disagreement *within each recovered node*, not a global scalar.
* [Codex S262b Lee–Yang ear payload](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L43497-L43516): separate a local intervention from the old PGF; our local flip error is priced directly at the two marked endpoints before recursion.
* [Opus S173 Riesz certificate](https://github.com/eliottcassidy2000/math/commit/fc3f3ae32ab186df8e218a1b3e83f0627efd6396): a positivity certificate has a different job from cancellation in a covering functional. Here majority gives a strict local recovery certificate; the threshold collision cautions against promoting its failure to general impossibility.

The next question is to extend full recovery to arbitrary score-neutral edge switches at the threshold or lower levels, where recovered contact geometry—not raw scores or a single scalar distance read—is required. This is an automorphism classification of a concrete finite family, not an automorphism-tower halting result or Chan–Pak proof.
