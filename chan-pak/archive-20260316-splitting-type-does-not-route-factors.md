# Eisenstein splitting does not route tournament orbit factors

[Archive source](https://github.com/eliottcassidy2000/math/commit/99d6b122dbcee9b97c70c65b4a8a1f68fd1274be).

The arithmetic trichotomy is exact: p=3 ramifies, p≡2 mod 3 is inert, p≡1 mod 3 splits. It does not decide whether a factor belongs to the tournament automorphism order or to the number of Hamilton-path orbits.

A split factor can occur in the automorphism group: the Paley-seven board has the order-seven translation subgroup. An inert factor can occur solely in the orbit count: use the transitive order on 1,2,3,4 with just 1→4 reversed. Its five paths are (1,2,3,4), (2,3,4,1), (3,4,1,2), (4,1,2,3), (2,4,1,3). They exhaust the paths: those not using 4→1 must be increasing; those using it choose which of {2,3} sit before that descent, and both pieces are then increasing. Scores are (2,2,1,1), so any automorphism preserves the two score pairs. Within each pair the directed edge prevents a swap, so the automorphism group is trivial. Thus orbit count is 5, an inert prime.

The CRT phase distinctions track independent residues, not the number of absent exact Hamilton values. In particular the previous archive’s explicit counts 91,105,77 cover all three odd multiples-of-seven phases.
