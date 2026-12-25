# Square-digit Hamilton divisibility persists until edited endpoints form a base

The [CRT square-wreath theorem](https://github.com/eliottcassidy2000/each-problem/commit/8e3844bc1f2e517b4d7f003c51d4dd90fed5356c) supplies a uniform automorphism group for every nonlinear square-invariant tournament. Here is a robust divisor after arbitrary physical arc reversals. This concerns only that exhibited subgroup, not the full automorphism group of the edited tournament.

Let X be all endpoints of the reversed arcs. The pointwise stabilizer of X in the original group still acts by automorphisms: it fixes each reversed arc individually and permutes the unedited arcs. Consequently its order divides the edited Hamilton count by freeness on ordered spanning paths.

For each coordinate p^a, project X to marked digit strings. For a digit-tree node u let j(u) count its children containing at least one projected mark. The exact order of this stabilizer is the product of local factors
    
    j=0: p(p−1)/2;    j=1: (p−1)/2;    j≥2: 1.
     
Indeed at a node with a descendant mark the marked child digits must each be fixed. The compatible square-affine maps have the three indicated counts. After the root permutation is chosen, the child subtrees with marks are fixed as subtrees with their named marks; unmarked subtrees are unrestricted and contribute identical products. Induction proves the formula even when unmarked children permute.

## Sharp endpoint threshold and an edit-only bound

Put b_p=p^(a−1), the number of bottom nodes. For p=3, at least one marked child is required at each bottom node; for p≥7, at least two. Marking these many at every bottom node pins all children at the higher nodes, since all their descendant bottom nodes carry marks. Thus the exact minimum number of vertices in a pointwise base of the exhibited direct product is
    
    B=max_p b_p·(1 if p=3, else 2).
     
Necessity follows in each projection. To attain B, pick this many distinct marked strings in a largest-base coordinate. In every other coordinate extend a minimum base to a list of B entries by repetition, and zip the lists via CRT. The resulting vertices are distinct by the largest coordinate. It takes at least ceil(B/2) arc reversals to erase the guaranteed subgroup; choosing endpoint covers of the constructed base attains the endpoint threshold (for odd B, an endpoint can be reused). That last assertion guarantees the pointwise subgroup is trivial, not that the resulting tournament is rigid.

For r reversals, among the b_p bottom nodes at least (b_p−2r)_+ have zero marked children and at least (b_p−r)_+ have at most one. Therefore the edited path count has the uniform divisor
     
    ∏_p p^((b_p−2r)_+) · ((p−1)/2)^((b_p−r)_+).
     
If this is composite then no prime count is possible; if it is one, the test alone says nothing. In particular the barrier is linear in p^(a−1) for a single high-depth coordinate, even allowing all edits to be chosen adaptively. A shallow square-free bank need not have a large threshold.

The [neutral ternary atlas](https://github.com/eliottcassidy2000/each-problem/commit/fe63034a4ca434d06d4308a474313a9febc007cb) has a different edit model in which leaf replacements preserve a richer profile. Compare [the rooted trace cut code](https://github.com/eliottcassidy2000/math/commit/862b839e60b1846e3aae058d7b78e77d95feae4d), where named pins eliminate a switching ambiguity; [circulant rank](https://github.com/eliottcassidy2000/math/commit/ec54bc57e77e621aec3b39c8ef04c8f019d5e418), which distinguishes a decomposed calculation from an invariant of the entire object; and [tiling automorphism weights](https://github.com/eliottcassidy2000/math/commit/f3d2ee15bb35e07d2f334316a880de8f69a8d93f), where a free group action likewise prices the number of distinct named objects. None implies exact prime realization after the threshold.
