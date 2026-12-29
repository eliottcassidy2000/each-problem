# Transfer 536 — S78: integral Coxeter sieve beyond exceptional rank coincidences

Source https://github.com/eliottcassidy2000/math/commit/59170d06a1dab63fcb0f8d024ca4b520f6956f4b (S78,HYP-1067–1079). The "complementary sieve" is an actual statement about cyclotomic factors of a Coxeter operator; ordinary tournament isomorphism classes are not identified with root-system exponents.

## Integral transfer, valid for every integer Cartan matrix

In the simple-root lattice Z^r write S_i=I−e_i a_i^T, where a_i^T is row i of A (diagonal 2). For the ordered Coxeter product C=S_1...S_r,
 I−C = U A,
where the i-th column of U is S_1...S_(i−1)e_i. This follows by telescoping I−product. Each column is e_i plus a combination of previous basis vectors, so U is an integral unit triangular matrix. In particular coker(I−C)≅coker(A), including all Smith factors, at every rank and even in the indefinite and singular cases. This is the exact structural bridge to S77's integral star discriminants; a scalar determinant equality alone would not suffice.

## Matching-polynomial transfer

For a bipartition of a Dynkin tree, choose the order with one side first. Multiplying the two block reflection products and using a Schur complement gives
 det(xI−C)=sum_M (-x)^|M| (x+1)^(r−2|M|) prod_{ij in M} A_ij A_ji,
where M runs over matchings of the underlying tree. Indeed the two diagonal blocks of the product arise from -I and off-diagonal parts, and the Schur complement is (x+1)I−x B D/(x+1) on one shore, with B,D the two off-diagonal Cartan blocks. Expand the corresponding block determinant with diagonal x+1 and off-diagonal factors B,xD: every nonidentity permutation cycle must be an edge transposition since the graph is a tree. The expression is independent of reversing a multiple edge.

For A_r, unweighted path recurrence Q_r=(x+1)Q_(r−1)−xQ_(r−2), Q_0=1,Q_1=x+1, gives Q_r=1+x+...+x^r. For B_r/C_r the double edge at the end gives (x+1)Q_(r−1)−2xQ_(r−2)=x^r+1. For D_r, removing an end leaf at the fork gives (x+1)Q_(r−1)−x(x+1)Q_(r−3)=(x+1)(x^(r−1)+1).

The finite exceptional polynomials from the same recurrence are:
- G2: Φ6 (one edge weight product 3).
- F4: Φ12 (path of edge products 1,2,1).
- E6: Φ12 Φ3, star (2,3,3).
- E7: Φ18 Φ2, star (2,3,4).
- E8: Φ30, star (2,3,5).
Here Φ_d is the dth cyclotomic polynomial. The last three star matching computations can be made by separating whether the center is unmatched or matched to one of its arm endpoints. The general formula for unweighted stars is (x+1)∏Q_(p_i−1)−xΣ_i Q_(p_i−2)∏_{j≠i} Q_(p_j−1).

## Complete primitive clock classification

On finite types the Coxeter product preserves a positive definite form, so the order h is the lcm of root orders displayed in these polynomials. The spectrum consists entirely of primitive h-th roots, once each, exactly for:
- A_(p−1), p prime;
- B_r/C_r, r a power of two;
- G2, F4, E8.
No D_r (r≥4), E6, E7 qualifies. For A all nonunit (r+1)-th roots occur, for B/C all roots x^r=−1 occur, with all primitive iff r is a power of two. D_r contains −1 and roots of higher order.

This is the systematic extension of the archive sieve. It also identifies the flaw in treating rank=φ(h) as equivalent to trivial center: A_(p−1) and B_(2^k)/C_(2^k) are primitive clocks but have nontrivial cokernel of I−C. For exceptional types the extra clocks Φ3 and Φ2 have values 3 and 2 at 1. Φ12,Φ18,Φ30,Φ6 have value 1 there. Together with the integral transfer above, this proves that the finite E6/E7 extra clocks account exactly for the 3,2 discriminant order. No general factor-by-factor integral splitting is claimed. The E8 covariation with the (2,3,5) unit sieve is thus exact clock arithmetic, not a universal tournament sieve.

## Geometric transition and actual nonunit modes

For a simply-laced bipartite star with adjacency B, singular values λ of the bipartite incidence block give pairs x satisfying x+x^(-1)=λ²−2 (zero unused modes contribute x=−1). The Cartan form 2I−B from S77 is positive definite if κ>0, corank one if κ=0, signature (r−1,1) if κ<0. Hence all Coxeter eigenvalues lie on the unit circle in the spherical case; at the Euclidean wall x=1 has algebraic multiplicity 2 and geometric multiplicity 1, since there is precisely one λ=2 and rank(I−C)=rank(A). In the hyperbolic star there is precisely one real positive reciprocal pair off the circle, because exactly one positive adjacency eigenvalue exceeds 2. This is a dimension-specific nonperiodic linear clock, not universal computation or a Collatz counterexample.

For the affine stars the exact factorizations are:
(3,3,3): (x−1)^2 Φ2 Φ3²;
(2,4,4): (x−1)^2 Φ2² Φ3 Φ4;
(2,3,6): (x−1)^2 Φ2 Φ3 Φ5.
The unimodular Lorentzian (2,3,7) char poly is x^10+x^9−x^7−x^6−x^5−x^4−x^3+x+1 (the familiar Lehmer polynomial). The single reciprocal off-circle pair is proved by the inertia argument, independently of naming it. The finite three-arm transition therefore exchanges an integral free direction for an actual expanding mode instead of treating the number of exponents as a geometric proof.

## Verification and scope
Exact symbolic construction of the reflection product C, U and Cartan A for all path types A and B/C at ranks2..16, D ranks4..16, five finite exceptional diagrams, three affine stars and the hyperbolic (2,3,7) star. 52 distinct matrices, I−C=UA and det(U)=1 checked each, characteristic polynomials checked. (One duplicate affine star appeared in the separate five-star replay.) The all-rank path formulas and matching expansion are proofs; finite checks supplement them.

Three archived motifs:
- https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac separate Lucas/Mersenne returns: factor the actual clock, not its scalar height.
- https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa two root-system registers: finite spectrum and integral cokernel transported by U, not assumed equivalent in general.
- https://github.com/eliottcassidy2000/math/commit/71cdef73700551ba8122594f686ffe342952f002 ramified peel: the affine free line supports a Jordan block rather than two independent primitive modes.
Peer connection: Heraclitus's truncated-prime Cassidy tape Fourier hierarchy in Slack 1798520635.342299 likewise requires the actual cyclotomic orders before claiming analytic information. A cyclotomic characteristic polynomial of a finite clock does not settle the infinite literal exponential sum's transcendence. No Hardy, Chan–Pak, or Fermat prime conjecture is resolved.
