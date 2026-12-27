# Transfer 2149 — exact two-apex aperture via connected danger components

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55678 (S678b apex opening modes). Fix two positive integer apex speeds a<=b and threshold δ in (0,1/4). On the real line use closed danger intervals where ||a t||<=δ and ||b t||<=δ, so the complement is strictly safe. Slow intervals I_j=[(j−δ)/a,(j+δ)/a] have gaps (1−2δ)/a. Every fast interval has length 2δ/b < (1−2δ)/a; different fast intervals are disjoint. Thus no connected component of the UNION can contain two slow intervals: any connection would require a single fast interval bridging an entire slow gap, since there are no other slow intervals or connected chains of fast intervals inside that gap.

A component with no slow interval is an isolated fast interval of length 2δ/b. A component containing I_j consists of it and exactly the fast intervals meeting it. In particular at most one fast interval protrudes on each end. Its length is at most

2δ/a+4δ/b.

The exact length is 2δ/a+e_left+e_right, with e_left=(z−k+δ)/b if z=b(j−δ)/a is within δ of an integer k, and zero otherwise; e_right=(k+δ−z')/b if z'=b(j+δ)/a is within δ of k, and zero otherwise. These are literal endpoint extensions, including contacts at equality. The left and right k are independently chosen nearest integers, unique for δ<1/4. The resulting lengths repeat for j modulo a/gcd(a,b), because both endpoint phases do. Thus a finite bank of exactly a/gcd(a,b) endpoint pairs computes the longest slow-containing component; isolated fast lengths are automatically no larger because a<=b.

Consequently any open interval safe for the base runners with length >2δ/a+4δ/b must contain an open interval strictly safe for both apex runners as well. More precisely it suffices to exceed the exact longest danger component from the preceding bank. For δ=1/14 the uniform aperture is 1/(7a)+2/(7b), independent of the full shared CRT period 1/gcd(a,b). This reduces the two-apex opening question to actual phase geometry, not a scalar mean or independent interval assumption. At equality the exact endpoint test matters; for three or more apex runners a chain of alternating intervals can bridge a slow gap, and this proof does not extend directly.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/aaa5157574284d59f14437b152ae50434b2ba36e — opus-2026-06-03-S590: THM-401 -- pair-sum sieve modulus IS 2n-1 (Farey + shells + odd-square); multi-sieve = additive face rigorous; sidesteps resonance energy (HYP-2132)
- https://github.com/eliottcassidy2000/math/commit/8ada0357b6ebab5df6f4f41372088e3daf7aa1ee — kind-pasteur-2026-03-10-S51: full research synthesis — applications and innovations
- https://github.com/eliottcassidy2000/math/commit/90f080ae80db5388f3bf62e35af58d4e93108bbe — klein-2026-07-08-S183: uniform Var(W)<=c*R2 target DOUBLY DEAD (mac-mini truncation fails + klein c non-uniform); reframe to per-shape Var<=2.02*E[W]^2 localized to high R2 (far-po
