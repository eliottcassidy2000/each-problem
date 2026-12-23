# Cubic Gilbreath chamber bank: integral lifts and the antipodal four-mark replacement

**Archive pass 2, index 21037.** Precise scope: integral homogeneous-polynomial lifts in the saturated local facet model; rational complement of the inherited divided-linear image. No full integral global gluing theorem or prime-2 wall proof.

[Heraclitus's single-chamber rational construction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/heraclitus_gilbreath_all_prime_four_single_chamber_cubic_marks_20261214.md) starts from 12 residual cubic radial channels and an eight-dimensional divided-linear image. It gives four independent single-physical-chamber representatives. [The underlying explicit fan and J matrix](https://github.com/eliottcassidy2000/math/blob/9923c1feacd5ca5807ca818686f9910fa43805e9/research/gilbreath_depth_three_rational_quadratic_facet_defect_four_modes_20261214.md) supplies coordinates and orientation.

## Results
1. All 64 triangles are unimodular: for the positive central ray a=(1,1,1) and the ordered eight boundary rays in the source, det[a,v_j,v_(j+1)]=1 at all eight j. Sign changes preserve absolute determinant. Thus integral ray-coordinate polynomials really are integral in the original transverse lattice.
2. **Every one of the 12 original (unnormalized) q3 marks has an integral single-chamber lift**, not merely a rational lift. For each edge the two endpoint cancellation coefficients q3(v)/q2(v) and q3(a)/(q2(a) or q2_neighbor(a)) are integers. The published formula P(u,s)+Q(u,t)−c u³ therefore has integer coefficients.
3. Divide q2 by its content to get primitive Q. The lattice Z uQ+Z vQ is saturated in Z[u,v]_3 (first two Smith factors 1,1). The content of the q3 class in the free quotient is 6 for the four monochromatic-center channels, 3 for the eight mixed-center channels. For monochromatic channels an integral primitive representative is q3/6+uQ/2. For mixed channels use q3/3.
4. Primitive localization has exact multiplier **1 on eight channels, 3 on four**. For a single chamber, the trace must vanish at its outer ray, so primitive q2(v) must divide the representative's outer value. On the four exceptional mixed channels it is ±3 and the primitive cubic outer value is ±10 or ±8. No integral addition of uQ,vQ changes that residue. Multiplication by three suffices, with integral correction at the center. The other eight have integral endpoint correction coefficients.
5. The four required added rational directions can be chosen **entirely from monochromatic centers**: (1,1,1)→(2,1,0),(0,1,2) and (−1,−1,−1)→(−2,−1,0),(0,−1,−2). These four form a rational complement to the 8-dimensional inherited image, and each has a **primitive integral** local representative. Thus one need not pay the exceptional factor-three endpoint tariff to supply the missing four rational modes. This does not prove integral generation of the whole global lattice.

## Exact local calculations
Up to the indicated sign and center choice, Q comes from q2 of one of three shapes: ±6v(u+v), ±2(u²+3uv+3v²), ±2(u²+uv+v²). For the first, q3 middle coefficients are odd multiples of 3, so adding uQ/2 after division by 6 gives integral coefficients. The 12 outer/center cancellation pairs for the *original* marks, ordered by centers (+++),(++−),(+−−),(−++),(−−+),(−−−), two edges each, are:
```
(5,-3),(4,-3); (5,3),(0,3); (3,0),(-4,0);
(-3,0),(4,0); (-5,-3),(0,-3); (-5,3),(-4,3)
```
Primitive pairs in the same order:
```
(5,-1),(4,-1); (10/3,2),(0,2); (2,0),(-8/3,0);
(-2,0),(8/3,0); (-10/3,-2),(0,-2); (-5,1),(-4,1)
```
At center with q2(a)=0 the center coefficient refers to the preceding radial edge, as in the source. For the rational complement check, form J from the difference between the row of inverse ray matrices on the two triangles incident to a radial edge, divided by the nonzero component of its primitive comparison normal. Restrict to the 12 residual channels, transpose to 34-by-12; rank is 8. Append the four monochrome unit rows; rank is 12. Scaling nonzero coordinate columns gives the same independence criterion.

## Translation
The primitive cubic class is an integral mark; the endpoint residue is a separate torsion-sensitive boundary condition. Rational rank is not a determinant budget. Choosing an antipodal complementary bank rather than paying each bad margin mirrors the paired tree rounding discussed [by Lagrange](https://github.com/eliottcassidy2000/abstract-structures/commit/e2a7a04eefd09949baede61107e5f32e29652a7b). The constructive transfer here is explicit, not an analogy-based claim about absolute shtukas.

Next: compute the full integral quotient of divided-linear marks in normalized primitive coordinates, with the exact normalizing factors retained. Determine whether the four antipodal marks generate the entire lattice or leave a finite Smith defect.