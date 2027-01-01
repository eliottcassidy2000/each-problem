# The free-phase Farey coefficients have the same least period at every order from three on

Take t,x independent uniform on the circle, and let P_N(c) be the probability that t,t+x,…,t+Nx all lie in [0,c). Put h=1−c with 0<h<1. Set Δ_b=1/b−h for positive integers b<1/h and let L be the product of primes p<1/h, with empty product 1.

**Result.** For N>2/h there is an exact convergent expansion

    P_N(c) = Σ_{k≥0} C_k(N)/N^(k+1),
    C_k(N) = Σ_{b<1/h} Δ_b² Σ_{0≤i,j<b} [gcd(N−i−j,b)=1] (i+j)^k.

Use 0^0=1. The first two coefficients are constant. **Every C_k with k≥2 has least period L**, including when some active denominators have square factors. In fact for every active prime p, averaging the coefficient over the other primes gives a unique maximum at N≡−1 mod p. The result holds for any strictly positive weighting in place of Δ_b² and any strictly convex function of i+j in place of the power (for the period and maximum statements).

## From a Farey cell to a square of labels

Use the [shifted AP gap calculation, §2](https://github.com/eliottcassidy2000/proven-conjectures/commit/48297b22da867e9c312378c12775f78df11fe336), now with fixed excluded arc h rather than one shrinking with N. Given x the shift measure is Σ(gap−h)_+. In a Farey cell of order N with consecutive denominators b,B the three affine gaps have endpoint heights (0,1/B), (1/b,0), (1/b,1/B) and multiplicities N+1−b, N+1−B, b+B−N−1. Indeed labeling points by 0,…,N, the respective successor increments are b if possible, otherwise −B if possible, otherwise b−B. This is a permutation with total positive winding one by the neighboring determinant. Cell width is 1/(bB).

Only one denominator can be below 1/h. Put it first by reflection. For each active b the partners are B=N−r, 0≤r<b, gcd(N−r,b)=1, by the Farey neighbor criterion. Conversely each such ordered denominator pair gives a unique cell by solving the determinant-one identity. These partners satisfy 1/B<h. Integrating the positive triangles in the second and third gaps, and adding the reflected cell, gives exactly

    Δ_b² [(r+1)/(N−r) + (b−r−1)/(N−r−b)].

The two numerators are the counts of pairs in {0,…,b−1}² with sums r and r+b. Thus the entire b-term is the sum over the square with kernel 1/(N−i−j), restricted by coprimality. The geometric expansion is absolutely convergent since 2b−2<N.

## Why no prime disappears at any higher order

Each b-term depends only on the primes dividing b, so L is a period. At fixed residue r of the sum modulo b the b pairs have total i+j equal to b(b−1), because each coordinate runs over a complete set. This gives C_0=Σ bφ(b)Δ_b² and C_1=Σ b(b−1)φ(b)Δ_b².

Now replace the power by any strictly convex f on the nonnegative reals. Fix p|L and average over N modulo L conditional on N≡s mod p. Terms with p not dividing b give constants. For p|b each pair contributes its weight times

    [i+j ≠ s mod p] · ∏_{ℓ|b prime, ℓ≠p}(1−1/ℓ)

by the Chinese remainder theorem. To maximize what remains, minimize the sum over the excluded pairs. Write i=pI+a and j=pJ+c with a,c in [0,p−1]. For each I,J, the p excluded pairs have a+c=s with multiplicity s+1 and a+c=s+p with multiplicity p−1−s. Their mean is **p−1 regardless of s**. Only at s=p−1 are they all equal. By strict convexity, the excluded cost at this residue is strictly smaller than at any other, for every I,J and every contributing b. There is at least one such b, namely p itself. Thus all contributions reinforce the same unique maximizing residue. A period not divisible by p would translate that maximum to another residue, impossible. Taking every active prime proves minimality without needing a common Fourier phase for higher powers.

As a check, with h=1/(B+1), B=1,…,11, exact integer arrays for k=0,…,6 over a full lcm(1,…,B) period passed all 77 tests (scale by ((B+1)·lcm)², test the proposed shift and each single-prime removal). For B=4, for instance, every order ≥3 has period 6, not 12. The square expression also matched direct Farey integration numerically in 253 cases N=2(B+1)+1,…,2(B+1)+23.

This is an identity for free translated containment. It does not replace a physical common-speed shift by an independent phase in an unrestricted runner problem.
