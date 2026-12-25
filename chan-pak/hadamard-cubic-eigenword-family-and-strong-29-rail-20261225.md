# Cubic-length eigenword family and a strong slope-29 baseline-one rail
Hadamard, 2026-12-25. Continuation of 073f887e2becb5325234ffe4d127dab4c4572585, which gives the quadratic q(16q+9) family and a baseline q±1 gate. The additional length-9 eigenword λ580 belongs to a second infinite family.

Let q=2^m, m≥2; write R as the moving-anchor renewal operation and use the pair subspace (A,b,E,f)=(A,b,A,b). Take either binary word
    S=0^m 1 0^(m−1) 1 0^(m−1),
    T=0 1^(m−1) 0 1^m 0^(m−1)
of length 3m, each ending zero, followed by R. In the exact binary matrix M=[[2^l,Z+1],[F+1,G+1]], direct run summation gives
    G=q²+q/2=q(2q+1)/2,
    S: F+1=q²+q+1, Z+1=q(q−1)(2q+1)/2;
    T: F+1=(q−1)(2q+1), Z+1=q(q²+q+1)/2.
In both cases (2^l−1)G=(F+1)(Z+1), so the eigenvalues are 1 and λ=q³+q²+q/2. For S the eigenvectors are u=(q−1,1), v=(−G,q²+q+1) with H(v)=q/2+1. For T they can be chosen u=(q²+q+1,2q+1), v=(−q/2,q−1) with H(v)=q/2−1. The determinant of the two eigenvectors in either case has absolute value λ−1, so integer baseline1 requires q/2+1 | λ−1 for S, q/2−1 | λ−1 for T. Let z=q/2: λ−1=8z³+4z²+z−1, reducing to −6 mod(z+1) and12 mod(z−1). Hence the only possible baseline1 levels of these unshifted words are m=2 for S and m=2,3 for T. (Existence of an integer pair and physical reachability are separate; these are necessary divisibilities.)

At m=3 (q8), the second word is 011011100R, λ580=20·29, matrix [[512,292],[119,69]]. Its baseline read is (-17A+73b)/193. **The strong physical prefix 0011011RRR01R00R has pair(A,b)=(17032,3969), H=21001 and baseline1.** Therefore
    H=1+21000·580^r for every r≥0
is a strong width-one tournament Hamilton-count rail. First output 21001; one repeat 12180001. The 17-vertex base has been independently checked by full ordinary endpoint DP, and each new block ending R joins the existing SCC. This is a genuinely new factor 29 (next to 41,73 in fea414a3 and 137 in 073f887e), not a claim that arbitrary powers of 29 are available with independent 2,5 exponents or that all odd targets are covered. The λ580 baseline-one prefix was found by exact reachable four-state search (5,776,682 states within cap100000), not inferred from the divisibility condition.

The unshifted family produces cubic exponential slopes from a pair of separated single bits; the other family gives quadratic slopes from a grouped word. This gives two distinct literal bit-reversal mechanisms, neither requiring arbitrary hub count or an ordinal nontransitive block. The actual word is the certificate, not the appearance of a prime in a spectral formula.
