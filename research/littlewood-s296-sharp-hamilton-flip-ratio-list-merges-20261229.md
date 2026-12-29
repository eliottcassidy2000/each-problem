# S296: sharp one-flip Hamilton-height distortion and a marked matching extension

Source: [March 24 S296, gaps and H-smoothness](https://github.com/eliottcassidy2000/math/commit/4f9565eb15da11ee770e594dedf9d17cdf868f05). A gap-average observation at n=6 does not imply worst-case smoothness: even a single free chart flip can multiply H exponentially. Here is the sharp all-order inequality, including the equality classification.

Let T′ be obtained from an n-vertex tournament T by replacing u→v with v→u, and let H count directed Hamilton paths. For n≥3,
`(1+2^(n−2))^−1 ≤ H(T′)/H(T) ≤ 1+2^(n−2).`
Equality at the upper end holds exactly when T is transitive and the flipped arc runs from its source to its sink; lower equality is the reverse situation. This gives the same sharp constant for a literal nonadjacent tile flip, ordinary class edges, or converse-merged class edges.

## Two-list merging lemma

Two disjoint directed paths in a tournament can be interleaved into one directed path preserving both original lists. At each step compare their two first unconsumed vertices and emit the one beating the other, until only one list remains and then append it. The emitted head beats both possible next heads: the other list's current head by the comparison, and its own successor by the directed-path property. Thus every consecutive emitted pair is an arc in the required direction. Given the two named vertex sets, the output determines both input lists by restriction, so this is an injection for every fixed partition. The same conclusion for finitely many lists follows by repeated two-list merges.

## The bound and equality

A Hamilton path of T′ is either common to T or uses the new edge v→u. A path using that edge splits into two directed lists P ending at v and Q beginning at u, both valid in T. There are 2^(n−2) ways to assign the remaining vertices to P or Q. For each assignment the merging lemma injects such pairs into the H(T) Hamilton paths of T. Add at most H(T) common paths to obtain the upper bound; interchange T,T′ for the lower.

If upper equality holds, all the old paths must be common and the fixed-partition injections must all be surjective. Consequently for **every** old Hamilton path and **every** partition with v on the P side and u on Q side, the restrictions are directed lists with v last and u first, respectively. Taking P={a,v} forces a→v for every middle vertex a, and taking Q={u,a} forces u→a. So u is the source and v the sink. In an old Hamilton path, every pair of middle vertices can be put on the same side, and their order must respect the arc because the restriction to just that pair plus the forced endpoint is directed. Thus the middle tournament has an increasing total order of all its arcs. The entire T is transitive. Conversely, its sole Hamilton path avoids the extreme arc for n≥3, and every subset split of the middle contributes one additional path after the reversal. This yields exactly 1+2^(n−2). For n=2 both H are one.

## Matching-marked generalization

Let T′ reverse all k arcs of a named matching in T. Each T′ Hamilton path uses some r≤k of the reversed arcs. Specify the r-element subset and its order along the path; cut at the r reversed arcs. We obtain r+1 directed lists in T. The endpoints of the used reversed arcs dictate which list contains each of their 2r vertices and whether it is an initial or terminal endpoint. Each of the n−2r other vertices has r+1 choices of list. The many-list merge above is injective for every such assignment, because the output's named restrictions recover all the lists and their concatenation with the r flipped arcs. In particular
`H(T′)/H(T) ≤ Σ_{r=0}^k binom(k,r) r! (r+1)^(n−2r).`
The reciprocal lower bound follows symmetrically. This is an upper bound, not a claim of sharpness for k≥2; unlike repeating the one-flip bound, it prices the common list structure and named endpoints. For k=2 it gives 1+2·2^(n−2)+2·3^(n−4); for k=1 it is the sharp theorem. Overlapping marks need separate incidence accounting.

## Scope and replay

The sharp ratio gives a log-height Lipschitz bound log(1+2^(n−2)) per class edge, and the example shows why a mean gap-height comparison cannot imply a uniform small-change assertion. In the pinned chart, reverse only the arc between its first and last vertices of the all-increasing tournament. The H ratio is exactly 5,9,17,33,… for n=4,5,6,7. This is different from reversing every free arc: the latter has a [tribonacci marking/repair theorem](https://github.com/eliottcassidy2000/each-problem/commit/61539b048bdf7ed2fb7353dd0cf4257708129f98). The [matching-marked flip stabilizer](https://github.com/eliottcassidy2000/each-problem/commit/cca87d6d3c06603b0ebd5adddd3611815e74fb00) and the [pinned chart CLT](https://github.com/eliottcassidy2000/each-problem/commit/616b3b60063b701faec506fcaaeef6e830f69609) are relevant contrasts: symmetry and average fluctuation are separate from worst-case ratio.

Exact enumeration through n=6 over pinned-chart masks and all permutations gives maxima 5,9,17 at n=4,5,6, all at the extreme transitive flip. Proof covers unpinned arcs too. This is not a classification of all nonadjacent class distances, nor an unrestricted Hamilton maximum or Chan–Pak proof.

Independent proof review confirmed the one-flip inequality and complete equality classification.
