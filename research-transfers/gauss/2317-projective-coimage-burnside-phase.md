# Transfer 2317 — Burnside orbit counts for projective coimage classes and a quadratic phase refinement

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54346 (HYP-2617, 159 projective support-six classes). For a prime q, s-coordinate residue multisets modulo simultaneous nonzero scaling and permutation, fix z zero coordinates and m=s−z>0. The number of nonzero projective classes in that stratum is
[
\frac1{q-1}\sum_{d\mid\gcd(q-1,m)}φ(d)\binom{m/d+(q-1)/d-1}{(q-1)/d-1}.
]
Proof: replace the tuple by its multiplicity vector on F_q^*. A scalar of order d acts in (q−1)/d cycles of size d, so a fixed multiplicity vector must be constant on each cycle, with their multiplicity sum m/d. Stars and bars gives the binomial; Burnside weights by φ(d). Zero residue multiplicity is untouched and the all-zero vector is excluded.

For q=7,s=6, the original zero-coordinate strata z=0,1,2,3,4,5 have counts 80,42,22,10,4,1, as archived, total159. The character phase refinement uses only square-residue scalars (order3 subgroup). Its formula is identical except summing d|gcd(3,m) and dividing by3; action still has 6/d cycles. It gives counts 156,84,42,20,7,2 respectively, total311. Thus exactly 152 original classes split into two quadratic-orientation classes, and seven remain unsplit. The unsplit criterion is that their scalar stabilizer intersects the nonsquare coset, i.e. has even order. For arbitrary odd prime q this counts precisely which projective shape can genuinely carry an additional sign orientation.

Important distinction: the archived scalar coimage S_d(a)=Σ_{a·r=0}C_d(r) is automatically invariant under every nonzero scalar, since the zero hyperplane is identical. A refined QR/NQR mark does not by itself distinguish scalar coimage values. It can distinguish *relative* phase incidence in a lifted packet where additional residues or coordinate marks are held fixed. This explains why retaining character marks is useful only jointly with actual relational weights.

This Burnside filter connects to tournament converse pairing and the archive's heptagon/polygon census without identifying their orbit spaces. No bound on signed reciprocal tail or LRC14 follows just from 159 or 311 orbit counts.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/66ef67461d4085e7785039a87ccb9af3c0bd5ce1 — kind-pasteur-2026-07-01-S9: the atoms are a heptagon, the census is a polygon-tournament, the extremizer is the pentagon -- bridge LRC to the tournament/tiling pillar via dihedral 
- https://github.com/eliottcassidy2000/math/commit/e61c8145d1a124aeb0b7dae8a897a07e6e2e553d — death-star-2026-07-09-S10: LRCHyperbolaBox.lean (cdist API + multiplicative-separation pigeonhole + hyperbola_box_count, kernel-pure) + manifest + HYP-5870 delivered + session log 
- https://github.com/eliottcassidy2000/math/commit/62316e933c8aa2c4cfd022829fecec17672a32a6 — opus-2026-03-24-S332: bincompress.py — LOSSLESS binary compressor, ALL 21 TESTS PASS
