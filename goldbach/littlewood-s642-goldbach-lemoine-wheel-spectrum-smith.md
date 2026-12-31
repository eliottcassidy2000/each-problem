# S642: Exact Goldbach/Lemoine wheel incidence spectrum, mixing, and Smith form

Source [S642 same-pair projection](https://github.com/eliottcassidy2000/math/commit/ed85d44bdd51d5a6c1e2b232dc011740ad117c55): E=x+y, O=x+2y with inverse y=O−E, x=2E−O. Here x,y are UNIT RESIDUES, not required to be primes; the pair incidence is exact and has a spectral and integral product structure. No Goldbach/Lemoine primality coverage is asserted.

## Exact local incidence

Let p be odd prime and take E as row, O as column in F_p. The unique reconstructed ordered pair is unit iff O≠E and O≠2E. Hence the 0/1 bipartite adjacency matrix is

B_p=J−I−P_2+E_{00},

where J is all ones, (P_2)_{E,O}=1 iff O=2E, and E00 adds back the common excluded entry at (0,0). Every zero-index row/column has degree p−1; every nonzero-index one degree p−2. For p-adic powers p^e the restrictions depend only on mod p, so with natural labels the matrix is B_p⊗J_(p^(e−1)) (where the second J is all ones). The parity factor modulo 2^e has only even E rows and odd O columns active, and on those is a complete bipartite all-ones matrix of order 2^(e−1), rank one. Across coprime moduli CRT tensors the literal incidence matrices.

More generally the projection O=x+a y gives B_(p,a)=J−I−P_a+E00 whenever a≠0,1 mod p. The inverse is y=(O−E)/(a−1), x=(aE−O)/(a−1). All conclusions about local eigenvalues and Smith form below remain valid with L=ord_p(a) in place of ord_p(2), since the same permutation-cycle structure is the only input. Thus even when several coefficients give the same individual marginal survivor totals, their joint incidence may distinguish them. At p=5, coefficient 2 has rank4, coefficient 4 has rank3. This is distinct from the degenerate case a=1 (the two projection coordinates then coincide).

## Exact spectrum and normalized transition gap

Let L=ord_p(2), c=(p−1)/L, and let ζ_L be a primitive Lth root. On the span of e_0 and the normalized all-ones vector on nonzero residues, B_p acts by the real symmetric matrix
[[0, sqrt(p−1)], [sqrt(p−1), p−3]].
Its eigenvalues are (p−3±sqrt(p²−2p+5))/2, both nonzero. On the orthogonal complementary unit-centered subspace J and E00 vanish, and B_p=−(I+P_2). Since the multiplication permutation on nonzero residues has c cycles length L, the remaining eigenvalues are −(1+ζ_L^j), each with multiplicity c, except j=0 has multiplicity c−1 (remove the global unit-mean direction). Thus B_p is normal, with singular values precisely the absolute values of these eigenvalues. The rank is p−c for even L, p for odd L.

Normalize the bipartite incidence as S_p=D_p^(−1/2) B_p D_p^(−1/2), where D_p records the degrees on both shores. The same decomposition applies. The two-dimensional block becomes
[[0,1/sqrt(p−2)],[1/sqrt(p−2),(p−3)/(p−2)]],
with eigenvalues 1,−1/(p−2); the other eigenvalues are −(1+ζ_L^j)/(p−2) with unchanged multiplicities.

For p=3, the exact active graph separates into two stars, E=0 to O units and E units to O=0, corresponding to the two complementary mod-3 cases for original unit pairs. Its normalized singular values are 1,1,0. For p=5 the second singular value is exactly sqrt(2)/3; for p≥7 it is at most 2/(p−2)≤2/5. Therefore for any squarefree odd W, S_W is a Kronecker product of these blocks, has exactly two singular values equal to 1 if 3 divides W and otherwise exactly one. Equivalently the bipartite graph has exactly two connected components if 3 divides W and one otherwise. This follows directly from the standard normalized-incidence component criterion (one stationary vector per component), or by the tensor singular spectrum. Within each component, nontrivial two-step random-walk eigenvalues are at most 2/9 (squares of nontrivial singular values), so the spectral gap is at least 7/9, with equality if 5 divides W. If only trivial factors occur, it is harmless to regard the nontrivial spectral maximum as zero. Prime-power lifts and the active 2-factor add only normalized all-ones rank-one factors and zeros, so this bound persists for all finite moduli with the inactive parity rows/columns removed. For a general nonexceptional coefficient a, the local coarse bound at p≥5 is 2/(p−2)≤2/3; literal coefficient 2 has the better exact p5 value stated above.

This mixing is a theorem for the full unit-residue projection graph only. It neither proves a spectral gap for the subgraph consisting of actual primes nor guarantees a single genuine prime representation of any E or O.

## Exact integral Smith form

The local incidence has an equally simple integral invariant. Subtract the zero row from each nonzero row, obtaining the presentation with generators x0 and x_i over nonzero residues, relations
Σ_{i≠0} x_i=0, and x_i+x_{2i}=x0.
Row presentations describe the cokernel of the transpose, which has identical Smith factors.

Along any multiplication cycle, write its first generator y_j. The relations alternate y_j,x0−y_j. For even L there is no closure constraint, and the sum on each cycle is (L/2)x0. The sole remaining sum relation is ((p−1)/2)x0=0, giving
coker B_p ≅ Z^c ⊕ C_{(p−1)/2}.
A factor C1 is trivial, of course.

For odd L closure gives 2y_j=x0 and the cycle sum is y_j+((L−1)/2)x0. Substitute x0=2y1 and z_j=y_j−y1 (j≥2). The relations become 2z_j=0 and (p−1)y1+Σ_{j≥2}z_j=0. Here c is even and ≥2. Eliminate the last z_c from the sum relation, whose doubled relation becomes 2(p−1)y1=0. All other z_j remain independent order-two generators. Hence
coker B_p ≅ C_{2(p−1)} ⊕ (C_2)^(c−2).
For an arbitrary coefficient a≠0,1 the same proof uses its multiplication cycles, with no spectral hypothesis.

The Smith diagonal of the CRT product is obtained by tensoring unimodular Smith equivalences: each diagonal entry is a product of local diagonal entries. Canonical invariant factors follow by sorting the valuations of these nonzero entries separately for each rational prime and aligning them in increasing order, then appending the zero diagonal entries. Thus zero count is W−∏ rank(B_p), and the multiplicities of primary elementary divisors are literal convolution of local valuation distributions on the nonzero ranks. For modulus prime powers the all-ones lift factor has Smith (1,0,...,0), so no additional nonzero invariant factors, only extra zero slots. The active parity block has the same property.

For W=3·5·7·11=1155, local Smith forms are
3: (1,1,0),
5: (1,1,1,2,0),
7: (1^6,12),
11: (1^9,5,0).
The joint rank is 560, and the full canonical Smith diagonal is
(1^360, 2^120, 12^24, 60^36, 120^20, 0^595).
For example the 2-primary valuations among nonzero products have multiplicities 360,120,60,20 at exponents0,1,2,3; 3-primary positive count80, 5-primary positive count56. This provides a named exact arithmetic tensor ledger rather than just a determinant or edge density.

## Audit and cross-connections

Independent review checked local normal decomposition, p3 components, p5 extremal singular value, all-order Smith relations and CRT tensor normalization. Direct exact Bareiss minors verify p=3,5,7,11,13: determinant at p7 is 12, maximal nonzero minor gcd at p3,5,11,13 is 1,2,5,6 respectively (ranks p−1 in those cases). The proof gives the entire Smith group for every odd prime, rather than interpolating these checks.

Three archive lenses: [coefficient-two rigidity versus Cullen–Woodall](https://github.com/eliottcassidy2000/math/commit/0d840312c8549c21d816c3f792410fb77b6983d2) already separates one-target wheel counts from actual Lemoine weights; [distinct prime ports and carry-free Fibonacci rows](https://github.com/eliottcassidy2000/math/commit/33757b4de5b996ecf5c5cc6459a20fdf82f829ef) keeps the same-pair cell; [weighted circle-method conditional square-root exceptional set](https://github.com/eliottcassidy2000/math/commit/6d06b15889870ef2f2e25f5f7da96ec176c6aea3) is a genuine analytic prime-distribution input with additional GRH assumptions, not derivable from this wheel mixing alone. The prime-3 incidence split is the exact 3-port local seam; the other primes still contribute nontrivial cyclic integer kernel and torsion. No unrestricted arithmetic coverage follows.
