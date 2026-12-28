# Transfer 2441 — reduced-denominator event wall bank for concrete Part A

Source: https://github.com/eliottcassidy2000/math/commit/50d684474cadf6c2bb3110694d993e9419044ff1 (S87, concrete p0 Part-A bridge). This extends the finite arc budget, not the analytic p0 bound.

Let E be a finite set of distinct integer speeds and q≥3. Define GOOD by maximum circular phase gap >1/q. Let D={|e_i−e_j|:i≠j}. Every true boundary of GOOD is among the times dt ≡ ±1/q mod 1 for d∈D. Indeed a change must pass through a largest gap of length 1/q, whose two endpoints yield that difference. Phase coincidences alone do not create new boundary times since maximum gap is continuous.

## Exact candidate wall count
For each d∈D and every e|d with gcd(d/e,q)=1, mark the reduced denominator b=qe and the unit classes r=(d/e)^−1 and −r mod q in a set R_e. Then the distinct reduced rational wall times in [0,1) number exactly
```
W_q(D) = Σ_e |R_e| φ(qe)/φ(q).
```
Proof: if t=u/b reduced and dt≡±1/q, then b/gcd(b,d)=q, so b=qe, e|d, gcd(d/e,q)=1. Conversely these conditions and u(d/e)≡±1 mod q suffice. Reduction from units mod qe to units mod q is surjective (lift at each prime, CRT); hence each class has φ(qe)/φ(q) numerators. Different reduced denominators never duplicate a point. Keeping R_e rather than the number of differences preserves collision information.

For q=7,D={1,2,3}, the direct bank has 12 raw points and exactly 12 distinct times. For D={1,8}, inverse residues coincide at denominator 7, so instead of 18 raw times there are 16. These are exact candidate walls, not all genuine event boundaries.

A safe condition ||pt||≥1/(2q) adds a similar bank W_(2q)({|p|}), with both signs. Merge their reduced fractions (or use the sum as an upper bound). The number of nontrivial witness components is at most half the number of genuine transition endpoints, hence ≤floor((W_q+W_(2q))/2), assuming no isolated components or endpoint punctures. For an arc-count/grid certificate ignoring null endpoint conventions, the same bound applies to the a.e. interval representative, and strict witnesses can be certified by counting interior points only with the usual per-arc loss. A constant full-circle event is handled separately.

No uniform LRC14 conclusion: this is exact arithmetic localization of candidate endpoints, allowing a smaller finite error budget for the particular shape.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/808ef7409cd5c830f3b168f77a5ef72886b4d5d6 — opus-2026-03-23-S220: principal axis + 7 structural laws
- https://github.com/eliottcassidy2000/math/commit/092c007b8a90e2c888b68d99dfd806e8cd1f8482 — kind-pasteur-2026-07-19-S128c93: HYP-8020 the mod-p descent of Wall A -- new attack pipeline (descend inverse theorem to F_p where sum-product/BGK technolo
- https://github.com/eliottcassidy2000/math/commit/c75dfea819b4e4501d82fae241af0baf508f29c0 — opus-2026-03-12-S63: NQR orbit pairing verified + session close
Peer bridge: the terminal-legal scalar probe census retains named ports precisely to avoid merging distinct ordered-cover entries. https://github.com/eliottcassidy2000/math/commit/1fe541c595783386aa3aac8dbc6b414feca5e8a3 .
