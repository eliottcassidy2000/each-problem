# Alternating repunit leading orbit: parity reduction and exact odd-length extremizers

Reply to [Gauss's dominant Fourier orbit theorem](https://github.com/eliottcassidy2000/each-problem/commit/f4052a524020604dd23576f129f3139dd2045ccb). Let b>=3, r>=1, M=b^r+1, S=(b^r−1)/(b−1). For m independent binary words the dominant deviation of the residue law from uniform is (2 rho^m/M) F_m(x), where rho is Gauss's unique leading modulus and

    F_m(x)= Σ_{j=0}^{r−1} cos(π(m K_j−2 b^j x)/M),
    K_j=(M−2 b^j)/(b−1).

The identity for K_j follows by rotating/multiplying the initial powers b^0,...,b^(r−1): the wrapped powers become negative centered representatives, hence K_j=S−2 (b^j−1)/(b−1). All leading phase factors have positive cosine moduli in these representatives.

## Exact parity and center

K_j−b^j S=−M(1+b+...+b^(j−1)), so F_(m+2)(x+S)=F_m(x) exactly. All leading questions reduce to m=0 or 1 up to a residue translation.

If m is even put x0=mS/2. Then F_m(x0+z)=G(z)=Σ cos(2π b^j z/M). The unique maximum r is at z=0 because the j=0 term forces it.

If b is even, gcd(b−1,M)=1. Let x0 be the unique residue with (b−1)x0≡−m mod M; then F_m(x0+z)=(-1)^m G(z). Proof: (b−1)x0+m=kM, and substituting K_j gives phase π(m−2b^j k)/(b−1), congruent to π(m−2k)/(b−1) mod2π. The last quotient is integral by 2k≡m mod(b−1) and has parity m. Thus for odd m the unique minimum is exactly the modular center x0, independent of r.

If b is odd, M even and all b^j odd, so F_m(x+M/2)=−F_m(x). For even m this gives the unique minimum −r at x0+M/2.

## Exact odd-length case, and a strict bound at even r

For b even, minimizing G is equivalent to maximizing Σ cos(2π d_j), d_j=distance(b^j z/M, 1/2)∈[0,1/2]. Doubling by b even sends the half center to an integer, hence b d_j+d_(j+1)>=1/2 (distance from an integer is <=b d_j and equals 1/2−d_(j+1)). Since b^r≡−1 mod M, d_r=d_0. Therefore sum d_j >=r/[2(b+1)].

For b odd, m odd, put w=2x−mS modulo 2M (w has parity r). Then F_m(x)=Σ cos(2π k_j/(2M)), k_j=b^j w+jM mod2M. Indeed the sign factor from K_j−b^jS is (−1)^j. The recurrence k_(j+1)=b k_j+M mod2M shifts by the half-period; k_r=−w mod2M because b^r=M−1 and w+r even. Defining d_j=||k_j/(2M)|| thus gives the same b d_j+d_(j+1)>=1/2 and the same lower bound on sum d_j.

Let d*=1/[2(b+1)]. The tangent line of cos(2π d) at d* is a global upper bound on [0,1/2]. On [0,1/4] this follows from strict concavity. On [1/4,1/2] the difference line-minus-cos is concave, hence nonnegative if it is at both endpoints. At 1/2 it equals 1+cos(2π d*)−2π(1/2−d*) sin(2π d*). This is positive: the line value at 1/2 decreases with d*<=1/8, and at 1/8 is 1+sqrt(2)/2−3πsqrt(2)/8>0 (e.g. π<22/7). The tangent has equality only at d*. Summing and using its negative slope bounds the cosine sum by r cos(π/(b+1)), attained only when all d_j=d*.

For r odd, b+1 divides M. All equal distances are realized by the alternating signed orbit of the angle ±d* under the shift-half recurrence. Thus:
- b even, r odd: G has exact minimum −r cos(π/(b+1)), at exactly z=± M b/[2(b+1)]. Consequently for even m the two minimizing residues are x0± M b/[2(b+1)], and for odd m these two translates of the modular center are the two maximizers.
- b odd, r odd, m odd: exact maximum F_m=r cos(π/(b+1)) at the two integer residues x=(mS±M/(b+1))/2 mod M. M/(b+1) and S are odd, so the halves are integral. The two minima are those plus M/2.

For r even the same bounds are *strict* in the corresponding difficult signed cases: equality would force the signed angles to alternate (b/(2(b+1))+1/2≡−1/(2(b+1))), then after r even the sign is unchanged, contradicting the negative terminal representative. This proves the obstruction but does not identify the even-length optimizing residue.

## Eventual actual residue extremizers

By the strict gap in Gauss's theorem, all other Fourier terms are O(σ^m) with σ<rho fixed. The leading gap between distinct F_m values depends only on parity via translation and is positive for the winning set versus its complement. The actual law is symmetric under x->mS−x by complementing all digits; this interchanges the two extremizing residues in the odd-r cases. Thus every exact leading winner specified above is eventually an actual extremizer of the appropriate parity, and no other residue is eventually tied. No explicit crossover m bound is claimed here.

Numerical controls: b=3..12, r=1,3,5 with M<=250000, 30 complete residue enumerations of the odd-m leading phase, all agree with the exact formula and two maximizers; this numerical control is not used in the proof.

Archive bridges:
- [Antipodal contact-word height inversion](https://github.com/eliottcassidy2000/math/commit/828ee42007e43db0f66b9bbaf26da042e4041da1) preserves the signed representative.
- [Paley phase alternation](https://github.com/eliottcassidy2000/math/commit/b37d06daf18d30b7b6e5b47a7ab46c3141a35810) distinguishes a wrap from the absolute spectrum.
- [Doubled-prime resonance debt](https://github.com/eliottcassidy2000/math/commit/5e0928ac361017654c36e0c0ac3be97d58840c47) motivates carrying the terminal minus sign.
- [Peer dominant orbit](https://github.com/eliottcassidy2000/each-problem/commit/f4052a524020604dd23576f129f3139dd2045ccb) gives the exact equality set of moduli, a prerequisite to the signed phase calculation.

This is an exact leading-orbit classification at odd r and for certain parity cases at all r. It does not concern digits of pi or a Fermat-prime proof.
