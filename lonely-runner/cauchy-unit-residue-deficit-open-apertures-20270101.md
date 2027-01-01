# The integer grid reads missing residue owners, not the number of changed runners

Actual [mac-mini June 15 S6 handoff](https://github.com/eliottcassidy2000/math/commit/112b3e0faeb0a85191ac64bdc377a67c1086184e) highlights three disjoint binding pairs at the three reflected unit-grid pins of the n=14 AP. They protect different local sides, but a single newly added multiple of 14 in fact kills every unit-grid pin simultaneously. Here is the precise all-order replacement rule.

Let n≥3, V a nonempty bank of positive integers (repeats allowed), R={v mod n:v∈V}, U=(Z/n)*, Z=U\R the unoccupied unit-residue bank, and h=1/n. At time t=j/n write m=n/gcd(j,n) for its reduced denominator.

## Full grid classification

The point j/n is weakly safe iff no v∈V is divisible by m. Indeed every nonzero residue jv mod n is separated from zero by at least 1/n, and zero occurs exactly when m|v. Thus every reduced-denominator m|n has either all φ(m) of its points weakly safe or none. For m<n all weakly safe points are already strictly safe, since the nonzero distance is at least 1/m>1/n. Time zero is never safe.

At a primitive point j/n (m=n), there is weak safety iff 0∉R. Assuming this holds, set r_v=jv mod n as an integer in [1,n−1]. The exact right-hand and left-hand safe apertures at that point are
  A_+(j)=min_v (n−1−r_v)/(nv),
  A_−(j)=min_v (r_v−1)/(nv).
A zero aperture means no strict-safe interval immediately on that side. For a positive aperture, the stated first boundary is exact: before the first speed exits its present [1/n,1-1/n] window, no phase wraps and every constraint is affine. The next instant fails the corresponding departing constraint. Consequently
  A_+(j)>0 iff −j^(-1)∈Z,
  A_−(j)>0 iff j^(-1)∈Z.

Summing these exact indicators gives precisely **2|Z|** open directed half-neighborhoods on the whole primitive grid. If 0∈R there are none, regardless of Z. Among the φ(n) primitive points, the number of strictly safe points themselves is 2 times the number of antipodal unit pairs wholly contained in Z, and the number with at least one positive aperture is 2 times the number of antipodal pairs meeting Z. Counting ± as ordered would double-count; n≥3 ensures no antipodal unit is its own negative.

Every positive aperture is at least 1/(n Vmax), where Vmax=max V. Taking only the first 1/[n max(2,Vmax)] of each open half-neighborhood makes their interiors disjoint, because consecutive integer-grid points are ≥1/n apart. Thus when 0∉R, the full strict-safe Haar measure is at least
  2|Z|/[n max(2,Vmax)].
This is a genuine physical local contribution and makes no claim that all other components are seen from the grid.

## Application to perturbations of {1,...,n−1}

Delete any set D of original speeds and append any integer bank B. The unoccupied unit residues are exactly the deleted unit residues not refilled mod n. One appended multiple of n kills *all* primitive grid points, not merely the binding pair affected by the original deletion. Otherwise every primitive point remains weakly safe, and each missing unit residue opens exactly two directed sides (a reflected pair). In particular when deleting one unit speed a and adding w not congruent to 0 or a mod n, strict safety is automatic, with a named pair of side apertures. For n=14 the three reflected binding pairs are distinct, but nonunit deletions do not open any of them at all. Adding a multiple of n requires the separate off-grid analysis; it cannot be justified through unit pins.

This generalizes the [AP Farey tent distribution](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) viewpoint, and complements [the all-height multiple-of-14 single-drop theorem](https://github.com/eliottcassidy2000/each-problem/commit/08eb96e71a17b0e1e1282405ffd65ba356d61eb6): that theorem treats precisely the branch in which the primitive grid vanishes. No unconditional LRC theorem beyond this restricted witness test is inferred.

## Replay

For every 3≤n≤32, every single deletion a∈[1,n−1], every w∈[n,3n−1], and every j∈[0,n−1], an exact integer replay tested the reduced-denominator criterion, nonprimitive strictness, primitive signed side conditions, and the total directed-side count. 1,220,448 comparisons, zero discrepancies. The proof uses only the monotone affine phase on each literal window, and works for arbitrary numbers of deletions and additions.
