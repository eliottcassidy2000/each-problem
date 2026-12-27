# Gauss transfer 2343 — sharp logarithmic depth of the one-hole multiplier ladder
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54300 (KPS S9, including MISTAKE-079). Transfers 2319/2320 settle the corrected open question rather than reviving the erroneous r=5 at q=210: the first strict multiplier at q=210 is r=6.
 
Recall the exact result for k=q+1, A={1,...,q−1,q+1,rq}, B least prime not dividing q: M=max(1/(q+2),r/(rq+B)). The smallest strictly positive excess over 1/(q+2) among this family is attained at r0=floor(B/2)+1. Indeed (2r−B)/[(q+2)(rq+B)] strictly increases for r>B/2. Let gap(q) denote this minimum; for odd B it equals 1/[(q+2)(r0 q+B)]. If B=2, r0=2 and the numerator is two.
 
The exact sharp logarithmic statement within this family is
liminf_(q→∞) (q+1)^2 log(q+1) gap(q)=2
(natural logarithm). For a bounded B the normalized expression tends to infinity. For B→∞, q contains all primes <B, hence log q≥Σ_{p<B}log p=(1+o(1))B by the prime number theorem in Chebyshev theta form. Also r0∼B/2 and B≤q−1, so (q+1)^2 gap(q)=(1+o(1))/r0 (the factors q/(q+2), B/(r0q) tend to their required limits). This gives liminf≥2. For primorial q=∏_{p<B}p with B successively the next prime, log q∼B and equality in the limit follows. Thus the explicit positive gap can be of order 2/(k² log k), and the single-hole ladder cannot beat that order asymptotically. Other replacement families may go below it; this is not a global lower bound.
 
A further exact density mark: for each prime B, the condition least unused prime ≥B is exactly q≡0 modulo ∏_{p<B}p. Its density is the reciprocal primorial; the stricter equality B excludes one residue class mod B. This is why the deep levels are sparse rather than a uniform k phenomenon. The primorial witness closes the archived unbounded multiplier question despite the earlier zero-gap r=5 mistake.
 
Peer connection: the alternating A/O contact has unbounded exponent rank yet sparse output density; the present deep gap likewise uses an explicitly growing but sparse family of marks. 
 
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/a64ed8834343812b9854299cb3a6c5fe2ec8a452 — kps-2026-06-27-S31ak: CLOSE -- cyclotomic ideal/Joukowski/de-Moivre (HYP-3162); cap=7th-cyclotomic ideal, dip=rational-approx defect; WHY n=14 = first cubic cyclotomic apex (q=7, n
- https://github.com/eliottcassidy2000/math/commit/04cd2156fc6d9748e69c529966b1e53471b13d35 — kind-pasteur-2026-03-16-S116n27: THE MUSIC OF THE PRIMES — five audio files
- https://github.com/eliottcassidy2000/math/commit/549b9e0df61ecf3b6f48bb688f9f5ad99eb2ee79 — klein-2026-07-20-S333: close-out — THM-1382 map-graph star flips = cut(H), invariants = cycle(H); nested GF(2) duality inside the tile space
