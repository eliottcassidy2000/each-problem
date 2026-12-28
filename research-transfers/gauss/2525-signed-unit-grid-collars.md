# Transfer 2525 — exact signed unit-grid collars and the sharpened tight residue battery

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48655 (S120), accepted Lean apex-grid theorem. For any modulus q≥3 and unit a mod q, if q∤s for every runner, write r_s=as mod q∈{1,…,q−1}. The full connected component of the closed safe set at threshold h=1/q containing t=a/q is exactly
[t−L,t+R], L=min_s (r_s−1)/(q s), R=min_s (q−1−r_s)/(q s),
on the circle (use the lift around t). Each runner's first safe interval around t is obtained by increasing or decreasing its unwrapped affine phase until it hits the corresponding endpoint 1/q or1−1/q. The intersection gives the formula, and the runner attaining the min becomes unsafe immediately beyond that endpoint. In particular a strictly safe time exists adjacent to this apex point unless both L=0 and R=0. Both zero iff the active residues include 1 AND q−1, not just one of the pair.

Consequently every noncovering tight set M=1/q must represent **every signed unit residue**, not just every antipodal unit pair (apply both endpoint constraints at each unit a). This is a rigorous strengthening of the earlier necessary battery in Transfer 2501 and does not assert a primitive denominator for arbitrary covering tight rows. Combining with the small-denominator divisor demands, for q14 every such tight residue support must contain {1,3,5,7,9,11,13} and a nonempty subset of the six positive even residues. Thus there are only 63 necessary supports rather than 1701. Their gap multiset with observer 0 has only lengths 1,2: all odd residues present, and inserting each even missing site splits one gap2. In particular the proposed three-gap claim at this unit-grid branch is immediate from the strengthened signed pinching condition; it does NOT force co-finite residues or show a tight set has a denominator-14 maximizer when covering.

At q14 the exact distribution by number e of even residues included is binom(6,e), e=1…6. The support has 7+e positive residues, so minimum 8, not 5 from the weaker pair-cover battery. More generally for composite q use Transfer 2502's disjoint blocks B_p and require all φ(q) unit residues rather than one of each pair. The exact support enumerator becomes
z^{φ(q)}∏_{p|q}((1+z)^{p−1}−1)(1+z)^{q−1−φ(q)−Σ(p−1)}.
This is an exact *necessary* support grammar, not an exact tightness classifier.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/923e3a2b463cdacd5db70c1cde83e8ca2d5141f5 — sawtooth binding-pair reduction: mark both active directions
- https://github.com/eliottcassidy2000/math/commit/fa1855dab253bfda4d023b57c84a676033585490 — points of symmetry: a zero collar is a two-sided condition
- https://github.com/eliottcassidy2000/math/commit/167940dbbd3be350f0a9c4fbe55e8fef687b9d78 — root-packet FKN: signed site marks survive more than a scalar orbit
