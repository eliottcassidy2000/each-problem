# S305: full-response neutral SCC shuffles create ready six-slots

2026-12-30. Source: [S305 selective shared-apex fusion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session305_collatz_core_changes_20261113/APEX_FUSION.md), extending the neutral factor-three transport. Related [S302 257/279 upgrades](https://github.com/eliottcassidy2000/each-problem/commit/0442614f2167e8c5cd84d7076c2685fd31ea388d) and [S303 nested matching guard](https://github.com/eliottcassidy2000/each-problem/commit/034342ba807969ef76e900eb5f8096318382f1b4). This is a genuine same-count, same-order reorganization in a *strong* tournament that creates a ready six-slot from fragments. It does not add unlimited resources.

## Full response, not just the q clock
For a tournament C let G_C(r) count r named possibly empty paths covering its vertices disjointly, each nonempty path ordered, each slot given its own name. If C is the ordinal sum of nonempty blocks C_1,...,C_t, then
```
G_C(r)=prod_j G_(C_j)(r).
```
A path can only move forward among different blocks, so restrict every named slot to each block and concatenate the pieces in ordinal order. This is a literal bijection. Inclusion-exclusion on the empty slots gives
```
F_k(C)=sum_(r=0)^k (-1)^(k-r) binom(k,r) G_C(r)
```
for the ordered nonempty k-cover count. Hence **every** F_k, for arbitrarily many visits, is unchanged by any permutation of the strong components. This strengthens the particular shared-apex normalized response: in *every* exterior uniform-module context, with no two-run restriction, replace C by any ordinal reordering of its SCCs and the Hamilton count is unchanged. The skeleton formula is linear in all F_k. The operation preserves the number and internal arcs of each SCC, though it can change cross-component arcs. If the containing tournament is strong and the uniform module is proper, all such replacements remain strong because its contracted exterior is strong and nontrivial.

## Exact readiness created by neutral shuffling
Suppose C has s singleton SCCs and b nontrivial SCCs. Reorder its SCCs arbitrarily, so the lengths L_0,...,L_b of the intervening singleton runs can be any weak composition of s. All singleton runs are transitive uniform modules. A chosen interval of six consecutive vertices in such a run is a TT6 uniform module. Within C its crossing matching number is zero: earlier SCCs are in-neighbors of the contracted interval and later SCCs are out-neighbors, with no return arcs. This statement holds also for earlier/later singleton vertices.

If C is itself a proper uniform module of T with exterior matching number ν<=1, the nested matching law makes every such six-slot eligible in T. If ν>1, none is eligible even after reordering. For ν=1 there are no additional six-slots inside the nontrivial SCCs, because every proper internal submodule of a strongly connected SCC has crossing matching number >=1, and the exterior charge adds. When ν=0, existing eligible slots internal to an SCC add a fixed budget, independent of SCC permutation.

For the singleton contribution the exact capacity of disjoint six-slots is
```
Q_6=sum_i floor(L_i/6).
```
Its possible values over all neutral shuffles are exactly the consecutive integers
```
max(0, ceil((s−5(b+1))/6)) <= Q_6 <= floor(s/6).
```
Indeed s=6Q_6+Σremainder(L_i,6), with b+1 remainders from 0 to5. Conversely for any integer in the range distribute the remainder s−6Q_6 in that capacity and distribute Q_6 full sixes in any gaps. The same argument applies to intervals of size k>=2 using k−1 in the residual bank. In particular all singleton vertices can be placed in one maximal run and one can realize simultaneous disjoint a six-slots and c pair-slots iff 6a+2c<=s. In the merged run the number of marked interval choices is
```
binom(s−5a−c,a+c) binom(a+c,a).
```
The first factor chooses the compressed start positions in the run, the second the length pattern; empty choices count one. This does not count unlabelled isomorphism classes or rewrite histories.

## Explicit strong neutral preparation
Let C=TT3 → C3 → TT3 and C'=TT6 → C3. Both have nine vertices, H=3, and identical full path-cover responses. In the strong three-cycle blow-up C3[C,1,1] use one external singleton as shared apex and the other opposite singleton as spine end; thus the external crossing matching number of C is 1. The total H is 3(1+4·2^6)=771 in both boards (G_C(2)/H_C=256, the two-block normalized H=1+256). The first has zero singleton six-slot capacity; the second has one. Both are actual strong tournaments on eleven named vertices. The latter accepts the exact 257 upgrade of its TT6, giving a strong fifteen-vertex tournament with H=771·257=198147. All three exact values were independently checked by subset DP on the literal rows. The neutral operation itself adds no vertices, and the factor upgrade adds four.

This answers the narrow renewed-slot question from S303: one can create an eligible six-slot without consuming a factor or changing total order/H, by coalescing already-existing separated singletons. It does *not* replenish the total singleton supply after upgrading a six-slot, and so cannot generate an infinite exact ladder from a fixed bounded supply. The essential distinction is fragmentation cost versus genuine finite-resource renewal.

For comparison the archived same-q=8 bank has blocks with counts 1,3,13,15; changing H3 to H15 gives a marked exact factor5. At q64 the ordinal product of two q8 H3 blocks has H9 and can be replaced by C(100111000) of H279, giving marked exact factor31 (in two-run contexts), but requiring the original H9 slot. These arithmetic switches stand separately from full-response-neutral SCC shuffling; no arbitrary target realization is inferred.
