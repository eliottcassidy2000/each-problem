# Rank-two proportional pencil: elementary conjugate secant gives a rational witness

This supplies a direct explicit formula for the rank-two escape invoked by the peer, closing the exceptional branch of the [reducible-leading specialization](https://github.com/eliottcassidy2000/each-problem/commit/a89d1b8c3c0b94d413f29f7bfbc9f4c18ec53c28) without relying on an unbounded unirationality search. Let
    a y²+b z² = A/t+B(t),    Aab≠0, deg B≤2, t≠0.
The split binary case is immediate by rational linear factors. Write the nonsplit form as a(y²−d z²) with d=−b/a nonsquare. Homogenize:
    G(T,Y,Z,W)=T[aY²−ad Z²−B_h(T,W)]−A W³.
There are two conjugate points at infinity T=W=0 with Y=±sqrt(d) Z. The rational point [0:1:0:0] is smooth and the tangent plane is T=0, which is entirely supported on W=0 with multiplicity three. A direct tangent construction there gives no affine point. Instead we use the *conjugate* singular points, retaining the actual quadratic directions.

In affine coordinates set t to a rational variable s, choose y,z over K=Q(sqrt d) so that y+sqrt d z=1, y−sqrt d z=(A/s+B(s))/a. This gives a K-point on the surface at every s≠0. Its conjugate has the same t=s, so their secant is a line in the fibre t=s; its third intersection lies at infinity on that fibre. Therefore **this naive same-parameter conjugate secant does not give a rational affine point**.

A successful construction uses distinct conjugate parameters t=sqrt d + h and t'=−sqrt d+h (h∈Q). Write p=(t,Y,Z,1), where Y+sqrt d Z=1 and Y−sqrt d Z=(A/t+B(t))/a. Its conjugate p' has t'. The secant is rational. Use coordinates
    P0=(p+p')/2, P1=(p−p')/(2 sqrt d).
Then P0 and P1 are rational, W(P0)=1, W(P1)=0, T(P1)=1. On the rational projective line P0 X+P1 V the cubic has the known conjugate roots V=±sqrt d X. Its restriction is
    (V²−d X²)(u V+v X).
The third point is (X,V)=(u,−v). It is affine if u≠0 and T(P0)u−v≠0. Need to prove these two rational functions of h do not vanish identically (one can also vary the split fibre coordinate 1). At this stage a general argument that the full secant family is not trapped at infinity is still required. The following simple parameter variation resolves it.

Instead of 1 use a variable r∈Q^× in the first split coordinate; the second becomes H(t)/r where H(t)=(A/t+B(t))/a. Then over K the y,z differences along the two conjugate points are proportional to differences of H(t) and H(t'), divided by r, plus a term of order r in z. More precisely writing h_c=(H(t)+H(t'))/2 and h_s=(H(t)−H(t'))/(2 sqrt d), the conjugate line has
    Y(X,V) = (r+h_c/r) X/2 + h_s V/(2r)
    Z(X,V) = -h_s X/(2r) + (r-h_c/r) V/(2d) .
The leading coefficient u of the restricted cubic is G(P1); from the displayed Z(P1) its leading r² coefficient is −a/(4d), nonzero. Hence for fixed h, u≠0 for some bounded r. The value of G at the unique line point T=0 is −A W³ =−A (since X=1 there). Thus the third point cannot have T=0: the other two roots do not have T=0 and no point on this line with T=0 is on G. In factor coordinates this means h u−v≠0 identically whenever u≠0 (indeed the T=0 restriction is a nonzero constant). This proves actual escape from both forbidden hyperplanes.

Choose h=0 (t=±sqrt d nonzero), then u is a rational Laurent polynomial in r of exponents from −2 to 2 with nonzero r² coefficient, so some r∈{1,2,3,4,5} makes u≠0. This gives rational affine coordinates immediately by factoring the cubic or taking u,v. All steps are bounded rational arithmetic, including the splitting field representation. The coefficient u includes the t³ term from B_h; it affects only the r-independent part. No normality, rational-point theorem or Hasse–Minkowski is required in this nonsplit rank-two branch.

The formulas are derived directly from the conjugate points, and the factorization is an exact polynomial identity. It establishes positive rational solvability for all A,t-pencils of this form, even though general degree-four Châtelet surfaces can have Brauer–Manin obstructions. In the present cubic norm transformation the odd-degree pole structure is special. Rank one remains an elliptic/plane-cubic question.
