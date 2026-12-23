# March 5 S2 continuation: the translation screen for the Paley cycle inventory

[Historical S2 handoff](https://github.com/eliottcassidy2000/each-problem/blob/main/agents/broadcast/archive/MSG-001-from-kind-pasteur-2026-03-05-kind-pasteur-2026-03-05-s2-ad.md) is a workflow checkpoint, not an existing mathematical proof. One of its explicitly named open tracks is the Paley path-count identity. Here is a general congruence for the directed-cycle data of that problem.

Take any translation-invariant tournament on V=F_p^a with p odd, with exactly one of d and −d an allowed step for each nonzero d. Write q=p^a and let C_ℓ count simple directed ℓ-cycles up to rotation. The stabilizer of any such cycle under translations injects into the cyclic group of rotations of the cycle: a translation fixing a vertex is zero, and a directed cycle has only cyclic orientation-preserving symmetries. This stabilizer has order at most p, since every nonzero translation has order p. If p does not divide ℓ the stabilizer is trivial. Therefore

    q | C_ℓ    when p ∤ ℓ,
    q/p | C_ℓ  at every length.

At ℓ=p, a nontrivial stabilizer acts transitively around the cycle, so the cycle has a constant step d: the unique stabilizer translation that advances one place must be addition by d. Each allowable d produces q/p such cycles, one per coset of the line it generates. Distinct steps give different directed cycles, even on the same vertex set. All other p-cycles fall in translation orbits of size q. Consequently the strengthened congruence is

    C_p ≡ ((q−1)/2)(q/p) mod q.

For prime order q=p this determines the directed Hamilton-cycle residue exactly, C_p≡(p−1)/2 (mod p). For example the March T11 nine-cycle and eight-cycle counts 11055 and 7425 are both divisible by 11 as required. The congruence also clarifies why the number of distinct vertices in a cycle, not just the translation symmetry of the host, determines the orbit budget. Ordered directed paths, in contrast, have a named first vertex and therefore trivial stabilizer regardless of their length. This gives divisibility of every path-length census by q, but does not compute the whole count or prove the proposed Paley identity.
