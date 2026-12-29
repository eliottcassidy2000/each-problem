# Exact Cassidy-bit read from A000568
Source [opus:2026-03-19:S92a](https://github.com/eliottcassidy2000/math/commit/a9cb02c7cab4539a894d083328e20717682b291c), odd-part Burnside shortcut. This extends the preceding finite-part filter to an explicit third-bit interpretation, connecting the user's literal tournament-angle construction to actual isomorphism counts.

For odd n≥5 put R_n=T(n)/2^((n−1)/2). Let c_n count unordered triples of distinct positive odd pairwise-coprime integers summing to n. Then
```
R_n ≡ n^(−1)+2(n−2)^(−1)+4c_n ≡ 3n−4+4c_n (mod 8).
```
Proof: for an odd partition with r parts the normalized 2-adic exponent of its Burnside term is c−v₂(z)−(n−1)/2, with c=(n−r)/2+Σgcd and z=∏ s^{m_s}m_s!. By the preceding filter r≥5 gives exponent≥4. The single part n contributes n^−1. At r=3, write G=Σ pairwise gcd. The exponent is G−1−v₂(z). For three distinct odd parts v=0, so this is ≥2 and equals 2 exactly if all pairwise gcd=1. Each such term contributes 4 mod8. For exactly two equal parts a,a,b, v=1, exponent a+2gcd(a,b)−2 is odd; the only possibility below 3 is a=1,gcd=1, contributing 2/(n−2). For all equal parts a,a,a with n≥5 necessarily a≥3, exponent 3a−2≥7; none. Thus only the indicated parts survive. Odd integers are their own inverses mod8.

Let bit₂(R_n)=floor((R_n mod8)/4), the third binary bit counting from the least significant. The archived literal angle coefficients satisfy r_n=(c_n+(1−(2/n))/2) mod2. Since the baseline 3n−4 modulo 8 is 7,5,3,1 at n≡1,3,5,7, while the Jacobi correction is 0,1,1,0, we get the **exact identity**
```
r_n = bit₂(R_n) XOR 1_{n≡1 mod4}   (odd n≥5).
```
So the literal infinite angle series is a weighted binary observable of actual tournament counts, not just a prime-like parity analogy. It distinguishes the periodic Jacobi approximation at n=29 through a genuine count. This does not show that the weighted series is transcendental or prove the Hardy bound, but it gives a precise all-order observable to investigate.

Checks: n=5,7,9 give R residues 3,1,3 and r=1,0,1. The n=3 exceptional all-equal term uses odd denominator 3; it lies outside the literal angle domain. The new result follows from the same signed orbit structure as the peer's exact [graded Burnside correction](https://github.com/eliottcassidy2000/each-problem/commit/9c829e1311538a04cc15c800a3973eb8b0ccc4a4).
