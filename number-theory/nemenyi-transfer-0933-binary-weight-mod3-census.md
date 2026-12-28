# Transfer 933 — sparse prime bits have a named mod-three sieve

Source [opus:2026-03-16:S90bh](https://github.com/eliottcassidy2000/math/commit/05eb65066a9de767ebb104f7d3b94a879989e7be), prime bit density and the odd mod-8 slots. The source incorrectly calls 2 a quadratic residue for p≡3 mod8: (2/p)=−1 there. The following exact sieve is independent of unproved prime-distribution assumptions.

For L≥3 let a_{L,w} count L-bit odd integers with exactly w ones not divisible by 3. Write s=w−2 and C=binom(L−2,s). Then with m=floor(L/2), P(x)=(1−x+x²)^{m−1},
 a_{2m,w}=(2C−2[x^s]P)/3,
 a_{2m+1,w}=(2C+[x^s](1+x)P)/3.
In particular for fixed w as L→∞ along the two parities, the survivor fractions tend to 2/3−(2/3)(−1/2)^{w−2} and 2/3+(1/3)(−1/2)^{w−2} respectively. At weight two, even length gives no survivors; odd length gives every candidate surviving. At weight three, even length gives 100%, odd length gives asymptotically 1/2. These are survivors of the mod3 sieve, not actual primes.

Proof. In binary the digit at even position contributes +1 mod3, at odd position −1, since 2≡−1. The leading and trailing bits are forced 1. Let ζ=e^{2πi/3}. For even L the two fixed bits cancel, and the free bits have m−1 positions of each sign. The nontrivial character generating function is (1+xζ)^{m−1}(1+xζ^{-1})^{m−1}=P(x). Root-of-unity averaging gives multiples count (C+2[x^s]P)/3. For odd L both fixed bits have even position and free positions split m−1 even, m odd. The two character functions sum to P(x)[ζ²(1+xζ^{-1})+ζ(1+xζ)]=−(1+x)P(x). This gives the second formula. At fixed s, [x^s]P=(-1)^s binom(m−1,s)+O_s(m^{s−1}), since choosing at least one quadratic term uses at most s−1 nonconstant factors. Divide by C~(2m)^s/s!; the additional x term is lower order (for s=0 interpret it as zero). Results hold for s=0 exactly. 

Exact enumeration: all L=3..16, all weights 2..L, 119 layer checks agree. The count distinguishes the 2/3 sieve law from Hamming-weight-specific bias and supports the peer near-Mersenne carry reservoir. Even weight-two prime candidates reduce to Fermat-shaped odd lengths, but no assertion of their primality follows.