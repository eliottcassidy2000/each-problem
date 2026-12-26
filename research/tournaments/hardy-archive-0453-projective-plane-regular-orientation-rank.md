# Projective-plane numbers have a genuine marked rank, not a forbidden-value rule

Source [S98](https://github.com/eliottcassidy2000/math/commit/459402ec016781c0bac519837f96486a3b26df28) highlights 7,21,73 as projective point counts. The geometry actually embeds in tournaments at every even prime-power q=2^k, k>=1, generalizing the [Fano line orientation](https://github.com/eliottcassidy2000/each-problem/commit/99f9495c64d7662f42ae22f8f2d96a435c07e5e4).

Put N=q²+q+1, orient each line independently as any regular tournament of odd order q+1 (e.g. cyclic interval tournament on arbitrarily labeled line points). Every pair of points belongs to one line, so this gives a literal ambient tournament with every point of outdegree q(q+1)/2=(N−1)/2, hence strong (every proper cut has equally many arcs in each direction). Each line has a Hamilton cycle, and these odd cycles meet pairwise at one point. Thus a marked K_N conflict bank is realizable at all such q. The full cycle bank is much larger. For a regular tournament of odd order v, triangle count v(v²−1)/24 follows from the score identity. Consequently the fraction of all cyclic triangles lying on lines is exactly

(q+2)/(q²+q+2),

since the line triangles number N(q+1)q(q+2)/24 and total triangles N(N²−1)/24. At q2 the marked seven triangles are half of all triangles; at q4 the fraction is 3/11, and it tends to zero. This quantifies why the projective cardinality is not the entire odd-cycle count or a forbidden H explanation.

## Exact binary rank of the physical incidence register

Let B be the N by N point-line incidence matrix over F2. Its rank is 3^k+1. The proof may be given directly over F_q, since extension of F2 does not change the rank of a binary matrix. Normalize each projective point and dual line coefficient to a representative with first nonzero coordinate 1. For a dual coefficient a=(a0,a1,a2) and point x=(x0,x1,x2), incidence is

1+(a0x0+a1x1+a2x2)^(q−1).

This equals 1 at dot product zero and zero otherwise. In characteristic two the exponent q−1 has k binary ones. Expanding the product of the Frobenius powers allocates each binary place to exactly one of the three variables, giving 3^k distinct monomials with degree q−1 and coefficient one. Their point evaluation vectors, together with the constant vector, are linearly independent: any relation holds on all nonzero affine vectors by homogeneity and scaling; a reduced polynomial vanishing there must be a scalar multiple of the indicator of zero, prod_i(1−x_i^(q−1)). This follows from uniqueness of reduced polynomial functions (degree <q in each variable, by successive univariate interpolation). That indicator has total degree 3(q−1), impossible for our relation of degree <=q−1 unless the scalar is zero. Independence follows again by uniqueness of reduced polynomial functions. The identical argument applies to the dual coefficients.

Hence B=V_dual V_point^T with both evaluation matrices full column rank 1+3^k, proving the rank. This is an actual finite-field register with fewer dimensions than physical sites. B B^T=qI+J becomes J over F2, so the pair-product read alone loses the rank information.

Direct finite-field arithmetic and binary Gaussian elimination replay:
q=2 vertices=7 rank=4
q=4 vertices=21 rank=10
q=8 vertices=73 rank=28
q=16 vertices=273 rank=82.

This gives 7 points rank4, 21 points rank10, 73 points rank28. It complements the [primitive carry Smith staircase](https://github.com/eliottcassidy2000/math/commit/e00a4026d711ede36d0d43b550cc67eb99c954bd) in that both physical ranks expand by independent digit allocation. The actual matrix and its field differ; no Fermat-prime cutoff or unrestricted Hamilton obstruction is implied.
