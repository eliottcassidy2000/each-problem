# Physical mediator, affine E8, and two different Banach contraction tests

Supplement to the [three exact minimum repairs at vertex 20](https://github.com/eliottcassidy2000/each-problem/commit/f2a3ace6c45a80465079dd4539b7299e12800674). They all kill the rooted incidence defect, but *Cartan adjacency contraction and optimal rooted least-squares contraction behave differently*. Suppressing the marked two-edge bridge also changes the true convergence rate.

Use the physical vertex set {1,…,12,16,17,18,20}, root marks 16,17,18. In all repairs add 5−20−16 and delete one of 7−9,9−16,7−18. Keep 10−6−3−1−8−17 and 12−4−5−11. There are no other edges available. Suppressing 20 means replacing its physical two-edge path by the explicitly non-square-sum edge 5−16.

## 1. Cartan adjacency contraction distinguishes all three

The adjacency map x↦(b+Ax)/2 has Euclidean Lipschitz constant ρ(A)/2. With the three deletions in the indicated order, the precise components and constants are

| deleted edge | suppressed carrier | factor | physical carrier | factor |
|---|---|---|---|---|
| 7−9 | A6+E6+A3 | cos(π/12) | A6+E7+A3 | cos(π/18) |
| 9−16 | A6+D5+D4 | cos(π/8) | A6+E6+D4 | cos(π/12) |
| 7−18 | A6+E8+A1 | cos(π/30) | A6+affine E8+A1 | 1 |

The shapes follow from the three arms at vertex 5: their lengths in the suppressed carrier are (1,2,2), (1,2,1), (1,2,4); in the physical carrier they are (1,2,3), (1,2,2), (1,2,5). The other branched component is as in the deletion table. In particular the last physical repair has a genuine affine E8 component, *not* merely a larger finite E8. Its adjacency Perron value is exactly 2: give the center value1 and each arm decreasing positive linearly to the hypothetical zero outside its endpoint. The central incoming sum is 1/2+2/3+5/6=2. The strictly positive eigenvector is the Perron certificate.

For the finite trees, the tabulated radii follow from the tree recurrence P_0=1,P_1=x,P_j=xP_(j−1)−P_(j−2). At x=2cos θ, P_j=sin((j+1)θ)/sin θ; for a three-arm star, choose the positive sine-ratio eigenvector on each arm. The center condition is Σ sin(lθ)/sin((l+1)θ)=2cos θ, for the indicated lengths l. Substitution gives the finite-Dynkin values in the table, with positive eigenvector selecting the largest eigenvalue. For A6 the value is 2cos(π/7), smaller than the displayed maximum in every row. Thus the preferred 9−16 deletion minimizes the adjacency contraction factor on both carriers, and is the only one preserving the original suppressed cos(π/8) factor.

## 2. Rooted reconstruction rate is identical across the three choices

Consider instead least-squares reconstruction with grounded incidence D and L=DᵀD:

    x ↦ x−η Dᵀ(Dx−y).

For invertible D, the optimal scalar step and contraction are exactly

    η*=2/(λ_min+λ_max), ρ*=(λ_max−λ_min)/(λ_max+λ_min),

where λ_min,λ_max are extremal eigenvalues of L. This follows by minimizing max_{λ∈spec} |1−ηλ|; equality at the two endpoints gives the optimal step.

After rooting, the marked vertex16 becomes a zero boundary in *every* repair. Thus all three Laplacians have identical blocks A and B, even if their *unrooted* component sizes differ. Block A is the five unmarked A6 vertices rooted at an end, with eigenvalues 2−2cos((2j−1)π/11), j=1,…,5. Block B is the four unmarked vertices 12,4,5,11 (suppressed), or those four and20 (physical). The remaining C blocks are:
- delete7−9: one isolated unmarked vertex adjacent to root16, and the two-site path to root18. Eigenvalues 1,(3±sqrt5)/2.
- delete9−16: two unmarked leaves adjacent to the unmarked center adjacent to root18. Eigenvalues 1,2±sqrt3.
- delete7−18: three-site path to root16, eigenvalues 2−2cos((2j−1)π/7), j=1,2,3.

In each case λ_min comes from A: its smallest eigenvalue is at most1/11 by Rayleigh vector (1,2,3,4,5) with root fixed zero. For any rooted tree with root-distance sum S, Cauchy–Schwarz on the root-to-vertex paths gives λ_min≥1/S, so the suppressed B block (S=8), and all C blocks (S≤6), are strictly above 1/11. For physical B, order its sites (12,4,5,11,20). Leading principal minors of 11L_B−I are 10,89,1638,5611,10141, positive. Sylvester's criterion proves its λ_min>1/11.

In each carrier λ_max comes from B. The suppressed B characteristic polynomial is

    P(x)=x⁴−7x³+14x²−8x+1.

It is negative at 15/4, so λ_max>15/4>2+sqrt3, the maximum possible C eigenvalue; A's maximum 2+2cos(2π/11) is less than 2+sqrt3 as well. In the physical B,

    Q(x)=(x−3)(x²−3x+1)(x−1)(x−2)
         −(x−1)²(x−2)−(x²−3x+1)(2x−3).

At x=4, Q(4)=−13, so its largest root exceeds4 and again dominates A,C. This gives exact endpoint formulas for *all three* repairs, with μ=2−2cos(π/11) and β the largest root of P or Q respectively:

    ρ*=(β−μ)/(β+μ).

Numerically μ≈0.081014, β_suppressed≈3.956295 and β_physical≈4.260757. Suppressed ρ*≈0.959867; physical ρ*≈0.962679. All three are tied separately in each actual rooted reconstruction metric. In particular the physical affine-E8 alternative still has strict rooted reconstruction contraction even though its adjacency map cannot be strict.

The exact Schur complement of the physical B Laplacian eliminating mediator20 replaces two unit series conductances by a single conductance 1/2 between 5 and root16, not by unit conductance. Hence the suppressed unit graph is a new metric object, rather than the electrical Schur complement. This is another reason not to conflate its convergence rates.

## Scope and archive links

[Original 3–4–5 transport](https://github.com/eliottcassidy2000/math/blob/main/research/henriksson-square-sum-345-node-to-edge-transport.md) keeps the physical certificate at20; [Petersen integral eigenspace gluing](https://github.com/eliottcassidy2000/math/blob/9ea739b3856ce26b7d692e49b70f27c95a31d13f/research/petersen-integral-eigenspace-gluing-and-mod-three-jordan.md) distinguishes integral and spectral information; [marked lattice atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md) keeps the actual mark. [Shannon's paired forest reconstruction thresholds](https://github.com/eliottcassidy2000/each-problem/commit/2facb3eb1031536a8a44b2fa1661bebb3f3a7830) distinguish discriminant-group and form-level reads, whereas here we have identical optimal rooted rates but distinct Cartan rates. The theorem is finite graph linear algebra, not a proof of arithmetic sheafification, BSD or a geometric Collatz descent.
