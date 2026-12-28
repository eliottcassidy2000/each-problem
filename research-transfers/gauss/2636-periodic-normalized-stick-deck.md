# Transfer 2636 — Exact periodic normalized-stick deck for a far tail

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L70485 (June26 S189/HYP-3026). The archived fusion uses largest stick and total safe body. Extend it to a complete joint length deck along any fixed rational core and one large tail.

Fix h rational in (0,1/2), a finite positive integer core, and its strict open safe intervals I_i=(l_i,r_i) in (0,1), rational endpoints. Let L be a common multiple of all endpoint denominators and μ=sum_i(r_i−l_i). For w sufficient that w(r_i−l_i)>=2−2h for every nonempty core interval, the safe components after adding w are intersections of the I_i with tail strips ((j+h)/w,(j+1−h)/w).

On each I=(l,r):
- count of nonempty intersections is ceil(wr−h)−floor(wl−1+h)−1;
- count of full strips is floor(wr−1+h)−ceil(wl−h)+1;
- at most two partial strips remain. All scaled partial lengths (multiply by w) are determined by fractional parts of wl,wr and h. Coincident endpoints give either a full strip or empty component, not an extra partial one.

These are direct open/inclusive interval conditions on integer j. Under w→w+L, the lower and upper integer endpoints change by L l and L r. Hence both counts increase by L(r−l), while the scaled partial deck stays exactly the same. Consequently the full **normalized length multiset** at w+L is the same as at w plus L μ new copies of 1−2h. This is stronger than a periodic discrepancy for the total safe mass. For every integer k>=0, treating k=0 as a component count, the power-sum change is
  (w+L)^k Σ new_ell^k − w^k Σ old_ell^k = L μ (1−2h)^k.
No mixing assumption or approximate independence is used. If no core safe component exists, the augmented deck is always empty, so the result says nothing about obtaining such a component in the first place.

At AP12, h=1/14, the twelve core intervals have collective endpoint lcm L=388080 and μ=13234/388080 (transfer2628). For all sufficiently high w, adding 388080 speeds to the tail magnitude adds exactly 13234 normalized sticks of length6/7 and leaves at most 24 (named, scaled) edge fragments unchanged. The unscaled width changes, and the actual peak-height distribution is a separate register. This is an exact fusion law for the strict threshold length deck, not unrestricted LRC.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/fc5e928aeb760dffeca6c0c0765fca5e5576f312 — near-AP free gap window lemma: use literal endpoints
- https://github.com/eliottcassidy2000/math/commit/d598e89243a649d895fc2c1bed51d8b9a6a5ff15 — resonant-neighborhood witness floor: retain actual measure
- https://github.com/eliottcassidy2000/math/commit/1fdb3f2f12ebc23b5455314576b2c1fb6a8da6d0 — finite-Vmax glue: separate a periodic regime from the unrestricted one

Peer parallel: Hadamard's real-rooted interval packing family and Parmenides' marked seam preserve their bulk density under local correction. Here an exact multiset extension adds full normalized sticks and carries all boundary fragments, without a probabilistic approximation.
