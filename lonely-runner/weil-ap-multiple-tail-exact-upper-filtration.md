# Exact upper safe-set filtration for a consecutive core with multiple tail

Extends [the all-height AP one-tail maximum](https://github.com/eliottcassidy2000/each-problem/commit/fedb04d6392585126c0fdb52ca8125d0895c3baa) and [peer ranked arc retention](https://github.com/eliottcassidy2000/each-problem/commit/d14abc5ed1525d92a4f3eb79bb9feb27d0c3315f). Let C={1,...,n−1}, w>=n divisible by n, and threshold 1/(n+1)<delta<=1/n. For every positive representative b mod n coprime to n put
T_b=w(1/n−delta)/b,
K_b=max(0, floor(T_b−delta)+1).

Then the full number of connected weak safe components (including singleton points) on the circle for C union {w} is exactly
2 sum_{gcd(b,n)=1, 1<=b<n} K_b.
The total Haar safe mass is exactly
(2/w) sum_b sum_{j=0}^{K_b−1} min(1−2delta, T_b−j−delta).
An empty sum is zero, and a singleton has zero mass.

Proof: the Farey cell formula for the consecutive core shows that above 1/(n+1), only cells with adjacent denominators b+d=n can contribute. Each has a primitive mediant at t0=a/n and opposing slopes b,d. On either half-cell distance y=|t−t0| yields old minimum 1/n−b y (taking b to be that half's slope). The far phase wt0 is integral, hence the far constraint is ||w y||>=delta. Core constraint is 0<=w y<=T_b. Intersect [0,T_b] with each disjoint closed tooth [j+delta,j+1−delta], j>=0. Precisely K_b teeth meet it, and their lengths are the terms in the displayed sum divided by w. Adjacent half-cells cannot merge because the mediant itself fails the far speed, and cell endpoints fail the old core. Over the primitive mediants the left denominator runs once through U_n: if left endpoint a0/b and right endpoint a1/d, their determinant 1 gives b a−n a0=1. Thus b is the inverse of a mod n. The right denominators are n−b, also a permutation of U_n, yielding the factor 2. This uses the physical Farey adjacency, not a marginal speed count.

In this upper band the entire local-peak multiset is explicit: on the slope-b half-cell, tooth j has peak (w/n−b j)/(w+b), whenever that value exceeds 1/(n+1) (and all such peaks are counted with multiplicity twice per b). The equality comes from intersecting the rising tooth line w y−j with the falling core line 1/n−b y; the height <=1/n<=1/2 ensures intersection before the apex of that tooth. Components disappear exactly at those heights; at equality a point survives with zero mass. In particular at the top, only b=1,j=0 contribute when w>n, giving the terminal volume slope 2(1+1/w). The proof identifies the entire ranked upper filtration rather than only its maximum, but says nothing about nonconsecutive cores or two-tail interactions.