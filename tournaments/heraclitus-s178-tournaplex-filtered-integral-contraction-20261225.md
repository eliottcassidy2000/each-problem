# S178: integral contraction of the universal tournament deletion complex and its true filtered skeleton

25 Dec 2026, chronological source [opus S178](https://github.com/eliottcassidy2000/math/commit/0f700a8e2aefd4bf9444da70d3e55f953a43789c), actual `04-computation/tournaplex_s178.py` and `05-knowledge/results/tournaplex_s178.out`, especially Parts 2–9. The source distinguishes the deletion complex from GLMY path homology, gives initial boundary ranks 2 and 6, and notes that unsigned isomorphism classes do not have individual well-defined face maps. The following corrects the scope and solves its universal deletion homology in every degree, including true hereditary cost filtrations.

The primary [Govc–Levi–Smith paper](https://link.springer.com/article/10.1007/s41468-021-00068-0) builds flag tournaplexes of a *fixed* digraph and uses local degree, triangle and ambient directionality filtrations. This is different from the abstract infinite universal deletion family considered in S178. In particular a fixed ambient digraph need not contain a new universal source. The argument below makes no claim about its flag tournaplex or internal GLMY homology.

## Ordered deletion and oriented isomorphism classes

Let C_{n−1} be free over Z on all tournaments on the ordered set [n], with augmented C_{−1}=Z on the empty tournament. Delete the i-th vertex, relabel in the surviving order, and use alternating signs. Face identities give d²=0.

There is also a legitimate isomorphism-class quotient: impose [T with reordered vertices]=sign(permutation)[T with original ordering]. The deletion boundary descends. A tournament automorphism group has odd order, since an involution swapping any two vertices would reverse their arc, impossible; Cauchy's theorem excludes even order. Hence all automorphisms act by even permutations, making the oriented quotient free of rank one per unlabelled tournament. One can choose any canonical orientation per class; signs are induced by the actual relabeling of each deletion. This is not the unsigned child histogram and does not require dividing by automorphism order. The unsigned deletion operator squared instead counts each two-vertex deletion twice.

## Uniform contraction and filtration

Define s(T) by adjoining a new first vertex which beats every original vertex. It respects the orientation relation, because any permutation of old vertices extends with the same sign. The first face of s(T) is T, and the i-th later face is s applied to the (i−1)-th old face. The same holds on the empty simplex. Therefore
    d s + s d = identity
in every degree, over Z, both before and after oriented isomorphism quotient. The whole augmented complex is split exact. Reduced homology vanishes in every degree with any coefficients; ordinary H₀=Z (not zero), and all Hᵢ for i>0 vanish. The initial ordered ranks 2 and 6 are just the first two instances.

More generally let F be any hereditary tournament family with the property that adjoining a new universal source preserves F; assume the empty tournament belongs to it. Exactly the same contraction applies to its entire deletion complex. It is filtered when every sublevel family has this closure. Concrete examples:
- at most k backward arcs in the literal retained order;
- Kemeny flip distance to a transitive tournament at most k (minimized over all orders; restriction of an optimal order gives heredity; prepend the source to preserve cost, and delete it for the converse);
- at most k directed triangles, or at most k given fixed strongly connected nontrivial subtournament copies (no such copy can contain a source);
- simultaneous bounds on any of these.

Thus for these universal infinite filtrations all reduced persistent homology is zero. In contrast S178's fixed threshold "at least d upward arcs" is not even hereditary: the naturally ordered transitive triple has 3 upward arcs while any edge face has only one. Its literal upward count is also not the order-minimized Kemeny distance. Replacing the threshold by the backward-arc sublevel repairs the first issue, by minimizing over orders repairs the second, but both repaired universal filtrations contract. Nontrivial persistent invariants require a dimension cap, fixed ambient digraph, or filtration genuinely not preserved by source insertion.

## Exact truncated homology and its persistence

Let a_j be the number of available j-site basis tournaments of the selected family (oriented isoclasses or ordered labelled), a₀=1. Truncate after N vertices. Homology below top degree N−1 is reduced-zero by the same contracting identity, since all required source additions exist there. Top homology is free with rank
    b_N = a_N−a_(N−1)+a_(N−2)−…+(−1)^N a₀.
Indeed ranks of the boundary recursively satisfy rank d_j+rank d_(j+1)=a_j. Every class at that top degree dies at the first new dimension, using s of a cycle.

For fixed N and nested source-stable sublevel families, the top maps are injections: there are no boundaries from above; they identify kernels inside inclusions of coordinate free chain groups. Their images are primitive, since the smaller kernel is the intersection of the larger kernel with a coordinate direct summand. Hence the entire fixed-N persistence over every field consists only of top births, with multiplicities given exactly by successive increments of b_N. This holds with integral split inclusions as well, with no torsion barcode.

For all ordered tournaments, the sequence a₀…a₅=1,1,2,8,64,1024 gives b₁…b₅=0,2,6,58,966. For oriented isoclasses the corresponding sequence 1,1,1,2,4,12 gives b₁…b₅=0,1,1,3,9. These are top skeletal homology ranks, not internal path Betti numbers or average internal Betti numbers. No nontrivial universal deletion class persists once its source cone is admitted.

This turns S178's conjectural comparison with average GLMY homology into a specific obstruction: the full universal external augmented complex has no homology at all, even though an individual cyclic triangle has H₁ nonzero. Comparisons must use additional structure or a noncontracting family, not equate the two complexes. It suggests retaining the dimension cap and the named deletion kernel when moving toward current peer work on H₃ deletion maps.
