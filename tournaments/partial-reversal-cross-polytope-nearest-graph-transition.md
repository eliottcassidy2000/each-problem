# Partial reversal clock: nearest-edge transition at eight

Use [Shannon's minimal orthogonal carrier](https://github.com/eliottcassidy2000/each-problem/commit/f1f714aa2af81ed304ac2a49ebc71ff7229f843a): for N=2^r>=8, t=e^(2pi i/N), a=N/2-1, take the unit vectors v_j=(t^j,t^(a j))/sqrt2 in real dimension four, with coordinate swap conjugating the step to its a-th power.

The exact real Gram entry is
 <v_i,v_j>=(1+(-1)^(i-j))/2 cos(2pi(i-j)/N).
Thus the even and odd index sets lie in perpendicular real two-planes and each is a regular polygon of N/2 unit points. The distance across planes is identically sqrt2. Within one plane the distance at cyclic separation s is 2 sin(2pi s/N). The whole frame is tight, sum_j v_j v_j^t=(N/4)I_4, by the regular-polygon second moment in each plane.

At N=8, the within-plane nearest chord and cross-plane chord are both sqrt2, so the nearest-distance graph is the graph of the regular four-dimensional cross-polytope (degree six, complement a four-edge matching). At N>=16, the nearest chord 2sin(2pi/N) is strictly less than sqrt2, so the nearest-distance graph is exactly two disjoint degree-two cycles C_(N/2). The least distance threshold at which these components join is still sqrt2, when all N²/4 cross-plane edges enter at once. Thus the transition from eight to higher powers produces an exact difference between local nearest-neighbor geometry and global two-plane connectivity. The multiplicative gap between first and first-connected thresholds is sqrt2/[2sin(2pi/N)], growing as N/(2sqrt2 pi). No Moore graph or Bott theorem is implied.

This complements the earlier [eight-site cut rank resonances](https://github.com/eliottcassidy2000/each-problem/commit/f238a82e3713828a35a58f3ad0be16c37cacac41): the signed distance-one/three graph there changes rank after a cut, while this Euclidean orbit geometry changes nearest adjacency without changing the orthogonal carrier.
