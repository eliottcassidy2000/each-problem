# The equal-root section: a Kirchhoff test and an exact hyperplane equation

Use the corrected four-support rank-five internal-normal chart and the [equal-root coefficient identity](https://github.com/eliottcassidy2000/each-problem/commit/9375f42579e412a47ae386a6543855b146a309a1). Over the label field write the nine cross lifts as P_ij=(e_i−f_j,t_ij) and v=(0,1). The six internal vectors, normalized at the actual guarded fourth node, are
```
 R_i=v+Σ_j a_ij P_ij,       C_j=v+Σ_i a_ij P_ij.
```
The same a_ij occurs twice because the row and column use the same Cayley root. Assume these are genuine nodes if applying the geometric consequences.

Let D_r and D_c be the diagonal row and column sums of A=(a_ij). The six projected columns, after replacing C_j by −C_j, are exactly
```
     L_A = [ D_r   −A   ]
           [ −Aᵀ   D_c ].
```
By the weighted matrix-tree theorem, including signed weights by polynomial continuation, the following are equivalent:

* The K_(3,3) spanning-tree sum tau(A)=Σ_tree ∏_(ij in tree) a_ij is nonzero.
* The projected columns have rank five.
* The actual six internal nodes span a P^4 that avoids v.

For the last implication, projection is then injective on their span: the full six lifts already have the relation ΣR_i=ΣC_j, so the span has dimension at most five before projectivization. The converse is equally direct. Their sole vector relation has all six coefficients nonzero, so *every five-subset* is independent. If tau vanishes this criterion does not rule out a P^4 that contains v. If the a_ij are all real of one strict sign, the 81 tree monomials have the same sign and no cancellation is possible. All claims here retain the actual lift and do not assert that signing can be chosen arbitrarily.

## Hyperplane and residuals

Put r_i=1+Σ_j a_ij t_ij, c_j=1+Σ_i a_ij t_ij. Solve Kirchhoff's equation
```
  L_A (φ,ψ) = (r,−c).
```
The right side sums to zero; with tau≠0 there is a solution unique modulo a common constant. The six-node hyperplane is exactly t=φ·x+ψ·y on Σx+Σy=0. Its marked cross-node residuals
```
  η_ij = a_ij [t_ij−(φ_i−ψ_j)]
```
have every row sum and every column sum −1, by the same equation. Therefore at least three cross nodes are outside this hyperplane, without computing any five-point determinants. The section and rank condition descend whenever the unordered partition and its six internal nodes do: the labeled potential calculation is just a way to obtain that intrinsic physical hyperplane. This gives no conclusion about other section singularities, determinantal splitting, or points over the ground field.

For the [−2025 rational smooth-contact example](https://github.com/eliottcassidy2000/each-problem/commit/0138a886aaf56ccefcf339bbb1704d9921754d52), the actual listed lifts give A=−[[77,11,7],[11,7,77],[7,77,11]]/231. The positive numerator graph has degree 95 on both shores and squared nontrivial singular value 4636; its tree sum is (95/3)(95²−4636)²=610005165. Hence tau(A)=−610005165/231^5. Here r_i=c_j=152/231 and one can set ψ=0, φ_i=−152/95, recovering the exact section 95t+152Σx_i=0.

Archive lenses: [Young fence tree](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/shannon-gilbreath-full-permutation-fence-tree-young-marks.md) keeps the actual tree edges; [weighted carousel](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/hadamard_weighted_laplacian_carousel_characterization_20261212.md) distinguishes a fixed weight from all-weight data; [named resistance sampler](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/lagrange-named-seam-sampler-exact-resistance-criterion.md) keeps both shores in a Schur solve. These are structural comparisons, not assumptions.
