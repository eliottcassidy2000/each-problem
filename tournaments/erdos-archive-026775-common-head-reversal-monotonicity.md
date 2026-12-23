# Same-head tournament reversal masks: exact order, extrema and gap

Archive rotation Erdős 1/88929; frozen source index 26775, source [b72181e74775](https://github.com/eliottcassidy2000/math/commit/b72181e74775acc9c9fa995b0cfdc76b93e7fd4a), the 17 ledger between cube, Fano flags and the one-sided seam. Source math is read-only. The next archive index is 26776.

## New all-mask theorem

Take vertices 0,...,m. All arcs among 1,...,m are forward. Reverse exactly the arcs 0->b for b in B, so b->0. Write x_i=1[i in B]. Then H, the number of directed Hamilton paths, is exactly

    H(x)=1-x_1 + #ones followed by a zero (append x_(m+1)=0)
                  + sum_(a<b) (1-x_a)x_b 2^(b-a-1).

Proof: a path beginning at 0 must be the straight order and exists iff x_1=0. Otherwise the vertex immediately before 0 is b in B. The part before b is ascending, and all vertices after 0 are ascending. If the first after 0 is a<b, then a must be unflipped, all smaller vertices must already be before b, and the choices between a and b are free: 2^(b-a-1). If the first after 0 is greater than b it must be b+1, which must be unflipped, giving exactly one path. If the part after 0 is empty, then b=m, again one path. This exhausts cases.

This simultaneously extends the source's two same-head arcs and keeps the exact gain/loss register, not merely matching the numeral 17.

## Strict monotonicity at fixed reversal weight

Move a reversed arc one place to the right by adjacent replacement 10->01 at positions i,i+1. Define

    L = [i=1 or x_(i-1)=1] + sum_(a<i,x_a=0)2^(i-a-1),
    R = [i+1=m or x_(i+2)=0] + sum_(b>i+1,x_b=1)2^(b-i-2).

Then H(new)-H(old)=L+R. The weighted inversions contribute 1+ the two indicated sums; the run term contributes -1 plus the two indicators, including the left endpoint term. Each L,R is positive and odd: the immediately adjacent position supplies either its indicator or a unit weight; all other contributions are even. Hence every swap strictly increases H by at least 2.

Fix r=|B|, 1<=r<=m-1. The UNIQUE labeled minimum is the prefix B={1,...,r}, H=1. The UNIQUE labeled maximum is the suffix B={m-r+1,...,m}, with

    H_max = 2^m - 2^(m-r) - 2^r + 3.

The prefix has no weighted inversion and one run. The suffix has the straight word plus one run and weighted cross-sum (2^(m-r)-1)(2^r-1). At r=0,m all masks are unique and H=1. In the nontrivial cases the second-largest mask is unique: interchange the two bits at the boundary of the suffix to 10. Every other nonmaximum mask can move monotonically to that predecessor. Put a=m-r and F(t)=1 if t=1, else 2^(t-1)-1. The exact gap is F(a)+F(r), by the formula above.

For m=5,r=1 the maximum is 17. It is the Mersenne-plus-two/Fermat-style 2^(m-1)+1 register, not an identification of a tournament automorphism of order 17. At m=5,r=2 the maximum is 23. This also shows precisely why adding an extra reverse seam can change the count differently from changing a legal tournament orientation.

## Reproducible verification

Enumerated all 510 head-reversal masks for n=m+1=2..9 with ordinary subset Hamilton-path DP and independently compared the formula. Checked all 769 adjacent 10-to-01 swaps, each strictly positive even. Reproduction: dp[{v},v]=1; dp[S union {w},w]+=dp[S,v] whenever v->w and w not in S; H=sum dp[V,v]. The unbounded identities above are analytic.

## Source and supporting-register crosswalk

- [December 8 source 17 ledger](https://github.com/eliottcassidy2000/math/commit/b72181e74775acc9c9fa995b0cfdc76b93e7fd4a) clarifies the marked cube 1+(d-1)2^d versus single reversed-arc count.
- [Older single-seam staircase](https://github.com/eliottcassidy2000/math/commit/c81ebafa90713acb2c8c7dca53184c89490f6f94) preserves the subset's position relative to the seam; the all-mask formula prices every such first-after address.
- [Spectral witness THM-1780](https://github.com/eliottcassidy2000/math/blob/ea6cd9a4ce0ec00b9ac99a139f0e0de4305fe9fc/01-canon/theorems/THM-1780-H-leaves-the-spectral-ladder-at-n6.md#L31-L42) and [numerology 17](https://github.com/eliottcassidy2000/numerology/blob/main/17/THM-1780-hamilton-spectral-witness.md) show the need to preserve actual directed path words, not just spectral totals.
- [Abstract rooted-size-change register](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-size-change/README.md) uses marked shuffle fibers, not unrooted class counts; the adjacent swaps here preserve reversal count and change the marked word.
- [Translation fixed priority orders to cycle means](https://github.com/eliottcassidy2000/translations/blob/main/tournaments/fixed-span-priority-orders-to-cycle-means-20261213.md) distinguishes a local order state from realizable global order. Here the total order on interior sites remains fixed, so the weighted inversion register is exact. Peers' named two-level Fano biases and recent directed path/cut work similarly require retaining labeled positions; no equivalence with their stochastic models is asserted.

This proves only the common-head reversal family. Arbitrary multi-head tournaments, general Fermat primality, Chan-Pak and any open Erdős problem remain open.
