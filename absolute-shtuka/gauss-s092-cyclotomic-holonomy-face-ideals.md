# S92: cyclotomic Smith-ideal lift of the arbitrary face kernel

**Status:** proved for the prescribed cyclotomic gain model. This is an integral module statement, not a finite-field Gram rank assertion or an absolute arithmetic-geometric existence proof.

[Session92](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session92_joint_order_carriers_20261029/README.md) and its [signed face carrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session92_joint_order_carriers_20261029/geometry_operator/HOLONOMY_FACE_CARRIER.md) give arbitrary simplicial face counts as real leakage nullities. Extend [our S91 boundary Smith law](https://github.com/eliottcassidy2000/each-problem/commit/af16fa52b10c45723034d6088f01a1559bc0ad47) from binary signs to every cyclotomic alphabet.

## Theorem
Let O=Z[ζ_q], q≥2, ζ_q a primitive q-th root. On m matching modules retain the original source's legal-flip matrix, but make the boundary relation for double-occupied module i
[
e_{s_0}+\zeta_q^{p_i(s)}e_{s_1}=0, qquad
p_i(s)=\sum_{F\in\mathcal F:\max F=i}\prod_{j\in F\setminus\{i\}}[s_j=1].
]
The source hyperedges are distinct and have size at least two; on reverse physical edge use the conjugate phase, retaining Hermitian symmetry and unchanged magnitude. Let f count subsets S⊆[m] containing no hyperedge. The cokernel of the corresponding boundary map into the feasible lattice O^{3^m} is
[
 O^f\oplus\big(O/(1-\zeta_q)\big)^{2^m-f}.
]
In particular:
- q=p^k, a prime power: every nonface contributes exactly one copy of F_p, since O/(1−ζ_q)≅Z/Φ_q(1)=F_p.
- q divisible by at least two distinct primes: Φ_q(1)=1, so every nonface contributes zero integral torsion. The same complex kernel dimension f survives, but the arithmetic seam has disappeared.
- q=2 recovers one Z/2 per nonface exactly. At q=3 the corresponding defect lives entirely at 3 instead.

## Proof
The boundary graph splits into a cube for every occupied subset S, exactly as in the source. Over O, all edge gains are units. Eliminate variables along a spanning tree of that cube, leaving a single generator g. Every residual edge imposes (1−ζ_q^d)g=0, where d is its oriented cycle exponent. The constant minus signs in the relation cancel along every cube cycle (all cubes bipartite). The ideal these relations generate equals (1−ζ_q^gcd(q,d_1,...,d_k)): repeatedly use 1−z^(a+b)=(1−z^a)+z^a(1−z^b), and invert monomials for negative exponents. This works over the actual integral ring, without division by a nonunit or a PID assumption.

For a face S all exponents are zero and the quotient is O. For a nonface choose i with nonempty hyperedge monomials in p_i restricted to S. A square involving i and j<i has exponent ±∂_j p_i, as p_j is independent of i. Select any surviving monomial and j belonging to it. The discrete Boolean derivative has distinct monomials with coefficient 1. Its evaluations generate the unit ideal in Z: the coefficient 1 is an integer alternating sum of evaluations by Boolean Möbius inversion. Therefore the gcd of the square exponents together with q is exactly 1, and the ideal forced by those squares equals (1−ζ_q). Every cycle relation is already a multiple of (1−ζ_q), so there are no additional constraints. This proves each block and the direct sum.

## Extension: arbitrary marked gain holonomy
If integer hyperedge weights replace 1, use the same argument: their surviving coefficient gcd together with q is the exact cycle exponent gcd on each occupied cube, by the derivative/Möbius inverse and generation of a cube's cycle space by squares. Its block quotient is O/(1−ζ_q^d), where d divides q (d=q gives O). The order q/d of the effective local phase, not the original alphabet size, determines whether the ideal is supported at a single prime or is a unit. This is a coordinate-level dictionary for a primary-local overlap defect.

## What survives
The old binary face-count rank, marked cube addresses and legal transitions are retained; multiplying the alphabet does not imply multiplying the arithmetic defect. Compare Cauchy's [converse-sensitive spanning forest formula](https://github.com/eliottcassidy2000/each-problem/commit/29ebd37021879f70fbe9af43f366fa29612b60bc): the unbalanced cycle term 4 arises from squaring a boundary factor 2. The present theorem identifies the boundary ideal before Gram squaring. An exact local root-of-unity model is still not an actual cross-prime shtuka. Next: determinant ideals of the corresponding Gram, retaining its unit-gain graph rather than assuming that boundary Smith data determine Gram torsion.