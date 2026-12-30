# Finite geometric arithmetic budgets for the rank-two BSD seed

2026-12-30. Complement to [conditional central coefficient bound](https://github.com/eliottcassidy2000/each-problem/commit/b6bf5ff4cc8f0b3298ef96798ab8870839e72866), [rank-two Minkowski seed](https://github.com/eliottcassidy2000/each-problem/commit/87b60e4aa5f599e6df9d1c0478032b5ec714c82c), and [period times Tamagawa lower bound](https://github.com/eliottcassidy2000/each-problem/commit/40e659bda888f8da3bd4a6eb1cb50efa8748f330). We assume an actual abelian variety over a presented number field K with projective equations, origin, group maps, and a symmetric ample projectively normal embedding, plus an actual polarization map to its presented dual. These notes do not construct the Jacobian/Prym presentations from the source curves. The analytic functional equation/finite-order assumptions remain extra.

## 1. Conductor: no torsion-field computation required

By Brumer–Kramer (1994), [Theorem 6.2, p.243](https://www.numdam.org/item/CM_1994__92_2_227_0.pdf#page=18), verified visually from the displayed formula, for dimension g and local residue characteristic p with absolute ramification e_v,

  f_v ≤ 2g + e_v [p t + (p−1) λ_p(t)],
  t=floor(2g/(p−1)), λ_p(t)=sum_i i t_i p^i with t_i the base-p digits.

Since p t≤4g and (p−1)λ_p(t)≤2g floor(log_2(2g)) (zero if t=0), this is at most
  B_g,d=2g+d(4g+2g floor(log_2(2g))), d=[K:Q].
It suffices to know a finite bank S of rational primes containing every bad reduction prime. Then
  Norm f(A/K)≤product_{p∈S} p^(d B_g,d).
Indeed the sum of residue degrees over p is at most d. For p>2g+1 the wild part is automatically zero in the original formula.

Such a bank is part of the effective spreading of the smooth proper group presentation. Alternatively if only a smooth projective model and the generic group morphisms are supplied, effective ideal membership gives denominators for smoothness, flatness (from a monic Gröbner basis on affine charts), and extension of the group maps and their inverse/identity/associativity relations. Geometric connectedness may be imposed by an effective birational chart or an algebraic component certificate; in the source the actual good-reduction bank is already needed for Selmer enumeration. No Néron model calculation or individual conductor exponent is used. Bounding its support is distinct from knowing the local L-factors.

## 2. Torsion product from two good rational primes

Pick two distinct rational primes p,q outside S by bounded trial search and Bertrand or Euclid factorial bounds. Pick one place above each (a finite field computation). At the place over p, prime-to-p torsion injects into the finite reduced abelian group; likewise at q. Therefore the torsion order divides the product of the two reduced orders. Use the elementary Weil bound
  #A(F_{p^f})≤(1+p^(f/2))^(2g)≤(2p^d)^(2g).
The dual has good reduction at exactly the same places, so the product of the two rational torsion orders (A and A^dual) is at most
  J=[(2p^d)(2q^d)]^(4g).
The same product of *upper bounds* on the reduced orders may be used for counting but need not be a multiple of the actual torsion order. To test a candidate for being torsion, either compute both actual group orders by finite point enumeration and multiply, or use factorial of the displayed upper bound. All are PR. This avoids a uniform-boundedness conjecture for torsion in arbitrary abelian dimension.

## 3. Canonical height comparison on an actual symmetric projectively normal embedding

Let i:A→P^N be associated to a symmetric very ample line bundle L and its full section space, with projectively normal embedding. For example one can take the third power of an ample symmetric line bundle by Koizumi; an arbitrary supplied embedding can be symmetrized using i and i∘[-1], followed by complete linear series of a suitable power. Actual section compilation is required. The theorem of the cube identifies [2]^*L with L^4. Consequently on a projectively normal complete-linear-system embedding the map [2] is represented by N+1 homogeneous quartics D_j with no common zero on A. They can be found via finite linear algebra: impose vanishing of the cross-products with the [2] graph coordinates modulo its homogeneous ideal, solve for degree-four forms, and choose a representing bank. A nonzero solution represents [2] times a global regular scalar since [2]^*L≅L^4 and the target coordinate bank has no basepoint. Projectivity forces the scalar constant, so any nonzero bank has no common zero. Exact graph membership tests are bounded ideal arithmetic.

Obtain homogeneous identities on A, for some common integer s≥4 and nonzero field coefficient a,
  a X_i^s = sum_j U_ij D_j (mod I(A)),
  deg U_ij=s−4.
These follow by the effective homogeneous Nullstellensatz on the basepoint-free bank. Clearing denominators and using coefficient maxima at each place gives
  |h(i([2]P))−4h(i(P))|≤C_0
for all field points, with explicit C_0. In detail, locally scale the vector to maximum coordinate norm one. The upper estimate uses the finite monomial count and coefficient norms of D. The identity for a maximal coordinate gives the lower bound using |a| and coefficient norms of U. Sum over places with the chosen height normalization. Only finitely many prime coefficient denominators/positive valuations and archimedean contributions need be charged; logs of rational/algebraic coefficient sizes can be majorized by elementary integer bounds. Telescoping the duplication limit gives
  |q_L(P)−h(i(P))|≤C_0/3.
All coefficients and ideal certificates are PR in presented polynomial data by effective algebra. This also supplies a saturation bound or a finite non-torsion search, without a separate lower bound conjecture for canonical heights.

## 4. Assemble the seed search

The polarization λ_L:A→A^dual associated to L gives the symmetric height form. In Tate's BSD normalization the determinant on a free basis equals the dual-pairing regulator times the index of the image of λ_L on the free lattices (with the standard factor of two if q_L is used instead of its bilinear form). The index is at most (deg λ_L)^r because the reverse isogeny compositions are multiplication by deg λ_L. The degree may be bounded by the finite geometric intersection data, or by Bezout on the actual isogeny graph kernel. Include a factor of 2^r if height convention comparison is uncertain; do not equate regulators of different normalizations.

Given rank r=2, the peer's Minkowski calculation bounds a non-torsion point by squared norm ≤4 D sqrt(U W J) (enlarge for the height normalization if needed), where D bounds the polarization degree, U the central coefficient, W reciprocal of the combined period/Tamagawa lower bound and J the torsion product bound. Add C_0/3 to price the ordinary projective height. Enumerate all projective K-points in the resulting height box by bounded number-field coefficients: fix a nonzero projective coordinate to 1, each other ratio has height at most the point height, a bounded-degree minimal polynomial of bounded coefficients (elementary symmetric functions), and enumerate its roots in K via bounded factorization. Check actual equations and the torsion-order factorial test. The existence of the non-torsion seed and all finite caps is conditional on full BSD and the actual bound U (which may be obtained using the additional analytic Hasse–Weil package). This does not assume generator height conjectures, or any numerical lower bound on a regulator.

Archive parallels: [modular Smith transport](https://github.com/eliottcassidy2000/math/commit/88da33f4e3fc79ff1374736cbf799e5aee211cdb), [the norm-defect index](https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09), [integer height gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The new bound is a literal finite coordinate box, not a computable termination argument. The geometric presentation and analytic cap remain the outstanding hypotheses for this sufficient witness route.
