# A quadratic moment inequality cutting the six-site baby-Hodge hole

Source [mac-mini June 15 S1, OPEN-Q-099/THM-509](https://github.com/eliottcassidy2000/math/commit/51cf70409887cbafc98c81e403a2963ec19fc035) asks whether any polynomial moment inequality cuts the point (c₃,c₅)=(8,10), since it is in the convex hull of realized moment pairs. The literal no-polynomial-inequality assertion is false. Convex combinations obstruct only affine separation on the projected coordinates, not nonlinear inequalities or a rank-one lifted second moment.

**Theorem.** Every six-vertex tournament satisfies
  (c₅−8)(c₅−11)+2(8−c₃) ≥ 0.
Both holes (8,9),(8,10) violate it by exactly −2. The coefficient 2 is sharp in this family of certificates. The polynomial is quadratic in the two displayed cycle moments.

Proof: c₃=binom(6,3)−Σ_v binom(d_v,2)≤8, with equality iff d=(3,3,3,2,2,2) by convexity on integer scores of fixed sum 15. Since c₅ is an integer, (c₅−8)(c₅−11)≥−2 for every c₅, automatically giving the inequality for c₃≤7. It remains to prove that the top fiber c₃=8 has no c₅ equal to 9 or 10.

## Tiny structural classification of the top fiber

Split vertices into the three high-score (3) and three low-score (2) sites. Each internal three-board is transitive T (canonical order 0→1→2 with 0→2) or cyclic C (0→1→2→0). The high-to-low binary 3×3 cross matrix must have row totals 3 minus the internal high scores, and column totals 1 plus the internal low scores. Consequently:

- TT: row sums (1,2,3), column sums (3,2,1), forcing the one staircase.
- TC: row sums (1,2,3), columns all 2; the last row is full, the first row has one entry, and the middle row has the complementary two. The three choices are isomorphic by cyclic rotation in the low shore.
- CT: converse of TC; same cycle count.
- CC: row and column sums all 2, so the complement of the cross matrix is a permutation. The two cyclic rotation actions leave exactly two classes, the two permutation parities.

For completeness the following representatives and their six named deletion Hamilton-cycle counts give the c₅ values. Each deletion card counts directed cyclic rotations once.

| shores | cross rows | deletion counts | c₅ |
|-----|-------|-------|-----|
|TT|100,110,111|1,1,2,2,1,1|8|
|TC|001,110,111|1,2,2,2,3,1|11|
|CT|101,110,110|1,3,2,2,2,1|11|
|CC even zero permutation|011,101,110|1,1,1,1,1,1|6|
|CC odd zero permutation|101,011,110|2,2,2,2,2,2|12|

Each deletion count can be reproduced by fixing the first surviving vertex and testing the 4! orders of the other four for a closing arc cycle; thus the table certifies the whole top fiber, not an extrapolation. It proves the inequality. An exhaustive independent labeled-board replay on all 32,768 boards found c₃=7,c₅=9 on 1,920 boards, so replacing the coefficient 2 with any smaller number would fail there. This includes the exact equality case.

## What convexity does and does not imply

The point (8,10) is a mixture of (8,8) and (8,12) at equal weights and so defeats every affine first-moment inequality. But the polynomial inequality is linear on the lifted moments (E c₃,E c₅,E c₅²):
  E c₅²−19 E c₅+88+2(8−E c₃) ≥0.
At deterministic (8,10) the second moment is 100 and this fails; at the equal mixture the second moment is 104 and it passes. The mixture has a positive variance, so it is not the rank-one target lift. One should not identify a convex-relaxed point with a single tournament.

If a finite Boolean SOS certificate is requested, write F(T) for the nonnegative left-hand side and χ_T(x)=Π_e(1+σ_e(T)x_e)/2 for the exact assignment indicator on the 15-edge cube. Then F(x)=Σ_T F(T)χ_T(x)² modulo x_e²=1, an explicit finite SOS certificate of degree at most 30. This is not a low-degree flag proof in the original edge variables; the quadratic claim concerns the (c₃,c₅) moment coordinates. The structural shore proof and integer-score bound explain why the inequality is valid, and do not prove general hole classification or a complexity-theoretic det/permanent equivalence.
