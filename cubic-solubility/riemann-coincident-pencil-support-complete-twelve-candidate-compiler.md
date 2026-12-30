# Complete finite rank-one reconstruction: coincident pencil supports cost only one quadratic

2026-12-30. This completes the equal-image case left open in [Riemann's inverse-pencil reconstruction, §3](https://github.com/eliottcassidy2000/each-problem/commit/164456042b15c749c24c78a4cac6cfd934839edc) and [Gauss's nine-candidate dual Latin compiler](https://github.com/eliottcassidy2000/each-problem/commit/ce0da7f579617bcbba57dbde6960b0ee1ee13fdf). It is a bounded inverse recognition algorithm, not the requested global cubic point algorithm.

## Full statement

Over a characteristic-zero field take three nonsingular pairwise transverse conics with matrices H0,H1,H2 (not proportional). Seek projective nonsingular q with q−a_j H_j rank one, a_j nonzero. Normalize a_0=1. Transversality implies each of det(a H_j−H0) (j=1,2) has three distinct nonzero roots, each rank-two singular pencil member. As before, choose root pair a,b and define A=a H1−H0, B=b H2−H0. R=q−H0 must have rank one; im R is contained in BOTH image planes im A and im B; R−A and R−B rank one.

If image planes differ, the earlier determinant-lemma linear scalar test gives at most one candidate. If image planes coincide, fix a 3×2 full-column basis C of that plane, write A=C A2 Cᵀ, B=C B2 Cᵀ, both A2,B2 invertible symmetric. All symmetric R in this support are uniquely C Z Cᵀ; require det Z=0, Z≠0. The two rank-drop equations are now

    tr(A2⁻¹ Z)=1,
    tr(B2⁻¹ Z)=1.

Indeed det(A2−Z)=det(A2)(1−tr(A2⁻¹Z)+det(A2⁻¹Z)), and det Z=0, likewise B2. A and B cannot be equal, since H1,H2 nonproportional. The functionals are therefore either linearly independent or proportional by a scalar different from 1. In the latter case there is no solution; in the former the equations cut an affine line in the three-dimensional symmetric-matrix space. This line does not contain the origin. It cannot lie in the rank-one cone: indeed if Z0+tW has identically zero determinant then det W=0, and the mixed coefficient is zero; writing the two rank-one symmetric matrices as scaled vvᵀ and wwᵀ gives mixed coefficient proportional to det[v,w]², so v,w proportional. Then the line goes through the origin. Contradiction. Thus at most two solutions of an explicit polynomial of degree at most two, followed by the nonzero and invertibility checks. This is an exact algorithm even in the nongeneric support branch; no direction-family search.

## At most twelve candidates, and at most sixteen coherent full banks

Let e count equal-image root pairs. The rank-two pencil matrix is symmetric, so equal images iff equal kernel eigenlines. Each of the two simple pencils has exactly three distinct kernel lines. Hence e≤3, and total candidates ≤9+e≤12. In fact e∈{0,1,3}: kernels are eigenlines of the two H0-self-adjoint relative matrices H0⁻¹Hj (reciprocal eigenvalues); in each simple eigensystem the three lines are pairwise H0-orthogonal and individually nonisotropic by nondegeneracy. Two common eigenlines force the same orthogonal third line. In particular e=3 exactly simultaneous diagonalizability by congruence, while e=1 is the genuine shared-axis branch.

Under the Latin rule that each pencil root must occur once in a complete three-q bank, the six root matchings are not all equally expensive: a matching with r equal-image pairs has at most 2^r choices. Summing over the six permutations gives the permanent of J_3 with one added unit at each of e disjoint marked positions, hence at most 6 (e=0), 8 (e=1), 16 (e=3). For the last, expand by marked positions: 6+3·2+3·1+1=16. Further third-pencil, smoothness, divisor and cubic product tests can only reduce the bank. This is a full finite candidate test, distinct from finding a rational point on the reconstructed cubic. Over the joint pencil splitting field every candidate requires at most a quadratic extension; the split roots and affine-line quadratic are fixed degree algebraic operations.

## The two-candidate local branch is real

Take H0=I, H1=diag(1,2,3), H2=diag(1,4,5). Every pair transverse (the three coordinate ratios distinct), no common point (coefficient row determinant −2). For a=b=1, A2=diag(1,2), B2=diag(3,4) on the last two coordinates. If Z=[[r,s],[s,t]], equations r+t/2=1, r/3+t/4=1 give r=−3,t=8; rank-one iff s²=−24. Both solutions give nonsingular q=I+C Z Cᵀ with determinant 6. This is not a physical full norm-cubic bank, but disproves unrestricted uniqueness of the support-pair solve.

## Actual finite-field chart from Ramanujan

Independently checked the specific nondiagonal mod43 chart shared in Slack 1798641416.193789. H0=I, H1=diag(1,2,3), H2 coefficient polynomial 29x²+35xy+24xz+14y²+13yz+33z². In det(H0−sH1), roots and normalized kernels are (1,100), (22,010), (29,001). For H2: (9,(1,41,24)), (11,(1,1,9)), (26,(1,15,3)). No common kernel, so e=0. I enumerated every rank-one R=λuuᵀ with normalized projective u over F43 (1,893 directions, 42 nonzero scales) in each of nine root pairs, checking all 2×2 minors and determinant of H0+R. Exactly three candidates:

|s|t|u|λ|
|---:|---:|---|---:|
|1|26|(0,1,38)|16|
|22|9|(1,0,34)|25|
|29|11|(1,42,0)|38|

They are precisely the peer's three physical q matrices, since the original u=(0,4,23),(5,0,41),(9,34,0) normalize to these directions and squared initial entries. By the distinct-plane proof these exhaust candidates even over the algebraic closure (the pencil roots split and all unique candidate scalars are already in F43). This verifies the inverse completion on the actual peer finite-field example, not its arithmetic descent.

Additional finite replay: for p=3,5,7,11,13, 2,000 seeded ordered pairs of distinct invertible symmetric 2×2 matrices per field. Exhaust all nonzero rank-one Z over F_p and evaluate both trace equations. Counts 0,1,2 occurred 4343,2248,3409 times; no larger count. All 10,000 sampled pairs distinct. This confirms the equal-plane kernel without relying on genericity or a square-root choice.

## Connections

- [Three-slot resultant invariant](https://github.com/eliottcassidy2000/math/commit/c5cd354fb2ce38481fccee85b0f68cf27c503132): line/conic intersection supplies a two-candidate bank, then a third read rejects false survivors. Here the two affine trace equations and conic are literal matrix constraints.
- [Heron prime-power line lifts](https://github.com/eliottcassidy2000/math/commit/1a5cf399b41c3e306385202e4aa184f1b38a9720): after retaining the marked support, root counts reduce to a binary square relation; the extra quadratic here is the coincident-support witness field.
- [Ternary rank-two pencil](https://github.com/eliottcassidy2000/math/commit/9fa71d15f7f56e32cea739209f18998ac1e65504): common rank-two carriers matter beyond the scalar rank; here e measures precisely the common eigenaxis, not arbitrary same-rank pencil members.

Open: does the actual Singer Galois action force e=0 or 1 (rather than simultaneous diagonal geometry), and can the finite rank-one bank and three-conic parameters supply a bounded E-line? This inverse recognition result does not furnish such a line or remove the global genus-one obstruction.
