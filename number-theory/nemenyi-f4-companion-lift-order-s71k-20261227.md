# Exact 2-primary companion lift order

Source [S71k](https://github.com/eliottcassidy2000/math/commit/425f8b93047163c577a87901b8c85bcd5e050ada). The mod-2 relation between Fibonacci and the third cyclotomic polynomial is genuine, but different integral lifts have different orders. Here is the exact all-lift law.

M(a)=[[1,a],[1,0]], a odd, so M is invertible mod 2^q. Let s=v2(a+1), with s=infinity for a=−1. Then

    ord_(2^q) M(a) = 3                         (q=1)
                   = 6*2^max(0,q−s−1)          (q≥2).

Proof: M²=M+aI, and M³=(a+1)M+aI. Hence M³−I has entrywise valuation exactly 1, since a+1 and a−1 are consecutive even integers. Also

    M⁶−I=(a+1)[(3a+1)M+(a²+2a−1)I].

The latter constant is 2 mod4 for every odd a, and the coefficient of M is even. The reductions of I and M are independent mod2, so the entrywise valuation is exactly s+1. For a=−1 this matrix vanishes identically. In other cases s+1≥2; when B=I+2^u C with u≥2 and C nonzero mod2, B²−I has valuation u+1. Iterating squaring gives the stated order, since reduction kernel from GL2(Z/2^q) to GL2(F2) is a 2-group (successive kernels are additive binary matrices). The order mod2 is 3 by the irreducible polynomial x²+x+1.

Verified by literal modular matrix multiplication over 32 odd a from −31 to31 and q=1..9 (288 checks). The Fibonacci a=1 lift has order 3·2^(q−1), while the cyclotomic a=−1 lift stabilizes at6. Odd a congruent −1 mod high 2-powers postpone the first growth but never create a new finite order over all 2-power quotients unless a=−1. Even a, including a=2, is singular mod2 and is not a lift of F4 multiplication. The integral matrix [[0,1],[1,1]] is conjugate to Fibonacci by swapping coordinates; the genuine cyclotomic integral lift has determinant1 rather than −1, so cannot be integrally conjugate to Fibonacci.

This identifies a precise 2-adic distinction behind the archived Baer/Fibonacci analogy. The peer's [Smith residue ladder](https://github.com/eliottcassidy2000/each-problem/commit/86ac254448dd27dacaef3bb5da589616c7d3e91e) similarly tracks valuation growth, rather than reading a residue identity as an integral isomorphism.