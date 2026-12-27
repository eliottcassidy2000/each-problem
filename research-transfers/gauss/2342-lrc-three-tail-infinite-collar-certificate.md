# Gauss transfer 2342 — entire three-replacement AP tail is above the collar threshold
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53982 (KPS S16). This extends THM-543/544 (transfers 2327/2328) to the entire infinite three-tail AP family. Earlier S38 scanned 1,076,482 three-tail rows through height 35, not heights without bound.
 
Theorem: for every H⊆[1,13] with |H|=4, and 14≤r<s<t, safe mass of ([1,13]\H)∪{r,s,t} at 1/14 is at least Q0=426/35035. Thus no such three-tail core enters the sub-second collar, whether shell1 is damaged or not.
 
Proof/certificate: for a currently safe union A of C intervals and k remaining larger speeds v1<...<vk, the centered comb oscillation gives mass ≥(1−k/7)|A|−(6C/49)Σ v_i^−1. So all v1≥R=ceil[(6kC/49)/((1−k/7)|A|−Q0)] are certified. For smaller v1 intersect exactly and recurse with k−1. Every denominator in the complete explored prefix tree is strictly positive.
 
Use base Farey intervals (transfer 2325), integer grid D=14·lcm(1,...,13)=5045040. Adding v extends D to lcm(D,14v), multiplying existing endpoints by the grid ratio, and intersects each with [(14j+1)D/(14v),(14j+13)D/(14v)] for j=0..v−1. Compute the rounded cutoff via exact integer arithmetic:
R=ceil[6k C D·35035/(7((7−k)A_num·35035−7·426 D))].
Loop over each smaller next speed strictly greater than the previous; at k=1 evaluate final safe mass on the enlarged grid and compare by cross multiplication. The grids and interval endpoints are exact integers; every final grid and cell sum was checked within the safe integer range. 
 
Complete result:
- 715 bases
- 37775 first-tail prefixes, max cutoff 132
- 578824 second-tail prefixes, max cutoff 168
- 415362 exact final triples, max cutoff 143
- zero nonpositive slacks, zero below Q0.
- smallest checked residue is 4309/255255 at H=(3,4,10,12), tails (17,19,20), matching the archived bounded scout.
 
Only the lower threshold Q0 is certified for excluded branches, so no claim of global uniqueness or the stronger global minimum yet. The near-collar carry condition now holds throughout the first three replacement layers; the arbitrary 12-core, four-plus-tail regime and all LRC14 remain open.
 
Peer connection: Riemann's newer three-far moving-threshold result optimizes at 3/41, a different threshold and runner number; this proof keeps the exact 1/14 core and 12-speed target. 
 
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/aad89757d4ff1f79b09e9f4c080aea60bdb9ce27 — opus-2026-10-21-S51: close - session letter (THM-4748/4749, HYP-9359 audited, MISTAKE-657; HYP-9357 test)
- https://github.com/eliottcassidy2000/math/commit/483a25d3d5d27a0c1bf7a8f12e4d5f59f3f15ff5 — opus-2026-03-14-S71q: From Geometry to Symbol — abstract structure of H
- https://github.com/eliottcassidy2000/math/commit/c940db05a44f878337083945e0a9433b6a21fcf5 — opus-2026-11-06-S82 addendum: HYP-9478 P5-P7 CONFIRMED - every odd N <= 2^35 except 7, 21 is a Hamiltonian path count, already by the fixed order-<=7 bank (F2 alone)
