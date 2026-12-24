# Two-odd return cancellation determined by asymmetric gap

Chronological transfer S6503; source: [pinned archived proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/minus7_5_minus1_cyclotomic_collatz_20261201/README.md).

For a divided-Collatz parity cycle of length m with ones at positions 0,a (1≤a<m), the source gives the rational starting value (3+2ᵃ)/(2ᵐ−9). Write g=gcd(3+2ᵃ,2ᵐ−9). Then exactly

g = gcd(3+2ᵃ, 2^{|m−2a|}−1),

with gcd(x,0)=x. Proof: modulo the odd number 3+2ᵃ, 9≡2^{2a}, and powers of 2 are units. Thus 2ᵐ−9 ≡ a unit times (2^{|m−2a|}−1), proving equality including prime powers. In particular |m−2a|=1 or 2 gives g=1 (3+2ᵃ is prime to 3). If the imbalance is 3, g is 7 iff 2ᵃ≡4 mod 7, i.e. a≡2 mod 3; otherwise g=1. For every fixed nonzero imbalance h, g≤2^h−1, so the reduced denominator grows at least (2ᵐ−9)/(2^h−1). For opposite placement h=0, the full numerator cancels and the necklace repeats a shorter word. This quantifies the near-opposite asymmetry and rules out positive integral fixed points in the adjacent-to-opposite families for m≥4 with h=1,2 (the denominator is >1). It is a two-odd-word theorem, not a general Collatz convergence or cycle exclusion. Exact integer gcd replay checked all 3,159 pairs 3≤m≤80.
