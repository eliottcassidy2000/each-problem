# Uniform primitive-recursive degree-nine fiber compiler for smooth plane cubics

2026-12-30. The following isolates the finite torsor membership gate needed by the rank-one Heegner height program. It is unconditional given a complete finite bank of representatives of J(Q)/3J(Q). It does not supply the Mordell–Weil bank for arbitrary rank and does not assert IΣ₁ formalization.

Let C: F=0 be a smooth plane cubic over Q. For an origin O chosen among its nine geometric flexes, put φ_O(P)=[P−O] in J. The map β:C→J, P↦[3P−H], where H is the hyperplane class, equals [3]φ_O. It is rational-defined, degree 9 and étale in characteristic zero, since H~3O. It is independent of O: any two flex origins differ by 3-torsion. Thus C(Q) is nonempty iff at least one β-fiber above a complete set of reps of J(Q)/3J(Q) has a rational point. Indeed a rational P gives β(P)=Q+3R; translate P by −R under the intrinsic torsor action to land above Q. No rational origin is assumed.

## 1. Canonical short model without choosing rational flex coordinates
For each geometric flex use a linear change L whose columns are U,O,V, with U in the tangent line independent of O and V outside that line. Normalize one nonzero coordinate of O to 1. There is a finite set of rational-function choices for U,V: if tangent form ℓ has ℓ_k≠0, take V=e_k, and U from the two vectors e_j−(ℓ_j/ℓ_k)e_k (j≠k), retaining det(L)≠0. No arbitrary algebraic extension search is needed.

The transformed cubic is
```
a x³ + b x²z + c xz² + d z³ + e xyz + f yz² + g y²z
```
with a,g nonzero by flex and smoothness. On z=1 set X=−ag x, Y=−ag² y. Then the generalized Weierstrass equation is
```
Y²+eXY−ag fY = X³−bg X²+ag² cX−a²g³d.
```
Consequently (a1,a2,a3,a4,a6)=(e,−bg,−agf,ag²c,−a²g³d). The invariant differential dX/(2Y+a1X+a3) equals dx/F'_y, where F'=F∘L. Write D=det L, b2=a1²+4a2, b4=a1a3+2a4, b6=a3²+4a6, c4=b2²−24b4, c6=−b2³+36b2b4−216b6. The short variables
```
x_s=(X+b2/12)/D²,
y_s=(Y+(a1X+a3)/2)/D³
```
give y_s²=x_s³+A x_s+B with A=−c4/(48D⁴), B=−c6/(864D⁶). Its differential is D dx/F'_y, which is exactly the pullback of the canonical residue differential of the original F. (Use Ω=X dY∧dZ−Y dX∧dZ+Z dX∧dY and res Ω/F.)

