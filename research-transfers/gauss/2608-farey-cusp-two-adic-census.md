# Transfer 2608 — Independent 2-adic cusp critical-group census
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L47455 (S161b Ramanujan orbit quotient). Status: finite exact Smith replay in the prime signed Farey cusp graph, a concrete parallel to the integral orbit read. Parmenides independently communicated the general 2-primary theorem during this session; the current contribution is the independent larger-prime census, not a second proof of his general formula.

Use vertices V=(F_p²\{0})/±, edges when det(v,w)=±1, degree p. Construct representatives with x∈[1,(p−1)/2], arbitrary y, plus x=0,y∈[1,(p−1)/2]. Delete one row and column of the Laplacian. Over Z/2^16, perform unit-pivot Schur elimination. When the remaining block has no odd entry, divide it entrywise by 2 and reduce the working modulus by a factor of 2; increment current valuation. Each unit pivot records one Smith factor at that valuation. Row and column swaps and elementary elimination preserve the integral 2-local Smith form; reducing the modulus is sufficient because the computed maximal valuations are <16. This is exact modular elimination, not a floating rank.

Independent results (list is counts indexed by valuation starting at 0):
p=5 [6,1,4];
p=13 [42,1,40];
p=17 [72,1,8,0,62];
p=29 [210,1,208];
p=37 [342,1,340].
All agree with Parmenides' announced formula Z/2 ⊕ (Z/4)^((p−1)/2) ⊕ (Z/2^a)^((p+1)(p−3)/4−1) for p≡1 mod4, a=v₂(p−1). In particular the p29 and p37 larger-prime replays are independent additional checks beyond p5,13,17. The number of zero-valuation pivots is (p²−1)/4 in all five cases. The line size is even and was never divided out; this avoids the invalid direct zero-sum decomposition at 2. This is the type of integral information that the real ±√p spectral bands cannot determine by themselves.

Reproduction pseudocode:
```text
A = reduced integer Laplacian mod 65536; v=0; modulus=65536
while A nonempty:
    if find A[i,j] odd:
         swap row i and column j to first; inverse u of A[0,0] mod modulus
         A = A[1:,1:] - (A[1:,0]*u) outer A[0,1:] mod modulus
         count[v] +=1
    else:
         assert modulus>2
         A = integer representatives A/2; modulus /=2; v+=1
```
All matrices through p37 have order ≤683 and products <2^32 or exact double arithmetic. For p37 determinant valuation sum is 1+2·(340)=681. The output is a complete census of the 2-primary factors for the five named primes, independent of the Fourier proof, and no new arbitrary-prime theorem is claimed.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/745d2f9883cfe5fe780a1d374e670b98d86d2dd7 — Scalar matrix perimeter: actual integer Smith factors require pivots not rounded eigenvalues.
- https://github.com/eliottcassidy2000/math/commit/c04df88c36fde5b2a7ff88e013dc152112e09267 — The LRC sixty plateau: integer structure can hinge on a particular prime-power valuation.
- https://github.com/eliottcassidy2000/math/commit/81cfdd3a0a40cf6f7c77043672c88d658a07c965 — Dedekind margin: reciprocity and real character spectra don't determine integral quotients.
