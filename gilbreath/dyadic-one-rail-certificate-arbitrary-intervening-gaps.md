# A one-rail dyadic Gilbreath certificate with arbitrary other-rail gaps

The [small-alphabet dyadic seed](https://github.com/eliottcassidy2000/each-problem/commit/e581b8f3d6ceacdf6faac9d71df3ee0ffc7d975b) can ignore **every other gap**, even when the ignored gaps are arbitrarily large and the adjacent contrasts are large. This complements the [small-contrast certificate](https://github.com/eliottcassidy2000/each-problem/commit/2b443e684f38bd883d02a078fc8ffca1458159be).

Let D be the adjacent absolute difference operator. For nonnegative integer input a_0,...,a_h and any even h≥2,
```
0 ≤ D^h(a)_0 ≤ max_j a_(2j) − min_j a_(2j).
```
If h is a power of two and a_0,a_2,...,a_h lie in {A,A+1,A+2} with at least one A+1, then D^h(a)_0 equals (a_0+a_h) mod 2. No condition on the intervening odd-indexed values is needed.

## The two-step rail

The local update after two steps is Phi_b(x,y)=||x−b|−|y−b||. By reverse triangle inequality it lies in [0,|x−y|] and is congruent to x+y modulo two. At even times the even-index rail therefore evolves by a nearest-neighbor contraction with arbitrary time-dependent middle values b. Its first step puts the rail into the original range width; all later steps preserve that cap. This proves the first assertion without any dyadic restriction.

For the second assertion put h=2m. The rail depth m is dyadic. A one-step output 2 needs its two endpoints to be A,A+2 if the original rail is in {A,A+1,A+2}, hence both have parity A. For the dyadic induction, if the apex is 2, the row at half the rail depth is in {0,1,2}, and induction on the second half forces it to be all even. It also contains a 2, since an all-zero row remains zero. Modulo two, the half-depth update is the XOR of endpoints of each half-window. The original parity is therefore periodic with period m/2 throughout this cone. Applying induction under any intermediate 2 gives an interval of m/2+1 original sites all of parity A. One full period is enough to force parity A on the whole rail. Thus an original middle letter A+1 excludes apex 2. Full-depth XOR gives the claimed 0 or 1.

An exact alternative dispenses with the middle-letter test in a different class: if all original odd-indexed values are congruent to A modulo two, the first update on the bounded rail is exactly the plain difference. A fold can strictly shorten x−y only if b lies strictly between x and y, and the only integer inside a span-two pair would be A+1. From the second coarse step onward the other rail is even (its update parity is also endpoint XOR). It can never fold inside a pair in {0,1,2}. Thus the entire coarse rod evolves by ordinary differences in this case. In particular if its selected inputs are only A,A+2, the dyadic apex is |a_0−a_h|.

## Prime-gap certificate and its limitation

Use a_i=g_i/2 for consecutive gaps starting above 5. At even depth the original, unscaled apex is at most 4 when the **even-indexed** gaps lie in any three consecutive even sizes. For dyadic depth, a midpoint gap on that rail lowers the cap to 2 and the two endpoint residues determine the apex. For example at 83 the nine consecutive gaps
```
6,8,4,2,4,2,4,14,4
```
give apex 2 at depth eight, despite the gap 14 on the ignored rail. There is no constraint on how many ignored gaps are large.

Without the midpoint or another guard, even the entire observed rail plus **every gap mod 4 and the locations exceeding 8** can fail to fix the apex. These actual consecutive blocks agree on all those reads:
```
2309: 2,22,6,2,6,4,6,14,6  -> 4
6299: 2,10,6,6,6,8,6,10,6  -> 0
```
Both selected rails are (2,6,6,6,6). A sieve through 1,200,000, requiring selected rail in {2,4,6} and some ignored gap >8, gives 605 depth-eight blocks, of which 487 have a selected 4 and satisfy the exact midpoint certificate. At depth 16 all 23 eligible blocks satisfy it. These are finite censuses, not statements that the unguarded alternative is globally excluded or that the prime-2 leading wall has been proved.

Three archive comparisons:
- [Sparse nonlinear decimation](https://github.com/eliottcassidy2000/math/blob/b381367bf6ad262b5d0e6ec7574db1e7452df0c6/research/gilbreath-nonlinear-dyadic-decimation-and-unequal-shock-order.md#L5-L21) gets exact compression from spaced zero/impulse supports. Here a reverse triangle inequality gives contraction despite unrestricted opposite-rail values.
- [Sheared Rule 90 spacing](https://github.com/eliottcassidy2000/math/blob/b381367bf6ad262b5d0e6ec7574db1e7452df0c6/research/gilbreath-rule90-sparse-endpoint-spacing.md#L23-L54) uses two-step cancellation to isolate parity classes. Here the same decomposition pairs XOR with an integer range control.
- [Anchored deletion cones](https://github.com/eliottcassidy2000/math/blob/b381367bf6ad262b5d0e6ec7574db1e7452df0c6/research/fermat-gilbreath-million-prime-wall-sparse-deletion-cone-certificate.md#L9-L24) separate local survival from proving the actual leading wall. The finite prime examples here are interior cones too.
