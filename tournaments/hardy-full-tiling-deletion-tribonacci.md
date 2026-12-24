# Full tiling: a marked deletion Tribonacci law

Source: [KPS S11](https://github.com/eliottcassidy2000/math/commit/0d9376b78be7b9581444509d0615551f3757a67f). Use the *actual* full-tile adjacency i→j iff j=i+1 or i>j+1 (not the converse of a transitive tournament).

## Theorem
For every retained subset R of [n], with consecutive occupied runs of lengths r_1,...,r_k, the Hamilton path count of the induced card is exactly ∏ H_{r_i}, where H_0=H_1=H_2=1 and H_n=H_{n-1}+H_{n-2}+H_{n-3}. Between distinct runs all arcs point from the higher run to the lower; any Hamilton path must visit each run exactly once, in decreasing run order. Within a run maximal increasing subpaths form intervals, and every transition between intervals goes backward by at least two. Thus their intervals are in decreasing order (not necessarily the first vertex maximum), with no consecutive singleton intervals. Conversely every composition of the run length with no consecutive 1 parts gives exactly one path. The regular language is a sequence of tokens (a≥2) or (1,a≥2), followed by an optional singleton. Its generating function is (1+z)/(1−z²(1+z)/(1−z))=(1−z²)/(1−z−z²−z³), giving the claimed recurrence.

Let D_n(y)=∑_{R⊆[n]} y^{n−|R|} H(T[R]). Splitting at deleted vertices, including empty blocks, gives the entire bivariate deck:

∑_{n≥0} D_n(y) z^n = H(z)/(1−yzH(z)) = (1−z²)/(1−(1+y)z−z²+(y−1)z³).

In particular the mean at independent deletion probability q is (1−q)^n D_n(q/(1−q)) (q<1). The all-card receiver has a three-step recurrence with coefficients (1+y),1,(1−y), even though individual cards depend on the ordered physical gaps. At y=1, D_n=2D_{n−1}+D_{n−2}. No arbitrary tournament deck follows.

## Exact replay
For n=0..11, enumerate all 4095 retained masks in total. Direct endpoint DP uses F[{v},v]=1 and F[S∪{w},w]+=F[S,v] if v→w, w∉S. Compare sum of terminal F to product of run values. All 4095 agree. At n=11 the coefficient vector is 355, 1147, 1995, 2413, 2230, 1638, 980, 474, 183, 55, 11, 1.

Connections: [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354) (empty blocks retain actual source gaps), [path-tournament omitted runs](https://github.com/eliottcassidy2000/math/commit/bfb122eba3130f104f19834e78d57640254bed68) (related peer factorization), [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9) (coefficient receiver after summation), [independent-index argument](https://github.com/eliottcassidy2000/math/commit/1b6e83aa214363095b5f19547b9ea34ed625eac0) (ordered cut marks). Next: retain the odd-cycle lengths instead of only the path count.
