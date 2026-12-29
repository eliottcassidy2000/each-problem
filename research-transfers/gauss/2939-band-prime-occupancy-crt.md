# S2939 — a sharp multi-gap CRT patch budget
Source: https://github.com/eliottcassidy2000/math/commit/64552398b7354d59f74ae6b3ff65ab34b529a5da (S61, HYP-3750).

For a finite bank of odd primes P, let R_p be missing signed nonzero residue pairs required to complete the core, s_p=|R_p|. Require r named added speeds, nonzero modulo every p. Then the exact number of residue tuples modulo Q=product P, separately per speed, which heal all holes is

 product_{p in P} sum_{j=0}^{s_p} (-1)^j binom(s_p,j)(p-1-2j)^r.

Proof: at each p omit j prescribed pairs by inclusion-exclusion; each forbids two choices independently at every labeled position. CRT identifies the product of these local tuple spaces, and every successful tuple admits distinct positive representatives arbitrarily large. Consequently the exact minimal r is max_p s_p, including r=0. Even a separate constraint that each speed be 0 modulo a fixed B coprime to Q costs no slots (CRT); it simply multiplies the period by B. If zero mod p is instead allowed to heal every pair, replace the local factor by p^r-(p-1)^r plus the sum above. Require r>=1 whenever s_p>0 in the all-healing-zero regime.

This strengthens the archived one-k argument: multiple holes cannot be priced by the sum of the local deficits, only their maximum, even when prescribed modulo a disjoint global killer B. A failure of this budget requires shared factors or physical height/clearance, not counting. This is a finite modular bank, not the unrestricted LRC14 bound.

Example: p=17,19,23 with one required pair each and r=2, excluding zero, gives (16^2-14^2)(18^2-16^2)(22^2-20^2)=60*68*84=342720 ordered residues. Exact density over the unit tuples is this divided by (16*18*22)^2. Distinctness of actual speeds creates no additional CRT obstruction.
