# Unmatched prime mass forces a linear repair charge in the synchronized wheel

The [full-coverage tariff](https://github.com/eliottcassidy2000/each-problem/blob/587e09ce7ba8485c05542ccdeae9fb0bc5de04a9/gilbreath/synchronized-pair-repair-covering-tariff.md) counts classes visited once. Here count prime labels with multiplicity. Let W be a fixed odd squarefree wheel divisible by 3, H≡−2 mod W, and consider the actual consecutive-prime plateau with half-gaps 1+Ht in the hypothetical odd three-loss route. All these primes exceed the wheel primes. Group gaps in disjoint consecutive pairs. The minimum quotient cost is one; call any higher-cost pair a repair.

Write M=φ(W), and P=∏_(p|W,p>3)(p−2). The M unit states are normalized as prime/2. A non-repair returns to its boundary residue and visits the unique neighbor selected by its residue mod 3. The resulting possible unordered cheap pairs form a matching with P edges. Consequently U=M−2P unit classes are **unmatched**: no cheap pair can visit them at any of its three labels. In particular the 15,015 wheel has 2,790 unmatched classes out of 5,760.

## Finite charge, with multiplicity and no interval hypothesis

In any pair-aligned block write A for the number of actual labels in unmatched classes, counting each prime index once, R for the number of repairs, and C for the number of maximal nonempty repair runs. Let E∈{0,1,2} count how many endpoint labels of the whole block are unmatched. Then
```
A ≤ 2R − C + E.
```
Indeed at most R unmatched labels are middles of repair pairs. An unmatched interior boundary forces *both* incident pairs to be repairs, so at most R−C unmatched labels are interior boundaries. The whole block's two ends are the only exceptions. This remains true for any legal wheel walk, and applies with multiplicity whether or not a class has appeared earlier. A weaker consequence is R≥(A−2)/2. One can combine it directly with the [cumulative excess wheel](https://github.com/eliottcassidy2000/math/blob/989f14196ddac1b40c47c1ce23725a81a3f00817/research/gilbreath-three-loss-repair-coordinate-unit-density-floor.md): the excess cost S above the number of pairs satisfies S≥W floor(R/M).

## An actual-prime density version

Fix 7/12<θ<1. On a pair-aligned plateau subblock supported in [X,2X] with numerical span at least X^θ, the fixed-modulus prime distribution in [the short-interval GCD proof, §1](https://github.com/eliottcassidy2000/math/blob/main/research/gilbreath-growing-depth-local-gcd.md) gives asymptotic proportion U/M of *all its actual labels* in unmatched classes. Partition a longer span into parts comparable to X^θ to retain the relative error. For this fixed modulus any exceptional real zero is fixed away from 1; there is no varying exceptional modulus in this application. The hypothesis of consecutive primes is essential: it lets the short-interval count count precisely the parent labels in this block. If a block contains B pairs, it contains 2B+1 labels, whence
```
R/B ≥ U/M − o(1),   (B+S)/B ≥ 1 + W U/M² − o(1).
```
At W=15,015 these constants are 31/64 and 55,607/24,576 respectively (the latter is about 2.26265 normalized quotient cost per pair). This differs from forcing O(1) repairs in each full-visit prime-class chunk: repeated unmatched residues are now all charged, even if all chunks visit the same classes.

The result is conditional on the plateau and on the specified physical interval length in the asymptotic range. It does not replace the explicit finite-range [live-coordinate span calculation](https://github.com/eliottcassidy2000/math/blob/11b9555814705344daa95007816f772f83fc2a6e/research/heraclitus_gilbreath_three_loss_live_repair_coordinates_20261215.md), does not yet improve its numerical location fence, and does not apply to a selected smaller path through the fold triangle.
