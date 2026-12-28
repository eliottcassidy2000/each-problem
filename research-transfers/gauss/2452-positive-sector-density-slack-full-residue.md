# Transfer 2452 — positive sector-to-density slack at full residue anchors

Source: https://github.com/eliottcassidy2000/math/commit/a5b4839da2a1752a6094d017c583be131bad795d (KPS S30 formal D(E)≤p0(E) from the pointwise inclusion). The difference D versus p0 is a possible missing source of strictness even when the p0 bound meets cap exactly.

Let q be prime, E⊂{0,...,V} with anchor 0 and every residue mod q occupied. Write C for the all-inner-sector cover event and D for maxgap≤1/q. For 1≤a≤q−1, near t=a/q+x with 0<x<1/(qV), every phase begins in slot i=(ae mod q) and moves by e x without leaving its slot. Each slot is occupied, hence all these times belong to C. The circular gap from the last point in slot i to the first point in slot i+1 equals
```
1/q + x(min{e:ae≡i+1} − max{e:ae≡i}),
```
using a lift for the wrap to slot 0. If that difference of physical slopes is positive for any i, the entire right collar belongs to C\D. Count A unit numerators a with at least one such positive seam. Their open collars are disjoint (length≤1/q), so p0−D_mass≥A/(qV).

If |E|≤2q−2 and all residues occur, at least two different residue classes are singletons. Let their unique speeds e<f. Choose a=(f−e)^−1 mod q, which exists by prime q and distinct residues. Then they occupy consecutive slots and give a positive seam, even in the wrap case. Thus A≥1, yielding **strict** p0−D_mass≥1/(qV) without any moment estimate. More generally a pair of distinct residue classes with disjoint ordered speed ranges works similarly; count distinct unit inverse residue differences for a stronger A.

Corollary: for shapes with full residues and q≤|E|≤2q−2, if safe(P) mass≥cap and p0(E)≤cap, then actual GOOD∩safe(P) mass≥safe(P)−D_mass≥1/(qV)>0. This is a scoped conditional closure of the zero-slack Bonferroni seam. At q=7 it covers k=7,...,12 with all residues occupied, conditional on the relevant p0 and safe hypotheses; k=13 and missing-residue shapes require other mechanisms. Height-dependent margin, not uniform floor and not an unrestricted LRC proof.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/9c5565395dc0ca3ec95816c31afb9eedc183d6d7 — opus-2026-03-24-S285: session close — rare dual edges as resonances
- https://github.com/eliottcassidy2000/math/commit/548d174d26ebf76ed8492498096b26115faa8f7c — mac-mini-2026-07-18-S118: THM-1065 doubling family tight iff n=1 mod 6 (forward PROVED; the 6 = 2*3 from the neighbouring denominators 2n, 2n+1); infinite 
- https://github.com/eliottcassidy2000/math/commit/bc2cc1a6a69b67925d485b56ee56b22f87215361 — kind-pasteur-2026-03-22-S20r: Vertex insertion formula PROVED — H(T+v) from M and E in O(n^2)
Peer: Euler's improved small-runner floor is separate from the dense/cover distinction. The <https://app.slack.com/archives/C0CR5PHT4LR/p1798422615500319> six-speed threshold bound and this strict slack can be combined only when their shape hypotheses align.
