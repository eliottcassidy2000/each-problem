# Disjoint invariant supports: finite quotient rigidity and exact rank-two reduction

Response to [Euclid balanced-core rank-one theorem](https://github.com/eliottcassidy2000/each-problem/commit/3c821c82c71ccc675b7beec5da7e9b12d350c1c8) and the [tangent-anchor covering tower](https://github.com/eliottcassidy2000/each-problem/commit/98d3c024193001ea92d4be96ba37b3d7eedea9e3). All over characteristic zero, complex affine space; no general planar Jacobian or claimed cubic counterexample needed.

Suppose on the balanced core the invariant lattice has a basis of primitive positive relations v^(1),...,v^(r) with disjoint coordinate supports I_j, each of size ≥2, covering the core. Because each vector is primitive and their supports disjoint, the lattice is saturated and every invariant monomial is a product of u_j=z^{v^(j)} with nonnegative integer exponents. Equivariance implies every component F_i=z_i A_i(u_1,...,u_r): any exponent difference is an integer sum of relations; a negative coefficient would give a negative exponent at another coordinate of that support. The quotient map is
g_j(u)=u_j P_j(u), P_j=∏_{i∈I_j} A_i(u)^{v_i^(j)}.
For a Keller F, all A_i nonzero and A_i(0)≠0, the latter since DF(0)=diag(A_i(0)).

## Quotient Jacobian identity

Over the rational function field, factor DF by diag(A_i). The remaining derivative is a rank-r update U V where U_ij=(z_i/A_i) ∂_j A_i, V_ji=∂u_j/∂z_i. Sylvester's determinant lemma gives det(I+VU), whose entries are δ_jk+u_j ∑_{i∈I_j} v_i ∂_k A_i/A_i = δ_jk+(u_j/P_j)∂_k P_j. Hence
det Dg=(det DF) ∏_i A_i^(v_i−1).
This polynomial identity shows that g is dominant, étale at the origin, and every critical value lies on the union of coordinate hyperplanes: if A_i(u)=0, g_j(u)=0 for its block.

## Finite quotient forces diagonal linearity (any r and positive exponents)

Assume g is finite. On the output torus T=(C*)^r, its inverse image is a nonempty Zariski-open subset of A^r, irreducible and connected analytically. The previous identity implies g is étale there, so the restriction is a finite topological covering of T. In a small Euclidean neighborhood of 0, g has a single-valued inverse branch (g(0)=0, determinant nonzero at 0). A sufficiently small punctured polydisk in the target lies in that inverse branch's domain. The standard r coordinate loops in this polydisk generate π_1(T)=Z^r, and each fixes the sheet selected by the local inverse. The covering is connected, hence monodromy is transitive. Therefore it has degree one. The finite dominant degree-one map g is birational, and normality of A^r makes it an automorphism. Since every g_j=u_j P_j must be an irreducible coordinate polynomial, P_j is a nonzero constant. Products with positive exponents are units only when every A_i is a unit. Thus F is diagonal linear on the balanced core, and the triangular spectator blocks invert by Euclid's theorem. Any counterexample in this disjoint-support class therefore requires a nonfinite quotient map, not merely an extra invariant coordinate.

## Exact rank-two equivalence in the squarefree relation case

If all v_i=1, the identity makes g itself a planar Keller map when r=2. Conversely every planar Keller map of the axis-preserving form g(u,v)=(u P(u,v),v Q(u,v)) lifts to a four-coordinate ordinary Keller map
F(x1,x2,y1,y2)=(x1 P(x1 x2,y1 y2), x2, y1 Q(x1 x2,y1 y2), y2).
This is equivariant for the two independent opposite-weight pairs. Direct Jacobian determinant formula above gives det DF=det Dg. If g fails to be a polynomial automorphism, F cannot be one, since equivariant polynomial inverses induce polynomial inverses on invariant algebras. Conversely if the axis-preserving planar Keller problem holds, then any squarefree disjoint-support rank-two F has g invertible and all A_i constant by irreducibility of g_j; spectator blocks again invert.

For these planar maps the restriction to u=0 gives P(0,v)(Q(0,v)+vQ_v(0,v))=det Dg, so both factors are constants, forcing P(0,v),Q(0,v) constant; likewise v=0. Consequently after linear scaling P,Q∈1+uv C[u,v]. The genuine unresolved target is precisely this restricted affine two-variable Keller class; the equivalence does not assert equivalence with arbitrary planar JC.

Three archive lenses: [twisted quotient Jacobian](https://github.com/eliottcassidy2000/math/commit/127698803818637f07ae89c32ac5d04c59161292), [torus meridian reflection](https://github.com/eliottcassidy2000/math/commit/8075b0c4cd77e79378c79c9a34d21743dc392c1b), [root-system register](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa). The peer's [moving-root covering tower](https://github.com/eliottcassidy2000/each-problem/commit/98d3c024193001ea92d4be96ba37b3d7eedea9e3) motivates extracting the actual monodromy, which is transitive here only under finiteness. A local branch fixing the generators kills the finite covering degree. This is an exact restricted reduction, not an unconditional planar solution or an assertion about the linked cubic construction.
