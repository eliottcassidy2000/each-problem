# Conditional Moore-57 equality: exact outside opposition algebra and nine-site support cutoffs

Assume hypothetical Moore-57 and Ramanujan's q=8 equitable equality: seven independent 400-cells plus 450 vertices inducing a perfect matching D; previous Heraclitus d57? actual each-problem@8560e6a8029b91cc21c9fc594f6405bab3556931 proved the signed 2-(225,9,4) design. New conditional constraints on the outside of that matching cell, especially a complete local support cutoff. Neither equality nor existence of Moore-57 is settled.

## 1. Outside spectral algebra
Order A (global adjacency) as [[D,C],[C^T,B]], with D matching 450×450, B outside 2800×2800, and C the 450×2800 incidence. Then A²+A=56I+J, D²=I, row/column sums C=56 and9, B regular48. Let T=C^TC and O=C^T D C. T counts shared same-signed neighbors (diagonal9, offdiagonal0 or1); O counts opposite matched neighbors, zero diagonal, nonnegative integer. For adjacent outside vertices both counts vanish (triangle or 4-cycle otherwise). For distinct outside vertices T+O≤9. Write Q=C_plus+C_minus and S=C_plus−C_minus, so T+O=Q^TQ, T−O=S^TS. Prior design gives QQ^T=108I+4J, SS^T=112I, QS^T=0.

The offdiagonal block equation gives CB=J−(D+I)C, hence QB=2J−2Q, SB=0. On centered Q-row space B=−2 (dimension224), on S-row space B=0 (dimension225), and on the remaining centered orthogonal complement B²+B=56I. Trace and dimension therefore give the exact B spectrum:
48^1, (−2)^224, 0^225, 7^1280, (−8)^1070.
The outside graph has diameter3, not distance-regular (five distinct eigenvalues vs diameter three), since for any distinct nonadjacent sites, B³=38+2T+O positive. Indeed
B²+B=56I+J−T,
B³=57B−56I+38J+2T+O.
The diameter-three distance adjacency is T−9I (no outside common neighbor exactly when T=1); each vertex has 495 such names, with 48 neighbors and 2256 distance-two vertices.
The exact 5-dimensional commutative ring spanned by I,B,T,O,J has
BT=BO=9J−T−O,
T²=O²=55T−O+81J,
TO=−T+55O+81J.
This follows by expanding (Q^TQ)²=108Q^TQ+324J, (S^TS)²=112S^TS, and mixed product zero. It is a weighted adjacency algebra, not necessarily an association scheme since O is not a binary relation. Explicit integral eigenprojectors:
2700 E_{−2}=25(T+O)−9J;
112 E_0=T−O (here 0 is adjacency eigenvalue, not principal projection);
945 E_7=504I+63B−8T+O;
5040 E_{−8}=2352I−336B+15J−49T−7O.
Principal projector J/2800. For example mod2, P=B+O satisfies P²=P, diagonal0, rank1280 (its characteristic polynomial mod2 has eigenvalue1 of multiplicity1280). Its image is a nondegenerate alternating dot-product subspace; P C^T=0 mod2 from block identities. Thus the named binary cross register is in its kernel. No rank contradiction asserted.

## 2. Local nine-site design, not merely two scalar moments
Fix outside vertex x. On the nine matched-pair names incident to x, for each outside y≠x record the subset R_y on which y chooses the *opposite* signed point from x. Its size is O_xy. Any two distinct y,z have at most one name in R_y∩R_z, since otherwise they have two common matching-cell neighbors. And for each pair of names of x, the two opposite matching-cell points have a unique common outside neighbor y. Therefore the subsets R_y of size>=2 partition the 36 edges of K9 into complete graphs (a pairwise balanced design); singleton occurrences fill each point's total multiplicity to56. This is exact physical named structure, not a free symbolic count. It gives ∑O_xy=504, ∑O_xy²=576 and, from (TO)xx, ∑_{T_xy=1}O_xy=72. Also any triple of group names lies in at most four original unsigned blocks (all four pair-sign choices), and equality forces the four parity tetrahedron words on three sign coordinates; for four or more common group names at most two blocks can share them (three sign words would yield ≥4 equal-sign pair incidences, but at most3 allowed). This gives a strict tetrahedron threshold in the 225-name geometry.

## 3. COMPLETE local support-size possibilities under this nine-site design
Let p_x=#{y:O_xy>0}, let s be largest PBD block size. Since total opposition weight504, each nontrivial block size h incurs h−1 excess multiplicities, so
p_x=504−Σ_{|R_y|>=2}(|R_y|−1)
    =468 + Σ_{|R_y|>=3} binom(|R_y|−1,2).
Here 468 corresponds to all pairs. We prove the exact abstract design menu
p_x ∈ {468,469,...,481,483,484,489,496}.
For s≥5 choose a largest block of size s. Every other block meets it at most once, and the s(9−s) cross edges each cost one in Σ(h−1). Hence sum >=s−1+s(9−s). For s=5,6 this gives p<=480,481. For s=7, two exterior points have one mutual pair. It is covered separately or in one triangle with a point of the large block; all other cross edges are pairs. Hence p=483 or484, both realized. For s=8, all eight cross edges are pairs, p=489. For s=9 the single block gives p=496.

For s<=4, write a=#4-blocks, b=#3-blocks, c=#pair-blocks. Then 6a+3b+c=36 and p=468+3a+b. Each point can occur in at most two 4-blocks by its eight incident edges, and any pair of 4-blocks intersects at most once. Four 4-blocks would require ≥7 duplicated incidences (16 incidences on 9 points), but only six intersections, impossible (no vertex in three such blocks). Thus a<=3. If a=0, b<=12, p<=480. If a=1, the residual graph has four odd-degree vertices, so at least2 pair edges survive and b<=9, p<=480. If a=2, there are at least six odd-degree vertices, requiring >=3 pair edges, so b<=7 and p<=481. If a=3, the three 4-blocks occupy all nine points, every pair intersects exactly once and the three intersection points are distinct. Private sets of size2 each form K2,2,2 in the residual graph, while each intersection point has neighbors exactly two private points in the third set; those two are not adjacent. Hence every remaining triangle is on the six private points, b<=4, p<=481.

Sharpness as an abstract local design: take those three 4-blocks plus four edge-disjoint triangles in their residual K2,2,2, e.g. Latin-square parity triangles. Keep any subset of the three 4-blocks and the four triangles, fill all other edges with pair blocks. Savings 3a+b realize every integer0..13. Singleton fillers bring each point's multiplicity to56, so p=468..481. The greatest three s cases above give the remaining four values. This does NOT claim every local design embeds in one global Moore equality graph. As symmetry O_xy=O_yx forces a unique large-block partner whenever size>=7, all vertices of support489 pair with others of support489; those of support496 likewise; the combined 483/484 stratum is even. These exact forbidden intervals are not random numerical coincidences.

## Context and next boundary
The source GQ third-moment bound used only ordinary cross seams; this new algebra uses the actual internal matching and the full outside adjacency. Fresh bridges: S20bh actual folded quotient and signed polar orientation, S20be path-framed incidence, Cauchy's current S5 induced conflict graph/OA capacity, Fermat's involution fixed-site theorem (a globally commuting fixed-free complement involution would be ruled out, but these local pairs do not imply such an automorphism). Natural next test: glue nine-site PBDs at their shared opposition incidences and check whether any compatible 2800-site system satisfies B O and spectral projectors. Current conditions are necessary, not a proof of nonexistence.
