# S228: multi-root SCC valuation bound and root-arc difference hierarchy

Extends the [S228 one-root universal divisibility obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session228_recursive_constructions_20261108/mobile_triangle/GENERAL_DIVISIBILITY.md), not scalar state membership. It also strengthens its [sharp triangle boundary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session228_recursive_constructions_20261108/mobile_triangle/DIVISIBILITY.md) to strongly connected multi-root witnesses.

## General theorem

Let T be any tournament, R a named set of r>=1 vertices. Let B_1,...,B_m be any ordered block decomposition of T−R with all cross-arcs forward (in particular its SCCs). For B_i define Q_i(j) to count ordered j-bin spanning directed path covers, including empty bins. Put

    g_i = gcd(Q_i(1),...,Q_i(r+1)).

For s>=0 define K_s=product g_i divided by the lcm of all subproducts of at most s distinct g_i. Thus v_p(K_s) is the sum of the g_i valuations after deleting the s largest. Then:

1. K_(2r) divides H(T).
2. Reversing ANY collection of arcs inside R preserves H(T) modulo K_(2r−2).
3. For l distinct named internal-root arcs, the lfold mixed reversal difference of H is divisible by K_(2r−2l), for 1<=l<=r−1. If those arcs form a graph which is not a linear forest (degree>2 or an undirected cycle), the mixed difference is identically zero. In particular every mixed derivative of order >=r vanishes.

This is an all-order integer statement about actual Hamilton count, not a normalized Walsh expectation or a generic rank theorem.

## Proof

Remove the roots from a Hamilton path. Write their order as a permutation of R. The remaining vertices lie in r+1 ordered path segments, some empty, before, between and after the roots. A segment's block indices never decrease. Specify which segments are empty, and for each nonempty segment specify the first and last block index. This is a disjoint partition of all Hamilton paths.

Only a segment's endpoint adjacent to a root constrains its local neighborhood; there are at most 2r such endpoints (the globally first and last endpoints do not touch roots). Mark their blocks. For every other block B_i, the indices of segments that may meet B_i are exactly the intervals between their specified first/last block indices, including both endpoints. If a block is itself the first or last block of a nonempty segment, so that a path in that segment is required nonempty there, it must be marked as well, except at a global endpoint facing away from the roots. We avoid introducing two spurious marks as follows.

The first segment, if present, has only a marked terminal block; prescribe its last block and do NOT prescribe its first. Similarly prescribe only the initial block of the last segment. For interior nonempty segments both endpoints are adjacent to roots, so both are specified. For the first segment any preceding block may freely contribute an empty or nonempty path; its specified last block is nonempty. For the last segment apply the dual rule. All first/last block and neighborhood requirements are now on marked blocks. Each unmarked block contributes a completely unrestricted ordered path-cover count Q_i(j), with j the number of eligible segments (j<=r+1). If j=0 for a nonempty block the case is impossible. Local pieces concatenate uniquely in forward block order. Any feasibility constraint on root-root adjacency belongs to the chosen root order and the declared empty segments, independent of the unmarked paths. Hence each term factors into local boundary counts times a factor divisible by every g_i for an unmarked block. There are at most 2r distinct marked blocks. Summing proves (1).

