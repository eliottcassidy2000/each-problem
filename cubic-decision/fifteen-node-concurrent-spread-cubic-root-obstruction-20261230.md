# The concurrent five-cone spread is impossible: a forced cube root of 1/4

2026-12-30, Lagrange. This closes the concurrent local type left in [the cyclotomic tangent/diagonal-section lemma](https://github.com/eliottcassidy2000/each-problem/commit/82cba99766e655f62e0a424d62d96a8f59367c8c), under exactly its five-cone spread hypotheses. It is separate from the [collinear exclusion](https://github.com/eliottcassidy2000/each-problem/commit/9bd2e6a3c213a97b3b6e4d04deff8a207a8300bf). No claim is made for the frame type or an unrestricted cubic decision algorithm.

## Physical coordinate and orbit setup

By the linked diagonal-section lemma the five apex vectors v_i are independent, span W=ker u for a rational common covector u, and u(v_i)=0. The splitting group on the actual 15 labels acts faithfully on the five spread lines, hence is A5 or S5. Write t=u and normalize each physical triple h_{ib} at v_i to have value 1. Cone determinant-minus-product gives

    Hess F(v_i)(v_i,w)=2 a_i sum_b h_{ib}(w),  a_i=F(v_i) != 0.

Polar symmetry and common image imply this vanishes at v_j for j!=i. Thus x_i=(sum_b h_{ib})/3 gives exactly the dual basis on W, and t,x_1,...,x_5 are global linear coordinates. There is no t*x_i^2 coefficient: the displayed Hessian identity is valid for every w. The cubic has the form

    F = sum_i a_i x_i^3 + t sum_{i<j} b_ij x_i x_j
        + t^2 sum_i l_i x_i + c t^3,   b_ij=b_ji.

At each i write u=sum_b c_ib h_ib. The tangent-conic calculation of the linked lemma says the c_ib are proportional to (1,omega,omega^2), where omega is a primitive cube root. The splitting field L contains omega, so A5 is already excluded and for S5 its A5 subgroup fixes omega.

Use F4^2 on the isotropic spread, with symplectic form Tr_F4/F2(det). Label its five lines by i in F4 union {infinity}. This is permissible for every isotropic spread: the six isotropic spreads are conjugate under the duad S6 action ([spread and faithfulness lemma](https://github.com/eliottcassidy2000/each-problem/commit/421f5fc6cc144e4b3317473756a7dffbd4ce3607)); alternatively the F4 spread stabilizer has order at least 60 from SL2(F4), and its faithful action on five lines identifies SL2(F4) with A5. Relative to the natural parameter b in F4^* on each line, write c_ib=c_i chi(b)^epsilon_i, chi(omega_F4)=omega, epsilon_i=+1 or -1. The A5 action is F4-linear and hence transports each parameter by a multiplicative scalar; it fixes omega. Transitivity forces all epsilon_i equal. Replace chi by its inverse if needed.

For a node on spread line j with parameter z in F4^*, any other triple i has exactly one nonzero h_i-coordinate, indexed by the unique b paired to z with trace zero. Specifically b*z*(i+j)=1 for finite distinct i,j, and b*z=1 when one is infinity. This is exactly the physical one-nonzero incidence (two zeros), not an unmarked evaluation. In particular u is nonzero at each node, so normalize t=1. Set r_i=1/(3c_i) and C_ij=chi(i+j) for distinct finite indices, C_i,infinity=C_infinity,i=1. Then

    x_i(node j,z)=r_i C_ij chi(z)  (i!=j).

The three unknown values for x_j on its own triple have unique Fourier coefficients D_j,A_j,B_j in L:

    x_j(node j,z)=D_j+A_j chi(z)+B_j chi(z)^2.

## The gradient separates the two ternary Fourier modes

For i!=j the z^2 Fourier coefficient of the singular equation dF/dx_i=0 gives

    3 a_i r_i^2 C_ij^2 + b_ij B_j=0.

In particular every b_ij and B_j is nonzero. The z coefficient gives, putting d_k=r_k/B_k,

    A_j/B_j = -sum_{k!=i,j} d_k C_ik^2 C_kj / C_ij^2.

The right side must be independent of i. The resulting 15 homogeneous equations in d_0,...,d_4 have kernel precisely the constant line. Here is a short exact verification, with the order 0,1,w,w^2,infinity and C represented by its exponents:

    C = [[-,0,1,2,0],
         [0,-,2,1,0],
         [1,2,-,0,0],
         [2,1,0,-,0],
         [0,0,0,0,-]].

For every i!=j the three terms in the sum have exponents 0,1,2 in some order. Thus the all-ones vector is in the kernel over Q(omega). To verify rank at least 4, specialize omega -> 2 in F7, group equations by j, subtract the row for least i!=j from the other three rows (sign irrelevant), and select the first four rows and first four columns. Their integer representatives are

    [[0,4,3,6],[0,2,4,5],[0,1,5,2],[2,0,5,4]],

whose determinant is 58, nonzero mod 7. Hence d_k=d !=0 for all k and A_j=0 identically.

The constant Fourier coefficient gives l_i=-b_ij D_j. In view of the first equation, l_i/(3 a_i r_i^2)=C_ij^2 D_j/B_j for all i!=j. If one D_j/B_j is nonzero, every other one is nonzero (use a row i distinct from both columns). But the 2x2 minor of C_ij^2 on rows 0,1 and columns w,w^2 is nonzero, a contradiction to proportionality. Therefore D_j=0, l_i=0.

Now use the singular equation for i=j at its own triple. Its z-Fourier coefficient is

    3 a_j B_j^2 + sum_{k!=j} b_jk r_k C_kj
       = 3 a_j (B_j^2 - 4 r_j^2 d) = 0,

because C_jk^2 C_kj=1 and there are four other lines. Substituting B_j=r_j/d gives

    d^3 = 1/4.

All coefficients used to construct d are in L. The polynomial T^3-1/4 is irreducible over Q (2-adic valuation -2 is not divisible by 3), so it would give a degree-three subfield of L. But an S5 extension has no index-three subgroup: a transitive action on three cosets gives a homomorphism S5->S3, which must kill the simple subgroup A5, and then cannot be transitive. Contradiction.

Thus the concurrent five-cone type cannot occur over Q under the actual faithful transitive spread hypotheses. The argument retains the three named nodes in every group. It uses neither rational-point descent from an arbitrary degree-five point nor a purported universal rank-five exclusion.

## Crosswalk

- [Conference overlap graph square parity](https://github.com/eliottcassidy2000/abstract-structures/commit/4a481b674f400922baeafba93cd911c71403b1fd): a physical overlap register yields an arithmetic obstruction after an exact matrix identity; here the analogous invariant is a forced irreducible cubic subfield, not a square.
- [Fourier rectangle rank/commutator defect](https://github.com/eliottcassidy2000/abstract-structures/commit/63cfa44ab0884265fc12af6ac3da26f3234b2f4f): the rank-four check is on the named ternary mode differences, not on an averaged scalar.
- [Antipodal moment repair](https://github.com/eliottcassidy2000/abstract-structures/commit/264dae87d5f26c327a2fa39177aae50abdcc5591): the two nonconstant third-root modes have different roles in the singular equation; squaring exchanges them, forcing the missing internal mode instead of assuming both independent.
