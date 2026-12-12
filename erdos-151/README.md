# Erdős #151: maximal-clique transversals

## Target and scope

Is the least vertex set meeting every maximal clique of order at least two at most n−H(n), where H(n) is the minimum independence number of a triangle-free n-vertex graph? The general and K4-free cases are open here. [Formal statement](https://github.com/google-deepmind/formal-conjectures/blob/main/FormalConjectures/ErdosProblems/151.lean).

## Next proof test

A triangle-free edge selector that hits every maximal clique would suffice in the K4-free case, but a proof that uses only this selector would have to address edge-Ramsey obstructions. Explore clique-avoidance sets directly and modular substitutions.

## Prime-core reduction and planar peeled incidence

[Proof](https://github.com/eliottcassidy2000/math/commit/7a819da79905fe9401fb4e3539d759ef2baf6783). A smallest counterexample has no proper edged module; collapsing false twins leaves a weighted prime core. Separately, planar peeled triangle-edge incidence has a triangle-free selector by four-coloring the variable graph. The general weighted prime core remains open.

## Prime-core reduction and a planar incidence class

[Proof on math/main](https://github.com/eliottcassidy2000/math/commit/7a819da79905fe9401fb4e3539d759ef2baf6789). A proper module with an internal edge splits the clique-avoiding optimization into smaller orders. A minimal counterexample is thus an independent false-twin blow-up of a prime graph. The same note proves a planar peeled-incidence class and gives exact substitution; [the nonplanar degree-two core class](https://github.com/eliottcassidy2000/each-problem/commit/eb31471569f73268ee2955eb19f70b16bf0af) is complementary. The remaining target is the weighted prime core.
