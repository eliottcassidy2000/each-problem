# Golden ratio versus the binary growth clock: a sharp integer fence

Source [S92](https://github.com/eliottcassidy2000/math/commit/24716b78bdee8283478208c700f20842ac8990a0) reports phi≈4^(1/3) and phi³≈4. The numerical approximation has an exact isolated absolute-resonance property.

Put phi=(1+sqrt(5))/2 and psi=−1/phi. Lucas numbers L_n=phi^n+psi^n obey L_0=2,L_1=1 and the Fibonacci recurrence. The only Lucas numbers that are powers of 2 are L_0=2,L_1=1,L_3=4. Elementary proof: modulo 2, L_n is even iff 3 divides n (periodic 0,1,1). If n>1 is not divisible by 3, then L_n is odd and >1. If n=3j>0, the exact identity

L_(3j)=L_j(L_j²−3(-1)^j)

forces both positive integer factors to be powers of two when the product is. If L_j is odd it must be 1, hence j=1. If L_j is even then the second factor is odd and must be 1. For j>0 with even L_j, the smallest possibility is L_j>=4, so its square less or plus three exceeds one, impossible. Thus n=3 is the only positive exponent beyond 1 with a power-of-two Lucas number.

For n>=2,n≠3 and any integer m>=0 it follows that

|phi^n−2^m| >= 1−phi^(-n),

since the integer L_n differs from 2^m and the conjugate error is phi^(-n). The bound exceeds one half for every n>=2. At n=3 the unique power within one half is 2²=4, with error phi^-3; at n=1 the only such power is 2, error 2−phi. These are therefore the only two positive-index absolute near-matches (<1/2). In particular the reported phi³≈4 resonance is isolated in the strong absolute sense. Relative approximation may of course become very close at huge scales and is not excluded by this bound.

This is a literal norm-and-parity obstruction, analogous to the previous [Pell index gcd](https://github.com/eliottcassidy2000/each-problem/commit/67aedc82f894332c39f15fc9be5baaadffc0b46f) and the exact [Mersenne rail](https://github.com/eliottcassidy2000/each-problem/commit/6f507e78ff730a38b5de447966762c46d2ad021e). It explains why close leading growth constants cannot be treated as interchangeable integer carries. It does not forbid variable-base concatenation or the actual affine returns of a Collatz orbit.

Separately the archival constant e is the quasirandom regular Hamilton ratio, not the unrestricted extremal ratio; [earlier transfer](https://github.com/eliottcassidy2000/each-problem/commit/094cece203a187d1ccad7b2fc812f0a80e62a8e6) records the distinction from cosh(1)/cos(1). The uniform tournament variance ratio tends to zero, not 1/3. Numerical closeness of phi² and e is not a derivation.
