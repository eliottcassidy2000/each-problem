# Common phase gives a half-n mean square-packing deficit

Put R(n)=r_3(n) and b(n)=[nR(n)−R(n²)]/n. For every fixed 0≤c≤1,
```
limsup_(X→∞) (1/X) #{X≤n<2X : b(n)≤c} ≤ c.
```
In particular liminf avg_[X,2X) b(n)≥1/2. This sharpens the previous [near-saturation clustering bound](https://github.com/eliottcassidy2000/each-problem/commit/6955efdbcced94ceda7d1c236731ef3136ba7af2) and uses the same ordinary integers, with no cyclic wrap.

For n<m=n+j and 1≤j<n let u=R(m)−R(n)≥0. Tile n² by n−j intervals of length m and a tail j². Tile m² by m+j intervals of length n and the very same tail length. The previous two inequalities apply with their individually named deficits:
```
(n−j)u ≥ jR(n)−n b(n)−R(j²),
u ≤ jR(n)/m + b(m) + R(j²)/m.
```
From u≥0 the first implies u≥jR(n)/n−b(n)−R(j²)/n, without an errant factor n/(n−j) on b(n).

Partition [X,2X) adaptively. At the first index v of a new block let d=R(v)/v and take L=floor(1/d) consecutive indices, except for the final truncated block. Roth gives L→∞. The ternary digit lower bound R(X)≫X^(log_3 2) makes L=O(X/R(X)), R(j²)/n=o(1), and j|R(n)/n−d|=O(X/R(X)²)=o(1) uniformly in each block. For the last estimate one uses |R(n)−R(v)|≤n−v and elementary bounds for 1/n−1/v. Write a_n=R(n)−R(v)−(n−v)d. The comparison reads
```
a_n−b(n) ≤ a_m+o(1),     a_m−b(m) ≤ a_n+o(1).
```
This holds for each pair, with the same uniform error. Choose M=min a_n on the block. Then b(n)≥a_n−M−o(1)≥{−(n−v)d−M}−o(1), where braces are the fractional part and the integer contribution from R(n)−R(v) drops out. Thus every input shares the same offset, even if some deficits are large.

On an untruncated block, the phases step by d around the circle and cover one turn up to an omitted gap <2d. Uniformly in the offset, an arc of length c+o(1) contains at most (c+o(1))L marks: split at the seam if necessary, with at most a constant number of endpoint losses. The last incomplete block contains o(X) sites. Summing proves the distribution bound. Integrate the complementary lower bound 1−c on [0,1] and apply Fatou for the mean.

This is an n-scale capacity result. An n/2 additive saving is only of relative order 1/R(n), too small to settle either of the dossier's signed power means. No fixed-length asymptotic is claimed.
