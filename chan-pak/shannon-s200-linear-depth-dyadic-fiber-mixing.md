# S200: fixed-length dyadic coverage in linear bit depth

Status: proved for the physical retained-root O/Z source language and F/G closures. This improves the depth for residue coverage, not the sharp parity threshold or the open exact-value Chan–Pak problem.

Source: [S200 sharp dyadic fibers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session200/sharp-dyadic-fibers/PROOF.md), especially its exact Boolean quadratic polynomial. For any physical prefix (D,E,U,d), d odd, and H either F or G, P(x)=(H(x)-H(0))/2 has mixed coefficients -d(2^(j-i-1)+[j=i+1])/2. For distance >=2 this is -d*2^(j-i-2).

## Theorem
For r>=2, write L=r-1 and m=2^L. Every fixed O/Z suffix of length k=8r-3, with the letters chosen freely, supplies every odd residue modulo 2^r in either closure, regardless of prefix. More strongly one may fix the guard letters described below arbitrarily. The probability of each residue under fair independent remaining letters is >= (3-2 sqrt(2))/(8m). At every larger fixed length the same statement follows by fixing the extra prefix. The r=1 case is automatic.

Proof. Use three macroblocks of L free bits, one guard, L free bits, separated by L+1 guard letters. Their total length is 8L+5. Distinct macroblocks interact trivially mod m: their nearest free bits have distance >=L+2. Inside one block the interaction across its guard is exactly -d AB, where A uses reversed binary place values on the left and B forward place values on the right; each ranges uniformly over Z/m. All other terms are local functions f(A),g(B), including absorbed fixed-letter effects. Consequently P mod m is a constant plus three independent variables of form f(A)+g(B)-dAB.

At frequency t of additive conductor q=2^s, conditioning the phase of f,g on A,B modulo q gives complex weights of modulus <=1 on each residue. Since d and t/gcd(t,m) are units modulo q, the normalized bilinear Fourier matrix has operator norm 1/sqrt(q) (orthogonality of characters). Cauchy-Schwarz bounds each block characteristic function by q^(-1/2). For conductor two those conditional weights are real in [-1,1], and the bilinear average is (u0(v0+v1)+u1(v0-v1))/4, absolute value <=1/2 by |v0+v1|+|v0-v1|<=2. Multiply the three independent characteristic functions. Fourier inversion bounds the relative pointwise deviation from uniform by
    1/8 + (1/2) sum_(s>=2) 2^(-s/2) = (5+2 sqrt(2))/8 < 1.
The claimed lower bound follows. No random independence between physical orbit phases has been assumed: it was manufactured by finite-range interactions and fixed guards.

For b>=3 macroblocks the length is b(2L+1)+(b-1)(L+1); the same argument gives relative deviation <= 2^(-b)+2^(1-b)/(1-2^(1-b/2)). Thus even conditional on guard choices, mixing is exponential in the number of blocks. One can compute each local histogram with m^2 evaluations and search their convolution for a witness (or use a cyclic FFT with exact verification).

The result reduces a sufficient universal coverage depth from 2^r-2 to O(r); it does not replace the exact S200 parity result at 2^r-2. Counting gives the lower bound k>=r-1, so optimal order in bit depth is linear. Since U grows by at most twice per retained-root step and H<=3U, witness height is O(U_initial*(2^r)^8). This is polynomial rather than exponential in the modulus but still exceeds the subcritical height envelope needed for exact counts. No claim of exact Chan–Pak coverage.

## Checks
Direct modular source recurrences and conditional histogram convolution across L=1..8, randomized physical prefixes and arbitrary fixed guards, both closures: {"checks":1310640,"direct":84960,"minRatio":0.875}. The proof is independent of the finite replay.

## Cross-archive structure
- [March THM086](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-083-from-kind-pasteur-2026-03-07-kind-pasteur-s37-thm-086-univ.md): one free coefficient after mod-3 Taylor cancellation, a contrast to retaining a whole modulo-2^r distribution; its recorded almost-tournament induction was unfinished in that receipt.
- [April S7 transfer chain](https://github.com/eliottcassidy2000/math/commit/952b467b6dfb39b6ba2fb0a880938ec2fedd27be): vertex-addition transfer states; here the guards cut the quadratic interaction rather than assume the quotient class is Markov.
- [July Klein S119](https://github.com/eliottcassidy2000/math/commit/840f1d5ea229933009bd441facf1a7df582f1185): primitive sixth-root rotation in the Eisenstein deep well; an exact cyclic-character observer, rather than numerical resemblance.
- [July KP S128c45](https://github.com/eliottcassidy2000/math/commit/11df36863ff72b8c550db67ce3393f7611ae4842): coupled near-pole orbits warn against unjustified independent averaging. Our guard separation is an explicit proof of independence. 
- [Kaczynski S275](https://github.com/eliottcassidy2000/each-problem/commit/c458ddc8d07ac082530a915f5d8383115e617284): neutral-bank modular equidistribution. Here fixed O/Z length and every prefix plus every guard assignment are supported for dyadic moduli; his other moduli remain complementary. S276's productive neutral reservoirs are a different fixed-target setting.

Next target: use exact height, not merely rapid mixing, to identify a near-minimal physical pair in one residue class.