# A five-direction primitive-recursive solver on a rational line at infinity

This is a constructive subclass of rational cubic solubility, not a general decision algorithm. It addresses the explicit-witness challenge in [Glazer's post](https://x.com/ElliotGlazer/status/2138068223518228938).

Let F(x) be a rational cubic and suppose a rational two-dimensional vector subspace U is supplied on which the homogeneous cubic part vanishes. Choose a rational complement and write coordinates (y,t), with t∈Q² along U. Then

F(y,t)=tᵀQ(y)t+B(y)ᵀt+C(y),

where Q(y)=Q₀+Σ yᵢQᵢ is a symmetric 2×2 rational affine matrix, B has degree ≤2, C degree ≤3. (A supplied line at projective infinity is exactly the input U.) 

**Theorem.** If some Qᵢ with i≥1 is nonzero and the span of Q₀,Q₁,… has dimension ≥2, F has a rational zero, found with a primitive-recursive explicit finite procedure. In fact the span hypothesis already implies the variable hypothesis. No arithmetic oracle is needed.

**Proof.** Select a nonzero variable matrix A=Qᵢ and a matrix D from the bank independent of A. For a two-vector p, the polynomial det(Ap,Dp) is not identically zero. If A is invertible, otherwise D A⁻¹ would send every vector into its own span, so would be scalar. If A has rank one, the putative vanishing implies im D⊆im A by considering the open set where Ap≠0; symmetry forces D to be proportional to A. Contradiction in both cases.

For p=(1,s), both pᵀAp and det(Ap,Dp) are nonzero univariate polynomials of degree at most two (homogeneity ensures the restriction does not become identically zero). Among s=0,1,2,3,4 there is one where neither vanishes.

Put a(y)=pᵀQ(y)p and choose r=(0,1), independent of p. Then b(y)=pᵀQ(y)r is not proportional to a(y) as an affine polynomial: otherwise the two linear functionals on the coefficient bank would be proportional, forcing det(Ap,Dp)=0. The nonzero coefficient pᵀAp makes a nonconstant. Thus the affine hyperplane a=0 contains a rational point y* with b(y*)≠0. Find it by solving for yᵢ, setting every free coordinate to zero, and, if necessary, trying one coordinate equal to one at a time. This bank suffices for an affine function. 

At that y*, substitute t=zr+wp, z∈{0,1}. The w² coefficient vanishes and the w coefficient is 2z b(y*)+pᵀB(y*). At least one of the two values is nonzero, since b≠0. Solve this linear equation for w:
w=−F(y*,zr)/(2z b(y*)+pᵀB(y*)).
Every step uses bounded loops, exact rational arithmetic, and rational Gaussian elimination, all primitive recursive for standard integer encodings. The procedure gives an explicit rational zero, including its affine coordinate (not merely a projective point at infinity).

## What remains after this test
The coefficient rank is invariant under choice of basis within the given U (congruence) and under change of affine complement: the cubic part has no pure U terms so the quadratic pencil transforms only by coefficient change. Rank ≥2 is an automatic yes, not an obstruction. If Q(y)=a(y)Q* has rank-one coefficient span, rational congruence diagonalizes Q*. 
* If Q* is nonsingular split over Q, choose nonzero isotropic p; Q*p≠0. Choose y with a(y)≠0, and then choose one of two t along a vector r paired with p. The same linear-fiber argument solves F. A square discriminant is decidable by bounded integer square-root search after clearing denominators.
* If Q* has matrix rank ≤1, pick a kernel direction p. If pᵀB(y) is not the zero polynomial, some y in {0,1,2}^d makes it nonzero, and the linear fiber solves F. If it vanishes identically, delete that coordinate without changing solubility. For Q=0 the same test applies in either direction; if B=0 delete both.
* The genuine unresolved branch for this strategy has a nondegenerate anisotropic constant binary form times an affine scalar (or a separate residual polynomial in fewer variables). One cannot infer a no-answer from failure of the polarization test.

## Relation to our prior constructions
The five slope choices come from excluding two quadratic wall polynomials, not a numerical coincidence with the Moore 3→5 transition. This is a literal finite wall arrangement of the kind in the 24-piece Mondrian scale-ratio ledger: simultaneous vanishing matters, and a finite rational grid escapes fewer than five bad directions. The named port pairing is analogous to the [two-coordinate Smith splitting](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9); the scalar rank alone does not identify the cross term. The [six-node cubic section](https://github.com/eliottcassidy2000/each-problem/commit/e127ad3) is a related marked line method, but the premise here is a supplied whole rational line in the leading cubic. The separate [linear compression of the Jacobian example] illustrates the complementary operation: a zero coefficient direction can be deleted, whereas a nonzero paired direction gives an affine witness. The method does not find an arbitrary rational line on an arbitrary leading cubic; that problem and a uniform PR bound in the anisotropic residual remain open.

## Higher-dimensional extension
For a supplied rational linear subspace U of dimension k≥2 at infinity, use k×k symmetric matrices. The same rank≥2 test works. Indeed if Ap and Dp are dependent for every p, then for rank A≥2 pick x,z with independent Ax,Az. Comparing x,z,x+z shows equal proportionality factors; comparing any vector with one of these extends the equality to all points with nonzero A-image, and adding a kernel vector to x,z shows D kills ker A. Rank one is treated by the common-image argument above. Thus a nonzero 2×2 minor of (Ap,Dp) exists as a quadratic polynomial. Multiply it by pᵀAp. This nonzero degree-four polynomial cannot vanish on the whole grid {0,1,2,3,4}^k. Select any p from that grid satisfying both conditions. Since a(y) is nonconstant and the two images independent, at least one coordinate vector r gives a second affine functional b not proportional to a: if every coordinate read were proportional to a, both coefficient vectors Ap,Dp would be collinear. Continue as before. The grid cost 5^k and all subsequent arithmetic are primitive recursive. This replaces the binary pencil by an arbitrary-dimensional named polar bank without a new arithmetic oracle.
