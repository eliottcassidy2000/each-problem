# Math transfer 398–400: Mersenne second bit and the non-Mersenne valuation gap

Archive inputs: [S116i5, consecutive versus equal pairs](https://github.com/eliottcassidy2000/math/commit/346eabc8b1df2d53f2e0ecb2dfc89613cc431126), [S71v, full odd-cycle independence polynomial and jets](https://github.com/eliottcassidy2000/math/commit/7ca3a6d5eda3fbd31c94f3c5cbc1a1f201f63e42), and [S71w, sign evaluation and Paley7 spectral modulus](https://github.com/eliottcassidy2000/math/commit/505b00052776c0f9d0b82e14b70c114e2aef8465). These suggest distinguishing all-ones digit geometry, a complete physical coefficient bank, and the special evaluation used by the signed read. The Paley7 spectral modulus is not needed below.

Let Z_n(T) be the sum over all permutations of products of tournament signs S_ij=2A_ij−1 on consecutive pairs.

**Theorem.** For n=2^a−1, a≥2, the normalized signed sum Z_n(T)/2^(n−a) is 3 modulo 4 for every tournament. More generally, on every odd non-Mersenne n, the unrestricted weight lower bound n−floor(log₂(n+1)) for v₂(Z) is never attained by a tournament sign matrix.

## Forest parity without Hamilton path enumeration

Use the [forest expansion](https://github.com/eliottcassidy2000/each-problem/commit/8da87e24b9f1eec365f7b1d22c1355668b008e52) Z=Σ_k 2^k(n−k)! L_k with x=(S−1)/2. Modulo 2, L_k counts directed k-edge linear forests in the converse tournament. The component vertex sets form a set partition into m=n−k nonempty blocks, including singletons. For each block, its induced tournament has an odd number of Hamilton paths by the classical Rédei parity theorem. Consequently

    L_k ≡ StirlingSecond(n,n−k) (mod 2)

for every k and every tournament. No symmetry assumptions enter.

## Mersenne bit

Write a≥2, n=2^a−1. A positive k contributes mod 4 after normalization only when k=2^j, in which case its multiplier is exactly 2 mod 4. The generating function for set partitions with m fixed, reduced modulo 2, is

    Σ_{r>=0} StirlingSecond(m+r,m) x^r
      = product_{i=1}^m (1−ix)^(-1)
      ≡ (1−x)^(-ceil(m/2)).

Thus the needed parity is that of binom(k+ceil((n−k)/2)−1,k). For k=1 this is odd. For k=2^j, 1≤j≤a−1, the top is 2^(a−1)+2^(j−1)−1, whose jth bit is one exactly if j=a−1; extracting x^(2^j) from (1+x)^top over F2 gives that bit. Exactly two levels therefore contribute 2 mod 4 and cancel. The empty forest leaves the odd part of n!, which is 3 mod 4: stripping even factors recurses to (2^(a−1)−1)! and the odd factors contribute (−1)^(2^(a−2)), so only the a=2 step changes the sign.

## Other odd orders

Set D=n−floor(log₂(n+1)). Dividing by 2^D and reducing modulo 2 only sees forest parity, so every tournament gives the same normalized parity as the transitive tournament. In that case each component has exactly one negative-arc path, hence L_k=(−1)^k StirlingSecond(n,n−k) integrally. The resulting exponential generating function (include the empty permutation) is

    Σ_{n>=0} Z_n(transitive) t^n/n!
      = Σ_{m>=0} ((exp(−2t)−1)/(−2))^m
      = 1+tanh(t).

For n=2m−1 the coefficient times n! has valuation n−v₂(n+1), by the [tangent expansion](https://dlmf.nist.gov/4.19#E3) via tanh(t)=tan(it)/i, and [Von Staudt–Clausen](https://dlmf.nist.gov/24.10#i), which gives v₂(B_(2m))=−1. If n is odd and n+1 is not a power of two, then v₂(n+1)<floor(log₂(n+1)), so this base parity is zero, and every tournament has valuation at least D+1. This is a strict gap over the unrestricted weight class, not a determination of the valuation at every non-Mersenne order.

The exact two surviving Mersenne levels are a sparse observer of the lower bits, not recovery of the full signed polynomial or the odd-cycle packing polynomial. The [feedback-one modular coverage](https://github.com/eliottcassidy2000/each-problem/commit/cd8dcf5974e913dea75af8d12cf32e1bb1680097) concerns ordinary Hamilton counts and is not in conflict with this signed restriction.
