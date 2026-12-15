# The first break fixes the nearest hole below a Gilbreath basin ceiling

The [complete right-edge test](https://github.com/eliottcassidy2000/math/blob/9d4a548cfbf10a818a4cdb055a0606a78aa871db/research/gilbreath-actual-right-edge-basin-and-parity-bound.md) starts from the accepted inputs 0 and 2 to the final fold. The [omission census](https://github.com/eliottcassidy2000/math/blob/1229e439be2a27f44e74a7565c8dd2e1b4338f6e/research/gilbreath-omission-basin-internal-gap-holes.md) obtains the full accepted set even when it has holes. Measuring holes *from the ceiling* gives a stronger irreversible invariant than just the maximum or the cardinality.

Use half-gap units so the terminal accepted set is S={0,1}. Traverse the even right-edge entries in reverse, halving them; at each fold with center a the accepted set changes to S'=(a+S)∪{a−s:s∈S, s≤a}. Let B=max S, and record
```
D = {B−x : 0≤x≤B, x not in S}.
```
We have B'=B+a and the exact update
```
D' = D ∪ { B+s : 1≤s≤a, and s is not in S }.
```
In this test every s>B is treated as not in S. Proof: for inputs x'≥a only the right branch matters, giving x'=a+x; all its old deficits are unchanged. For x'<a the only possible preimage mark is s=a−x' in [1,a]; rejection gives deficit B+s. At x'=a both branches ask the same zero mark. The newborn deficits all exceed the previous ceiling B, so the union is disjoint. This also gives the exact increase in hole count, not only monotonicity.

### Consequences

* The band of distances 0,…,w from the ceiling has frozen permanently as soon as the running B reaches w. To test any one candidate at a known deficit inside that band, later folds affect the ceiling but cannot change that deficit bit. Under the [residue-tree precision](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/residue-tree-precision) viewpoint, the appropriate address is a distance from the *moving* upper edge.
* Let a>B_* be the first fold that breaks the complete-interval condition, with B_* the ceiling immediately before it. Its newborn deficits are exactly [2B_*+1,B_*+a]. The first one is the smallest deficit for the rest of the reverse scan. At the final ceiling B_fin the highest rejected half-gap is exactly B_fin−2B_*−1; all 2B_*+1 integers above it through B_fin are accepted. Its parity is opposite to that of the ceiling. If it is zero, every positive half-gap below the ceiling is accepted. If it is positive, that is a literal internal rejected address, not a different choice of upper bound.
* In ordinary even-gap units the top hole sits 2 B_*^(even)+2 below the final ceiling (the superscript denotes the prebreak ceiling in ordinary units). Thus the first failed scan step encodes an exact gap even if the entire preimage set is too large to list.

### Prime-labeled checks

The single omission 31, followed by endpoint 37, has ordinary ceiling 14 and prebreak ceiling 6; the top hole is 0, as previously observed. Omitting 23 at endpoint 31 gives ceiling 28 and prebreak ceiling 2, so the top hole is 22; exact holes are 10 and 22. Omitting 23 and 41 at endpoint 43 gives ceiling 22 and prebreak ceiling 2, which predicts top hole 16. The exact holes are 0,4,8,12,16, so the actual next gap 4 is rejected for a different reason than exceeding the ceiling.

Replay reused the 289 primes through 1879, omitting one or two of the first 32 positive indices. Among 140,579 altered prefixes after the last omission whose apex is 1, 42 have a fracture (30 have positive holes). The distances of their highest holes from the ceiling in ordinary units are 6,10,14,18 with frequencies 21,16,4,1. Independently form the full inverse sets at each step on the fractured prefixes: all 362 transitions agree with the deficit update, and all 42 final top holes agree with the first-break formula.

This does not establish an absent fracture, a protected actual gap, or an adequate ceiling for all genuine consecutive primes. In particular, when the actual next gap is near the lower edge, agreement near the moving ceiling cannot substitute for an actual-prime obstruction to the lower holes.
