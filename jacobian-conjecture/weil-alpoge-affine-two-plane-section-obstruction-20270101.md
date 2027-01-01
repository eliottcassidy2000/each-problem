# Three sheets but no noninjective affine-plane section of the Alpöge–Fable map

2027-01-01. Source: exact displayed 3-dimensional characteristic-zero map in [Thompson's pinned derivation](https://github.com/wtho704/explicit-cubic-homogeneous-jacobian-counterexample/blob/45a7616fdf5a20c065564f2676190093722696b9/derivation.md); the 3-dimensional counterexample, its rational collision, and padding in higher dimensions are not new. Here we classify an entire attempted dimensional descent. This is a proof of an obstruction to affine section descent, not a proof or disproof of the planar Jacobian conjecture.

## 1. Literal three-sheet chart

Over C put r=1+xy and
a=r^3 z+y^2 r(4+3xy),
b=y+3x r^2 z+3xy^2(4+3xy),
c=2x-3x^2 y-x^3 z.
On r!=0 let u=x/r. Direct identities are
b=y+3au,
c=2u-bu^2+2au^3,
1-bu+3au^2=1/r.
Conversely for prescribed (a,b,u) with d=1-bu+3au^2!=0, take r=1/d, x=u/d, y=b-3au, z=[a-y^2 r(4+3xy)]/r^3. This is an isomorphism of open charts. For the determinant, da wedge db wedge du=da wedge dy wedge du=-r dx wedge dy wedge dz, and partial c/partial u holding a,b fixed is 2d=2/r. Therefore det DF=-2 identically, by the dense-chart computation. Direct substitutions (0,0,-1/4), (1,-3/2,13/2), (-1,3/2,13/2) all yield (-1/4,0,0).

For a=1,b=0 the inverse equation is c=2u+2u^3. Its two critical points are distinct, their values are distinct, and they lie precisely on the excluded locus 1+3u^2=0. Thus on the target punctured at the two critical values, the three-sheet monodromy is S3: the two simple critical points give transpositions and the source of the restricted cubic cover is connected. At a critical value the collided sheet is missing from the actual source chart, rather than becoming a ramification point of F. There is no r=0 preimage there because r=0 forces a=0. This is an explicit nonproperness mechanism, distinct from genuine ramification of a finite cover.

## 2. The affine-plane obstruction (main theorem)

**Theorem.** Let H be ANY affine plane in the target C^3. If a connected component of F^(-1)(H) is isomorphic as an algebraic variety to A^2_C, it is the plane x=0 above H={c=0}. On it F is a polynomial isomorphism. In particular no affine target plane section of this counterexample supplies a planar Keller counterexample, even after an arbitrary polynomial change of coordinates on the source component.

Proof. Write H as alpha*a+beta*b+gamma*c=h, with at least one coefficient nonzero. The inverse image is a smooth surface: grad(alpha*a+beta*b+gamma*c) is nowhere zero by the constant nonzero determinant. Its equation is
P(x,y) z + Q(x,y)=h,
P=alpha*r^3+3 beta*x*r^2-gamma*x^3.
We use projection to the (x,y)-plane. As a homogeneous binary cubic in r,x, P factors into linear factors over C. Its distinct zero curves are among x=0, r=0, and curves x=u*r for a finite nonzero constant u. The last curves are parameterized by x!=0, y=1/u-1/x. All curves are smooth and pairwise disjoint: simultaneous vanishing of distinct binary linear factors would give x=r=0, impossible since r=1+xy. The first curve is an affine line (Euler characteristic 1), every other is a punctured line (Euler characteristic 0). P is nonconstant in every case.

Outside the zero curves the surface is the graph of z=(h-Q)/P. It is irreducible there, thus belongs to a unique dominating irreducible component. Over a zero curve D, the fiber of the projection is a vertical affine line exactly where Q=h. If Q identically equals h on D, the whole D times A^1 is a vertical component. It is disjoint from the dominating component because the entire surface is smooth (two intersecting distinct irreducible components would violate regularity). Any other vertical lines over isolated solutions of Q=h belong to the dominating component, since they have dimension 1, whereas every irreducible component is a surface. Compactly supported Euler characteristic is additive over these constructible strata, with chi(A^1)=1, chi(C*)=0, chi(A^2)=1.

### Case alpha != 0 (no line x=0 in the zero divisor)

The open complement of all zero curves has chi=1. Consequently the dominating component has chi=1+J, J the number of isolated projection-fiber lines. If J>0 it cannot be A^2. If J=0 it is precisely the graph over the complement: the only other possibilities over the deleted curves are vertical components disjoint from it. Some defining factor of P is a nonconstant invertible regular function there, again ruling out A^2 (whose units are all constant). Every vertical component is C* times A^1, not A^2. This handles arbitrary multiple roots of P without assuming genericity of H.

### Case alpha=0, beta != 0, gamma != 0

The coefficient is P=x(3 beta r^2-gamma x^2). The line x=0 supplies exactly one projection-fiber line (y=h/beta). The two finite, nonzero values u satisfying gamma*u^2=3 beta give the other two distinct zero curves, both C*. On one of them use b=y+3au and the inverse cubic formula: alpha*a+beta*b+gamma*c=(beta-gamma*u^2)y+2 gamma*u, since the coefficient of a is zero. Its slope -2 beta is nonzero. Thus there is exactly one projection-fiber line on this curve, except when the unique required value is y=1/u, excluded from the parameterization. This happens precisely at h=4 beta/u. The two exceptional h values are distinct, hence at least one of these two curves supplies a line. The open graph has chi=0, and at least two projection-fiber lines have been added, so chi>=2, ruling out A^2. There are no entire vertical components here.

### Case alpha=gamma=0, beta != 0

P=3 beta x r^2. The open graph has chi=0, and x=0 supplies one line. On r=0, b=-2y (y is nonzero), so a second line is supplied exactly when h!=0. In that case chi=2. If h=0 the entire surface avoids r=0 and r is a nonconstant unit, which also excludes A^2. Again no vertical components.

### Case alpha=beta=0, gamma != 0

This is c=h/gamma. When h!=0, x is nonzero and z is uniquely determined by (x,y); the surface is C* times A^1, not A^2. When h=0, the equation factors as x(2-3xy-x^2 z)=0. The two components are disjoint (on x=0 the second factor is 2). The second is isomorphic to C* times A^1. The first is A^2 with coordinates y,z, and F=(z+4y^2,y,0), an isomorphism to c=0. This proves all cases.

## 3. All identity-padded counterexamples have the same affine-plane obstruction

**Corollary.** For every k>=0, let F_k=F times identity on C^k. For every affine 2-plane H in C^(3+k), every component of F_k^(-1)(H) isomorphic to A^2 maps isomorphically onto H.

Indeed project H onto the first three target coordinates; its affine image U has dimension e=0,1,2. An affine-linear section of this projection identifies H with U times A^(2-e). Under pullback, F_k^(-1)(H) is isomorphic over H to F^(-1)(U) times A^(2-e). The latter components are smooth because F is etale. If e=2, use the theorem. If e=0, each source point in the finite fiber produces an isomorphic identity plane. If e=1, a candidate component is C times A^1 with C a smooth connected affine curve. If this is A^2, project to C. It is nonconstant, hence restricts nonconstantly to some affine line (take two points with different images and join them). Extend the resulting map A^1 -> C to P^1 -> the smooth projective completion of C. It is surjective and the omitted points of C can only have preimages at infinity. Thus there is exactly one omitted point, and Riemann-Hurwitz shows the completion has genus zero. Hence C=A^1. The restriction F:C->U=A^1 is etale, so a polynomial with everywhere nonzero derivative in characteristic zero, hence linear and an isomorphism. The original map on the product plane is then an isomorphism as well.

This includes arbitrary target affine coordinate changes, and arbitrary source parametrizations by polynomial isomorphisms onto a candidate component. It does not include nonlinear target surfaces or general stable equivalence followed by nonlinear dimensional descent.

## 4. The precise Moore / HN connection and next proof target

The inverse chart has three competing algebraic branches with two simple transposition gates. This is the literal three-sheet analogue of the [HN higher-witness collision theorem](https://github.com/eliottcassidy2000/each-problem/commit/b49651da13f8fcade7654a185e7da10b6c16c309): an abstract finite branch budget is not a compatible physical cover. The HN degree-seven cover has genuine lifted triangular faces, whereas the Jacobian construction removes a derivative-zero divisor from the cubic chart and escapes the finite-cover setting. On every 2-plane slice the removal/reattachment is measured by the Euler characteristic or a nonconstant global unit. The numerical 3-to-5 or degree-2-to-3 Moore transition alone cannot identify these objects. The proven connection is how one more branch requires a carrier capable of realizing all the marked transitions simultaneously.

Three archive perspectives: [marked Bézout](https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147fffb79e9a), [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). A natural next step is to characterize NONLINEAR target A^2 embeddings whose pullback could be A^2: the current argument only treats affine planes. A planar proof would have to exclude the corresponding escape mechanism for arbitrary two-variable Keller maps, not merely relate the dimensions numerically.
