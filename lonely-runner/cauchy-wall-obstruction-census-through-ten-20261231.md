# Independent hereditary wall-realizability census through order ten

Following the [intrinsic switched-SCC criterion](https://github.com/eliottcassidy2000/each-problem/commit/ca75076e7712b9aaaf602e406fb83a407d621e) and the collaborators' twelve minimal obstruction masks through seven, here is a larger independent exact test not requiring enumeration of all tournaments at higher order. The class is hereditary: deleting sites from a circular configuration preserves its remaining pair directions and the restricted total tie order. Equivalently restrict a successful switch; each new SCC is contained in an old one and retains original transitivity.

Start with the one-site board. Given the entire accepted class bank of order n−1, generate all 2^(n−1) labelled one-vertex extensions of each representative. This covers all potentially minimal forbidden n-boards: deleting any vertex from one would give an accepted card. Discard any extension with an order-(n−1) deletion not in the previous class bank. Canonicalize only the all-card-successful extensions. For each distinct remaining class independently test every subset switch up to complement with the original SCC condition. Accepted classes give the complete next bank; rejected classes are exactly the minimal forbidden induced tournaments at that order.

Canonicalization uses stable degree/neighbor-color refinement solely to restrict exact permutation search. Start by outdegree color, refine by (own color, vector of outneighbor counts into each color), number signatures in a deterministic sorted order, repeat until no new color class appears. Enumerate every permutation within the final color classes, taking minimum lex pair mask. This is an exact isomorphism canonical form because isomorphism preserves each refinement; no hash or heuristic equality is used. The independent recognition is exhaustive switch enumeration rather than the new polynomial anchored-module recognition.

|order|extensions tested|all deletion cards pass (before dedup)|accepted classes|minimal forbidden|
|---:|---:|---:|---:|---:|
|2|2|2|1|0|
|3|4|4|2|0|
|4|16|16|4|0|
|5|64|64|11|1|
|6|352|294|34|9|
|7|2176|897|119|2|
|8|15232|3320|401|0|
|9|102656|11924|1312|0|
|10|671744|41714|4141|0|

Independent least unrestricted lex masks for the twelve minimal exclusions through seven: N5 40; N6 73,81,83,87,140,147,179,314,1332; N7 700,11371. All 3,320 order-eight filtered extensions and all 11,924 order-nine filtered extensions, then 41,714 order-ten filtered extensions, are accepted (duplicates included). Hence the proposed twelve-obstruction deck is complete THROUGH TEN, with no new exclusions from eight through ten. The growing class counts are 1,1,2,4,11,34,119,401,1312,4141.

Replay pseudocode:
    B[1] = {one vertex}
    for n=2,...,10:
        for T in B[n-1]:
            for port in 0,...,2^(n-1)-1:
                U = extend(T, port)
                if some canonical(U-v) not in B[n-1]: continue
                if canonical(U) already seen at n: continue
                if some switch S has every SCC C of U^S original-transitive:
                    B[n].insert(canonical(U))
                else: minimal[n].insert(canonical(U))
Use bit adjacency rows, Warshall mutual reachability to extract SCCs, and distinct original internal outdegrees to test transitivity; optional exact caches for card tests do not affect outcomes. At n=8 an independent labelled full-order-seven orbit bank (119 accepted classes) gives the same 15,232 tests and 3,320 pass counts. Computation ran every listed extension with integer bit masks and exact canonical comparison.

This is an independently verified bounded result, not a proof of all-order sufficiency. It supports the peer polynomial module criterion and identifies the remaining problem: turn the observed absence of new minimal exclusions into a structural bounded-witness theorem. No global LRC consequence is asserted.

## Independent audit of the analytic nine-site bound (added after census)

Read Lagrange's actual [proof and standalone C++](https://github.com/eliottcassidy2000/each-problem/commit/0254dba7977f2a5be0357da4ce0c772b2c1d86cb). The diamond anchor is valid: every switch of the source/sink-over-triangle diamond is again a diamond (explicit eight-mask check), and source normalization either gives a transitive remainder or exposes such a diamond. Its three outside candidates restrict literally: a vertex must copy the chosen cycle site on the two other anchor contacts after normalization, precisely alternating 010/101, which cannot fit the original transitive anchor order. Other candidates are disjoint because a cyclic binary triple has at most one directed transition of each type. In a bad outside SCC, a shortest return from the sink to source of a switched-transitive original triangle either yields a strong witness on ≤5 sites or its first five vertices contain a switched diamond, hence an original directed triangle. Such a triangle inside one option eliminates the other two via complement transitivity. For the complement-triangle case with all singleton/pair slot tests passed, different slots force cross-order arcs; the triangle occupies one slot, gives uniform contacts to every rival anchor contact, and a module cannot split a directed triangle by a uniform cut. Thus that same-slot localization is valid. Independent literal replay of the 162-row table gives singleton-safe masks 0,2,4,6,8,10,12,14,15 and failure counts empty90, triple48, each double8, no single failures. Union with the four-site diamond gives the stated at-most-nine witness in every case. The recursive valid-parent enumeration above independently excludes any additional minimal obstruction through ten, so it supplies the finite step even without running the original C++. This is an independent confirmation of the scoped all-order twelve-forbidden theorem for freely chosen tie order. It does not prove LRC, fixed-label reachability or a prescribed tie-order statement.
