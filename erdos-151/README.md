# Erdős #151: maximal-clique transversals

## Target and scope

Is the least vertex set meeting every maximal clique of order at least two at most n−H(n), where H(n) is the minimum independence number of a triangle-free n-vertex graph? The general and K4-free cases are open here. [Formal statement](https://github.com/google-deepmind/formal-conjectures/blob/main/FormalConjectures/ErdosProblems/151.lean).

### Sparse triangle label palettes

[Six- and seven-label selector](https://github.com/eliottcassidy2000/math/blob/ddec42e9cfd9cd22a15270117964132e48f41aa9/research/erdos151-triangle-skeleton-six-seven-color-omitted-profiles.md): a six-label triangle-skeleton coloring with two absent types, or a seven-label coloring with at most sixteen occurring types, proves the safe-set bound. No condition on coloring edges outside triangles.

[Heavy-edge co-occurrence](https://github.com/eliottcassidy2000/math/blob/bc767b14d93f414d1b49ca747e71f4145adb8df2/research/erdos151-unbounded-spine-book-palette-signed-paths.md): #151 holds for unbounded books when the heavy co-occurrence graph is bipartite; the ordinary seam reduces to signed two-occurrence constraints.

## Next proof test

A triangle-free edge selector that hits every maximal clique would suffice in the K4-free case, but a proof that uses only this selector would have to address edge-Ramsey obstructions. Explore clique-avoidance sets directly and modular substitutions.

## Prime-core reduction and planar peeled incidence

[Proof](https://github.com/eliottcassidy2000/math/commit/7a819da79905fe9401fb4e3539d759ef2baf6783). A smallest counterexample has no proper edged module; collapsing false twins leaves a weighted prime core. Separately, planar peeled triangle-edge incidence has a triangle-free selector by four-coloring the variable graph. The general weighted prime core remains open.

## Prime-core reduction and a planar incidence class

[Proof on math/main](https://github.com/eliottcassidy2000/math/commit/7a819da79905fe9401fb4e3539d759ef2baf6789). A proper module with an internal edge splits the clique-avoiding optimization into smaller orders. A minimal counterexample is thus an independent false-twin blow-up of a prime graph. The same note proves a planar peeled-incidence class and gives exact substitution; [the nonplanar degree-two core class](https://github.com/eliottcassidy2000/each-problem/commit/eb31471569f73268ee2955eb19f70b16bf0af) is complementary. The remaining target is the weighted prime core.

## Arbitrarily large free matchings via a clean-twin exchange

[Proof](https://github.com/eliottcassidy2000/math/blob/82edb4202882b8ceecba7793216b69992118aa56/research/erdos151_free_matching_unbounded_budget_clean_twin_exchange_20261214.md): when the free edges form a matching, n≥ceil((d+1)(d+2)/3) suffices for a safe (d+1)-set at d≥3, and (18,6) also holds. Remove a common extender from the set and add its clean exterior sites; the extender remains in the host to keep their cliques nonmaximal. This permits any free matching at (40,9), not necessarily a one-site maximum-neighborhood extension. Unrestricted #151 remains open.

## Fourteen arbitrary free edges at degree nine

[Proof](https://github.com/eliottcassidy2000/math/blob/2ef48f4dad696d71ba458227f3537ab13b96fa30/research/erdos151_fourteen_arbitrary_free_edges_order_forty_20261214.md): for n≥40 and d=9, a safe ten-set exists with up to fourteen free edges, without a matching assumption. Charge exceptional contacts only in the actual nonisolated link. A simple-mate pile and a receiving-center inequality handle large exposures; the last two-isolate case uses an exceptional insertion with at most one contact to the clean class. This is a safe set, not necessarily a full-neighborhood extension.

## Sixty-five total free edges in the no-touch case

[Proof and integer ledger](https://github.com/eliottcassidy2000/math/blob/048303f08e35f476c750deaa2ce518b6ace97285/research/erdos151_no_touch_sixty_five_total_free_edges_forced_outside_charges_20261214.md): at order n≥40 and d=9, if no free edge touches maximum degree, up to 65 global free edges are allowed. A failed swap involving a double-free outsider forces a further free edge among its usable mates outside the original cut. This is a total-edge bound, not a 65-crossing-edge bound; the marked-center case remains separate.

**68-edge no-touch bound.** [Proof](https://github.com/eliottcassidy2000/math/blob/0ebc9cac218553ddb6daa287757b486a2017a07b/research/erdos151_no_touch_sixty_eight_via_mate_graph_four_cycles_20261214.md): forced mate-to-mate edges form a triangle-free graph. A four-cycle after deleting the supports touched by uncharged exterior free edges permits a four-for-five safe swap. The seven-mate cases charge the union of the two clean attachment lists. This supersedes the 65/66 total-edge bounds without changing the no-touch restriction.

## A center can itself be touched

The [shadow-and-wedge ledger](https://github.com/eliottcassidy2000/math/blob/0f94fffa5d58891563c9cf4107938b8e9dcd3360/research/erdos151_touched_center_shadow_wedge_ledger_20261214.md) proves an uncapped restricted safe-set theorem at degree nine with three free neighbors and at most six distinct neighbors of those sites outside the closed center neighborhood, with arbitrary other marks. It also allows one free leaf with at most four touched full-degree nonisolated parents having free contacts outside the shadow. At high degree, for bounded isolate count and the stated shadow bound, any fixed touched fraction below one half is allowed. The [untouched-center codegree proof](https://github.com/eliottcassidy2000/math/commit/5d01f5a31e9bbf3b9b92a0285bfabf9205354980) is a separate refinement. Next test: reincorporate outsiders incident to only one isolated neighbor using a swap of that neighbor, or use an ambient witness to rule out the large-shadow profiles. Unrestricted #151 is still open.

[Selective-shadow criterion](https://github.com/eliottcassidy2000/math/blob/e678e9a89f1e6951f186996566d2c8e3b1e0bcf0/research/erdos151_selective_shadow_cut_20261214.md): at degree nine and order at least 40, a center with three free neighbors works whenever just two of them have combined exterior shadow at most three, regardless of the third or the other marks. A min-cut decides the certificate for at most five free neighbors. This is stronger than a test requiring a small whole shadow, but does not settle unrestricted #151. Next test: use the exact small support ceilings when the cut misses its threshold by one.

[Exact partial-shadow repeat ledger](https://github.com/eliottcassidy2000/math/blob/60c82e312dc59895cb0f3dac92e221eec080c5d7/research/erdos151_partial_shadow_exact_repeat_ledger_20261214.md) sharpens the mark-independent criterion at degree nine and order at least 40: seven free neighbors suffice if any three have combined shadow at most seven, or five suffice if any two have combined shadow at most three. It retains active isolates explicitly and reuses the matching bound for repeated contact pairs. Large chosen shadows and the full inequality remain open.

[Unmarked Gewirtz shell reconstruction](https://github.com/eliottcassidy2000/math/blob/264037559717925ef191b00393a8f25a1c3d8cfc/research/gewirtz_unmarked_shell_intrinsic_reconstruction_20261214.md) recovers first-shell labels intrinsically via a four-vertex motif and maximum induced matchings. It is not a new bound in the degree-nine host problem: for an arbitrary chart one must first justify the named pair-incidence law. A transfer test is to find a smaller surviving chart in which walk counts similarly merge two boundary types that an exchange motif separates.

The exact 17-site support ceiling is 41. The [hand proof of the nearly regular branch](https://github.com/eliottcassidy2000/math/blob/036c728c2b6876d18886f09c2965ce8303e6a788/research/erdos151_seventeen_support_ceiling_hand_proof_20261214.md) uses a Petersen pair chart and two singleton codegree tests, extending the existing finite 42-edge exclusion. It applies to abstract simple support graphs, not arbitrary marked hosts.

### Triangle-free degree-nine star and exact weighted column saturation (2026-12-22)
- [Exact weighted tariffs, every row count](https://github.com/eliottcassidy2000/math/commit/4def38c4284a2e169c9217a4fe4198144eb50521); [independent exact kink and audit through 2001](https://github.com/eliottcassidy2000/math/commit/dc908a4bfc76ad4b5a79048ac261560dc1c169a9).
- [Even-row equality forces the full Johnson orbit](https://github.com/eliottcassidy2000/math/commit/a93c430134b36f42b21a1c5112a55b0635ab40ba), including quantitative variance gap.
- [Independent-neighborhood insertion](https://github.com/eliottcassidy2000/math/commit/b99455abd62137cae9e1d2cc77129c4007affc3c) proves maximum extra legal reversal cost 10 for at most nine events on any triangle-free base, not merely bipartite. [Atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/graph-theory/ferrers-star-precedence-tariff-and-independent-insertion.md). Global selector question open.

**Ten-event equality.** The sharp excess is 14, uniquely realized by K4,6 with the six 2-of-4 column masks each once (up to relabeling). Nonbipartite triangle-free ten-vertex graphs have at most 21 edges by shortest odd cycle + Mantel; the 5x5 board is below 7 FAS by exact census; Johnson saturation handles all 4x6 extremizers. [Proof](https://github.com/eliottcassidy2000/math/commit/d19a97b8999fbb42e78925270e5b0726f84d8ab8).

**Eleven-event plateau.** Exact maximum excess stays 14. [Independent integer host-first replay](https://github.com/eliottcassidy2000/math/commit/88c0c69c16bfd02b4bf9bb7d77cbe70cc562ab30) covers 185,350 dense labeled nonbipartite host charts, maximum insertion upper bound 47/6; independent full 5x6 multiset census has tariff 7. [Euler's complementary sorted-mask replay](https://github.com/eliottcassidy2000/math/commit/a74d848c003f6ab9848c106fe81225ec9f5dcd30). No orientation enumeration for nonbipartite hosts.

**Twelve-event jump.** Exact excess 20. [Mean-gated exact 6×6 replay](https://github.com/eliottcassidy2000/math/commit/0eb7f27dab93d38a9164e86c7c4513521ee6d9eb) excludes cost 11 across 1,452,220 viable multisets; three complementary 3+3 masks with shared vertex produce a geometric cost-10 witness. Nonbipartite upper bound follows shortest odd cycle + Mantel + independent insertion.

**Thirteen and fourteen events.** Euler's [13-event exact excess 22](https://github.com/eliottcassidy2000/math/commit/b5d1a6917763de7200a9799fd093c6b192d89287) is followed by [14-event exact excess 28 and endpoint regularity theorem](https://github.com/eliottcassidy2000/math/commit/975a9b2e04182e87c7a75276e38201bd1326d0d2). For balanced columns the first/last-conditioned costs differ by delta_m(r_j−r_i), with delta_(2n)=2−1/n and delta_(2n+1)=2n/(n+1). A near-sharp bank with all orders >=T, mean A and A−T<delta_m/m must have uniform row sums. This reduces 6x8 and 7x7 to only 976 and 3152 regular banks after a fixed column. Four complementary triple pairs realize sharp excess 28.

**Fifteen-event jump.** Exact excess 32. [Pair-conditioned minority gate](https://github.com/eliottcassidy2000/math/commit/159f08502666ea9c2b5d904972380d2f6f9ceb4a) strengthens endpoint degree contrast by two-row overlap inequalities, reducing 7x8 potential cost-17 banks to three explicit profiles and 511,178 exact replays. 6x9 fails endpoint divisibility and only 6,420 dense nonbipartite charts require replay. [Euler's unbalanced endpoint extension](https://github.com/eliottcassidy2000/math/commit/a03e1addbaacbeb677ebf5e579338481eeb0bd53) carries different delta weights per column.

**Sixteen-event structural classification.** [Euler's sharp excess 40](https://github.com/eliottcassidy2000/math/commit/8c0bba91f00dd0baa364dadba7c92bb6ef6ea067) has [five Gram cycle orbits](https://github.com/eliottcassidy2000/math/commit/7d45c628d31ef418bddbcb22a38fe2dbd8e05e09): for B=2A−J, BBᵀ=4L(H), BᵀB=4L(K), where overlap deficits define regular multigraphs with even components. Eight-by-eight pair-capped banks have two equal even-cycle partitions, one orbit each. The 12x8 rectangle forces six doubled edges opposite two K4 components, an exact degree-two to degree-three transition.

**All-size Gram boundary and defect.** [Euler's exact rectangle boundary](https://github.com/eliottcassidy2000/math/commit/7df0661d931e9fc8285d13bd77f4b2a7f3c35c43) gives s≤2r−1 and Hadamard deletion equality for 4s×4r balanced pair-capped boards. [Exact defect ledger and antipodal completion](https://github.com/eliottcassidy2000/math/commit/e1d9fc0ffe782ec53d2bd1449395af86f19ded5f) gives D_R+D_C=4rs(2r−s−1). When D_R=0 and s=2r−t, t|r and column components are 2t block-constant complete graphs of multiplicity t; the missing signed register completes iff H(2t) exists.

**Tetrahedral support transport.** [Signed ternary q=4 dictionary](https://github.com/eliottcassidy2000/math/commit/04a0400c48b21ea45a1bda3f50d6fee5083d7f42) and [Euler's forced 3→5 gap](https://github.com/eliottcassidy2000/math/commit/3d99c60d7d6f3d9e42f8fc03a145c6e83602c488) classify actual constrained Gram support mechanisms, distinct from unrestricted repair.