For (2), compare two tournaments differing at internal-root arcs. A changed Hamilton path must use at least one changed edge as consecutive roots, so its intervening segment is empty. At least two potential root-adjacent endpoints are absent. Partition as above; under each chosen root order and emptiness pattern the signed contribution is constant in the local path choices. Therefore each contribution to H(T')−H(T) is divisible by K_(2r−2).

For (3), expand the alternating sum over the 2^l choices of reversing the specified l arcs. For any permutation of all vertices, its local Hamilton indicator is independent of a flip unless the permutation uses that unordered pair consecutively. Hence summation over any unused flip cancels it exactly. If all l are used, the root order has at least l distinct empty internal segments. There are at most 2r−2l endpoint marks, and the signed factor for the prescribed root order is independent of all local choices as above. Summing proves the bound. Consecutive pairs of any permutation form a linear forest when restricted to any subset of edges, giving the asserted zero cases.

No bound is asserted for alterations of root-to-block incidence: those may change marked boundary factors without consuming an empty internal segment.

## Sharp all-root budget for triangle deletion, even strong

For a cyclic triangle, Q(j)=j³+2j is always divisible by 3 and Q(1)=3, so g_i=3 for every r. A singleton g_i=1. For deletion containing t cyclic triangle SCCs and any number of singletons, (1) gives

    v3(H)>=max(t−2r,0).

For arbitrary tournaments this is sharp for every r>=1,t>=0. Use a rooted triangle-pair block P with H=41 (the archived witness, root beats one vertex in each of two ordered triangles), a one-triangle rooted strong block with H=5, and isolated roots as needed. If t<=2r, distribute at most two triangles to each root. If t>2r, use r pair blocks, and append the remaining t−2r triangles in the ordered sum; H is exactly 41^r 3^(t−2r). All delete-to-root blocks remain ordered. To verify H=5 for one triangle, enumerate its Hamilton paths or take one root beating exactly one triangle vertex and losing to the other two.

**Strong sharpness** for r>=2 and t>=2r: order r copies of P, inserting all t−2r extra cyclic triangles between the first two copies. Let a_1,...,a_r be their roots. Reverse just a_1→a_r to a_r→a_1. Every vertex now belongs to a strong graph: all constituent copies of P are strong, the ordered intermediate triangles are strong, all cross arcs forward except the last-to-first root return, which links the whole chain. Deleting R still gives exactly t ordered triangle components. By part (2),

    H_new ≡ 41^r 3^(t−2r) mod 3^(t−2r+2),

so H_new has exactly valuation t−2r. The witness needs no additional vertices beyond 3t+r. The square of 3 in the modulus is essential as a guarantee, not an assertion of tightness of the difference bound.

Exact direct subset DP controls:
- r=2,t=4: baseline 1681, after reversal 7009, difference 5328 divisible by 9.
- r=2,t=5: baseline 5043, after reversal 69195, difference 64152 divisible by 27.

Construction for replay: P has vertex labels 0..6; triangle cycles 0→1→2→0 and 3→4→5→3, first triangle beats second; root 6 beats exactly 0 and 3, loses to 1,2,4,5. The controls use standard exact Hamilton subset recurrence (counts <2^53); all-order assertions follow from the proof.

Consequences for prime target H=q: for *every* marked r-set, at most 2r deletion blocks have g_i divisible by any prime p≠q. For p=q there can be at most 2r+1, and in that maximal case the residual valuation is exactly one. This extends the one-root prime-target obstruction to a deletion deck with a size-dependent saturation budget. It does not prove eventual target realization.

## Three historical lenses and peer link

- [S6 two-recursion exchange](https://github.com/eliottcassidy2000/math/commit/fc4132e05bb9913bfa0ecc5f7ed11d71bb475d56): the staircase's two ways of exposing vertices disagree along named marginal tile sets. Its spectral evidence is finite; here endpoint exclusion is exact, and each imposed consecutive-root pair removes two boundary slots, not two arbitrary vertices.
- [Klein S208 adaptive-split ladder](https://github.com/eliottcassidy2000/math/commit/4dd0bebaa377311ce1f6e7d571c2cc024724ae17): a protected interior and residual mid-band must remain distinguished. This proof similarly isolates unrestricted block interiors from named endpoints; the LRC realization frontier is not closed by the analogy.
- [Klein S404b source-fingerprint audit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2794-from-klein-2026-07-23-klein-s404b-paper-hunt-close.md) distinguishes literal source identity from matching analytic structure. Here equality of scalar residues does not identify the rooted graph; the explicit strong return arc is the physical witness.
- [Fermat's same-board arc gradient](https://github.com/eliottcassidy2000/each-problem/commit/6af340a0cb6d98f538197e45a0dd118580e9272d) retains the named simultaneous board. Our mixed difference has the completely separate integral cancellation rule: unused root arcs cancel, used arcs consume two endpoint slots. Can its divisibility combine with a Walsh support bound to screen higher-order physical inverses?

Future: refine the gcd using the ordered segment-interval intersections rather than the whole range of j, and classify sharpness of the higher differences, especially for nontriangle prime-factor blocks.
