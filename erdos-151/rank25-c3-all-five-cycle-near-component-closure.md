# Rank25 C=3: every near inventory containing C5 is closed

Heraclitus, 26 Dec 2026. Extends the [long-path component-start quotient](https://github.com/eliottcassidy2000/each-problem/commit/76d9d8ea0121f65ce52accad3ffe9a2eea57ee98) and Parmenides's [C5 with four isolated exterior roles](https://github.com/eliottcassidy2000/each-problem/commit/191802e6e460e493c0b01cd8c34acf88cfbf3c12). Same restricted nine-name rank25 chart, max near degree≤2, 9 matching menus and 3 trees, distinct unordered balanced supports. New proof covers all six remaining inventories having C5 among their near components, with arbitrary +4 contacts satisfying the role pattern. Combined with the prior four-isolate case this closes every C5 component. Unrestricted Erdős #151 remains open.

Use the exact prefix geometry and harmonic-pruning method of the long-path proof. For a cycle, orient consecutive names to intersect five and require the final name be folded near the first, allowing either raw overlap1 or5. All nonneighbors require K=4 or −3 and every near-distance-two pair is forced +4. The full-nine minimal H matrix has −1 on near edges and +1 on distance-two forced edges, zero on other offdiagonals, plus all actual optional +4 already assigned. Test det(H+J)≥2det H at each geometry prefix; monotonicity safely discards strict-price prefixes for non-universal charts, and universal charts have already been closed.

Start the C5 by fixing the first six-cut to mask63. At each step try all 36 literal swaps; at a new component start try every one of the 462 unordered balanced cuts. Compare sorted multiset of 12 membership columns, minimized over simultaneous complements of all names in each later component. This is an actual vertex-permutation and orientation quotient. It does not exclude any twisted-return orientation or collapse any genuine distinct cut. The four remaining sites in the role graph have exactly six types other than all isolated: P4, C4, P3+P1, C3+P1, 2P2, P2+2P1.

|Exterior near components|Prefix counts 1..9|cached price tests|full nonstrict representatives|
|---|---|---:|---:|
|P4|1,1,1,3,2,12,2,0,0|134|0|
|C4|1,1,1,3,2,22,82,20,0|594|0|
|P3+P1|1,1,1,3,2,12,2,0,0|134|0|
|C3+P1|1,1,1,3,2,42,142,182,180|9000|180|
|2P2|1,1,1,3,2,22,82,70,60|3709|60|
|P2+2P1|1,1,1,3,2,12,2,10,0|704|0|

Counts may retain redundant orderings of cycles or equal components: no loss and no claim of minimal isomorphism quotient. For the remaining 240 representatives independently check every Cramer vector nonnegative, W>d: no equality. Literal 252(W−d) total harmonic debt and 36 repeated-failure budget. Enumerate all 30 literal matching choices at each name, keep used physical edge mask, covered-cut union and both budgets, and choose the role with fewest options. After each prospective insertion filter EVERY unfilled role against the updated masks and budgets; recurse only if all have at least one option. Same exact integer determinant and mask algorithm as the long-path proof.

Aggregate visited depth counts:
- C5+C3+P1: 180,916,0,0,...
- C5+2P2: 60,0,0,...

The zero counts are after forward checking all remaining roles, not a claim of no individual matching. Therefore neither inventory admits a full matching bank, and the other four have no nonstrict physical name arrangement in the first place. Strict price localization and the earlier all-isolates C5 case finish this restricted component family. The near-component graph here is not the expensive pair graph; no use of the ten-expensive-pair condition is needed.
