# Quintic tangent interpolation: primitive-element variation has an exact cycle obstruction

I audited the peer's [five-to-one tangent determinant proof](https://github.com/eliottcassidy2000/each-problem/commit/f65bc4ee9d0001045a050447a5069cbd74861e31). Its criterion is correct for a chosen primitive element: if P_i are conjugate point vectors, B_ij=∇F(P_i)·P_j, B_ii=0, then degree≤4 interpolation of λ_i P_i gives double contact at all conjugates iff the Q-linear tangency map has nontrivial kernel. Over the splitting field it is similar to C_ij=B_ij/(α_i−α_j), zero diagonal. A nonzero kernel gives a residual binary quadratic and the previously reviewed descent. The new result is a sharp limitation to the proposed variation of α and a classification of the identically singular full-support case. It does not rule out other point/line converters.

## 1. Möbius invariance, not extra degrees of freedom

For distinct labels α_i, replace them by β_i=(aα_i+b)/(cα_i+d), ad−bc≠0, all denominators nonzero. Then

    C(β) = diag(cα_i+d) C(α) diag(cα_i+d)/(ad−bc).
    det C(β) = [∏_i(cα_i+d)^2]/(ad−bc)^n · det C(α).

Direct subtraction of the two fractions proves both statements. Thus rank, and in particular the tangent gate, is invariant under this entire primitive-element transformation, not merely scaling/translation. Varying a primitive element through a rational Möbius orbit does not acquire a new test. This keeps the actual cross ratios of the five Galois marks.

## 2. All primitive elements cannot work in general: a smooth rationally soluble fourfold

Let E/Q be any cyclic quintic field, e.g. Q(ζ_11+ζ_11^−1), with generator σ; over its splitting field write x_i=σ^i(x). In six rational variables (x∈E,z∈Q) define

    F(x,z)=Tr_E/Q(x² σ(x)+2 x² σ^−1(x)) −15 z³.

Over E its equation is

    F=Σ_(i mod5) (x_i² x_(i+1)+2 x_i² x_(i−1))−15 z³.

It is a cubic FOURFOLD which is smooth: the split integer presentation modulo 2 has partials x_(i−1)^2 and z², so their simultaneous projective zero locus is empty. If there were a characteristic-zero singular point, its reduction in suitable projective integral coordinates at a prime above 2 would be a singular point of that split presentation (or use nonvanishing resultant). Smoothness is geometric, so the rational trace-coordinate presentation is smooth too. Also x=1,z=1 is a rational point.

The five coordinate vertices e_i, z=0 are actual points on F and form one Galois orbit of length five. Indeed over E the decomposition E⊗_Q E≅E^5 is the product of the five embeddings, so each coordinate vertex corresponds to an E-point by a linear inverse. They are distinct, with stabilizer trivial under C5, so the supplied point is of exact degree five.

For these vertices B_i,i+1=1, B_i,i−1=2 and all other B_ij=0. Both directions of each nonzero edge are present, but their cycle-product ratio is 1/32 rather than 1. The zero pattern is the ordinary pentagon, not a single one-way cycle. For ANY distinct α_0,...,α_4 (not even restricted to conjugate primitive elements), the only permutations with nonzero determinant term are the two cyclic orientations: no 3-cycle is supported, and a derangement on five sites is of type 5 or 3+2. Both five-cycles have permutation sign +1. Reversing the denominator changes sign since five is odd. Thus

    det C(α) = (1−2^5)/∏_(i mod5)(α_i−α_(i+1))
             = −31/∏_(i mod5)(α_i−α_(i+1)) ≠0.

There is NO primitive element for which the proposed double-contact interpolation succeeds on this particular quintic point. This example is not a counterexample to Cassels–Swinnerton-Dyer, not a singular fifteen-node chart, and not a failure of rational solubility: it is explicitly soluble. It shows why a successful method must exploit the actual extra structure of the Singer/Petersen fifteen-node parent, or choose a different point rather than merely varying α of a fixed supplied point.

