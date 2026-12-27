# Transfer 2289 — Closed AP gap-window widths at every k≥6

Source: https://github.com/eliottcassidy2000/math/commit/dd73ea9ba5e977e3680683749d20389b79ba5f5c (HYP-2597). Fix n=k−1≥5, points {0,x,...,nx} mod 1, gap threshold 2/7. Write consecutive Farey fractions a/b<c/d of order n. Put u=bx−a, v=c−dx for x strictly between them. Their gaps are u (n+1−b times), v (n+1−d times), and u+v (b+d−n−1 times). Direct proof: assign to each index j the successor j+b if j≤n−b, j−d if j≥d, and j+b−d otherwise. These branches are disjoint since b+d>n, their target intervals partition 0..n, and the proposed positive circular displacements sum to du+bv=bc−ad=1. Each permutation cycle must have positive integral total winding, so there is one cycle and it is the actual circular ordering.

The maximum is convex on each Farey chamber, endpoint values 1/b and 1/d. Thus only chambers incident to denominator 1,2,3 contribute. For n≥5 no two such centers are adjacent (sum of any distinct adjacent small denominators ≤5). The one-sided width at a/b (b≤3) with neighboring denominator d is exactly
[
(1/b-2/7)/(d-b\,\mathbf1_{b+d>n+1}).
]
If the sum gap is present its slope is b−d, otherwise the near-endpoint largest gap is v with slope −d; the other gap stays below threshold. This holds by reflection on either side. The low-denominator rational centers therefore give exactly four connected circular intervals, five in [0,1].

Explicit closed total: let d2 be largest odd integer ≤n; d31,d32 the largest integers ≤n congruent to 1,2 modulo3. Define D_b(d)=d−b if b+d>n+1, else d. Then
[
\mu_{n+1}=\frac{10}{7n}+\frac{3}{7D_2(d2)}+\frac{2}{21}\left(\frac1{D_3(d31)}+\frac1{D_3(d32)}\right).
]
The half-center total is 3/[7(n−1)] for even n, and 3/[7(n−2)] for odd n. The archived odd-k formula was correct only on that parity. The two thirds use both residues and hence the full formula depends on n mod6. For n=12 it gives 10/84+3/77+2/21(1/10+1/8)=829/4620, as in the archive. In particular μ~43/(21n) (10/7+3/7+4/21=43/21). This addresses the all-k AP shape only, not arbitrary offset sets or their coupling to a core.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/198c46274a5e29c487ed14f95ea9618e5fea6798 — opus-2026-03-20-S92m: l-torsion progress — K_3 obstruction verified n=3-6, chain complexes TORSION-FREE at all n≤6 (all primes), Reidemeister torsion tau=sqrt(125)=5sqrt(5) for 2 c
- https://github.com/eliottcassidy2000/math/commit/011e523545c481360f9a882b6993086b2528d21c — opus-2026-03-12-S62c: session close — 25+ connections, dihedral symmetry-breaking, p=13 global max
- https://github.com/eliottcassidy2000/math/commit/9b8ef0b9b58d41fa92ca46a5cab5ec725ba7bac5 — opus-2026-10-05-S9: close-out letter (Diophantine expense)
