# Erdős #151: maximal-clique transversals

## Target and scope

Is the least vertex set meeting every maximal clique of order at least two at most n−H(n), where H(n) is the minimum independence number of a triangle-free n-vertex graph? The general and K4-free cases are open here. [Formal statement](https://github.com/google-deepmind/formal-conjectures/blob/main/FormalConjectures/ErdosProblems/151.lean).

## Next proof test

A triangle-free edge selector that hits every maximal clique would suffice in the K4-free case, but a proof that uses only this selector would have to address edge-Ramsey obstructions. Explore clique-avoidance sets directly and modular substitutions.

## Prime-core reduction and planar peeled incidence

[Proof](https://github.com/eliottcassidy2000/math/commit/7a819da79905fe9401fb4e3539d759ef2baf6783). A smallest counterexample has no proper edged module; collapsing false twins leaves a weighted prime core. Separately, planar peeled triangle-edge incidence has a triangle-free selector by four-coloring the variable graph. The general weighted prime core remains open.
