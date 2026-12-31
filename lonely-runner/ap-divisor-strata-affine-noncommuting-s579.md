# The exact AP divisor hierarchy and the noncommuting affine clock (S579)

Actual [source S579](https://github.com/eliottcassidy2000/math/commit/5cd5533964f2c3d1761875138cd6007cf3b65162) describes an approximate ratio-two phase hierarchy at t=1/n and the ladder A:n↦n+2, D:n↦2n. The doubling phase identity for AP subfamilies is exact; the claimed geometric phase ratio is not (its own n=14 table has two equal strata). Also A,D do not commute. The following exact replacements separate the arithmetic group structure from the physical phases.

## Divisor strata, all primitive clock numerators

Let n≥2, gcd(a,n)=1. Partition speeds v=1,...,n−1 by d=gcd(v,n), where d ranges over proper divisors of n. On the stratum d, multiplication by a modulo n permutes that stratum exactly. Thus the complete phase multiset is
```
{ min(b,n/d−b)/(n/d) : 1≤b<n/d, gcd(b,n/d)=1 }.
```
It has φ(n/d) terms and minimum d/n, independent of the primitive clock numerator a. Proof: write v=db, and multiplication by a induces a permutation of units modulo n/d. In particular the binding stratum is gcd=1 and its binding speeds are the inverse numerator ±a⁻¹ modulo n, not always 1 and n−1. For any prime power ℓ^e exactly dividing n, the exact ℓ-adic layers below e have minimum ℓ^r/n for r<e, while the entire tail of multiples of ℓ^e has minimum ℓ^e/n when nonempty. Splitting that tail by actual valuations above e is not preserved by multiplication modulo n. At odd n the speed n−1 is even and binds at a=1, directly refuting the universal odd-only assertion.

At the single clock a=1, the exact min phase for a nonempty layer v_2(v)=r is min(2^r,s)/n, with s the least POSITIVE representative of n−2^r modulo 2^(r+1). The candidate closest to 0 is the smallest layer speed 2^r; the candidate closest to n is the largest speed in that layer. This proves precisely where the proposed geometric law folds.

This is an AP result, not an odd-layer reduction of all LRC instances. The actual arbitrary speed set can have repeated residues, zeros, and a very different divisor profile.

## Noncommuting affine clocks

A(n)=n+2 and D(n)=2n satisfy D A=A² D, not D A=A D. Every word with r doublings and b additions induces n↦2^r n+2m, with m a sum of exactly b powers from {1,2,...,2^r}. Conversely every such sum is realized by placing each addition before the appropriate number of remaining doublings. The exact feasibility condition is
```
floor(m/2^r)+popcount(m mod 2^r) ≤ b ≤ m.
```
Greedily carry binary powers up to 2^r to minimize the number of summands; any other expression reduces to that normal form. Starting from this minimal expression, split a power 2^j into two copies of 2^(j−1), increasing the count by exactly one, until all m summands are ones. Hence every count in the interval occurs. The number of distinct literal words is the coefficient [z^b x^m] of ∏_{j=0}^r (1−z x^(2^j))^−1, since counts of additions in the r+1 slots determine a unique word.

This describes the true semigroup action without assuming the associated flip-set or extremal classification.

## Replay

6,231 named divisor-layer checks for n≤80 and every primitive numerator agree with exact minima and totient cardinalities. 7,204 affine feasibility comparisons for 0≤r,b≤7 against every literal chronological word agree with the formula.

Three archive lenses: [separate Lucas/Mersenne clocks](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [finite cyclotomic survival marks](https://github.com/eliottcassidy2000/math/commit/25bd8b8f317075045be01b3c8b2121af1df57dba), [binary terminal reads](https://github.com/eliottcassidy2000/math/commit/80c965dfe84bfbf4de2bff35eec577a4e2b9dd89). The peer's [marked Pisano-order decoder](https://github.com/eliottcassidy2000/each-problem/commit/1d3e26751c193039f653f27d60502bbe99f5aebc) is a complementary actual divisor-separation mechanism; here exactly the gcd strata are phase-invariant under every unit numerator.
