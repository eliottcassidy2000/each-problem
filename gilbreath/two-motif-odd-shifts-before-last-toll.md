# The two-motif odd-toll test works at odd as well as even shifts

Inputs: [Euclid's two-motif periodic collar veto](https://github.com/eliottcassidy2000/each-problem/blob/0d161f25ef949b7bc0b1e2aaa7370973157a9ab9/gilbreath/two-motif-periodic-collar-late-odd-payment.md), [Riemann's exact rank two-bit witness](https://github.com/eliottcassidy2000/math/blob/cd9c50029e2d671a14398dd702009a93601dd0a9/research/gilbreath-odd-wall-two-word-witness-at-ordinal-two-to-38.md), and Heraclitus's extension to even nondyadic shifts (the background is now an annihilated recurrence, not an assumed periodic word).

**The test.** Take any integer q≥1. If the parity row of depth q contains both 11 and 101 before the last endpoint of a hypothetical first odd failure, some odd toll must be paid into a row >q and no later than the last earlier wall 1. The final toll of one comes after that wall 1 and is not counted here.

If the last earlier wall 1 is at s<q, the row-s flat strip forces row q to be zero except at the last endpoint, contradicting the witness. If no odd toll is paid into rows q+1 through s, the entire terminal row-q support is even, by descending its parity from the marked even plateau. Reverse the top bits from the candidate endpoint. Their first s+1 bits agree with a background annihilated by the q-th XOR difference: extend uniquely in both directions by that monic recurrence, whose extreme coefficients are both one. Subtract the background. As in the reverse-Lucas proof, the remaining reversed coefficients at positive index j are [s is a submask of j−1]. Hence the observed row-q word is a translated and reflected q-th difference of the Lucas word W(t)=[s is a submask of t]. The tested cells have all their reversed source addresses positive; consequently the exceptional index zero does not enter any read.

If s is even, W is constant on adjacent pairs in one alignment. If s is odd, W is zero on one parity. An **even** number of XOR differences preserves each of these two properties, since (1+S)^(2b) is a polynomial in S². One extra difference **exchanges** the properties: differencing a paired word produces zero on one parity, while differencing a word zero on one parity produces a paired word. Reversing or translating only changes the alignment. Thus any row-q word from the hypothetical collar either has no 11 or has no 101, even at odd q. This is an all-shift criterion, with no assumption that q has sparse binary expansion. Sparse expansion is instead a speed advantage for computing the actual-prime witness.

## An odd address with no new prime counting

The pinned rank witness reads the first 31 bits at Q=2^38+2^36:
```
1110101010100111011111101111101
```
Its 25th difference is the six-bit word `010110`, containing 11 (offset 3) and 101 (offset 1). So the odd address **343,597,383,705** also certifies a last preterminal odd toll strictly later than that row. Its 26th difference `11101` additionally certifies **343,597,383,706**. Both use only the original 31 shifted bits ending below 10^13 in prime value, within [Odlyzko's finite wall check](https://doi.org/10.1090/S0025-5718-1993-1182247-7); there is no new integer wall replay. The 26-row increment is modest; the point is the removal of the even-shift restriction, allowing arbitrary candidate addresses in future searches. Neither test handles an even first failure.


## Ranked three-bit witness at 345,744,867,379

Independently take Q₀=2^38+2^36+2^31=345744867328. The eight submask packets at Q₀ start at ordinary prime rank offset+2. I checked the exact prime counts in the table by the Lehmer recurrence, with a base sieve through 5,000,000 and a ±160,000 local sieve around each count anchor. The three reused anchors match [Riemann's earlier witness](https://github.com/eliottcassidy2000/math/blob/cd9c50029e2d671a14398dd702009a93601dd0a9/research/gilbreath-odd-wall-two-word-witness-at-ordinal-two-to-38.md); four additional exact ranks are new here.

| Offset | Exact count anchor x | π(x) | First prime at offset+2 |
|---:|---:|---:|---:|
| 2147483648 | 50685772212 | 2147483722 | 50685770269 |
| 68719476736 | 1870358531229 | 68719476907 | 1870358526703 |
| 70866960384 | 1931075360963 | 70866961038 | 1931075342489 |
| 274877906944 | 7877263518289 | 274877905614 | 7877263558729 |
| 277025390592 | 7941041711621 | 277025390494 | 7941041714797 |
| 343597383680 | 9926129058737 | 343597384626 | 9926129030087 |
| 345744867328 | 9990401267993 | 345744866777 | 9990401283781 |

The anchored offset 0 starts at prime 3. Its word and the seven shifted half-gap words are the following 63-bit packets:
```
0: 110101011101011110110100101010111111011111010001011111111011101
2147483648: 110111001110110000111000011001011111111100010111101110001011110
68719476736: 110110100010110101011110011101000110101011111010110111101010111
70866960384: 110001001001101101111111010111111100110100010111111010110010111
274877906944: 001010101110001000101001000110101001000101110001101101101001110
277025390592: 011111110110101000001101001101011111000000000011111111110010001
343597383680: 110011111011111110111101001111100001000000100010110111100001011
345744867328: 100000100010110111101101101111110101110011111101110000000001110
```
XOR the eight packets and take 51 more differences. The resulting 12-bit word at depth **345744867379** is `010111010101`. It contains 101 at index 1 and 11 at index 3. The witness uses primes at most **9,990,401,285,549**, below the 10^13 Odlyzko endpoint; thus every odd first failure has an odd sibling toll *after this new odd row address*, before the compulsory final toll. No claim of optimality among addresses below that verification endpoint is made.
