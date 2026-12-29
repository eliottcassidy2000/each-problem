# Transfer 1058 — modular Burnside cancellation without division by p
Source: [S92l](https://github.com/eliottcassidy2000/math/commit/a1be8b68eeffd3cb42426e698eb180575cfc1836).
Let T(p)=A000568(p), p odd prime, h=(p−1)/2, N=ph, W_p=((p−1)!+1)/p and q_p(2)=(2^{p−1}−1)/p. Let c(λ) denote the unordered-pair orbit count of an odd-part partition λ, z_λ=∏a^{m_a}m_a!. Then
T(p) ≡ −(2/p)[W_p+h q_p(2)] + Σ_{λ≠(p),(1^p)} 2^{c(λ)} z_λ^{-1} (mod p).
The sum is over odd partitions of p, and every denominator in it is invertible modulo p. This is an exact congruence, not a primality test.

Proof: Burnside gives T(p)=Σ2^c/z. Only the full p-cycle and identity partition have p|z. Multiply by p, reduce mod p²; their terms are 2^h + 2^N/((p−1)!). Since 2^N=2^h (2^{p−1})^h and ((p−1)!)^{-1}≡−1−pW_p mod p², their combined contribution after division by p is −2^h(W_p+h q_p(2)). Euler's criterion yields the formula. The p-cycle cannot be interpreted as a separate integer contribution; its denominator cancels against the identity before the modular reduction.

Exact nonzero residue checks extend the archive from p≤25 through p≤113. In prime order 3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,103,107,109,113 the residues are respectively
2,2,1,2,2,2,3,15,24,8,33,24,11,4,52,8,16,27,18,5,52,63,24,77,44,83,35,107,71.
Replay: generate partitions recursively by decreasing odd part a and multiplicity m from 1 to remaining//a; update orbit count by m(a−1)/2+binom(m,2)a+mΣ previous multiplicity·gcd(a,b); update z modulo p by multiplying a^m m!. Ignore z=0 (the two exceptional partitions). Sum 2^c times modular inverse z. Compute W and q from factorial/power modulo p², then use the congruence. This evaluated 1,274,118 odd partitions at p=113. Composite n=6 already has nonzero residue, so the naive test is not iff. No all-prime nonvanishing is proved; that requires the genuine interaction of prime arithmetic with the remaining partition bank.
