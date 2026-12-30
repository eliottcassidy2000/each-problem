# Erdős #142: a density-square upper bound for the actual seam gain

Let r(N)=r₃(N). For q,n positive and 1≤s≤n write R=r(q+1), D=floor(q/2)+1 and b=q−D+1=ceil(q/2). Then the actual interval maximum satisfies
```
r(qn+s) − q r(n)
 ≤ min(r(s), floor(s (1+floor((s−1)/D)) R² / (2 b(b+1)))).
```
In particular at s≤2q the gain is at most 16 R²/q. For widths comparable to q this improves the obvious O(r(s)) bound by a vanishing density factor. It holds for every q, not just good shells or q with many divisors. This is an unconditional upper bound for the actual maximum, not a signed-mean estimate.

## Every translated pair of rows must pay the full gain

Work with any AP-free A and let g=|A|−q r(n)>0. Mark the rectangle (i,c)↦in+c for 0≤i≤q, 0≤c<s, as in the [translated subslab proof](https://github.com/eliottcassidy2000/each-problem/commit/f4f43ffacaf8189e07b06d65405e4d9a52f93d8d). For each i<j, keep i ordinary n-blocks from the left and q−j from the right. Inside the subslab use j−i common-step lanes. By the [residue-lane dual](https://github.com/eliottcassidy2000/each-problem/commit/8d76a46fc86e23ea5a13f3892cc98e0ca28d02f9) the minimum omitted occupied count equals the maximum number of disjoint two-row barriers in the lanes. Every such packing omits at least g, hence at least g pairs of occupied marks across rows i,j have ordered columns c≤c' and c'−c divisible by j−i. Disjointness is stronger than what we need for the count.

## Count far row pairs along marked integer slopes

Use just distances j−i≥D. There are M=b(b+1)/2 such row pairs. Each charged pair lies on a chart line c=hi+a of integer slope 0≤h≤floor((s−1)/D). For each slope separately the lines partition the marked sites of A. The occupied row indices along any one line are AP-free: three equal-spaced row indices would give three physical sites in arithmetic progression with common difference (n+h) times the row gap. Thus a line contains m≤R occupied sites.

On that line the graph of pairs with row gap ≥D is triangle-free since 2D>q. (It is even bipartite across the midpoint.) Its pair count is at most m²/4≤mR/4. Over every line of the given slope this sums to at most R/4 times the total occupied chart size. Every column itself contains at most R, so the chart size is at most sR. Counting all slopes gives Mg≤(1+floor((s−1)/D))sR²/4. Taking integer parts proves the formula. The r(s) alternative comes from the ordinary consecutive partition into q n-blocks and one s-block.

For s≤2q there are at most four slopes and b≥q/2, giving 16R²/q. The gain bound is of density-square order, unlike the earlier one-barrier occupancy condition. What it still does not control is the signed scale-to-scale difference of the logarithmic loss: it neither constructs near-doubling extremizers nor identifies an asymptotic coefficient.
