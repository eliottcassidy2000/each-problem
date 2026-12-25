# Affine-relation fuel theorem for ordinary Collatz, including integral changes of observer

This is a higher-rank extension of [the exact reflected dyadic fuel](https://github.com/eliottcassidy2000/each-problem/commit/7536e8aced87c9dde0a2583e7917eabe8d5ccbfc). It allows different odd counts, many synchronized positive-integer trajectories, changing rational affine reference relations, and integral basis changes.

Let X=(x_1,...,x_d) be actual integer states. On a prescribed common h-step window, each row has a fixed affine map, so

X'=(D X+B)/2^h, D=diag(3^k_i), B integral.

A reference relation A X=c, with rational coefficient matrix A of r rows and rational column c, transports by

A'=A D^(-1), c'=(c+A'B)/2^h.

This is the unique substitution of the affine transition into the reference relation without rescaling the rows. Its **actual residual** e=A X−c transforms exactly as e'=e/2^h, independent of the odd counts. Since D has odd determinant, the coefficients' dyadic denominator depths are unaffected by this slope transport.

For nonzero rational residual vector e define ν(e)=min_i v₂(e_i), with v₂(0)=+∞. It equals the dyadic content of the row residuals. If the coefficients and reference constants at time t have dyadic denominators of depth at most D_t (i.e. 2^D_t A_t and 2^D_t c_t are 2-adic integral), then actual integer X_t forces ν(e_t)≥−D_t. Since exact coherent transport spends t in valuation,

**t ≤ ν(e₀)+D_t.**

In particular a fixed finite-depth observer cannot carry even one nonzero initial relation residual for indefinitely many physical steps. Unbounded numerical heights do not remove the necessary linear denominator depth. Exact relations (e₀=0) are the explicit exception: they transport but leave no nonzero residual to price.

## Changing the reference basis

The conclusion survives all integral unimodular changes of the row basis. For any matrix U in GL_r(Z₂), ν(Ue)=ν(e), because both U and U⁻¹ are integral. Thus after changing row basis at will the total physical fuel is unchanged.

More generally a nonsingular integral change M can at most increase the content by v₂(det M). In fact

ν(e)≤ν(Me)≤ν(e)+v₂(det M),

the upper bound following by applying the integral adjugate to Me: adj(M)Me=det(M)e. If each transport of duration h_i is followed by such a matrix M_i, keeping all row constants in the same changed basis, then

**Σ h_i ≤ ν(e₀)+D_final+Σ v₂(det M_i).**

This is a necessary ledger inequality for any nonzero residual. Equality in the determinant upper bound can occur (for example diagonal (2^a,1,...,1) on the first coordinate vector). Multiplying the entire observer by nonunits is permitted algebraically but consumes the stated determinant budget; it is not creation of new physical seed bits.

For a rational negative-slope two-row mirror y=m x+c, with m,c dyadically integral, the scalar line transport y'=3^(l−k)m x'+(3^l c+B_y−3^(l−k)mB_x)/2^h is obtained by a unit row rescaling; the same content loss applies even when the two odd counts differ. Actual positive trajectories are not constrained to any fixed coherent reference line, so the theorem does not rule out all general encodings or Turing completeness. It isolates precisely the missing refill in affine reference-based models.

Archive lenses: [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [signed shift Smith seam](https://github.com/eliottcassidy2000/math/commit/577a307933acf7759b24c8d7d44a99b78be37afe), [graded toric image](https://github.com/eliottcassidy2000/math/commit/7652a0b409bd1039795c42d68725c1fdf77668d4). The [Pisot Smith staircase](https://github.com/eliottcassidy2000/each-problem/commit/2f378e8c26d50f1590f2063859370ba23f0a4742) is a useful parallel: an integral change of basis is not the same thing as adding conductor height.
