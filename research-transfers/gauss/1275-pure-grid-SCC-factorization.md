# Transfer 1275 — exact pure-grid fraction factors through SCCs

[Kind-Pasteur S20dc](https://github.com/eliottcassidy2000/math/commit/9b614df09b5f65e14ea475bf13a5f9821ec8b5e5) claims an NS pure-blue class; the next source repairs a coordinate-order bug. Under the exact explorer reversal this is impossible: a class is SC iff it has at least one reversal-fixed tiling (proof in transfer 1271 by anti-involution and Rédei). Let p(T) be the fraction of all its tilings which are grid symmetric, equivalently fraction of Hamilton paths whose order-reversal permutation is anti. A named path determines its anti-involution uniquely, so this fraction does not involve multiplicities of arbitrary automorphisms.

**Theorem (SCC factorization).** Let the ordered SCC list of SC T be C_1,...,C_s; necessarily C_i is isomorphic to the converse of C_(s+1-i). For i<=floor(s/2), write h_i=H(C_i), a_i=|Aut(C_i)|. Set p_center=p(C_((s+1)/2)) for odd s, or 1 for even s. Then exactly
```
p(T)=p_center product_{i<=floor(s/2)} a_i/h_i.
```
In particular T is pure grid-symmetric iff every paired SCC has fiber h_i/a_i=1 and, when present, the middle SC component is itself pure.

Proof. Every Hamilton path traverses all SCCs in their unique order, choosing an independent Hamilton path inside each. Any reversal anti-map must exchange each paired SCC with its converse counterpart. Fix a path P in C_i. In C_(s+1-i), the compatible path Q is the image of reversed P under an anti-isomorphism. There are exactly a_i possibilities because anti-isomorphisms form one torsor under Aut, and act freely on a named full path. Thus of h_i² pairs of path choices, h_i*a_i are compatible. The unique map defined by each compatible path pair automatically combines with the maps on the other pairs: all intercomponent arcs point forward and component order reverses. A middle component contributes its own intrinsic p_center. Multiply independent choices. The path fraction equals tiling fraction because each tiling class orbit is exactly |Aut(T)| named Hamilton paths. This gives the formula and its equality characterization.

Let U(x) count nonempty strong tournament classes with H/Aut=1, and P(x) count nonempty strong pure SC classes by number of vertices. The formal generating function for ALL pure SC classes, including the empty object, is exactly
```
(1+P(x))/(1−U(x²)).
```
This is an ordered list of left strong components from the U-bank, a possible central component from the P-bank, then the converse-reflected right list. Each object has a unique SCC decomposition, so there is no overcount by the palindrome. It reduces the all-order pure-color classification to two genuinely strong-core questions. It does not assert U or P are finite or already classified.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/eb0ce5f11f204162cb4a5804e5352f0c571a6e62 — codex-2026-05-31-S400: add LRC Bruhat-Tits frontier
- https://github.com/eliottcassidy2000/math/commit/dec09413bfd7071cea4805b666c0179e992a058b — boxeph-2026-07-09-S16: LRCChainMeasures.lean kernel-pure (mu_3: triple_danger_subset 5 intervals + volume <= 2/7), root-wired; scaling law documented; log
- https://github.com/eliottcassidy2000/math/commit/b1bcdb94e6db1131e37425d48d5089d53f63d38e — kind-pasteur-2026-03-15-S116g3: the partial bit speedup — tournament code, telescoping, forbidden = non-codewords
