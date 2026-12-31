# Exact disjoint-tooth detuning cuts the S36 first-stage wait

Take positive physical speeds w_i, thresholds h_i, a common arbitrary additive phase φ, and a child dwell D≥0. At candidate starting time x the i-th runner is unsafe at some point of [x,x+D] precisely when w_i x+φ mod 1 lies in the open arc (−h_i−w_iD,h_i), provided its length 2h_i+w_iD<1. These eroded teeth are literal, without a reference-speed inflation.

Suppose throughout the parent core window W, for distinct i,j we have
```
||(w_i−w_j)x|| > h_i+h_j+max(w_i,w_j)D.
```
Then the closures of different runners' forbidden start teeth are disjoint, uniformly in φ. Indeed simultaneous occupancy would put the difference in the closed arc [−h_i−h_j−w_iD,h_i+h_j+w_jD] modulo one. Consequently every joined forbidden component within W lies in a single tooth and has length at most M=max_i(D+2h_i/w_i). Every closed interval of eligible starting times of length M hits the allowed set. Thus parent length D+M suffices uniformly in common φ. It is sharp if W has room for this length: for any shorter parent length with a nonempty starting interval, rotate the phase to put that interval strictly inside a longest tooth. Lengths below D are impossible regardless.

For the first level of [the S36 erosion ladder](https://github.com/eliottcassidy2000/each-problem/commit/7c948d29025163070c343ad9bb62619c93564381), keep W=[7/20,3/8], w=(50,49,48), h=1/14, and the exact same child dwell D=3679/25200000. Pairwise separation is at least 1/4 over W (differences 1 or 2), whereas 2h+50D<1/4. Therefore the exact uniform parent width of this physical first stage is
```
2D+1/336 = 41179/12600000 ≈ 0.00326817460.
```
The fixed-global-phase erosion had width 52279/12600000≈0.00414912698. This improvement works with unchanged later stages and, in particular, with the actual unshifted physical speeds. Sharpness concerns the phase-uniform first stage at that fixed dwell, not the unshifted starting position, unrestricted protocol, or general LRC.

Even without the separation condition, there is an exact finite projection for a parent interval [a,a+L]. For each integer winding tuple k form the inequalities k_i+h_i−w_i x≤φ≤k_i+1−h_i−w_i(x+D), with x∈[a,a+L−D], φ∈[0,1]. Intersecting all lower/upper comparisons first gives an interval [s,t] of possible x before clipping φ. Since both envelopes are decreasing, the projected interval for φ is [max_i(k_i+h_i−w_i t), min_i(k_i+1−h_i−w_i(s+D))], clipped to [0,1]. The projection has no gaps within this winding tuple because the feasible set is convex. The finite union over winding tuples covers [0,1] exactly when the parent interval works uniformly in phase. This computes the actual detuning region even when the simple disjoint-tooth criterion fails.