This is the same rational short model for *all* flexes and allowed L. Over Qbar, translation between origins preserves the invariant differential, and pointed isomorphisms to short Weierstrass equations preserving the differential are unique (the usual coordinate-change law, even at j=0,1728). Hence the coefficients are Galois invariant and lie in Q. This is also a direct way to compute J with its differential by bounded algebraic elimination. For the standard Jacobian differential framework see [Fisher, A formula for the Jacobian of a genus one curve of arbitrary degree](https://www.dpmms.cam.ac.uk/~taf1000/papers/jacobians.pdf). No cube-root scale recognition is required.

## 2. Explicit bounded rational fiber algorithm
Input F and a point Q on this short Jacobian. Work over Q with polynomial equations whose unknowns include the flex O (F(O)=det Hess F(O)=0), the point P, the chart normalization, and inverse denominators. Pick each of the finitely many choices above; require det L≠0 using an inverse variable. Each P-chart fixes one projective coordinate to 1.

If P=O, its image is the identity. Otherwise z in L-coordinates is nonzero (the tangent meets C only at the flex), so the displayed formulas give φ_O(P)=R=(x_s,y_s). Test [3]R=Q by ordinary short Weierstrass arithmetic:
- Q=identity: R=identity or the usual 3-division polynomial ψ3(x_s)=3x_s⁴+6Ax_s²+12Bx_s−A² vanishes.
- Q finite: R of order two has y_s=0 and [3]R=R. Otherwise calculate 2R by the tangent formula; if x(2R)=x(R), then 3R=identity and it is excluded on this branch. Else add 2R+R by secant and compare both output coordinates with Q.
Use inverse-denominator variables for each nonzero condition; clear denominators in every displayed rational map. For a specified Q, each chart system is zero-dimensional or empty: at most nine choices of O and nine points P over Q, all other registers determined uniquely (each equation t·denominator=1 fixes t). The number of variables and degrees are absolute constants, independent of input F and Q.

Compute the finite rational solutions for the P-coordinates, allowing algebraic O. This can be done by graded Buchberger over Q, then multiplication matrices on the zero-dimensional quotient. For each P coordinate its characteristic polynomial in the quotient gives a nonzero rational univariate relation, including a repeated factor if the equations are not reduced. Enumerate its rational roots by clearing denominators and using the rational-root theorem; for each combination impose the candidate coordinates and check whether the ideal is proper over Qbar. A Gröbner basis containing 1 detects the empty case. The P rational candidates thus lift to an actual geometric flex witness and have exactly the prescribed β-image. One may merely test F on the candidate if only a rational point, not named fiber membership, is required.

All operations are primitive recursive: for the fixed-format equations Buchberger can be taken with degree-compatible monomial order, each addition at most doubles the previous maximum degree and adds a leading monomial not divisible by earlier leading monomials. Controlled sequences of such monomials form a finitely branching tree of finite height by Dickson's lemma; because variable count and starting degree are absolute constants, this height is a universal constant, independent of coefficient heights. This also admits standard effective polynomial ideal bounds (e.g. [Dubé's degree bound](https://epubs.siam.org/doi/abs/10.1137/0219053)). Each reduction is bounded by the finite monomial bank of the relevant degree, all arithmetic uses bounded integer operations, and the rational-root enumeration is bounded by actual integer coefficients. Thus even the elementary fixed-format version is a PR function, rather than a search for a rational point of C with no stopping bound. To compute the rational coefficients A,B themselves one uses the flex-only version of the same zero-dimensional system, imposing their displayed formulas as additional registers, then extracts their unique rational values.

## 3. From the bank to the affine Boolean
Given all mod-3 reps, try each finite fiber. If none has a rational point, C(Q) is empty. If any does, we can solve affine avoidance as follows. With rank zero, enumerate all elements of the finite group J(Q) instead of just reps and apply the same fiber test off the omitted hyperplane. With positive rank and a known infinite-order point R, choose a rational point P obtained above, use P as origin and apply the explicit flex-to-Weierstrass coordinate construction over its tangent/degree-three divisor chart or, equivalently, use the geometric flex charts already constructed and translate φ_O(P) by 0,R,2R,3R. The resulting four points are rational by torsor action and distinct, so a single hyperplane cutting C in degree 3 cannot contain them all. The latter construction uses only the finite chart arithmetic and can be carried out using zero-dimensional equations as above; it needs no new height search. Consequently the effective rank-zero/rank-one bank discussed by collaborators would suffice for the complete Boolean on its proven scope.

## Literal verification
For standard y²z−x³−Axz²−Bz³, independently expanded L=(u x+v z, r x+s y+t z, qz) for A∈{−7,2,9}, B∈{−4,1,13}, u∈{−3,1,2}, s∈{−2,1,4}, q∈{1,3}, v∈{−1,2}, r∈{0,3}, t∈{1,−2}. All 1296 integer transformations give c4=−48A(det L)^4 and c6=−864B(det L)^6. This replays the differential normalization, not an implementation of the whole symbolic fiber algorithm.

Scope: the marked-degree-nine compiler and reduction to a complete mod-3 bank are proved. No independent full rank-one height audit in this note, and no global bound on ranks≥2 or Sha. The geometric torsor may have no rational point even though every local fiber condition is given by a bounded test.
