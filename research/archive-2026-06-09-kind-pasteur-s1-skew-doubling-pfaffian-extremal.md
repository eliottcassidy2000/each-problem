# Kind-pasteur S1: exact Pfaffian transfer and sharp switching-transitive minimum for skew doubling

Source: [skew-Sylvester session](https://github.com/eliottcassidy2000/math/commit/1bb7638704d0d03a0f91ac69784626f58c460f73), THM-447: D(M)=[[M,M+I],[M−I,−M]], with D(M)²=I₂⊗(2M²−I) for real skew M. The following determines its Pfaffian exactly and gives the sharp tournament minimum.

## Exact signed transfer
For n×n real skew M, D(M) is nonsingular because
```
−D(M)² = I₂⊗(I−2M²)
```
is positive definite. Hence Pf(D(M)) cannot change sign as M varies continuously over the vector space of skew matrices. At M=0, D(0)=[[0,I],[-I,0]], whose Pfaffian is (−1)^(n(n−1)/2) in this block order. Also det(D(M))=det(I−2M²); take the positive root of the determinant-square identity (any even-dimensional real skew matrix has nonnegative determinant). Since det(I+√2 M)=det(I−√2 M)>0 (pair conjugate imaginary eigenvalues), their product is det(I−2M²). Therefore
```
Pf(D(M)) = (−1)^(n(n−1)/2) det(I+√2 M)
         = (−1)^(n(n−1)/2) Σ_{I⊆[n], |I| even} 2^(|I|/2) Pf(M[I])².
```
The last expansion is the principal-minor determinant formula, with odd skew determinants zero. It is a positive linear combination of squared Pfaffians, not a cancellation-bearing cycle expression.

## Sharp lower bound for tournament skew matrices
Every even principal Pfaffian of a tournament skew matrix is odd: its alternating expansion has (2k−1)!! odd terms, each ±1. Thus its square is at least one. Consequently
```
|Pf(D(M))| ≥ Σ_k 2^k binom(n,2k)
            = ((1+√2)^n+(1−√2)^n)/2.
```
The right side is an integer Pell-type sequence satisfying L_n=2L_(n−1)+L_(n−2), L_0=L_1=1. At n≥2 it exceeds one, so the skew-doubled tournament cannot lie in the Pfaffian-one search stratum.

**Exact equality classification:** the bound is attained iff the original tournament is switching-equivalent to a transitive tournament. A switching is diagonal ±1 conjugation of M, which preserves absolute principal Pfaffians. Every even principal Pfaffian of a transitive tournament is ±1: in transitive label order the expansion along the first vertex is an alternating sum of an odd number of equal lower-order unit Pfaffians. Conversely if equality holds all 4×4 principal Pfaffians have absolute value one. Switch on a marked root so that it becomes a universal source. On any three other vertices, the bordered four-vertex skew Pfaffian is the alternating three-edge sum, of magnitude three iff those three vertices form a directed triangle, one otherwise. Thus no other triple can be cyclic. The switched board is transitive. The small orders n≤3 also obey this argument: every switched root remainder has at most two vertices.

This gives an exact equality group, not a heuristic comparison of spectral flatness. It also supplies a determinant obstruction to the old universally Pfaffian-one Hamilton-maximizer conjecture for any hypothetical maximizer in this doubling family; that conjecture was already disproved at order eight by [the six exact maximum cards](https://github.com/eliottcassidy2000/each-problem/commit/48d3dc7e67abe5bca5f709af3234cdf5100426de). No claim that D(M) itself is Hamilton-extremal.

Iterating the square identity yields D^k(M)²=I_(2^k)⊗(2^k M²−(2^k−1)I), so for k≥1
```
|Pf(D^k(M))| = det((2^k−1)I−2^k M²)^(2^(k−2)).
```
The k=1 square root is exactly det(I+√2 M); k≥2 is an integer power. This clean all-level Pfaffian read coexists with the peers' non-spectral DRT third-defect and root-deletion effects; it cannot recover those marked statistics.

Archive lenses: [maximizer Pf counterexample](https://github.com/eliottcassidy2000/each-problem/commit/48d3dc7e67abe5bca5f709af3234cdf5100426de), [named theta inflation](https://github.com/eliottcassidy2000/each-problem/commit/2ff4d2eec1b111475a4c071e7b262d6456a12e3a), [rooted edge support](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). This uses the exact skew-doubling operator, not a generalized claim for all three doubling orbits.
