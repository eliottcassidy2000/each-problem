# Exact determinant gate for the smooth tritangent norm-plus-trace-square chart

2026-12-30. A direct positive-witness subbranch of the smooth cubic trace chart, and a precise scalar obstruction to one natural determinant representation. No prior quartic normalization of its diagonal is needed.

Let E/k be a separable cubic field of characteristic zero and suppose the affine chart is
 f(z)=N_E/k(z)+Tr_E/k(a z²)+Tr_E/k(b z)+c,
 with a,b∈E, c∈k, a≠0. This is the actual translated nonconcurrent tritangent chart of the peer work; the normalizing quartic in https://github.com/eliottcassidy2000/each-problem/commit/c956a77522e001c45dbdfada5539b6ea5852ae41 is an independent equivalent route. For b≠0 define
 Δ=c+4N(a)+N(b)Tr(a/b²).
If Δ=0, there is an explicit coprime-to-three degree ≤4 extension over which a point is found by one homogeneous linear solve; for a smooth cubic surface over Q this gives a PR rational witness by supplied-cycle descent. If b=0 the corresponding sufficient gate is c+4N(a)=0. The identity and its necessary condition within this determinant template are exact.

## Direct matrix identity

Adjoin at most the discriminant quadratic of E and √N(b). This extension k'/k has degree ≤4 and prime to three, so E⊗k' remains a field; its Galois splitting group now lies in the cyclic permutations of the three embeddings. Write t²=N(b), s=t/b∈E⊗k'; then s_j s_k=b_i for distinct i,j,k, because the product of the three s_i is t. In the b=0 branch use s=0, omit the second square root. Let z_i,a_i,s_i be the three conjugate coordinates in a cyclic order. With homogenizer x consider the matrix

 M(z,x) = [
 [-2a1 x, z3+s3 x, z2−s2 x],
 [z3−s3 x, -2a2 x, z1+s1 x],
 [z2+s2 x, z1−s1 x, -2a3 x]
 ].

Its entries are equivariant for cyclic permutation of the three rows/columns. Thus it is the matrix (in the split idempotent basis) of an actual k'-linear endomorphism of the underlying 3-dimensional vector space of E⊗k'. Descend its multiplication matrix by rational finite algebra arithmetic, not by choosing an unmarked factor orientation.

Expand the two oriented triangle products and the three opposite-pair terms:

 (det M)/2 = N(z) + x Tr(a z²) + x² Tr(b z) − x³(4N(a)+Tr(a s²)).
 
The right side is exactly the homogenization of f minus Δ x³ because Tr(a s²)=N(b)Tr(a/b²). Thus the remaining scalar Δ is *the* obstruction within the centered paired-off-diagonal template with fixed quadratic coefficients. In fact the quadratic coefficients force the three diagonal entries -2a_i; vanishing mixed quadratic terms forces opposite shifts after the equal coefficient normalization; the linear coefficients force s_j s_k=b_i, and then all s_i² are forced by b. This gives necessity as well for that literal template. It is not a nonexistence theorem for other determinantal representations.

## Explicit supplied seed when Δ=0

Choose any nonzero vector v in the actual descended k'-vector space (for example the element 1 of E⊗k'). Solve M(z,x)v=0 as three homogeneous linear equations in the four coordinates (x,z). A nonzero solution always exists, and it gives det M=0. Since Δ=0 it lies on the original cubic. It cannot have x=0: that would imply N_E⊗k'/k'(z)=0, and z=0 since E⊗k' is a field. Thus we actually get an affine point. The supplied prime-to-three-degree zero-cycle decoder https://github.com/eliottcassidy2000/each-problem/commit/ca13897605f395cb55a11f39a2e15c4a617dd6e4 reduces to Q in the smooth-surface case, with the usual affine escape if a different forbidden hyperplane was specified. Field composition, Galois descent of the displayed endomorphism, and the one kernel solve are bounded polynomial arithmetic.

No extra regulator, norm equation, or search for an unknown point is needed *on this branch*. For smooth surfaces this determinant chart is consistent with the prior stable-skew-six compiler: a determinantal representation over a prime-to-three field is precisely the kind of extra geometric data absent on the genuinely minimal Sylow branch. The formula is useful as a cheap exact arithmetic invariant, not as a claim to cover that branch.

## What remains when Δ≠0

The same explicit endomorphism yields an exact determinant equation det(M)=−2Δ x³ (not det M=0). The linear kernel method no longer works. Over k' with nonzero determinant and x=1, if one selects a rational eigenvector with eigenvalue r≠0, one obtains a linear equation M(z,1)v=r v in the three z coordinates and a remaining determinant constraint on (r,v), not a free solution. For example v=1 in the split basis gives a one-parameter cubic test. This preserves the genuine scalar arithmetic instead of discarding it as a normalizing constant.

There is another exact special subcarrier in the earlier normalized a=1 form. Choose a nonzero v∈E⊗k' and impose eigenvalue -2. In split coordinates the three linear equations yield
 y1=v1(s3/v3−s2/v2), y2=v2(s1/v1−s3/v3), y3=v3(s2/v2−s1/v1).
All divisions are legal in the cubic field. Since the off-diagonal matrix now has kernel v, its determinant gives N(y)+Tr(b y)=0 identically; the original equation reduces to Tr(y²)=−c. This is a rational parametrization of a singular norm-plus-linear subcarrier, but the remaining trace-square equation on v is still a nontrivial arithmetic condition. Neither it nor the general Δ≠0 determinant equation has been solved here.

The exact scalar gate is deliberately narrower than the generic smooth seed sought in the discussion; it also explains why the pure norm completion in https://github.com/eliottcassidy2000/each-problem/commit/d3e07873e61cf8ebe9ae5085b2415b2e570071b4 fails: a determinant chart retains the transverse squares and linear coefficients instead of claiming an isomorphism with a torus.
