# Kind-pasteur Oct18 S2: all-prime first-carry radical factorization for central binomial cubes
Chronological index4821. [S2 archive](https://github.com/eliottcassidy2000/math/commit/1793ad1974adf754c0300c3df95755dc9260d495), HYP-9330 weight dichotomy (sporadic weight2 families). We solve the analogous weight2 radical-divisibility test for the central-binomial-cube hypergeometric family; not all sporadic families, not CM detector completeness.

For odd p define u_r=binom(2r,r)^3, F_p(t)=Σ_{r=0}^{p−1}u_r t^r, V_p(t)=Σ_{r=0}^{p−1}(u_{p+r}−8u_r)/p t^r mod p. Let z=64t. If p=1 mod4 take a=1/4,d=(p−1)/4, epsilon=0; if p=3 mod4 take a=3/4,d=(p−3)/4, epsilon=1. Let G(z)=Σ_{r=0}^d (a)_r²/(r!)² z^r and H(z)=the parameter derivative at h=0 of Σ_{r=0}^d (a+h/2)_r²/[(1+h)_r r!] z^r, coefficients mod p. The following are exact for every odd p:
    
F_p(t)=(1−z)^epsilon G(z)^2,
V_p(t)=16(1−z)^epsilon G(z) H(z).
    
Consequently rad F_p divides V_p; the possible simple branch 1−64t is also preserved. No squarefreeness hypothesis on G needed.

Proof carry formula: for 0<=r< p/2,
binom(2p+2r,p+r)=binom(2p,p)binom(2r,r) Π_{j=1}^{2r}(1+2p/j)/Π_{j=1}^r(1+p/j)^2.
The prefactor binom(2p,p)=2 mod p² via H_(p−1)=0 mod p. Hence the first carry of the cube is 48 u_r(H_(2r)−H_r). For r>= (p+1)/2 both binomial coefficients have valuation >=1 (unit-digit carry), so the first carry is zero. This is exact for p=3 as well. On the other hand let
B_h(z)={}_3F_2(1/2+h,1/2+h,1/2+h;1+2h,1+h;z).
Its parameter derivative at h=0 has r-th coefficient 6(H_(2r)−H_r) u_r/64^r for r<p/2, obtained from the shifted factorial sums (numerators shift total3 and denominators total3). For higher r<p the triple numerator zero mod p kills both value and first derivative (denominators p-units). Thus F_p equals truncated B_0 and V_p equals 8 times truncated B'_0.

Now apply [Clausen's identity DLMF 16.12.2](https://dlmf.nist.gov/16.12.E2): B_h(z) is the square of {}_2F_1(1/4+h/2,1/4+h/2;1+h;z). In the p=3 mod4 case [Euler's transformation](https://dlmf.nist.gov/15.8) writes the square as (1−z) times the square with parameters 3/4+h/2,3/4+h/2;1+h. Crucially the Euler exponent is identically 1/2 before squaring, so differentiating introduces no logarithmic term. In the chosen branch, a=-d mod p. For d<r<p the two identical numerator factors each contain one zero mod p, so both the coefficient and its first derivative vanish mod p. Accordingly through z^(p−1) the transformed hypergeometric and its derivative are precisely G and H. Degrees 2d+epsilon <p, so no truncation wrap occurs. Differentiate the square to get factor 16 in V_p. QED.

Verification: direct BigInt computation at each odd prime through101 (25 primes, 1159 literal coefficient pairs F_p,V_p) matches the two formulas exactly. Reproduce G and H by g_0=1,h_0=0; g_r=g_(r−1)(a+r−1)^2/r², h_r=h_(r−1)(a+r−1)^2/r²+g_r[(a+r−1)^−1−r^−1] for r<=d, then convolve. All denominators are units at these r. This uses first derivative before reduction rather than naively differentiating the already specialized truncation.

Archive bridges: S2 Lucas first-carry harmonic detector; S1 named derivative syzygy; S41 phase-marked two-lane norm. Peer Cauchy's residue endpoint block contraction and Abel's named local scheme length distinguish a marked derived layer from its unmarked square. The scalar F square observation has classical provenance; the targeted first-carry factorization above is a proof in this specific hypergeometric family and cannot be extrapolated to all HYP-9330 sporadic families without corresponding parameter-deformation identities.