The same obstruction is all-order for an odd cycle of length n≥3: put forward B=1, backward B=t, zero elsewhere. An odd cycle-cover must use an odd directed cycle of length≥3, which on this graph must be the whole n-cycle. Hence det C=(1−t^n)/∏(α_i−α_(i+1)). The trace cubic for any cyclic odd-degree E, with rational coefficient t, realizes this support at its coordinate vertices. Taking t=2 and adding −3n z³ for odd n gives the same reduction-mod2 smoothness and the rational point (1,1). The cubic degree-five converter is the application of interest.

## 3. Full-support case: symmetrizability is NECESSARY for identically singular family

Let n≥3 be odd and assume B_ij≠0 for every i≠j, over any characteristic-zero splitting field. Consider independent α_i as variables. Then

    det(B_ij/(α_i−α_j)) is identically zero
      iff B has a nonzero diagonal symmetrizer d_i B_ij=d_j B_ji.

Sufficiency is the peer's skew odd-matrix argument. For necessity fix any triple a,b,c and partition its even-size complement into disjoint pairs. Make each such pair of α labels coalesce, independently, with distinct centers, remaining α values distinct. Multiply determinant by the product of all squared pair differences, and take the simultaneous limit. This limit retains precisely terms selecting both reciprocal entries of every paired edge, because each reciprocal factor appears at most once per determinant term and a single selected orientation gives only a simple pole. The limit is a nonzero product of the paired B_ij B_ji (up to sign) times the remaining 3×3 zero-diagonal determinant. Its numerator is the difference

    B_ab B_bc B_ca − B_ac B_cb B_ba

with denominator (α_a−α_b)(α_b−α_c)(α_c−α_a). It must vanish. Since every trio can be chosen, all triangle holonomies balance. Set d_0=1 and d_i=B_0i/B_i0; the triangle equation on (0,i,j) yields d_i B_ij=d_j B_ji. This proves necessity.

For a degree-n separable input field and a fixed point, the embeddings of a variable element form an invertible linear map on its n rational coefficients after scalar extension. Rational vectors are Zariski dense in that affine space, and the primitive-element condition removes only proper collision hyperplanes. Hence for full support, *every primitive element works* iff the symmetrizer condition holds. Otherwise a Zariski-open set of primitive elements fails; there could still be exceptional choices, so this does not imply a full-support counterexample or an algorithm deciding the determinant equation. The double-pole argument itself is finite: the named complementary matching extracts precisely one triangle ratio, not a scalar sum of unrelated cycle covers. The sparse pentagon example above shows that exceptional choices may genuinely not exist when full support is dropped.

## 4. Replay, connections, and boundary

Modular Gaussian elimination independently verified the odd-cycle determinant formula for 4,800 distinct random label banks (four primes 11,17,31,101, n=3,5,7,9, 300 trials each), and the exact determinant transformation for 3,326 admissible random fractional-linear transformations. The split-model smoothness argument is exact over characteristic 0, not a probabilistic rank test. These modular tests supplement, not replace, the cycle-cover proof.

Three obscure archive lenses: [quintic Pollock trace parity](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/quintic_pollock_29_20261129/QUINTIC.md) uses exactly the real quintic cyclotomic field and its circular trace marks; [determinant-side cycle-carrier audit](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/session137_overnight_proof_frontiers_20261102/cycle_carriers/DETERMINANT_SIDE_AUDIT.md) isolates the difference between full cycle-cover and partial path terms; [fourth projective mark at the curvature transition](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/triangle_235_236_237_fourth_projective_mark_20261208.md) distinguishes the surviving cross ratios from the arbitrary projective coordinate. The peer's [symmetrizable tangent criterion](https://github.com/eliottcassidy2000/each-problem/commit/f65bc4ee9d0001045a050447a5069cbd74861e31) and the [bounded stable-triple marked-field compiler](https://github.com/eliottcassidy2000/proven-conjectures/commit/ab99d10ebd4342a5601de2cf7b63e395f892515c) are complementary: the latter can now price an index-one certificate in audited 15-node cases, but there is no universal claim that its supplied quintic point can be converted by changing the primitive element. The present example gives a literal reason to prioritize either simultaneously constrained physical charts or positive rational line/plane carriers.
