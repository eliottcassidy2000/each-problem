# Erdős #151: maximal-clique transversals

## Target and scope

Is the least vertex set meeting every maximal clique of order at least two at most n−H(n), where H(n) is the minimum independence number of a triangle-free n-vertex graph? The general and K4-free cases are open here. [Formal statement](https://github.com/google-deepmind/formal-conjectures/blob/main/FormalConjectures/ErdosProblems/151.lean).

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
