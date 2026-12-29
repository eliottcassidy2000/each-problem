# From the announced cubic inverse to a quintic inverse: exact polynomial Keller families

## Scope and source
This is an independent algebraic extension of the supplied [pinned explicit 24-variable cubic-homogeneous reduction](https://github.com/wtho704/explicit-cubic-homogeneous-jacobian-counterexample/tree/45a7616fdf5a20c065564f2676190093722696b9), whose derivation attributes its three-variable seed to Alpöge–Fable. It is a three-variable construction, not a planar Jacobian theorem. The degree below is degree of the inverse root equation, not total polynomial degree of the map. No priority claim.

## Cubic seed: exact simple-root cover
For x≠0 put w=1/x, v=w+y. The supplied seed (a,b,c) with r=1+xy has
c=2x−3x²y−x³z,
b=2w+4v−3cv²,
a=v²+vw−cv³.
Consequently P(V)=cV³−2V²+bV−2a satisfies P(v)=0 and P'(v)=2w. The determinant of (v,w,c) with respect to (x,y,z) is −x, and of (a,b,c) with respect to (v,w,c) is 2w; hence det DF=−2 by polynomial continuation. This is a direct independent determinant proof.

For every simple finite root v of P, w=P'(v)/2 is nonzero and gives exactly one inverse point x=1/w, y=v−w, z=(2x−3x²y−c)/x³. Conversely all nonzero x preimages arise this way. The x=0 sheet occurs exactly when c=0: y=b, z=a−4b². It is the simple root at infinity of the binary cubic cV³−2V²W+bVW²−2aW³. Thus over an algebraically closed characteristic-zero field the fiber cardinality is exactly the number of simple projective roots: 3 generically, 1 on the double-root stratum, 0 on the triple-root stratum. The missing triple-root targets have c≠0, b=4/(3c), a=4/(27c²). The discriminant is 4b²−4cb³−64a−108c²a²+72cab. The supplied rational collision is the two finite roots ±1/2 and the infinity root at a=−1/4,b=c=0.

## General degree d≥3
Let d≥3, p=d−2, A a nonzero rational constant, and
 C=−A[2(d−1)²+p]/[d(d−1)].
On x≠0 set w=1/x, v=w+x^(d−3)y and define
 c=A x+C x^(d−1)y−x^d z,
 b=A w^p+(d−1)A v^p−d c v^(d−1),
 a=c v^d−A v^(d−1)+bv.
Here a is twice the supplied seed's first coordinate at d=3,A=2. Define the map on all x by the polynomial extensions below.

Write r=1+x^p y, so v=r/x. Then
 b=x^(−p) [A+(d−1)A r^p−d(A+C x^p y−x^(d−1)z)r^(d−1)].
The bracket has zero constant term in x^p y and the z term is divisible by x^(d−1), so b is polynomial. At x=0 its value is A p y/(d−1) by the chosen C. Also
 d a=A v w^p−A v^(d−1)+(d−1)b v
     = (r/x)[A x^(−p)(1−r^p)+(d−1)b].
The inner bracket is polynomial; its value at x=0 equals −Ap y+(d−1)Ap y/(d−1)=0, proving a polynomial too. For d≥4, the bracket has linear x coefficient d(d−1)z (only b's z contribution survives to first order); hence a(0,y,z)=(d−1)z. For d=3 the quadratic y term also survives, giving the supplied seed after normalization.

The inverse root polynomial is P(V)=cV^d−A V^(d−1)+bV−a. P(v)=0 and P'(v)=A w^p. At fixed c, a_v=P'(v)+v b_v and a_w=v b_w, so determinant of (a,b,c) wrt (v,w,c) is P'(v)b_w=A² p w^(2p−1). Meanwhile det ∂(v,w,c)/∂(x,y,z)=x^(d−5)(−x^d)=−x^(2d−5). Since 2p−1=2d−5, their product is the nonzero constant −A²p. Polynomial continuation settles x=0. Normalization by the linear part, or simply scaling an output coordinate, makes determinant one.

For d≥4 there are explicit distinct rational points
 (1,0,A), (0,d(d−1)/p,A).
The first has w=v=1,c=0,b=Ad,a=A(d−1); the second has the very same output by the x=0 formulas. In particular d=5,A=2 gives c=2x−(7/2)x⁴y−x⁵z, exact det −12, collision
 (1,0,2), (0,20/3,2) ↦ (8,10,0).
For generic target with c≠0, each of d distinct roots v has precisely p distinct choices of w satisfying w^p=P'(v)/A. Each determines x,y,z uniquely by the displayed coordinate transforms. Thus generic algebraic degree is exactly d(d−2): 3 at d=3, 8 at d=4, 15 at d=5, 35 at d=7. This is a literal higher inverse-degree family, with an extra p-fold derivative-root cover. It is not a five-sheet analogue of the cubic; a compatible five-sheet construction would require a different chart.

Independent sparse integer-polynomial check: clear the denominator d(d−1) of all three coordinates, expand using exponent vectors, differentiate and take the six-term determinant. For A=2, d=3,4,5,6,7,9 every Laurent negative exponent cancels and the only determinant monomial is constant −4(d−2)[d(d−1)]³. For d=5 the counts of monomials in (a,b,c) are (11,10,3). The check independently evaluates (1,0,2) as (8,10,0); the x=0 derivation gives the second point. Exact theorem proofs above do not rely on the finite test.

## Relation to 24-piece Mondrian and 3→5
The [Mondrian repository](https://github.com/FreemanSlaughter/perfect-mondrian) is a different finite-certificate problem: reported minimum-count exclusion is computer-assisted, while the construction is exact. Its 24 arises from a graph search; the supplied BCW lift's 24 is 3+2·7+6+1, preserving collision and determinant under stable equivalences and homogenization. Equal numbers do not identify the constructions. Their actual shared pattern is a finite certificate that preserves the defining obstruction under a controlled change of coordinates.

The 3→5 transition here has a mathematically literal interpretation: raising the inverse polynomial degree from three to five forces a derivative-root factor of size three in this family, making 15 total sheets. It preserves the local Jacobian property but not global injectivity. This separates finite certificate and full symmetry, analogous to the marked 3→5 Moore comparison; it does not prove any Moore, Fermat, Pollock or dimension-two Jacobian assertion.
