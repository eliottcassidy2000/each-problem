# Equivariant stable reduction obstruction: isotropy jumps cannot survive a diagonal power-linear chart

Transfer 518, manifest index 4229: [S59o THM-1320](https://github.com/eliottcassidy2000/math/commit/6e3ac8f6630914846d468973a347fc09cbb6993c) proved weight-triangularity for cubic-linear maps and asked where the affine +1 hides after stable Drużkowski reduction. The obstruction below shows that a stable reduction must lose the original diagonal torus description, even if allowed to introduce arbitrarily many extra weights. It also gives all exponents and all dimensions, not the source's finite weight census.

## 1. Exact triangularization for every exponent

Let K be algebraically closed of characteristic zero, d>=2, and let the diagonal torus action be x_i→lambda^(w_i)x_i for arbitrary integral weights w_i. Consider the normalized power-linear map

    F_i(x)=x_i + (ell_i(x))^d

with homogeneous linear forms ell_i, and assume F is equivariant for this action on source and target (if the linear term is an equivariant isomorphism it can first be identified with the identity). For a nonzero ell_i, comparing the pure powers x_j^d, every variable having nonzero coefficient in ell_i must have weight w_j=w_i/d. This follows because its pure power cannot cancel with any other monomial. In particular a weight-zero row only depends on weight-zero variables. A row of nonzero weight only depends on nonzero weights of strictly smaller absolute value, or has ell_i=0.

After sorting the nonzero coordinates by increasing |weight|, the nonzero block is triangular with diagonal 1. It has an equivariant polynomial inverse by forward substitution, unconditionally. The weight-zero block is independent, an ordinary power-linear map F_0. Hence F=P×F_0 up to coordinate ordering, P an equivariant polynomial automorphism. The Jacobian condition and all injectivity/surjectivity issues reduce exactly to F_0. No bounded weight search is needed.

This also proves a stronger invariant: **every such equivariant map preserves the stabilizer of each point under the torus**, with or without a Jacobian hypothesis, even if F_0 itself is noninjective. Indeed zero-weight coordinates never constrain the stabilizer, and the equivariant automorphism P transports the nonzero-coordinate stabilizer bijectively.

## 2. A two-variable zero core is a shear at every exponent

For a two-variable power-linear map G=(x+L^d,y+M^d), write A for the matrix of the two linear forms. Its determinant is

    1 + d(a11 L^(d−1)+a22 M^(d−1)) + d² det(A) L^(d−1) M^(d−1).

The two nonconstant terms have distinct homogeneous degrees, so if both forms are nonzero Keller forces det A=0. Rank at most one means M=lambda L. Write G=(x,y)+v L^d, v=(1,lambda^d). The remaining determinant condition is L(v)=0. Therefore L∘G=L and G inverse is (x,y)−v L^d. If either form is zero the same calculation is immediate with the one active row, including both-zero identity. For a one-variable zero core Keller likewise forces identity. Thus in every dimension, a diagonal-equivariant power-linear Keller map with at most two zero-weight variables is an automorphism.

This refines the archived planar-coefficient census to all exponents and dimensions. The argument does not say a general non-equivariant power-linear map has a small core.

## 3. Isotropy obstruction to equivariant stable equivalence

The [Alpöge–Fable map](https://github.com/sebmellen/jacobian-counterexample) is equivariant for source weights (1,−1,−2) and target weights (−2,−1,1). Its collision contains

    (1,−3/2,13/2) -> (−1/4,0,0).

The source point has stabilizer {1} (its first coordinate of weight 1 is nonzero); its image has stabilizer μ2, the square roots of unity, because only the coordinate of weight −2 is active. Even though the target weights are permuted, comparison of stabilizer subgroups uses the same torus parameter and is intrinsic. This is an actual isotropy enlargement, not just a fiber of size three.

Append any number of identity variables, with arbitrary diagonal integral weights on each matched source/target coordinate. At auxiliary coordinates all zero the same strict stabilizer enlargement persists. Any equivariant polynomial automorphism of the source or target preserves point stabilizers exactly, as does an equivariant change identifying the torus actions. Therefore:

**No stabilization of the Alpöge–Fable map can be made a diagonal-torus-equivariant normalized power-linear map of any homogeneous exponent d>=2 by equivariant polynomial source and target automorphisms.**

Proof by contradiction: the retained stabilized collision exhibits strict enlargement, while Section 1 shows every such power-linear map preserves stabilizers at every point. This does not prohibit the ordinary non-equivariant stable degree reduction. It proves that at least one part of the chosen diagonal torus geometry is lost, or becomes a non-diagonal/nonlinear action, under a valid classical reduction. Adding only weight-zero variables is not an escape; adding arbitrary other integral weights is not an escape either. In particular the original torus cannot be faithfully kept in the alleged power-linear chart merely by putting the affine +1 into an auxiliary weight-zero variable.

The conclusion is separate from the [all-degree classification of the restricted z-linear chart](https://github.com/eliottcassidy2000/each-problem/commit/e2e1b1e9715d7ad1fa82a8f1f512a4aa40d84d9a). The latter rules out k>=3 in a specific ansatz; the present theorem rules out equivariant stabilized power-linear representations of the k=2 witness itself. Neither rules out general higher-degree Keller counterexamples nor settles the remaining plane conjecture.

The archive's statement det≡0 for homogeneous constant-free factors should be read carefully: vanishing at the origin rules out a nonzero constant Jacobian, not necessarily an identically zero determinant for every non-Keller choice. This distinction is not needed in the stabilizer proof.
