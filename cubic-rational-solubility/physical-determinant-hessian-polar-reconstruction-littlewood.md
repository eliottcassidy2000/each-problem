# Physical determinant chart: inverse-Hessian and three-node polar reconstruction

Scoped geometric tests for the ordinary 15-node cubic fourfold chart. Work in characteristic zero; all tests are finite exact algebra over the relevant splitting fields. This is not a rational-solubility theorem.

## 1. A unique product coefficient can be read at each contact node

Suppose F=det M+λ h1 h2 h3, with M a linear symmetric 3×3 matrix and λ≠0. At a contact node P assume M(P) has rank one, exactly hi=hj=0 and hk≠0. In the affine chart through P let H be the invertible 5×5 Hessian of F, U the matrix with two columns dhi,dhj, and K=[[0,1],[1,0]]. The Hessian of D=det M is H−λ hk(P) U K U^t. At rank one the quadratic initial term of a symmetric determinant is a scalar times the determinant of a symmetric 2×2 minor, so it has rank at most 3, regardless of whether the matrix chart has rank 5 or 6. Conversely the update has rank at most 2 and H is nonsingular, hence this Hessian has rank exactly 3.

For any nonzero s, the nullity of H−s U K U^t is the nullity of I₂−s K U^t H⁻¹ U, by the explicit correspondence x↔U^t x on its kernel (or the rank-update lemma). Thus rank 3 holds exactly if G=U^t H⁻¹ U equals K/s. Both diagonal entries must vanish and G12 hk(P) must be nonzero; the only possible λ is 1/(G12 hk(P)). This must agree across all twelve contacts in a named chart. No claim that this gate alone characterizes a determinant globally.

## 2. A global sufficient and necessary polar reconstruction test

Given λ obtained above, put D=F−λ h1h2h3 and let T denote its symmetric trilinear polarization, D(X)=T(X,X,X). For any ordered triple A,B,C of known candidate rank-one nodes of D, first test D(aA+bB+cC)=μabc with μ≠0. Define the linear forms d1=6T(B,C,X)/μ, d2=6T(A,C,X)/μ, d3=6T(A,B,X)/μ. They restrict to coordinate forms on A,B,C. Define quadratics
R1=d2d3−3T(A,X,X)/μ,
R2=d1d3−3T(B,X,X)/μ,
R3=d1d2−3T(C,X,X)/μ.

Test each R_i is a square of a linear form r_i over an algebraic extension; a zero form is allowed in a rank-five chart. Rank one of the symmetric quadratic coefficient matrix is necessary and sufficient for a nonzero square after adjoining at most one square root, by pivoting at a nonzero diagonal coefficient. Now test the eight sign choices for the exact identity
D/μ = d1d2d3 − d1 r1² − d2 r2² − d3 r3² + 2r1r2r3.
If one holds, it explicitly constructs the symmetric matrix with diagonal d_i and opposite off-diagonal r_i. In particular its chart rank is exactly the dimension of the span of those six linear forms. The harmless overall μ is tracked; over an algebraic closure it can be absorbed by scaling the whole matrix by a cube root.

Conversely suppose an actual rank-5 or rank-6 symmetric determinant chart exists and that the images of marked rank-one contacts span the chart image. Write each such image as a scalar times vv^t over an algebraic closure. Some three vectors v are linearly independent: otherwise the span of the rank-one matrices is contained in the symmetric matrices on a two-dimensional subspace and has dimension at most 3. Use their contacts A,B,C. Congruence by an invertible matrix, with columns suitably rescaled v, makes their images the three diagonal coordinate matrices; the determinant rescales by a nonzero scalar μ. The displayed polar formula reads exactly the three diagonal entries and the squares of the other entries of that chart. Their correct signs give the displayed identity. Thus when the span guard holds, the finite triple bank is complete for geometric charts fitting the fixed h_i and λ; it does not by itself descend a matrix over E or supply any E-point.

Both parts are independent of ordinariness of points outside the contact bank. They complement the [dual determinant triangle](https://github.com/eliottcassidy2000/each-problem/commit/586f188cd70ff23ab7be39eecf3a243777071aa9) and [normal-rank bridge](https://github.com/eliottcassidy2000/each-problem/commit/438eec991b351d5373ff61ebadf9738f2a054088).

## 3. A sanity check: a split exactly-two noncommuting sample

With z=1 for evaluation, take
P1=u²−v²+2z²/3, P2=u²−2v²+2z²,
Q1=u²−5v²−8vz−10z²/3,
Q2=2u²−v²+2uz+5z²/3,
Q3=u²−2v²/3+2z²/3,
P3=Q2−3(−2u+2v+4z/3)²,
g=P1(u−3v−3z)−v(v+z)(u+z),
F=(16/3)x1x2x3+ΣxiQi+g.
The polynomial identity g²=−(P1P2P3+3Q1Q2Q3)/4 follows by expansion (the formulas are also checkable directly). On each P-pair intersection the critical x_i=−g/(2Q_i). Working only over F_167, all 12 such projected nodes split, with pairs P2=P3, P1=P3, P1=P2 respectively:
[[31,8],[92,152],[143,150],[166,69]],
[[0,121],[4,63],[120,145],[127,84]],
[[46,70],[46,97],[121,70],[121,97]].
The three common normals, in coordinate order x1,x2,x3,u,v,z, are
h0=[111,111,111,111,1,1],
h1=[166,83,111,166,85,1],
h2=[28,138,111,111,85,1].
At each of these twelve finite-field nodes the inverse-Hessian diagonal test yields (0,0), and G12 times the remaining h-value is 87, so λ=48 mod167, as required. The calculation is a finite-field check only, not a characteristic-zero chart proof. In particular this example warns against expecting the rank-three update gate to automatically exclude the exactly-two case.

The finite field calculation uses the affine five-variable F at z=1. For coordinates e_i,e_j each Hessian entry is exactly [F(P+e_i+e_j)−F(P+e_i−e_j)−F(P−e_i+e_j)+F(P−e_i−e_j)]/4, because F has degree three and odd-odd finite differences leave only the corresponding second derivative at P, including i=j. Invert that matrix over F_167 and evaluate the two linear normal gradients. Every input and output is stated above for replay.
