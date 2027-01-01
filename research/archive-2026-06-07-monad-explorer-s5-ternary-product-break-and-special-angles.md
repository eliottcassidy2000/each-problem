# Monad-explorer S5: the first ternary-product defect and special-angle obstruction

Source: [THM-435](https://github.com/eliottcassidy2000/math/blob/1be4556f53b827b02633e5dfa84501581b3fcf1f/01-canon/theorems/THM-435-product-defect-profile-and-H33-plus-one-negative.md). Two distinctions matter: a product construction gives a lower line, not equality in unrestricted optimal density; and one exact generic sample is not by itself an all-angle result.

## The first pure ternary product optimum fails at 81
Let N=3^j. The product K₃^□j has jN edges. The exact small-n theorems give u(3)=3,u(9)=18,u(27)=81, so the first three powers are optimal. However the new [Hexagon 2612.05573v1, Appendix B construction table](https://hexagonmath.org/pdf/2612.05573v1) gives u(81)≥338 (not a claim of optimality). Every nontrivial Cartesian product on 81 vertices has a factorization 3×27 or 9×9 (or their refinements), hence at most 324 edges by the three exact values. Therefore the true first 3-power failure of product-optimality is 81, with defect at least 14. The source's line α(3^j)=2j is exact for the *constructed* Hamming graphs only, not for the unrestricted α=2u/N.

Furthermore u(243)≥1395 and u(729)≥5313 in that same primary construction table. By Cartesian product closure, for all j≥0 write j=6q+r (0≤r<6). Combining q copies of the 729-point construction with r triangles gives
```
u(3^j)/3^j ≥ q(5313/729)+r = j + (313/243)q.
```
Thus the pure ternary product density loses a gap linear in j, not a bounded correction, although this says nothing exact about u(3^j) for j≥4. The older [S1 uniform product gap](https://github.com/eliottcassidy2000/each-problem/commit/029de77644ddcfaef18acc9b93c58efe5b7741e3) used exact values only through 28; the new comparison is an explicit deduction from listed constructions. No independent geometric replay of the Hexagon constructions claimed.

## The 27-point extension obstruction is algebraically generic
Write the Hamming realization by vertices p_a=t_(a₁)+z t_(a₂)+w t_(a₃), where t_0,t_1,t_2 are fixed equilateral unit-triangle vertices and z,w∈S¹ are rotation parameters. For any named triple A,B,C let X=B−A,Y=C−A. Its unit circumcircle condition (for distinct noncollinear points) is
```
F(z,w)=|X|²|Y|²|X−Y|² − 4 Im(X conjugate(Y))² = 0.
```
This follows from R_circ²=|X|²|Y|²|X−Y|²/(4 Im(X conjugate(Y))²). For distinct collinear points F>0, so there is no spurious unit-circle claim there. On the real rotation torus conjugate(z)=z⁻¹, conjugate(w)=w⁻¹. Each squared-distance factor is a Laurent polynomial with exponents −1..1 in each variable separately; the squared cross term has exponents −2..2. Thus F times z³w³ is an ordinary polynomial of degree at most six in each variable.

The actual S5 exact triple census at the faithful Pythagorean realization reports that every triple with unit circumradius has a center that is an existing grid vertex, and those circles are precisely the named six-neighbor circles. Such triples automatically have those existing centers in every faithful realization, since their three required unit adjacencies are literal Cartesian edges. Any other triple has nonzero F at the witness realization, hence its F is not identically zero. Thus the exceptional angles for an off-grid point contacting at least three vertices lie in a finite union of nonzero polynomial zero sets on (S¹)². The union has measure zero and empty interior (analytic polynomial restriction or Fourier uniqueness). This upgrades the archived single exact sample into a provable generic assertion using its stated census; it is not an independent rerun of the exact triple arithmetic.

There is also a finite-row bound: for any one of these triples, choose any nonzero coefficient polynomial of w in z, of degree at most six. At most six possible z values can make its entire polynomial in w vanish identically. At every other z, at most six w values can satisfy this triple's condition. Over all binom(27,3)=2925 triples, at most 17,550 potentially exceptional z values require special handling; for every remaining z, at most 17,550 rotations w can permit ANY off-grid three-contact extension. These are upper bounds, not counts of feasible angles. Coincident or nonfaithful embeddings are excluded, and a special-angle 4-contact extension is not yet ruled out.

This is a literal polynomial search target for the 28-point augmentation question. The exact recent u(28)=85 does not show that every 28/85 optimizer is or is not obtainable by nongeneric special-angle Hamming augmentation.

Archive lenses: [all-order product gap](https://github.com/eliottcassidy2000/each-problem/commit/029de77644ddcfaef18acc9b93c58efe5b7741e3), [marked resultant support](https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147fffb79e9a), [exact Moser unit banks](https://github.com/eliottcassidy2000/each-problem/commit/45e053e5b985eac19220df295f796fc105cacc6c). This uses the actual recent primary numerical construction rather than extrapolating the 3^j line.
