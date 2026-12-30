# Geometrically reducible leading cubics: unconditional affine witness beyond rational factors

2026-12-30. This extends the rational-leading-factor and rank-two proportional branches by allowing **no rational linear factor at all**. Input: a geometrically integral cubic hypersurface over Q with a marked affine chart Z≠0. All claims use classical proofs (not IΣ₁ correctness).

## The marked radical quotient

Let F(Z,x)=F_3(x)+ZF_2(x)+Z²F_1(x)+Z³F_0 be the homogenization. The vertex vector space R=ker(v↦∂_vF) is computable by exact rational linear algebra on its quadratic coefficients. Characteristic zero makes F independent of these directions. If any v∈R has Z(v)≠0, v itself is an affine zero. Otherwise Z descends to V/R; choose a rational complement to obtain the nonconical reduced homogeneous cubic G and its marked hyperplane Z=0. All affine solutions lift on this complement. A nonzero point of G at infinity is never in the vertex.

Every factor of the leading polynomial F|Z=0 is independent of the removed directions, over any extension: its product is independent of the radical variables, and degrees in any such variable add in the polynomial domain. Thus rational or geometric reducibility is preserved by the cone quotient. If the leading polynomial vanishes identically on the reduced infinity hyperplane, then Z divides G, contradicting geometric integrality. Let n be the reduced number of homogeneous variables.

## Geometric leading-factor classification

Suppose the leading cubic f=G|Z=0 is geometrically reducible. There are only two cases:

(A) f has a rational linear factor. Then its zero hyperplane in the (n-1)-dimensional rational vector space at infinity has dimension n-2. For n≥4 this supplies a nonzero rational seed, even for pure cubes or repeated linear factors and even if every such seed is singular. No condition on the restriction of the quadratic factor, on the lower terms, or on rank of the residual pencil is needed.

(B) f has no rational linear factor. It must be the product of three distinct linear forms permuted transitively by Galois: a sole linear factor of a 1+2 splitting would be rational, and any repeated factor would be distinguished by multiplicity. Choose a splitting field of the three projective linear factors, whose minimal field for the factor lines has degree at most six. Their common vanishing subspace is Galois-stable and hence rational. Its codimension in the infinity vector space is at most three. Thus for n≥5 it has dimension ≥n-4≥1, even when all three factors are rationally invisible. For n=4 it still works precisely when their span has rank at most two. Compute a rational basis using the intersection linear equations over the factor field and descent, or extract the unique invariant Grassmannian point by elimination. Since the split factor degree is fixed, these are bounded number-field linear-algebra operations.

In (B) the seed is in the intersection of all three factors, so the derivatives of f vanish there. The total projective cubic is smooth at that seed iff the quadratic lower term F_2 is nonzero on it; if not, the point is a genuine singular point of the total cubic, outside its removed vertex. One must not confuse a singular leading point with a singular total point.

## Bounded passage to the affine chart

If the seed P is singular on the geometrically integral reduced G, its polar q=∂_P G is a nonzero quadratic since G is nonconical. Choose a rational vector Y from {0,1,2,3}^n with q(Y)Z(Y)≠0, possible by the degree-three nonvanishing lemma. The point q(Y)Y−G(Y)P is on G and has nonzero Z; normalize it. This supplies a witness with no analytic input.

If P is smooth and G is normal, the [explicit conjugate-secant grid](https://github.com/eliottcassidy2000/each-problem/commit/02f5203625b21d78cf761fecbb9b92ff301176b3) gives an affine witness by bounded arithmetic, using [Kollár, Unirationality of cubic hypersurfaces, §§10,12,14–15](https://arxiv.org/abs/math/0005146). Its grid bound 125 is independent of arity. For a nonnormal geometrically integral noncone G of dimension at least two, Kollár's nonnormal branch supplies a rational singular linear locus instead; its actual reduced singular subspace can be extracted by bounded Grassmannian incidence as in the peer compiler. Alternatively in the remaining fixed low dimensions n≤13 the [finite rational-recipe atlas](https://github.com/eliottcassidy2000/each-problem/commit/2e3a4167c58d0c3bb3a02db89869881b3db025fe) yields a classical PR bound with fixed constants, while n≥14 is already covered by Bernert's homogeneous seed. Thus the claimed PR witness existence does not rely on an unbounded search for a new geometric chart. The smooth point need not have an ordinary tangent section leaving infinity; the conjugate-secant construction is what handles that case.

## Example with no rational linear leading factor

Take theta^3=2 and the leading cubic
  f=x_1³+2x_2³+4x_3³−6x_1x_2x_3=N_Q(theta)/Q(x_1+theta x_2+theta² x_3).
Its three geometric linear factors are a transitive orbit; it has no rational linear factor. Consider
  G=f+Z x_4²+Z³.
This is geometrically integral (in Z=1, x_4²+f+1 is irreducible since a degree-three polynomial cannot be a square in the rational function field; the odd pole order at infinity suffices). The leading common intersection gives P=(x_1,x_2,x_3,x_4,Z)=(0,0,0,1,0), smooth since ∂_ZG(P)=1. G has no radical: the x_4² coefficient of a direction derivative forces v_Z=0, the Zx_4 coefficient forces v_4=0, and coefficients of x_i² force the remaining v_i=0. Thus this is a genuine five-coordinate noncone witness class, not the rational-factor or ≥14-variable branch.

## Boundary

The universal rational-leading-factor assertion is for n≥4, and geometric-only splitting with rank-three leading factors requires n≥5 by this method. A four-coordinate norm-leading cubic from three independent conjugate linear forms can have no rational seed at infinity: the common kernel is zero. The method then does not determine affine solubility. A three-coordinate smooth plane cubic can have a rational point at infinity without any affine rational point, so the seed escape theorem does not apply to it. General geometrically integral leading cubics, the low-dimensional branch not covered by these cases, and the unconditional arbitrary-arity positive-witness problem remain open in this compiler.

This is an unconditional sufficient condition and PR extraction in the stated subfamily; it is not a claim that every cubic hypersurface has a point.
