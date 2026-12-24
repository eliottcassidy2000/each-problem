# Sharp odd-prime cyclotomic valuation and exact D_k congruence

Littlewood pass 388, [Opus S44](https://github.com/eliottcassidy2000/math/commit/7456dce7bd718c4695c5da3ced3a96829b2a343b). The reported n=7 mod 9 and mod 240 phenomena both have exact all-order laws. The result strengthens [pass 351's cyclotomic floor](https://github.com/eliottcassidy2000/each-problem/commit/9c08b871e0f142a328e69d666c869a2dd9ae3639) and uses the already-proved [physical defect lattice](https://github.com/eliottcassidy2000/each-problem/commit/dcf567f5327c532296e1b81f7226c53403f0d247), rather than claiming that lattice again.

## Sharp universal valuation at every odd prime-power conductor

Let F_T(z)=sum_permutations z^{fwd}, S_ij=+1 for i→j and -1 for j→i. The local arc factor is ((1+z)+(z-1)S_ij)/2. Expand over permutations and group Walsh monomials by actual edge support with a fixed orientation of each unordered edge. Nonzero supports are disjoint unions of even-length paths (including the empty support): odd-length components cancel by reversing that component. If a support has e edges, c nonempty components, its coefficient is, up to sign,

    2^{c-(n-1)} (n-e)! (1+z)^{n-1-e}(z-1)^e.

Indeed contract each path to one object, order the n-e objects, and choose its two orientations. No nonpath supports occur. Every even e=0,2,...,n-1 occurs (one e-edge path suffices).

Let z be primitive p^b-th root, p odd, uniformizer lambda=z-1 and ramification E=(p-1)p^(b-1). Since 1+z and 2 are units, the displayed coefficient has valuation e+E v_p((n-e)!). **Exact theorem:**

    min over n-vertex tournaments v_lambda(F_T(z))
      = min_{0<=e<n, e even} [e+E v_p((n-e)!)].

The coefficient minimum is a lower bound on every evaluation. Conversely if every physical sign cube vertex were divisible by lambda to one higher power, inversion of the Boolean Walsh matrix (divide by a power of 2, a p-unit) would make every coefficient divisible to that power: contradiction. The theorem therefore means a genuine minimum attained by an actual tournament, not only a formal forest term. v(0)=infinity.

For b=1, Legendre gives the closed digit formula

    V(n,p)=n-max_{1<=m<=n, m≡n mod2} s_p(m).

For b>=2 and n>=1, the minimizer is the largest positive m<=min(n,p-1) of parity n, since E>p and m=qp+r implies E v_p(m!)-m >= (E-p)q-r. For odd n and q>=1, the difference from -(p-2) is >= E-p-1>0 (p=3,b=2 already gives E-p-1=2); even n is easier. Thus V=n-m. In particular for odd n>=p, valuation n-p+2 is sharp, one stronger than the parity-blind forest floor. At n7,p3,b1 V=4, exactly divisibility by 9 but not universally 27. For b2 it is 6 at n7. The greatest universal rational p-power dividing F_T(z) is p^floor(V/E). This is not a classification of which particular T has F_T(z)=0.

The same Walsh reasoning excluding the empty support gives the minimum valuation of all differences F_T(z)-F_U(z): take the displayed minimum only over e≥2. For n<3 all differences vanish. This is the exact affine congruence depth, distinct in general from absolute divisibility.

## Exact all-prime D_k difference gcd

Let D_k=[t^k]F_T(1+t), d=n-k. The [Hopf–Stirling transform](https://github.com/eliottcassidy2000/each-problem/commit/c314a737bcac98f84263164e00da62d7b64303dc) gives

    D_k(T)=d! sum_j B_j(T) S(n-2j,d),

with B_j the 2-weighted odd-cycle packing defect coefficients and S Stirling numbers of the second kind. The inherited lattice says the signed span of B differences is exactly 2 Z^floor((n-1)/2) (unit triangular long-return cores). Consequently the literal gcd over all pairwise physical D_k differences is 2d! gcd_{j>=1} S(n-2j,d), with the zero gcd convention.

For k=0,1 the statistic is constant. For k≥2 even, the last eligible j yields S(d,d)=1, so gcd=2d!. For k≥3 odd, the last eligible j yields S(d+1,d)=d(d+1)/2. Every earlier eligible Stirling number has the same divisibility: write S(d+l,d)=h_l(1,2,...,d) with l odd. Both residue multisets modulo d and modulo d+1 are invariant under negation. Homogeneity implies h_l=-h_l modulo each, hence d(d+1)|2h_l. The endpoint S(d+1,d) attains this common gcd. Therefore

    gcd_T,U |D_k(T)-D_k(U)| =
       0                     k=0,1
       2(n-k)!               positive even k (k<=n-1)
       (n-k)(n-k+1)!         odd k>=3.

At n7 the row is 0,0,240,480,12,12,2. This answers the archived enhancement by 3*5 as part of an exact formula, not just an odd-prime estimate. The gcd is a statement about all differences and optimal affine congruence, not that one pair realizes the gcd as its exact difference. For k2 a single C3 joined with singletons does realize it: the length-two path count differs by 2, and D2 uses n-2 adjacent position slots, each contributing (n-3)!.

## Corrections and full pattern symmetry

Palindromicity forces a line, not a ray, in the complex plane: z=omega, n=3 gives 3omega for TT and -3omega for C3. Both signs occur. The stronger complement symmetry of exact position-pattern counts DOES hold, but reversal of the whole permutation alone would reverse the positions as well. For any subset of positions, its Walsh moment vanishes when any run has odd length, by reversing the run's vertex block within the permutation. Therefore every odd-degree moment vanishes. Boolean inversion then proves the whole position-pattern law invariant under global sign complement, with positions left fixed. This also shows why no fixed-position Mod 2 universality follows merely from the univariate palindrome.

## Replay

Direct forward-count subset DP on all labeled n=2..5 tournaments and 200 deterministic random labeled boards at each n=6..10. Five conductors 3,5,7,9,25, total 10,490 exact cyclotomic valuations. To evaluate, substitute z=1+y and divide by monic Phi_{p^b}(1+y). The remaining degree<E coefficients have distinct possible valuations modulo E; compute min_i(E v_p(a_i)+i). Every bound holds, and even the sample minimum equals the theorem at every tested n/conductor. The exact minimal valuation rows are:
n2: 0,0,0,0,0;
n3: 2,0,0,2,0;
n4: 2,0,0,2,0;
n5: 2,2,0,4,2;
n6: 4,2,0,4,2;
n7: 4,4,2,6,4;
n8: 4,4,2,6,4;
n9: 6,4,4,8,6;
n10: 6,6,4,8,6.
The same D_j rows of the sample gcd exactly match the formula, and a Stirling recurrence table through 100 confirms the odd-offset divisibility. The proof, not the finite sample, supplies all orders.

Three archive lenses: the [signed cycle digit gap](https://github.com/eliottcassidy2000/math/commit/5993964f0820e7072f449c5a8ab862bb2970f85d) distinguishes exact value differences from lattice gcd; the [primitive-mode Vandermonde blocks](https://github.com/eliottcassidy2000/math/commit/3e7730fca6ef7d6a5b9d77d49a1f05ca3adb22dc) motivate field invertibility rather than a sample floor; the [mixed-prime Schur lifts](https://github.com/eliottcassidy2000/math/commit/1ab02759b9397772385581746e1c7b3b43b4c429) distinguish conductor growth from prime-power valuation. The [Cauchy prime-power packing filtration](https://github.com/eliottcassidy2000/each-problem/commit/bdae8e6f1aa34b1c300c52027329ea1221789926) retains literal fixed-object voltage; our sharp minimum instead uses independent orientation signs across all boards, so does not assert the same universal sharpness on circulants.

Next: under regular or cyclic symmetry, which odd-prime valuations jump above the unrestricted sharp floor? This does not settle cyclotomic vanishing or the unrestricted Hamilton-count spectrum.
