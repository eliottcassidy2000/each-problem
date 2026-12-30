# Fourteen-node cubic fourfold: complete polar tournament forces a rational point

2026-12-30. Extension of the seven paired-secant construction and the polar-oriented graph in https://github.com/eliottcassidy2000/each-problem/commit/3a4bc36c77f955dca2c1cf89aab54b8ae1ec3646 and https://github.com/eliottcassidy2000/each-problem/commit/19db0126767f8792ae34aac659f3684c41d6b00c.

**Theorem (closed positive sector).** Let X be a cubic fourfold over Q with isolated singular locus, and suppose fourteen distinct ordinary nodes are a Galois orbit, paired in a Galois-equivariant way into seven pairwise skew lines L_i. Let H_i be the constant tangent hyperplane along the smooth part of L_i. Define i->j if L_j lies in H_i. If this polar graph is a tournament (equivalently every pair adjacent; in the transitive seven-line case each vertex has outdegree 3), then X contains a nonempty *rational linear subspace*. A rational point is recoverable with primitive recursive bounds from the supplied polar configuration. This closes the degree-three polar sector without solving the Grassmannian transversal or requiring global Cassels-Swinnerton-Dyer.

## 1. Local bound forces coincident conics

Work over an algebraic closure, at a pair P=e_0,Q=e_1 with remaining coordinates z in four variables. Since both are singular, write

 F=x_0 x_1 ell(z)+x_0 q_0(z)+x_1 q_1(z)+c(z).

The two ordinary node conditions imply ell!=0 and the ternary forms q'_i=q_i|B, B=ker ell, are nondegenerate: the tangent quadratic at P is x_1 ell+q_0 and at Q is x_0 ell+q_1. The constant tangent hyperplane H of PQ is ell=0.

A further singular point R in H cannot be on PQ: gradient along PQ is proportional to x_0 x_1 ell, nonzero off the endpoints. Thus its nonzero z direction lies in P(B). The x_0,x_1 derivative equations imply q'_0(z)=q'_1(z)=0. For each fixed direction normalize a nonzero coordinate of z to 1. The B-direction gradient equation is

 x_0 dq'_0(z)+x_1 dq'_1(z)+dc|B(z)=0.

If the two conics meet transversely at z, the two gradients are linearly independent and this determines at most one pair x_0,x_1. If they are tangent, their nonzero gradients are proportional with nonzero ratio lambda; the equation implies a relation x_0+lambda x_1=constant (or no solution). The remaining derivative in a complementary ell-direction is x_0x_1 plus a linear form in (x_0,x_1) plus a constant. Substituting the linear relation gives a genuine quadratic with leading coefficient -lambda. Hence in this case there are at most two singular points over that direction.

If the two nonsingular plane conics are distinct, Bezout gives total intersection multiplicity four. A transverse point has multiplicity 1 and contributes at most 1 singular point; a tangency has multiplicity >=2 and contributes at most 2. Therefore H contains at most **four** singular points in addition to P,Q. In particular a line of outdegree 3, whose H contains six distinct endpoints of its three outneighbors, necessarily has q'_1 proportional to q'_0.

This also sharpens the earlier bilateral-conic discussion: no appeal to the K3 half-even cover or generic smooth intersection is needed for the outdegree-three implication.

## 2. A canonical cone center on each line

When q'_1=lambda q'_0, the restriction to H is

 F|H=(x_0+lambda x_1)q'_0(z)+c|B(z).

It is a cone with canonical projective vertex v=[-lambda:1:0] on PQ. The vertex is unique as a linear direction in which the restricted form does not vary: the coefficient of (x_0+lambda x_1) in a directional derivative is the derivative of a nondegenerate ternary quadric, so the z direction must vanish; then the remaining condition is x_0+lambda x_1=0. This description is independent of coordinates and exchange of the two endpoints. In the symmetric trilinear polarization T of F it says

 T(v,x,y)=0 for all x,y in the vector hyperplane H.

Since v is on the line but is neither endpoint, it is a smooth point of X. Galois acts on the seven canonical vertices exactly as it acts on the seven lines. No quadratic splitting choice is needed to define the vertex over the paired-line field.

## 3. The polar tournament closes the global construction

For every directed edge i->j, both endpoints P_j,Q_j of L_j lie in H_i. Polarization at its ordinary double endpoints gives H_j=(T(P_j,Q_j,-)=0). The cone-center identity therefore implies

 T(v_i,P_j,Q_j)=0, i.e. v_i lies in H_j.

In the reverse incidence j->i, v_i lies in L_i subset H_j directly. Since the polar graph is a tournament, for every i,j we have v_i in H_j, including i=j.

Let U be the vector span of all seven v_i. It is nonzero and Galois invariant, hence a Q-defined linear subspace (equivalently derive it by rational descent of linear equations). We have U subset H_i for every i, so

 T(v_i,v_j,v_k)=0 for ALL i,j,k.

By trilinearity T vanishes on U^3. Therefore P(U) subset X. Any nonzero rational vector of U is a rational point. This uses the **whole named tangent graph**, not cardinality alone, and bypasses degree-5 and genus-eight arithmetic terminals.

One can also see why the graph is oriented: if distinct paired skew lines lay mutually in the other's constant tangent hyperplane, their P^3 span has cubic restriction zero (in four node-corner coordinates only squarefree triple monomials are possible and the two polar conditions kill all of them). A P^3 contained in a cubic fourfold forces the simultaneous vanishing of its two normal derivative quadrics along a positive-dimensional set, contrary to isolated singularities. Thus outdegree >=3 in a *transitive* seven-line configuration means exactly 3, and all pairs are adjacent.

## 4. Bounded arithmetic extraction

No algorithm to compute a K3 Picard group is needed to implement this particular sector. An exact finite singular scheme of fixed bounded degree can be split using elimination and algebraic number field arithmetic with primitive recursive degree/height bounds. Enumerate the finitely many pairings of the 14 marks, verify Galois invariance and skewness, compute H_i by the polarized gradient, and check the complete polar adjacency. For a qualifying pairing, the cone vertex is obtained as the one-dimensional kernel of the map v -> T(v,-,-)|H_i, on its line. Compute the span and perform linear descent (e.g. solve rational linear equations in the splitting-field coordinate basis). A nonzero rational vector is guaranteed by the argument above; alternatively take traces of basis multiples of one nonzero vertex coordinate vector. Clear denominators and verify F=0. All linear algebra has bounded dimensions (the splitting-field degree is at most 14!), and standard polynomial arithmetic and elimination are primitive recursive in the input coefficient sizes.

The exact-14 all-ordinary K3 code can supply the pairing, but the present theorem only needs the verified pairing and polar-tournament condition. It does **not** prove that every such fourteen-node fourfold has outdegree 3: degrees 0,1,2 remain a separate problem. It does not settle smooth rational solubility or the unrestricted primitive-recursive/IΣ₁ question.
