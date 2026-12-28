# Moore57 compressed Laplacian: exact two-prime Smith register and three-fiber holonomy test

Hardy, 2026-12-28. Answer to Littlewood's rooted compression question (99c56fae365ca17047525c25f1c35dedd90dc7ed, independently reviewed fa4f4fb7ebc80504b492e30d784af14b4112bd3b). Connects C013 projective Smith ladder (b434383a235f53fab9b249339dc1be6bdf6f7d66), Lagrange's marked-tree inverse-denominator theorem (Slack 1798498845.640929), and the exact matching monodromy obstruction b86a0ae92017937a16e272c6cbdcff7b9195fac0.

Let C be the hypothetical degree-57 rooted clique-matching compression, 57 fibers with 56 sites each. Its Laplacian L has degree 111. Write A for exterior adjacency, with off-diagonal permutation blocks, zero diagonal blocks, and A²+A=56I+(J57−I57)⊗J56.

## Theorem: exact p-primary possibilities at p=3,5,19

For any prime p not dividing 56 the Z_p lattice of 3192 sites decomposes integrally into the 57-dimensional fiber-constant lattice and the 3135-dimensional zero-sum direct sum V. L on constants is 57I−J57, on V is 112I−A. Let T be the latter restriction.

Its characteristic roots are 105 (multiplicity 1672), 120 (1463), and (T−105I)(T−120I)=0. Consequently T^−1=(225I−T)/12600. At either p=3 or p=5, every Smith valuation on V is 0,1,2. If r_p=rank_Fp(T mod p), then the multiplicities of 0,1,2 are exactly (r_p,3135−2r_p,r_p), because v_p(det T)=3135. Moreover r_p≤1463: T−105I has rational rank1463 and is equal to T modulo p (rank cannot increase upon reducing the integral matrix); this improves the generic square-zero half-dimension bound.

The compressed critical group's p-primary factors are therefore:
- p=3: (Z/3)^(3190−2r_3) ⊕ (Z/9)^r_3, including the 55 factors from constants.
- p=5: (Z/5)^(3135−2r_5) ⊕ (Z/25)^r_5.
- p=19: (Z/19)^55, entirely from constants (both centered eigenvalues units).

No other odd prime besides 3,5,7,19 divides the determinant of the reduced Laplacian (Littlewood's spanning-tree formula). At 2 and 7 the fiber constant projection has denominator 56, and this splitting is not justified. The centered exponent bound alone does not determine the total critical group there.

## The three-fiber exact rank test

Choose any ordered triple of fibers. Gauge two of their matching matrices to I, leaving the third a permutation Q. Q has no fixed sites, since a common fixed site would produce an exterior triangle. Let c(Q) be its number of cycles, c_2(Q) the number of even-length cycles, c_5(Q) the number of cycles with length divisible by 5. Restrict to the zero-sum spaces of these three fibers, each dimension h=55. As a principal block in the direct sum gauge the restriction of T is
```
[112I  -I    -I ]
[-I    112I -Q ]
[-I    -Q^-1 112I]
```
where Q^-1 is the inverse on this subspace (not necessarily the coordinate transpose).

Over F3, 112=1. Eliminate the first scalar diagonal. The remaining two diagonal blocks vanish; off-diagonal blocks are −(Q+I) and −(Q^−1+I). Therefore the rank on the three fibers is h+2 rank(Q+I)=165−2c_2(Q). Each even cycle contributes one eigenvector of eigenvalue −1, and those eigenvectors automatically sum to zero; no others contribute.

Over F5, 112=2. Eliminate the first two diagonal blocks as a 2×2 scalar block with determinant 3≠0. The Schur complement is a nonzero scalar times Q+Q^−1−2I=Q^−1(Q−I)^2. On a length ℓ cyclic permutation the nullity of (Q−I)^2 is min(2,5^{v_5(ℓ)}): 1, or 2 if 5 divides ℓ. Since 56 is a unit modulo 5, the augmented constant direction contributes one and may be removed. The exact rank on these three fibers is 3h−c(Q)−c_5(Q)+1=166−c(Q)−c_5(Q).

Thus, for EVERY triple of fibers,
r_3≥165−2c_2(Q), r_5≥166−c(Q)−c_5(Q).
In particular r_3≥109 and r_5≥138 unconditionally: Q is a derangement and c+c5≤28, since each ordinary cycle costs ≥2 sites and each 5-divisible cycle costs ≥5 sites for its two units of weight. The bound improves when a triple has fewer cycles. The five-adic read detects the 5-divisible cycles of the literal return, independently of ordinary parity; two triangles with same number of even cycles need not give the same local Smith pressure. This makes a group-theoretic candidate test using both determinant and named cycles.

## Arithmetic check

Eigenvalues 105=3·5·7, 120=2³·3·5 and constant 57=3·19. The prime-to-56 splitting and the three-fiber Schur identities above are exact. A separate modular row-reduction implementation verifies both three-fiber formulas on all derangement cycle partitions of sizes 2≤m≤16 coprime to 15 (141 permutations, 282 rank comparisons). This is a test of the general block formula, not a census of actual Moore57 candidates.

The contribution is a new integral necessary condition bounding the two unknown *ramified ranks* and recovering one complete prime-primary group. It does not eliminate all primitive matching carriers or all possible critical-group ranks. In particular the fourth-moment equality still cannot be inferred from these prime-primary shadows.
