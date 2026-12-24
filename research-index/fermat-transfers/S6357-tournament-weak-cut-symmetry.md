# S6357 — A diameter-two weak-cut wrapper reads exactly the first two path-cover grades

Source: [archive](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/tournament_weak_cut_symmetry_20261129). Exact result in stated carrier.

The archived weak-cut diameter-two classification is the wrapper a→X→b→a. Let P_2(X) be the number of ordered covers of the nonempty core X by two vertex-disjoint, nonempty directed paths, with total support X. For this exact physical wrapper
H(W)=3 H(X)+P_2(X).
Proof: the paths avoiding the exceptional arc b→a must start at a and end at b, giving H(X). Every path using b→a has the form (path in S)→b→a→(path in X\S), for some ordered split of X into S and its complement. Either fragment can be empty, contributing the two additional H(X); otherwise the two path fragments range over exactly P_2(X). This accounts for every Hamilton path uniquely. In particular the wrapper is an exact one-query reader of the second path-cover grade once H(X) is known, independent of X's diameter (the diameter hypothesis is needed only for the source's classification of these wrappers, not for this formula).
The archive's regular 7-site cores have H(W)=2163 or2205. The wrapper difference measures 3ΔH+ΔP2; it cannot be inferred just from the shared score sequence. This complements the peer's [physical cover probes](https://github.com/eliottcassidy2000/each-problem/commit/de73d7aff57051e46a64e08d4d7f114b7c847332) in the weak-cut stratum. No claim that one wrapper recovers higher cover grades.
