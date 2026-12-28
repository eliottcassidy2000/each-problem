# Transfer 2469 — an exact simultaneous apex/floor/phase collision

Source https://github.com/eliottcassidy2000/math/commit/5461dff3a1f67fc54304023086a03a9300f88465 (kps 2026-06-22 S42). The finite floor-odd discriminator is not a complete metric read. The following keeps even the *entire named* winding movie at identical times, rather than merely its distribution.

For any n≥2 and integer a≥n, take V_a={a,a+1,...,a+n−1}. Its exact clearance is a/(2a+n−1). At t=1/(2a+n−1) each phase is in [a/(2a+n−1),1−a/(2a+n−1)]. For a strict improvement all n phases must lie in a shorter interval centered at 1/2 of length L<(n−1)/(2a+n−1)<1/2. Reflect the time so 0≤t≤1/2. The differences of consecutive phases lie in [−L,L] and are congruent to t; because L<1/2, each must equal t (the representative t−1≤−1/2 is excluded). Hence (n−1)t≤L, so t<1/(2a+n−1) and at< a/(2a+n−1)<1/2. This contradicts strict improvement at the first speed. Thus the bound is exact. All these sets are primitive.

For a≡1 mod n+1 the apex residue registers modulo n+1 are identical. Every positive ratio of bigger to smaller speed lies in [1,2), so the large-to-small floor quotient is always 1 (the reverse quotient is 0), making the entire floor-odd board transitive, identical with names. All winding boards at each time are identical since differences equal i−j. But M is strictly increasing in a. At n=13 use a=15 and a=29; all modular residues agree mod14, all phase boards and floor-odd scores/cycles/H agree, and M=5/14 vs 29/70. There are infinitely many such primitive collisions; M approaches 1/2. The continued-fraction fingerprint was not specified as a complete named ratio register, so no assertion is made about it.

Positive repair: one absolute marked speed plus the exact adjacent differences recovers the full set. In the consecutive block case the single mark a already gives the metric. More generally one should not count additional unanchored phase samples as magnitude information: even infinite sampling cannot break this collision. This is a non-identifiability theorem for the specified registers, not a tight-vs-loose collision for floor-odd fingerprints.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/ec31a6642befa36c7f1458abe49d578e70e27292 — observer-source gate audit: the observer and physical source must remain distinct
- https://github.com/eliottcassidy2000/math/commit/10283104d3d0037b06da6d1bd8928faa9206f74d — invariant zoo: joint invariants need not restore information lost by a common quotient
- https://github.com/eliottcassidy2000/math/commit/bc2cc1a6a69b67925d485b56ee56b22f87215361 — endpoint insertion matrix: a named port is qualitatively different from a scalar path count
