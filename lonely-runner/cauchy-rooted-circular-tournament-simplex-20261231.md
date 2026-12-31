# Rooted circular tournament charts are open simplices, with exact clearance spectrum

Actual archive [oracle S22](https://github.com/eliottcassidy2000/math/commit/fd78c1730f0c2eb65b4f43d97ec98f05a71bb60e) introduces the two-neighbor stationary bracket and circular tournament. Here characterize exactly what that tournament and circular order can and cannot remember. Use the convention i→j for positive clockwise separation <1/2; reversing the archive's arrow convention changes no geometric statement. Work with distinct non-antipodal positions, root at zero.

Fix physical circular order 0,1,...,n−1. The first r nonroot positions lie on the right open semicircle (0,1/2); all others on the left (1/2,1). Fold the latter by subtracting 1/2. Each shore's folded order is the original linear order; comparison between a right point x and a folded left point y determines the cross arc, since the clockwise separation from right to left is 1/2+y−x. Thus the full rooted tournament and physical circular order determine exactly one interleaving of the two shores' folded lists, with no missing comparisons.

Conversely every such interleaving is realized by any strictly increasing folded coordinates
0<z₁<...<z_(n−1)<1/2
and adding 1/2 to the left positions. Within shores every arc is fixed by order, across shores by the interleaving. The full chart is an open simplex. For each r there are binom(n−1,r) distinct named tournaments compatible with the fixed physical order; otherwise a change in interleaving changes at least one cross arc. Across r there are precisely 2^(n−1) charts (the root arcs determine r). This is a combinatorial description of the actual circle realizations, without claiming arbitrary locally transitive tournaments have a prescribed phase order.

## Exact stationary clearance

If both shores exist, let a be the rank of the first right symbol, b the rank of the last left symbol, in the folded interleaving. The stationary bracket is R=z_a, L=1/2−z_b. Its clearance is min(R,L). If a<b, both gaps cannot be ≥1/4 since z_a<z_b, but by compressing both near 1/4 they approach it. If b<a, set all left symbols very close to 0 and all right symbols very close to 1/2: both bracket gaps approach 1/2. If a shore is empty, put the other near the antipode and the same supremum 1/2 holds. These suprema are never attained in a generic open chart.

Exactly n charts have supremum 1/2 (for each r, all left symbols precede all right symbols in the folded order); the other 2^(n−1)−n have supremum 1/4. In *every* chart the infimum is zero: if the right shore exists, push its first folded coordinate arbitrarily close to zero while respecting the order; otherwise push the last left folded coordinate close to 1/2. All intermediate clearance values between zero and the relevant supremum occur by connectedness and continuity. Thus for any n≥5, the full named tournament plus physical circular order admits both success and failure at the threshold 1/n. It cannot distinguish LRC even for static configurations. This is a precise no-go statement for discarding gap lengths, not a claim about a fixed integer speed orbit. The same chart can contain exact tightness as well.

## Exact conditional volume (independent uniform folded coordinates)

Let k=n−1. The ordered statistics of k independent uniform coordinates in (0,1/2) are uniform on the open simplex. At θ<1/4 let small count i=#z<θ, large count j=#z>1/2−θ. For both shores the bracket condition is precisely i≤a−1 and j≤k−b. Thus the conditional good volume is
Σ_(0≤i≤a−1,0≤j≤k−b,i+j≤k) k!/[i!j!(k−i−j)!]·(2θ)^(i+j)·(1−4θ)^(k−i−j).
If a shore is absent remove its corresponding constraint; this formula is exact in the abstract simplex measure, not the time spent by any deterministic runner orbit. It provides an actual marked-distance statistic that distinguishes folded words without relying on unmarked tournament entropy.

Replay: for each n=2..10, enumerated all binary interleavings and assigned z_j=j/(2n); direct short-arc orientations produced 2^(n−1) distinct named tournaments with supremum classes n and 2^(n−1)−n. The midpoint formulas above are structural, not inferred from the census.

Archive lenses: [radius versus all pair distances](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611), [two-ended ballot clocks](https://github.com/eliottcassidy2000/math/commit/e303faf91e8170b088ac8f66f585106c0f4a830d), [clopen endpoint language](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352). Compare Littlewood's residue-preserving lifts and their different physical margins: the mark of a fixed circular tournament is weaker even than a finite rational phase bank. Neither a continuum chart volume nor an orbit count proves that a particular speed line enters its good region.
