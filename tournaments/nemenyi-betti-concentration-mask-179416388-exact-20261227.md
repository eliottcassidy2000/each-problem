# Transfer 809 — Recovering the archived mixed Betti mask

The [S72d output](https://github.com/eliottcassidy2000/math/commit/61f68d4f81028974f3cbad88293ecb1f9195aab0) reports one mixed-degree violation β=[1,1,0,0,1,0] in 500 n=8 samples, but omits its mask. Its [sampling script](https://github.com/eliottcassidy2000/math/blob/61f68d4f81028974f3cbad88293ecb1f9195aab0/04-computation/betti_concentration_v2.py) specifies Python random.seed(99), inclusive randint(0,2^28−1), lex upper-triangle bits (1 means i→j). Replay the same MT19937 integer seed and 29-bit rejection draws, then apply the integral H₁ detector to the 500 masks: exactly six candidates at trials 89,258,364,449,459,500, agreeing with the six archived H₁-positive boards. The archived violation occurs between trials 301 and 400, so the candidate is trial 364, mask 179416388. Its outgoing bitmasks by vertex are [136,105,107,192,79,89,129,54].

## Exact rational certificate
In degrees p=0,...,7 let a_p count allowed distinct-vertex paths, F_p the forbidden-row constraint matrix, D_p the entire raw alternating boundary to all faces (allowed and forbidden). For counts/ranks,
β_p = a_p − rank D_p − (rank D_(p+1)−rank F_(p+1)).
This follows because Ω_p=ker F_p, cycles additionally annihilate allowed rows, and restricted boundary rank is rank D_p−rank F_p. At degree zero use the ordinary unaugmented chain complex D₀=0. The top next path group is zero.

Exact sparse integer column elimination (multiply by existing pivot, subtract, divide by gcd to reduce integers, never approximate rank) gives:
|p|a_p|rank F_p|rank D_p|β_p|
|--:|--:|--:|--:|--:|
|0|8|0|0|1|
|1|28|0|7|1|
|2|86|27|47|0|
|3|220|138|177|0|
|4|464|400|443|1|
|5|684|658|678|0|
|6|624|618|624|0|
|7|273|273|273|0|

Every rank was computed in Q by exact BigInt elimination, including the top degrees absent from the archived reported vector. Forbidden pivots were all units; full boundary ranks used nonunit pivots in some degrees, so no all-prime or torsion claim is made. This is a fully specified rational mixed-degree counterexample in the archive's distinct-vertex convention, not a claim about the repeats-allowed GLMY complex.

## Infinite mixed-degree family
Take the ordinal join with r disjoint directed triangles, every cross arc pointing forward in component order. In the distinct-vertex path convention the augmented complex of an ordinal join is the shifted tensor product: split every allowed path at the shore break, including empty runs; a forbidden face within one shore can only be canceled by that shore's constraint, and the signed boundary follows the tensor formula. Over Q, reduced homology joins by Künneth. A directed triangle has reduced H₁=Q; each added triangle therefore shifts reduced homology degrees by 2. For every r≥0 there is a tournament on 8+3r sites with reduced Betti numbers 1 in degrees 1+2r and 4+2r and zero elsewhere. It is not strong for r>0. This gives actual infinitely many failures of single-degree concentration rather than extrapolating the sample.