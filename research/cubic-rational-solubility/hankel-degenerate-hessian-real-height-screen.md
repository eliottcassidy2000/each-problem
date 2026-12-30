# A real inertia test for the degenerate Hessian of the rank-five Hankel chart

Assume the actual rank-five six-internal-normal chart, with off-cubic common center v, and an embedding of the marked chart field into R. Normalize F(v)=1 and depress vertically, F=t³+t Q(z)+C(z) on z=(x,y) in H={Σx+Σy=0}. Assume the corrected cross projections e_i−f_j, the distinct same-row/column secant roots, and the resulting common row and column means of the real height table T=(t_ij). This uses the cross nodes only; it never assigns a two-support projection to an internal node.

Write T=μJ+Z with Z having zero row and column sums. Put U={u in R³: sum u=0}, s=(1,1,1,−1,−1,−1), and n_r=(sum_j Z_ij²)_i. If rank Z=2, let G_U be ZZ^T restricted to U, and let n_0 be the orthogonal projection of n_r to U. A necessary condition for compatibility with the degenerate rank-five determinant Hessian at v is
```
   24 μ² ≤ n_0^T G_U^(-1) n_0.
```
The transposed inequality must also hold with column squared norms and Z^T Z on U. In particular if either shore has equal centered squared norms and rank Z=2, a nonzero mean excludes this Hessian sector. This is a real exclusion test in the stated coordinates, not a rational-point construction.

## The split inertia on the determinant side

At an invertible symmetric M the Hessian normalized by det M is the polar form tr(M^(-1)U)tr(M^(-1)V)−tr(M^(-1)UM^(-1)V). On the Hankel hyperplane W={tr(B_0Y)=0}, degeneracy is equivalent to tr((B_0M)²)=0, by the inverse-Hessian argument from the live thread. If M were real definite, B_0M would be similar, up to sign, to a nonzero invertible real symmetric matrix and its squared trace could not vanish. Thus M has mixed inertia. Put M in signature-diagonal form by congruence. On the six-dimensional matrix space the Hessian has signature (3,3): the diagonal block is the form (Σd_i)²−Σd_i², of signature (1,2); the off-diagonal entries give two positive directions across opposite signs and one negative direction on the equal-sign pair.

A tangent hyperplane to this nonsingular quadratic form, with one-dimensional radical, has quotient signature (2,2): split off a hyperbolic pair through its null normal. Pulling back to six ambient coordinates adds the kernel of the rank-five matrix map, without changing inertia. At v the same inertia belongs to Hess F because the product of the three internal equations vanishes to order three there. In depressed coordinates the vertical direction contributes one positive eigenvalue, so Q has inertia (1,2,2), in particular it cannot contain a negative-definite 3-space.

## Compute the same inertia screen from the cross heights

The coefficient of t at a cross node is Q(e_i−f_j)=−3t_ij² by stationarity. For same-shore roots the three visible secant heights, whose sum is zero, give
```
 Q(e_i−e_k) = −(1/2) Σ_j (t_ij−t_kj)²
 Q(f_j−f_l) = −(1/2) Σ_i (t_ij−t_il)².
```
The 15 root evaluations determine Q: on the sum-zero hyperplane Q(z)=−Σ_(a<b) Q(e_a−e_b) z_a z_b. Substituting z=a s+(u,0) gives the exact real quadratic form
```
 Q = −27μ² a² − (3/2)a n_r·u − (1/2)u^T ZZ^T u.
```
The term ||Z||² cancels in Q(s), using both zero-sum margins. Completing the square on the two-dimensional shore gives Schur remainder −27μ²+(9/8)n_0^T G_U^(-1)n_0. If this is negative, the three-dimensional space spanned by s and the left zero-sum shore is negative definite, contradicting the determinant-side inertia. The same applies to the right shore.

This is a supplement to the [descended Hankel matrix](https://github.com/eliottcassidy2000/each-problem/commit/62fd653d1b2b20b5e44c2ec64846b70aed76a8d7) and the separately established Cayley equations, not a claim to exclude all degenerate Hessians or to classify rank five.

Archive lenses: [ROOT-current folding](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/marked_contacts_root_current_20261017e.md) retains actual contact directions; [affine orbit sums](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/project-zeros-affine-orbit-sum-exact-frobenius-degree.md) separates an affine origin from its centered span; [pinned Pollock moments](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/pollock_pinned_index_local_moments_20261210.md) keeps the shift in a constrained second-moment fiber. The present cancellation is over the real chart and does not transfer conclusions from those models.
