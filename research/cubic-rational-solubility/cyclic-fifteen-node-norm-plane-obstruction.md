# A cyclic same-field model with fifteen ordinary nodes and a nonzero mixed trace

The [mixed-trace criterion](https://github.com/eliottcassidy2000/each-problem/commit/d4398426eb6e6f22173584458e6b83c4840a0342) cannot follow from one rank-six determinant-minus-norm chart, three smooth contacts, the exact fifteen ordinary nodes and the common cyclic cubic field alone. Here is a model over every number field E with a specified cyclic cubic field K/E. It does not impose the ambient transitive PG(3,2) system of all charts.

In split symmetric matrix coordinates let x=(x_0,x_1,x_2) be the diagonal, and set
```
D = [[1,2,3],[3,1,2],[2,3,1]];
C = [[6,2,3],[3,6,2],[2,3,6]];
F(M) = det M + (6/35) product_i (D x)_i.
```
The exact identity is product(Cx)−6 product(Dx)=35 x_0 x_1 x_2. Indeed on each coordinate plane the C factors are the D factors permuted and rescaled by 1,2,3; the xyz coefficient difference is 359−6·54=35. Both matrices are nonsingular (det D=18, det C=143), every entry and all their 2×2 minors are nonzero. Consequently the diagonal plane restricts to product(Cx)/35, with three noncollinear singular corners, all x_i nonzero.

## Entire geometric singular locus

* If M is invertible and singular on F, its adjugate is diagonal because the derivative of the product involves only diagonal coordinates. Hence M is diagonal. The three diagonal corners are exactly the possible points; they are singular in the ambient cubic because the off-diagonal first derivatives vanish there. On the projective diagonal plane the Hessian has rank two (two distinct lines through the corner); in the three off-diagonal directions the quadratic coefficients are −x_0,−x_1,−x_2, with no mixed block. Hence each is ordinary.
* If M has rank two and lies on F, at least one D-factor is zero. With two zero factors the adjugate cannot cancel; with exactly one, cancellation would require a rank-one matrix to equal a nonzero diagonal matrix proportional to that row of D, of rank three. Thus none are singular.
* At rank one M=vvᵗ, exactly the points where two factors vanish are singular. The three conics Σ_j D_ij v_j²=0 are smooth. Each pair has four distinct transverse intersections because their common kernel on the squared coordinates has no zero entries, and det D excludes triple intersections. At such a point the determinant has rank-three quadratic normal form transverse to the Veronese surface: after a congruence and choosing a nonzero pivot, it is the determinant of the normal symmetric 2×2 block to second order. The two contact gradients are independent on the two-dimensional Veronese tangent space. Their product gives a nonsingular tangent quadratic; using the two contact equations as tangent coordinates gives the direct sum with the rank-three normal form. All twelve are ordinary. Each conic on the rank-one Veronese is an actual rational normal quartic through eight of these nodes.

## Literal cyclic descent and scope

Cyclic simultaneous permutation of rows and columns preserves the cubic and cyclically permutes both the contact factors and the three diagonal corners. Twist by this permutation through Gal(K/E). Concretely the ambient space descends as the trace-self-adjoint endomorphisms of the E-vector space K with its trace pairing; after choosing an E basis this is an ordinary symmetric determinant chart up to a fixed nonzero factor. The diagonal subspace descends to the multiplication operators K. There D and C are invertible E-linear maps (linear combinations of the three cyclic embeddings, equivalently of the automorphisms on K). Their products descend as norms; the restriction of F is N_{K/E}(C x)/35. The outside-node triple and the contact triple both have exactly splitting field K, and their inverse equations and pair spectra hold. Nevertheless the descended outside-node plane has no E-point, hence does not supply an E-line. The ambient cubic may have E-points by other means. Any positive theorem in the Singer/Petersen setting must use data beyond this single marked chart, for example compatibility with another genuinely physical chart.

Archive lenses:
- [Mondrian net label injectivity](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/euler-mondrian-24-cell-153-net-label-injectivity.md): re-check distinct physical witnesses after squared-coordinate lifting.
- [Repeated-cusp endpoint profiles](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-4340-u-zero-repeated-cusp-planar-jacobian-extinction.md): retain transverse type rather than just a count of degenerate sites.
- [Selector-origin cut](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/fc3_selector_origin_bipartition_phase_bridge_thm3278.py): the local marked origin need not determine all other coupled charts.
