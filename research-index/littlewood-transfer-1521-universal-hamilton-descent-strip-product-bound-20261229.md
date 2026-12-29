# Transfer 1521 — sharp multiplicative Hamilton bound for arbitrary backward-tile boards

Source [Oracle May10 S2 ranking sensitivity and RLL applications](https://github.com/eliottcassidy2000/math/commit/2d6ddad7324ae78f7422d5b311dce27bbe40bf18). The two-tile geometric experiment alone does not justify the archive's product proxy in general. The following exact path encoding proves a universal upper bound, and the previous chain theorem identifies equality.

Let T be ANY tournament on ordered vertices 0,...,n−1, with forward orientation except for a set E of reversed arcs a→b, a>b. For a permutation π of the sites, a descent means a consecutive pair (a,b) in π with a>b. Encode π by its set S of descents, together with, for every e=(a,b)∈S and every b<v<a, one bit indicating whether v occurs before that descent (before a) or after it (after b). These are well-defined because a,b are consecutive.

**Theorem (injective descent strip code).** The encoding of permutations is injective.

Proof: suppose different π,ρ have the same encoding and agree up to their first differing position, at which π next has u and ρ next has v. Swap names of the permutations if necessary so u<v. In ρ, start at v and follow until the first subsequent vertex ≤u (there is one, namely u at latest). The incoming step a→b has a>u≥b and is a descent. Its start a occurs at or after v, so a is not in the common prefix. If b=u, the same descent in π forces a immediately before u, impossible since u is its first differing position and a absent from the prefix. Otherwise b<u<a, and u's encoded bit for descent a→b is after in ρ but before in π (a is absent from the common prefix and differs from u). Contradiction. □

## Universal sharp bound

A Hamilton path π has all descents in E. For a fixed subset S⊆E the code has at most ∏_{(a,b)∈S}2^(a−b−1) possibilities. Summing over S proves
**H(T) ≤ ∏_{(a,b)∈E} (1+2^(a−b−1)).**
This holds for arbitrary overlaps, any number of reversed arcs, and even ranges one. It does not assume a Zeckendorf no-neighbor restriction. It also gives a concrete joint upper bound on the number of paths with prescribed descent set and selected interior bits: if h independent code bits are prescribed, divide that subset's capacity by 2^h; unspecified descent sets can be summed separately. The code is injective but not generally surjective.

Moreover equality holds exactly when all reversals have range at least2 and their half-open windows [b,a) are pairwise disjoint (touching endpoints allowed).

- Sufficiency is the [chain fugacity theorem](https://github.com/eliottcassidy2000/each-problem/commit/695ec803a1b5e2da4d308de2b1e15bf23de61f88), including no reversed arcs.
- If E contains a range-one reversal e, then the empty-descent subset has no valid path: the only increasing Hamilton permutation uses that now-reversed adjacent arc. Its capacity was 1, so strictness follows.
- Otherwise suppose two reversed windows overlap in their interiors. Let E₀ consist of that pair alone. By the [sharp two-tile bound](https://github.com/eliottcassidy2000/each-problem/commit/c673f7200dcc8f47cd349deb9b2f740f701a4755), H(T_{E₀}) is strictly below the product. Since each descent subset term is individually bounded by its capacity, some S⊆E₀ has strictly fewer paths than its capacity. Every T_E path with descents exactly S is also valid in T_{E₀}: all its backward steps are retained and any forward step present in T_E stays present after the other reversals are removed. Thus the strict shortfall persists in that same subset S in T_E, proving strictness of the full sum.

This rigorously characterizes when the ranking product proxy is exact. It is not a universal small-error bound: overlap may impose large code exclusion. Injectivity alone would not imply a decoder; the next argument gives one, without making the counting problem polynomial.

## Checks

Literal permutation enumeration for every order 2...8 found no two permutations with identical descent-strip signatures (46,232 permutations total). Direct subset-DP replay for all boards with no range-one reversals through n6 found no upper-bound failure. The exact product-equality criterion also follows analytically from the earlier independent all-overlap and chain proofs.

Three archive lenses: [May10 ranking application](https://github.com/eliottcassidy2000/math/commit/2d6ddad7324ae78f7422d5b311dce27bbe40bf18), [no-revisit versus independent modes](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9), [named cut protection](https://github.com/eliottcassidy2000/math/blob/6b8dcc03a789ad44d3a268d70829347ff956ed87/05-knowledge/hypotheses/HYP-1853-lrc-labelled-cycles-are-tournament-cut-protection.md). Peer [one-return affine path bank](https://github.com/eliottcassidy2000/each-problem/commit/ff3640fa5676b8a10d902a989acbd3c1cbcfd0e3) is the surjective atomic version: the new encoding applies to arbitrarily many returns, with exact capacity loss criterion. No implication for unrestricted Chan–Pak, and no claim that a ternary tie can be inferred from an erroneous reported H alone.

## Polynomial-time decoder for a fully supplied strip code

Given S and all prescribed bits, first reject S if any vertex has two incoming or two outgoing selected descent arcs. Strict decreasing order prevents directed cycles, so the remaining selected arcs form disjoint descending chains; include singleton blocks. Every interior vertex of a descent is in a different chain, since it cannot occur between consecutive selected endpoints in their decreasing run. Each bit therefore gives a precedence relation between two blocks: that vertex's block is before or after the descent's block. Reject a cyclic precedence graph.

Among currently available blocks (all predecessors already emitted), greedily choose the block whose FIRST vertex is numerically smallest. Any valid Hamilton permutation realizing the code must make this choice: if it instead starts next block with v>u while the smaller-start block u is available, follow the valid permutation from v to its first subsequent vertex ≤u. The descending crossing a→b has a>u≥b and belongs to S. It cannot end at u, since u is first in its block. Thus b<u<a and the bit of u at this descent gives an unprocessed predecessor block of u, contradicting availability. Inductively every valid realization follows the greedy topological order. Verify that all cross-block consecutive links are increasing and present in the tournament (and all selected descents present). If any fail, the code has no realization; if they all hold, concatenate the blocks to get its unique realization. Hence full-code membership and decoding take polynomial time by a precedence graph/topological sort, O(n³) straightforwardly. This does not count how many codes pass, and partial-code existence remains a different question.
