# Transfer 1209 — folded order eight and a noninvolutory converse-adjacent mark

Source [Opus S215](https://github.com/eliottcassidy2000/math/commit/dfe0d79b23eb0e1da57f437d30ff8b74d5bd8282). Its order-seven edge census was already verified and corrected in [transfer 1111](https://github.com/eliottcassidy2000/each-problem/commit/eb444605b8f911878f723c1462329df990902d91); that note also distinguishes raw anti-distance one from collapsed simple edges. Here we independently extend to n8 and exhibit a genuinely noninvolutory physical mark at even order ten, rather than merely another collapsed edge.

## Exact order-eight census

Use the verified 6880 ordinary representatives from [transfer 1207](https://github.com/eliottcassidy2000/each-problem/commit/d12055fe43565db414458675c50b92b4578b3a44). Canonicalize each full converse and each physical arc flip; fold every resulting edge by replacing its endpoints with their least converse representatives and discard collapsed loops. This yields:

```json
{
 "SC": 176,
 "scsc": 319,
 "scns": 3788,
 "nsns": 87054,
 "K": 232,
 "X": 74,
 "fold": 45550,
 "hist": {
  "1": 319,
  "2": 45157,
  "4": 74
 },
 "mark": 760,
 "h": {
  "1": 430,
  "2": 89,
  "3": 27,
  "4": 7,
  "5": 6,
  "6": 1,
  "7": 1
 }
}
```

Thus the 91,161 simple edges fold to **45,550**, on 3528 merged classes. 232 collapse, and 74 pairs of merged classes have four distinct original edges. Ecc=319, Ecn=3788, Enn=87054; formula E'=(E+Ecc−K)/2−X gives 45550, and folded black count1894. The exact physical anti-distance-one mark sum is 760: 576 from non-SC classes and 184 from already SC classes. Among non-SC marks all 576 have a near-anti involution fixing the marked edge (hence every one of 232 collapsed edges has at least one such mark). Among SC marks only 120 of 184 have such a certificate. The conditional count distinguishes a class-level edge from its physical witness type.

For an even order n, a near-anti involution that fixes a marked edge must fix both of its endpoints (a swapped pair always obeys reversal); all other sites must be paired. Such a certificate requires their parent scores to lie in {n/2−1,n/2}: since their degrees change by exactly one on the marked flip and the conjugacy sends each endpoint to itself, 2s=n−1±1.

## Noninvolutory physical witness at n10

Use upper-arc lexicographic bit indexing, bit 1 reverses smaller→larger. T mask = **3943968157161**, mark e={0,4}, bit k=3. Permutation σ=(0 1 2 3 4 5 6 7)(8 9) satisfies σT=op(T)^e (check every one of the 45 upper-arc signs). Its cycle type 8+2 has one defective diameter orbit. Thus T^e is isomorphic to op(T).

T's named score list is (3,6,3,6,4,5,4,5,5,4). No near-anti involution can fix e because score at endpoint 0 is 3, outside {4,5}. To certify T not SC, any genuine reversing involution must pair scores summing to 9. There are exactly 2!·3!=12 pairings. Enumerating them in the order of the first unmatched vertex and ascending partner index gives the literal anti mismatch counts
```
8,18,12,22,16,18,12,22,8,18,16,18
```
all positive. Since any anti-automorphism would have an involutory anti-automorphism in the extended stabilizer (ordinary group has odd order), T is not SC. Consequently e is a genuine collapsed mark with **no involutory near-anti witness fixing e**, rather than a mere neutral flip. The claim does not exclude other physical marks on the same class pair admitting such a witness.

Padding by a source and sink simultaneously preserves the obstruction at every even order ≥10. Any genuine anti-automorphism, or near-anti involution fixing the old marked endpoints almost reversing the padded board with only that error, must exchange the new source and sink, so it restricts to the original board. Conversely extending σ by swapping the new endpoints preserves the single defect.

## Replay

For the census enumerate each rep's 28 one-arc flips and its opposite through the score-sorted exact canonicalizer. For every mark targeting the converse, try all pairings of remaining vertices with the marked ends fixed. Replay their actual orientation discrepancy to test a near-anti involution. Record class edges as unordered endpoint pairs and folded edges by canonical converse-class minima; multiplicity four counts the X collision bank. At n8 the non-SC collapsed-pair histogram (raw number of marks, number admitting involution) is (1,1):185, (2,2):41, (3,3):3, (4,4):3. The n10 witness needs only the 12 score-filtered pairings above; all arithmetic is integer.

## Cross-index

- [S39b score-filtered anti-automorphism detector](https://github.com/eliottcassidy2000/math/commit/22a9a9cf93ec32737b4744b1f841afbbfb091443): genuine anti-automorphism can be reduced to involutions, but the one-defect case cannot in general. The marked endpoint score gives an immediate obstruction.
- [Grid overlap INV-039](https://github.com/eliottcassidy2000/math/commit/f29d7762646a196bb1b969ed1a20039971ecebe3): exact involutory pairings of true anti maps should not be assumed for near-anti maps.
- [THM-4743 orbit-pairing / Fano exceptions](https://github.com/eliottcassidy2000/math/commit/04f449d74770f8cece0b27fa206a658ab9b53b96): actual symmetry orbits and approximate signed constraints require different witnesses. The peer's coherent-lift folded flag obstruction is analogous in separating a class-level adjacency from a compatible physical lift.

No global simple edge formula, Hamilton extremal proof, or path-homology theorem follows.
