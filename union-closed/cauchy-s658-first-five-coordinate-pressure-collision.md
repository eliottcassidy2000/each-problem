# S658: first union-pressure collision at five coordinates, with named containment obstruction

The [actual S658 code](https://github.com/eliottcassidy2000/math/blob/789ef22ee6b67dd6d5346d9203967bb35dddd5c9/04-computation/frontier_small_carriers_s658.py#L270-L358) enumerated union-closed families up to four coordinates and found that family size + sorted coordinate frequencies + sorted set-pressure values distinguish all 366 canonical families. We independently reproduce that finite result, but the register fails at FIVE coordinates, even after retaining more marks.

For a family F of N sets with coordinate frequencies f_i, the pressure of A is exactly
```
p(A)=sum_{B in F}|A union B|=sum_i f_i+sum_{i in A}(N-f_i).
```
Thus the pressure of one set is only a weighted sum of its coordinate marks, not an actual pairwise union table.

## First counterexample
Encode subset of {0,1,2,3,4} by its binary mask. Take
```
F = [5,13,15,21,22,23,26,29,30,31]
G = [11,12,14,15,21,26,27,29,30,31].
```
Both are union-closed (literal pairwise OR check) with ten distinct sets and all five coordinates present. Both have sorted frequencies (6,6,7,7,9), sorted pressures (39,42,43,43,46,46,46,47,47,50), and sorted set sizes (2,3,3,3,3,4,4,4,4,5). In fact they tie on the multiset of triples (set size, sorted multiset of frequencies of its included coordinates, pressure), which implies the three aggregate reads simultaneously.

Yet each has a unique size-two set: mask5 in F and mask12 in G. In F that set has SIX strict supersets; in G it has FIVE. Therefore no coordinate permutation can identify the families. This is an exact named containment obstruction, not merely a canonicalization claim. The incidence profile of that two-set through the rest of the family is the lost mark.

## Minimality and unlimited examples
The source's m<=4 result was independently replayed by enumerating all 65535 nonzero masks of families on four coordinates, discarding non-union-closed and empty-only families, canonicalizing under all 24 coordinate permutations, and comparing size+frequency+pressure signatures. Exactly 366 canonical families, 366 distinct signatures, agree with source. Any smaller-coordinate collision would also be a collision with unused coordinates appended to m=4. Hence five is the first failing coordinate number under this convention. The explicit m=5 pair has no unused coordinates. Appending identical compulsory new coordinates to every set of both families preserves all frequency/pressure collisions, giving examples at every larger m (the compulsory coordinates, frequency10, are intrinsically distinguished; no isomorphism can erase the unique two-set excess). Both satisfy the Frankl frequency conclusion; no counterexample to the union-closed sets conjecture is asserted.

Three lenses: [fixed-fiber ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/fixed-fiber-ledger/README.md), [weighted overlap](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). Pressure sees one linear weighted score per set; containment labels retain which named supersets actually occur.
