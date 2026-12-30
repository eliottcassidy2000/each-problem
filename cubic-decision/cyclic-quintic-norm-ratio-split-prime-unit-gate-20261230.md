# The cyclic quintic norm-ratio gate has exact split-prime valuation support

2026-12-30. Strengthens [Euler's local norm obstruction](https://github.com/eliottcassidy2000/each-problem/commit/bf71a795a6d16564a2c1a2b8a023926f23bb2d60) for the two-nonreciprocal-shift tangent determinant case [classified here](https://github.com/eliottcassidy2000/each-problem/commit/1a8e2fbf1a41ef66736e0feca3da4a890071ba30). Let E/Q be cyclic quintic, sigma generate its Galois group, a,b nonzero distinct nonopposite mod5, and alpha a nonrational generator. The candidate rational number is
    R(alpha)=N_E/Q[(alpha-sigma^a alpha)/(alpha-sigma^b alpha)].
The exact descent gate is R(alpha)=-P_a/P_b with the tangent weights of the peer's formula.

## 1. Stronger than ordinary norm membership: non-split valuations are ZERO

For any non-split rational prime p (inert or totally ramified) there is a single completion of E above p, and sigma acts isometrically. Write delta_j=alpha-sigma^j alpha. If b=ka mod5 with 1<=k<=4, then
    delta_b=(1+sigma^a+...+sigma^((k-1)a))delta_a.
By the nonarchimedean triangle inequality v(delta_b)>=v(delta_a). Reversing a,b gives the opposite inequality. Thus both differences have exactly the same valuation, for every alpha and every nonsplit prime, including wild ramification. The quotient is a local UNIT and v_p(R(alpha))=0. In particular the prime-support of the numerator and denominator of a reduced rational target is permitted only at completely split primes. The archived necessary condition of multiples of five at inert primes is strictly weaker; no local/global norm theorem is needed for this improvement. Factoring the rational target and testing the finite list of primes that divide it already gives an exact bounded rejection gate.

## 2. Exact attainable valuations at split primes

At a completely split prime E⊗Q_p=Q_p^5, alpha is a tuple of five distinct coordinates A_i. Then
    v_p R = sum_i v_p(A_i-A_(i+a)) - sum_i v_p(A_i-A_(i+b)).
The two sets of unordered pairs are complementary pentagons in K5 (a,b nonopposite). Each digit-level partition contributes the difference of its within-cluster edge counts in these two pentagons.

Every integer valuation is attainable by an actual local primitive tuple. Here is a construction valid even at p=2 or3. Relabel by multiplying indices so the first pentagon is step 1. At the first digit assign vertex 0 one residue and the other four vertices a second residue. Their 4-set contains three edges of each pentagon, so contributes zero. At the next digit divide these four into two disjoint pairs, one an edge of each pentagon (among the three perfect matchings of the four remaining vertices exactly one is mixed; check {1,3},{2,4} is both step2, {1,2},{3,4} both step1, {1,4},{2,3} mixed). Use distinct binary digits for the two pairs. Their net contribution again is zero. Separate the endpoints of each pair at the next digit to realize v_p R=0. To realize any integer k>0, delay separation of the first-pentagon pair by exactly k additional digits, leaving the other pair unchanged; for negative k delay the second-pentagon pair. All five coordinates remain distinct. Their p-adic integer values may be taken finite digit strings. This proves the valuation support characterization is sharp as a LOCAL valuation statement, not that arbitrary units or globally prescribed rational targets are attainable.

## 3. Complete first-residue test for inert primes and wild ramification

At an inert unramified prime let the reduction of sigma on F_(p^5) be tau, a nonidentity Frobenius generator. Choose delta_1=alpha-sigma alpha, scale by a rational p-power to make it a unit, and reduce to z!=0. The trace telescopes, so Tr(z)=0. Put S_j(T)=1+T+...+T^(j-1). Then
    R(alpha) mod p = N_(p^5/p) [ S_a(tau) z / S_b(tau) z ].
Every denominator is nonzero by the same two-way difference identity, now over the residue field. Conversely every nonzero trace-zero z occurs as delta_1 reduction: the image of 1-tau is the trace-zero subspace, since its kernel is F_p and its image has dimension four, also in characteristic five (the separable finite-field trace is nonzero). Lift a preimage of z to the unramified integers. Thus enumeration of the projective nonzero trace-zero four-space gives the EXACT first-residue image, not merely an upper bound; this finite check retains the single generator relation between numerator and denominator. It does not assert p-adic lifting of a prescribed residue to the exact target value.

At a wildly and totally ramified prime p=5, take z=delta_1 and let v(z)=m. The wild inertia acts trivially on the residue and on uniformizer ratios mod pi, so sigma^k z/z reduces to 1 for every k. Consequently
    delta_a/delta_b ≡ a/b (mod pi),   R(alpha) ≡ a/b (mod 5).
All ratios use representatives 1,2,3,4. This is a SINGLE forced residue at the wild prime, not an arbitrary unit norm. No higher conductor congruence is assumed here. At tame totally ramified primes the peer's four root-of-unity residues remain the exact available first-residue gates: the leading exponent can be chosen to be each of 1,...,4 via a Kummer uniformizer.

Thus, for cyclic quintics, the isolated-zero arithmetic search can reject any target with nonzero valuation at a nonsplit prime, or any target failing the literal finite first-residue test. These are necessary tests, not a proof that their conjunction suffices for a global generator or a rational point.
