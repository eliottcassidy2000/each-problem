# A mutual tangent-zero gate for descent of a supplied quintic point on a cubic fourfold

2026-12-30. This is a conditional positive-witness converter, not a point-selection theorem. It complements [the bounded marked-triple solver over supplied fields](https://github.com/eliottcassidy2000/proven-conjectures/commit/ab99d10ebd4342a5601de2cf7b63e395f892515c), [the effective index-one cycle extraction](https://github.com/eliottcassidy2000/each-problem/commit/7af3ea03), [the hostile dense quintic tangent bank](https://github.com/eliottcassidy2000/each-problem/commit/874ef31b), and [the reviewed degree-five line / quartic descent compiler](https://github.com/eliottcassidy2000/each-problem/commit/d8bbc2d32b7397940c8f181d35b71de524e8132c).

**Theorem.** Let X=(F=0) be a cubic in P^5 over Q, and let P be an explicitly supplied closed point of degree five over Q. If some pair of distinct geometric conjugates P_i,P_j spans a line contained in X, a rational point on X can be extracted by primitive-recursive finite algebraic computation. No smoothness of X, or singularity of the original point P, is needed. The gate is equivalent to vanishing of both named tangent cross-pairings
    T(P_i,P_i,P_j)=T(P_i,P_j,P_j)=0,
where T is the polar trilinear form. In any noncyclic transitive quintic splitting group, vanishing of just one named off-diagonal pairing already suffices.

## 1. The physical graph and the degree budget

The five distinct conjugates are transitive under the actual Galois action. Put an undirected edge ij precisely when their joining line lies in the cubic. Indeed the restriction on their span is
    F(s P_i+t P_j)=3s²t T(P_i,P_i,P_j)+3st² T(P_i,P_j,P_j),
since both endpoint cubes vanish. The two zero tests are invariant under independent representative scalings. In characteristic zero they are exactly a contained line test, not an approximate tangent criterion.

This graph is Galois invariant and regular. Nonempty regular graphs on five vertices have positive even degree (the sum of degrees is even), so the degree is either 2 or 4. A simple 2-regular graph on five vertices is the five-cycle; degree 4 gives K5. This small symmetry dichotomy is all that is needed.

## 2. Degree 2: a literal line over the original quintic field

Let E be the residue field Q(P), so the stabilizer of P_0 fixes a point but may permute the other four. The two neighbors of P_0 in the physical graph form an invariant pair. The two lines joining P_0 to those neighbors are therefore an unordered E-stable pair of actual lines on X. If they coincide, that single line descends to E. Otherwise they span a projective E-plane H.

If F restricts to zero on H, return any E-line in H. Otherwise its ternary cubic equation is divisible over the algebraic closure by the two distinct linear equations of those lines. Their product gives an E-defined degree-two divisor, and hence a quadratic equation over E up to scalar. Equivalently descend the one-dimensional common coefficient subspace by linear algebra in the splitting field. The quotient is a nonzero E-linear form. Its zero line is an actual E-line in X, whether or not it repeats one of the original two lines. This is not a divisor-class existence statement.

Invoke the [degree-five line converter](https://github.com/eliottcassidy2000/each-problem/commit/d8bbc2d32b7397940c8f181d35b71de524e8132c): in six homogeneous coordinates, choose a nonzero polynomial vector U(T) of degree at most three whose value at the primitive E-element belongs to this line. There are 24 coefficients versus at most 20 constraints. Remove common binary coordinate factors; the degree-five minimal polynomial cannot divide them. The cubic on the interpolant either vanishes identically, yielding a rational point, or contains the marked degree-five factor; its homogeneous residual has degree at most four. If the interpolant had degree <3 then the residual has degree at most one. For full degree three the residual degree-four effective cycle is converted by the reviewed quartic algorithm (including singular span degeneration). Thus a literal E-line, not just a positive E-point, suffices.

## 3. Degree 4: the complete graph gives a reciprocal quadric

Let W be the rational vector span of all five point representatives, descended by Galois invariance; it has rank at most five. For every P_i, the differential of the restricted cubic annihilates every P_j, since all their joining lines lie on X. The P_j span W, so **all five points are singular for the restricted cubic** F|W, even if none is singular on X.

If rank W=2, the entire line is contained. Rank one is impossible for five distinct projective points. If rank W=3, choose three independent conjugates as basis; the restricted cubic is c x1 x2 x3 because each basis point is singular. A nonzero such cubic has only the three coordinate vertices as geometric singularities. The other two distinct singular points force c=0.

If rank W=4, every four of the conjugates are independent: the five four-subsets are permuted transitively by their omitted vertex, so if one is dependent all are, contradicting rank four. In a basis of four points, the fifth has every coordinate nonzero. The restricted cubic can have only squarefree terms,
    F|W = x1 x2 x3 x4 · sum_i c_i/x_i.
At a torus zero, its derivative in coordinate i is the nonzero product multiplied by -c_i/x_i². The fifth point is singular, giving c_i=0 for all i. The span is contained in X and yields a rational point. (If the parent has only isolated singularities, a contained P³ is excluded, but this extra assumption is unnecessary.)

Finally if rank W=5, choose the coordinates in the five-axis basis via the trace isomorphism a↦Tr_E/Q(aP_0). Over the splitting field these are the five embedding coordinates z_i of a∈E. The restricted cubic is squarefree:
    F(z)=sum_{i<j<k} c_ijk z_i z_j z_k.
On the torus invert the five coordinates and divide by their product. This gives the rational quadratic form on E
    Q(w)=sum_{i<j<k} c_ijk w_l w_m,   {l,m}={1,...,5}\{i,j,k}.
Equivariance ensures the quadratic descends; one may compute it by exact field arithmetic. The identity-embedding idempotent in E⊗_Q E gives a nonzero coordinate axis over E, hence an E-isotropic vector. By Springer's theorem for odd-degree extensions, Q is isotropic over Q; if it is degenerate, take a nonzero radical vector instead. The standard effective rational quadratic-form witness (Cassels bound after clearing denominators) gives a nonzero rational w in the underlying field E. Every nonzero element of the field E is invertible, so all its embedding coordinates are nonzero. The reciprocal vector z=w⁻¹ gives F(z)=0 and a literal rational point on the span W. This reuses the [five singular axes reciprocal-quadric decoder](https://github.com/eliottcassidy2000/each-problem/blob/main/cubic-rational-solubility/five-singular-axes-trace-reciprocal-quadric.md), but the singularities of the restricted section are a consequence of the physical graph, not assumed parent singularities.

## 4. A single named zero is enough except possibly for the cyclic group

The transitive subgroups of S5 are C5, D5, the affine group C5⋊C4 of order 20, A5 and S5. In D5, reflection in the midpoint swaps the endpoints of any two distinct vertices. The last three groups are 2-transitive and therefore have an element swapping any given pair. Hence off-diagonal zero status of a named pairing is symmetric in every noncyclic quintic case: transport the zero by such a Galois permutation, with any representative scales harmless. In the 2-transitive cases every named off-diagonal pairing then vanishes. In particular A5/S5 marked degree-five charts of the fifteen-node setting need only find one off-diagonal tangent zero, not a global diagonal symmetrizability or primitive-element tangent determinant condition. For C5 an asymmetric zero pattern is possible; keep the mutual condition in that case.

All constructions use bounded splitting fields (degree at most 120), finite point/pair banks, linear elimination, factoring fixed-degree polynomial equations, the cited bounded quartic converter, and effective isotropy of a five-variable rational quadratic form. No infinite point search occurs *after the supplied point*. The gate can be tested directly and returns an actual Q-witness on a positive input. A failed gate makes no assertion about Q-solubility.

## Scope and unresolved step

A local-to-global marked-triple solution over a degree-five chart yields P over E. If it descends already, it gives a Q-point directly; otherwise the prime degree gives a genuine quintic closed point. The theorem supplies a concrete downstream test on that point, even if it is not a singularity. There is no proof that a supplied E-point from the norm-surface algorithm, or any other E-point on every such parent, necessarily has an incident contained line to a conjugate. For a generic cubic and generic point all twenty named tangent cross-pairings can be nonzero. The [dense cyclic obstruction](https://github.com/eliottcassidy2000/each-problem/commit/874ef31b) illustrates why a general positive E-point does not substitute for a geometric gate. This note neither identifies index one with rational solubility nor proves the unrestricted primitive-recursive cubic problem.

Three archive analogies: [finite invariant incomparability](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-2694-from-kind-pasteur-2026-07-21-kind-pasteur-s128c142-thm-196.md) motivates retaining the named zero graph; [reciprocal/product equality at 42](https://github.com/eliottcassidy2000/math/commit/6d70e0a05e088f611d8b261ba1146556d15478b8) separates the literal inverse from scalar equality; [signed polar tournament of paired secants](https://github.com/eliottcassidy2000/each-problem/blob/main/cubic-rational-solubility/cauchy-paired-secant-polar-tournament.md) gives a related but distinct physical edge test in the fourteen-node sector.
