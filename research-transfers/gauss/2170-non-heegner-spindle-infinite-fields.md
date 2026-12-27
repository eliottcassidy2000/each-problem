# Transfer 2170 — a non-Heegner 4-chromatic spindle family, with infinitely many rotation fields

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55518 (S699m). The archived idea that each chromatic jump must adjoin a class-number-one imaginary rotation field is too restrictive. Use a literal generalization of the spindle, keeping the exact same-color constraint.

Let ζ=e^(πi/3), L=Z[ζ], and for integer r≥1 take the rhombus patch {a+bζ:0≤a,b≤r}. The triangular subdivision consists of equilateral unit triangles sharing edges; propagating from the first triangle shows that every 3-coloring is the same modulo permuting colors, with color a+2b mod3. In particular A=0 and B=r(1+ζ) have the same color; |B|²=N=3r².

Rotate a second copy of this patch around A by the complex unit
R=(2N−1+i√(4N−1))/(2N).
Then |B−RB|²=2N(1−Re R)=1. On the union take all original patch unit edges in each copy and the bridge B—RB. Every 3-coloring is impossible because both B and RB are forced to share A's color. The selected-edge graph is exactly 4-chromatic whenever the two patches share only A: color each by its triadic rule with A the same color, then recolor one of B,RB with a fourth color. We claim exact 4 only for this specified subgraph, not necessarily the full induced unit-distance graph.

Write 4N−1=d y² with d squarefree. For even r, d≡7 mod8 (y odd), and d≡11 mod12, so d≠3. The rotation R belongs to Q(√−d) but not to the distinct Eisenstein field Q(√−3). Thus the two lattice copies intersect only at zero; a nonzero intersection would express R as a quotient of Eisenstein integers. In particular r=2 yields N=12,d=47, R=(23+√−47)/24. This is an explicit non-Heegner spindle.

In fact for every even r, d≥23 (d≡11 mod12 and 7 mod8 implies d≡23 mod24). The imaginary quadratic ring of integers for d squarefree ≡7 mod8 has 2 split, and a prime ideal of norm2 cannot be principal: an element of norm2 would satisfy x²+d y²=8 with x,y integers of the same parity, impossible when d>8. Hence class number>1. This does not require a list of Heegner numbers. Infinitely many distinct such d arise: if only finitely many d occurred then solutions to 12r²−d y²=1 (equivalently (12r)²−12d y²=12) for each fixed d form finitely many generalized Pell orbits, each with O(log R₀) solutions r≤R₀ by exponential unit growth. A finite union cannot cover all even r. Alternatively the displayed r=2 witness suffices to refute a necessity of class number one for this rotation mechanism.

The underlying color jump is forced by the named same-color endpoint and one unit bridge, not the class-number-one property of the rotation. It is still possible that some minimal 4-chromatic witnesses favor smaller discriminants, and nothing here claims a 5/6/7-color lower bound. The earlier sixfold residue field and 7-color palette remain interesting separate constructions, not an implication from a forbidden tournament numeral.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/f3ae31cc21b572fce00f22620cf1b7b9a80d1454 — opus-2026-03-24-S284: session close — Burnside structure in wiggly weights
- https://github.com/eliottcassidy2000/math/commit/615eef7384130a4c437d790073429ae5bf0850a0 — opus-2026-07-09-S196: FINSET BRIDGE for the AP step (LRCFreimanAPBridge.finset_min_burden_isAP, kernel-pure, root-wired) -- |s|>=5 & |restrictedSum s|=2|s|-3 => s = {c+k*
- https://github.com/eliottcassidy2000/math/commit/68e357d00d13527d5039bf56dfd2d3e954c9467e — mac-mini-2026-06-30-S58: SUMMING the witness hierarchy = T_(n-1)-1 (triangular). Missing small speed k exposes E(k)=n-k band moduli (radius-1); Sum_k E(k)=T_(n-1)-1 (veri
