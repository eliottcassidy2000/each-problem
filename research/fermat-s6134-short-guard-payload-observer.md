# Two short guard reads recover the payload, even with unknown unit endpoints

Source [S6134 count-addressed Moore encodings](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore_merged_count_addresses_20261124/README.md). The original code uses a single long guard K=L+7 to recover the bit word by one height at order roughly 2L. The same physical six-site +2 fork instead gives a two-height address code with order L+O(1) per board, and a fault-tolerant generalization. This is a count observer, not additional integer spectrum coverage or a Moore-57 construction.

## Short guards and two-read inversion

Recall w=1010101010 || W-bit payload || 0 has length L=W+11, numerical value B, and one-apex chain height h(w). Insert the source six-site Y before the guard and terminal zero z, with masks 177 or181, differing in one exterior arc. Use the same apex outcontacts {0,1,4} in Y, all K guard bits one, z a zero. The source exact count identity (its path splitting does not require the long guard) is

    H_K^e=2^K(320B+158)+162B+29(h(w)−1)+111+2e,
    e∈{0,1}.

For every K≥1 this same prepared arc is a physical +2 seam. If two distinct guard lengths K,J are read, even with unknown endpoint bits e_K,e_J,

    (H_J−H_K)−158(2^J−2^K)
       = 320(2^J−2^K) B + 2(e_J−e_K).

Hence round to the nearest multiple of 320(2^J−2^K), with absolute denominator interpreted for J<K. This recovers the whole B exactly, independent of h(w) and both endpoint choices. K=2,J=3 give boards of order L+10,L+11 (each L+6+K+1+1). For the complete degree57 payload W=382925, the two boards have 382946 and 382947 sites rather than 765887 sites for the original one-height fork. The total number of stored sites across both boards is comparable to the original; the maximum order, and hence single-board subset exponent, is approximately halved. Binary length of the paired counts is not claimed to halve.

## The short boards are still rigid and nonself-converse

The source long-guard proof used a large apex outdegree to identify it; a sentinel count removes that restriction. Let O and I be apex out/in degrees. O≥8+K (five sentinel ones, three Y outcontacts, K guard ones); I=6+h where h counts inbound sites after the sentinel other than z. Every outneighbor gives a triangle through apex and z, since all other sites dominate z. The sentinel already has 15 ordered 1-before-0 pairs, each giving a triangle through apex. Each of the h additional inbound sites is dominated by the five sentinel outcontacts, hence supplies five further triangles. These categories are disjoint. The apex has at least O+15+5h triangles, strictly exceeding max(O,I)+10 because O≥8+K and I=6+h. A nonapex site participates in at most max(O,I) triangles through apex; triangles not containing apex lie only in the six-site Y, at most 10 through any one Y vertex (choose two others). Thus apex is intrinsic even for K=1.

Delete apex. The remaining tournament has a linearly ordered SCC stack with singleton left string of length L, the unique nontrivial rigid SCC Y, and singleton right string of length K+1. (The rigidity and strong property of the two literal Y masks are checked in the source.) This fixes every vertex under any deck automorphism. If L≠K+1 then an anti-isomorphism would reverse the SCC stack and equate the two string lengths, impossible. In particular K2,3 and L≥11 yield rigid black merged nodes. Each board is strong because the original chain/Y/guard has its displayed spanning path and the apex beats the first chain site while z beats apex. The count pair thus really exists in the ordinary tournament family, not a formal arithmetic projection.

## A fault-tolerant short guard bank

Read t distinct guard lengths K_i, each allowed either unit endpoint. A word B produces a set of 2 possible heights at each coordinate (same affine slope, h(B)-dependent intercept). Two different payloads cannot share the reported height at TWO distinct coordinates: subtract such equalities, yielding
    |320(B−B')(2^{K_i}−2^{K_j})| ≤4,
impossible. Hence the minimum distance between different payloads in this set-valued code is at least t−1. At most e wrong values and s announced erasures are correctable provided
    t≥2e+s+2.

An explicit decoder: use all pairs of nonerased readings to propose the nearest payload by the inversion above, validate sentinel and width, recompute exact formula and admit candidates agreeing (with either endpoint) on at least t-s-e coordinates. The true one is proposed by a pair of correct reads, and the minimum-distance argument makes it unique. One wrong unknown count can therefore be corrected with four guards K=2,3,4,5, each of order L+10 through L+13; these all retain black rigidity for L≥11. For larger e,s choose guard lengths distinct and avoid K=L−1 if rigidity/nonself-converse matters. No claim of optimality of the number of arbitrary physical count queries (one long-guard count already works), only an exact short-guard construction.

## Structural transfer

Three archive roots: count-address Lehmer payload, bounded-state mate DP, and the six-site literal exterior +2 gate. [Gauss's logarithmic paired subset reads](https://github.com/eliottcassidy2000/each-problem/commit/3ee8f85204414f73c9cbb37cf02c54e0bb3866d2) and [Lagrange's local noisy Veronese checks](https://github.com/eliottcassidy2000/math/blob/c14ece24b56cb8db2768c0d11f9216a796bf4d64/research/lagrange-minimal-arity-noisy-observer-veronese-cycle.md) motivate charging the physical observer bank rather than a single huge scalar. The shared intercept is eliminated exactly, not estimated by independent reads. This changes the question of arithmetic encoding efficiency but not the sparsity barrier for all integer targets.

Independent replay: 90 literal tournaments with all binary words of lengths 1–4 ending in zero, K=1,2,3, both Y masks. Endpoint subset DP directly counted each whole tournament and its shorter one-apex prefix; every result equals the affine formula. These small controls deliberately omit the fixed sentinel, which is needed for the full rigidity proof, but not the count identity.
