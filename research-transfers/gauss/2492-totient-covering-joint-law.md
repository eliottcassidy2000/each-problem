# Transfer 2492 — totient-weighted covering has exact correlations, not independent denominators

Source https://github.com/eliottcassidy2000/math/commit/f5d90f542ff92d78219f5fd23d8503fa7fb64d37 (mac-mini S44 checkpoint), substantive close https://github.com/eliottcassidy2000/math/commit/487e05468287cdfbb0ab8d55e7e6d0944b10d866 . At threshold 1/Q every unit phase of reduced denominator b≤Q is killed by speed s iff b|s. This is literal, but the total covered Farey weight is not a product of independent denominator tests.

Let L=lcm(1,...,Q) and sample r independent uniform residues mod L. Let K=Σ_{b≤Q} φ(b)Y_b, where Y_b=1 iff some sampled speed is divisible by b. This includes b=1 (the origin on the circle) once. Put p_b=(1−1/b)^r. Then
  E K=Σ φ(b)(1−p_b),
  Var K=Σ_{b,c≤Q} φ(b)φ(c)[(1−1/b−1/c+1/lcm(b,c))^r−p_b p_c].
Both follow by inclusion-exclusion on the two missing divisibility events. Covariance is nonnegative because 1/lcm(b,c)≥1/(bc), and is zero for coprime b,c; for b,c≥2 with gcd>1 it is strictly positive. Moreover all Y_b are associated: the truncated prime valuations of each independent residue are independent over different primes, divisibility indicators increase with each valuation, and Y_b is coordinatewise increasing. Apply the elementary independent-coordinate association inequality (one coordinate follows by comparing two iid copies, then induction via conditional expectations). Thus probability all required denominators covered is at least the product of their individual cover probabilities, not an independent product identity.

Only the divisibility-maximal demands D={floor(Q/2)+1,...,Q} matter, since each smaller b divides a maximal element. With Q=14, D=(8,9,10,11,12,13,14). Exact coverage probability is
  Σ_{J⊆D} (−1)^|J| (1−u_J)^r,
  u_J=Σ_{∅≠T⊆J}(−1)^(|T|+1)/lcm(T).
On a complete residue period this is exact, including zero residues; no distinctness or primitive conditioning. At Q=14,r=13, this gives ≈.112032783418, vs the independent lower product ≈.092654405727; E K≈48.991116578, Var K≈97.122804673. Replay using integer u_J numerator on L=360360 and sum signed (L−Lu_J)^13 divided by L^13, 128 outer masks. This is the pure divisibility-demand filtration, sharing structure with the stronger unit-aware branch in Weil's https://github.com/eliottcassidy2000/each-problem/commit/9551e6952280ec638a8fc9ec1f7906c68673d60f , not its replacement. Bounded boxes have the separate CRT sampling defect; exact membership of this family does not imply a witness beyond denominator Q.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/565c62a8be0b6d75d336e312d444700277ef825a — cluster gcd ladder: shared divisibility adds a real constraint
- https://github.com/eliottcassidy2000/math/commit/004bc6efb6e9704e957d0d7092effd2b3a63f506 — Hodge moment holes: joint moment regions differ from product regions
- https://github.com/eliottcassidy2000/math/commit/67d53a3048f694df480a2b240c837758b62a944e — private q obligations: one denominator may be unique to a parked runner
