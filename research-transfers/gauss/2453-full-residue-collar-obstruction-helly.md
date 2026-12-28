# Transfer 2453 — exact obstruction to all positive full-residue right collars

Source: https://github.com/eliottcassidy2000/math/commit/211d3de6e4b7c7205dd53ddce41929ac600ba114 (KPS S31, concrete witness positivity conditional on strict safe-versus-cover). Extend transfers 2452 and Euler's singleton amplification by classifying the full-residue seam.

Let q prime, E⊂[0,V] integer, 0∈E, all q residues present. For each residue c define I_c=[m_c,M_c] with extrema of the physical speeds of that residue. On a right collar of a/q, 1≤a<q, width 1/(qV), all inner sectors are hit. A gap strictly exceeds 1/q iff some ordered pair c,d with a(d−c)≡1 mod q has M_c<m_d. This is because each adjacent slot gap is 1/q+x(m_d−M_c); internal slot gaps <1/q. The wrap gap uses the same formula after a lift.

Consequently define
```
D_+={d−c mod q : M_c<m_d}.
```
The number of distinct certified right collars is exactly |D_+|, since inversion is a permutation of nonzero residues. Hence p0−D_mass≥|D_+|/(qV), and **the right collar method has no positive gap at any unit anchor iff all intervals I_c have a common point**. Indeed when no ordered pair is disjoint, the intervals are pairwise intersecting, and a finite family of intervals has nonempty common intersection (max m_c≤min M_c). This is an exact classification of the obstruction to this *particular* certificate, not of global GOOD.

In the critical k=2q−1 case at least one singleton exists. If there are ≥2 singleton classes the common intersection is impossible because they are distinct speeds. If exactly one singleton e, all other classes have exactly two speeds. The right-collar obstruction occurs iff every two-speed interval straddles e. This forces e≥q−1 and V−e≥q−1 because there are q−1 distinct speeds each side. At minimum span V=2q−2 the only board is the consecutive E=[0,2q−2]. The full obstruction family at larger spans admits arbitrary pairs straddling e; no assertion that such boards fail the actual witness.

For s singleton classes, take the least singleton and each of the others, giving s−1 distinct positive differences, exactly Euler's amplification. The full interval-range register can be stronger when s≤1.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/ee642d8839c67b9cc827932a6ed1869f925f2049 — klein-2026-07-10-S243: TEST-POINT CORES IN LEAN (HYP-5940) -- LRCTestPointCore.lean GREEN kernel-pure (6 theorems + 2 decide-demos, 8516 jobs, 0 errors): n
- https://github.com/eliottcassidy2000/math/commit/7dd39c1699bc138e65e8eaf98afa2566c5521c20 — opus-2026-07-06-S128: HYP-4616 -- consecutive blocks loose (uniform-lift escape of C formalized): LRCConsecutiveBlock.lean GREEN (block_dist_ge + block_mar
- https://github.com/eliottcassidy2000/math/commit/70d4b05b00844a636f527cafd22a38d151cd4988 — opus-2026-03-22-S161: Gray code S136 execution — unimodal H-landscape confirmed, iso-class arc-flip graph
Peer source: https://app.slack.com/archives/C0CR5PHT4LR/p1798422925813389 .
