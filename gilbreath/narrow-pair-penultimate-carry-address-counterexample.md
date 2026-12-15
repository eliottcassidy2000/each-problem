# Consecutive starts need not minimize the high-precision Gilbreath address count

The [wide-strip theorem](https://github.com/eliottcassidy2000/math/blob/e1824508aab3b11f65c3f27ab981d95ac7c295ef/research/nemenyi_gilbreath_consecutive_outputs_uniquely_minimize_mod4_carry_bank_20261215.md) proves consecutive minimizers at all address layers for wide strips, and the mod-4 result holds at every width. The narrow-strip conjecture for **distinct named sites at each higher precision** is false: the two starts 0,2 beat 0,1 at the penultimate borrow layer whenever depth N=2^k with k≥8. This is not a counterexample for the summed bit budget.

For row u, let S_b(u)={v:0≤v≤u, v₂(binomial(u,v))≤b}, and C_b(A)=sum over u<N of |A+S_b(u)|. A site at that layer first matters at modulus 2^(b+2) in the signed correction bank. The [histogram formula](https://github.com/eliottcassidy2000/math/blob/592711e6278608256dfbee2d1768069452e1707a/research/gilbreath_all_precision_carry_histogram_two_polynomials_20261215.md) also distinguishes the number of such sites from the number of returned bits.

## Exact penultimate-layer count

Set b=k−2 and M=2^(k−2), with k≥2. An offset v is missing exactly when a borrow leaves every one of the low k−1 columns of u−v, then stops at the top column. This forces all three marks:
```
 u = 2^(k−1)+2w,       v = 1+2s,
 0≤w,s<M,             w is a bitwise submask of s.
```
The low column must be 0−1 to start the borrow. In each of the middle columns the incoming borrow persists exactly when the chosen bit of s is at least that of w. The top column needs u-bit 1 and v-bit 0 to finish. Every removed offset is thus odd.

For starts {0,1}, the original row hull [0,u+1] is still full. The two translates have holes of opposite parities and the uncovered outer endpoints are always present. Thus its total is N(N−1)/2+2N.

For starts {0,2}, the terminal unfiltered address count is larger by N−1: one extra address in every row u≥1, and none in row 0. At the penultimate layer a gap-two pair can lose points in this terminal set in two ways:

- At the ends of the overlap, offsets 1 and u+1 disappear just for u=2^(k−1): offset 1 is removed iff w=0, and the other end follows by symmetry of the binomial coefficients.
- In the overlap, both v and v−2 must be absent. With v=1+2s and 1≤s<M, this requires w to be a submask of both s and s−1. There are 2^(popcount(s)−1) such w, since s&(s−1) clears its lowest set bit. Summing gives (3^(k−2)−1)/2.

Hence the exact signed difference (gap two minus consecutive) is
```
 C_(k−2)({0,2}) − C_(k−2)({0,1})
      = 2^k − 3 − (3^(k−2)−1)/2.
```
It is positive at k=7 and negative at k=8; the exponential ratio increases thereafter. This rules out consecutive minimizers for a single higher-precision address layer in all those depths. The final borrow layer admits every valid offset and restores the N−1 disadvantage for the gap-two pair.

## Independent check and bit-budget distinction

At depth 256, the minimum-borrow histograms for {0,1} and {0,2} are, respectively:
```
(9842, 6015, 5925, 5025, 3591, 2025, 729, 0)
(9843, 6381, 5949, 4869, 3377, 1869, 753, 366).
```
The explicit-borrow enumeration was cross-checked against direct integer binomial valuations. At modulus 128 the gap saves 135 addresses (32,288 vs 32,423). At modulus 256 it saves 111 addresses (33,041 vs 33,152). It nevertheless needs **769 more correction bits** at modulus 256, since the bits sum the costs of all lower layers (171,030 vs 170,261). The site count is not the minimum information cost of an arbitrary decoder. The sign distribution in actual prime rows and the wall from 2 remain open.
