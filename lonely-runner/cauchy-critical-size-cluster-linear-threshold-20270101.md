# Transfer 2217: critical-size cluster escape, explicit linear threshold

Actual [THM-527](https://github.com/eliottcassidy2000/math/blob/15e185cf2ce45ffd7c5bbeec4c670882cf75610a/01-canon/theorems/THM-527-lrc-fixed-small-part-cluster-closure.md) and [kind-pasteur S4 session](https://github.com/eliottcassidy2000/math/commit/15e185cf2ce45ffd7c5bbeec4c670882cf75610a) read. The slow-fast sweep is valid given a slow subarc where some common fast phase has positive slack; the maximal-gap pigeonhole guarantees this automatically for at most six cluster points at h=1/14. Its general fixed-shape phrasing must retain the positive-gap premise if there are >=7 cluster points. The following removes that premise at the exact critical cluster size seven, with explicit scale. More generally it holds at critical size m for target h=1/(2m).

**Theorem.** Let the fixed slow core P have a closed positive-width h-safe interval I of width W, h=1/(2m), m>=2. Let m distinct cluster offsets be 0=d0<...<d_(m-1)=D. Then for every integer base speed

    V >= max(4(m-1)/W, 2m(m-1)D)

there exists t∈I simultaneously h-safe for the whole cluster {V+d_i}. In particular m=7, h=1/14, suffices V>=max(24/W,84D). There is no additional assumption of positive slow density or generic offset positions in this critical-size case. The threshold grows with D and W^-1; it does not handle arbitrary coordinated growth or clusters of size >=8 at h=1/14.

Proof. At slow time t, sort the m points {d_i t} on the circle with 0 first (repetitions allowed). Let G be their largest cyclic gap and ε=G-1/m>=0. Since the sum of all gaps is one and each at most 1/m+ε, every j-th phase in the sorted order lies between j/m-(m-j)ε and j/m+jε. Thus for the named offset D,

    ε >= dist(Dt,(1/m) Z)/(m-1).

Indeed the distance to the grid is no greater than the particular j/m displacement, bounded by (m-1)ε for j=1,...,m-1; if the D point is zero the bound is trivial. This also explains exactly why a gap equal to 1/m is exceptional: the m phases must be a complete regular grid, forcing all d_i t∈(1/m) Z.

Choose t0 in the middle half of I, where dist(Dt0,(1/m)Z) is largest. On any interval of phase length D W/2 that maximum is at least min(DW/4,1/(2m)), since the distance-to-grid tent falls by at most one unit per unit displacement and has peaks at equally spaced grid midpoints. Hence ε(t0)>=min(DW/[4(m-1)],1/[2m(m-1)])>0.

Let theta0 be the midpoint of the largest gap between the danger centers {-d_i t0}. Then every ||theta0+d_i t0||>=h+ε/2. Hold theta0 fixed while moving the actual slow t by at most

    r=min(W/[8(m-1)], 1/[4m(m-1)D]).

This stays in I (t0 was in the middle half); every offset phase changes by at most D r<=ε/2. Thus the full cluster stays safe whenever Vt mod1 equals theta0. The interval [t0-r,t0+r] has length 2r>=1/V by the proposed threshold, so Vt sweeps an entire circle and provides precisely that phase. Equivalently t=(k+theta0)/V with the integer k nearest Vt0-theta0. This constructs the physical witness, with all slow points safe and the actual fast phase tied to t rather than independent. Equality is allowed in the threshold.

**Replay:** 1,280 exact rational constructions, m=2..9, for small cores drawn from {1,2,3}, distinct offset shapes of diameter up to m+39, at the threshold and its successor. Compute t0 by the endpoints of the middle half and a grid-tent peak if present; compute largest gap between negative offset phases, its midpoint theta0, and nearest integer k. Verify all physical distances using integer cross multiplication. No actual high-dimensional equidistribution assumption. These tests illustrate a general elementary proof.

Archive lenses: [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [adaptive dyadic budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51). Littlewood's [two-fast fixed-slope law](https://github.com/eliottcassidy2000/each-problem/commit/ae3050ce6a141a2b4c57db92f2679c224fdfdbed) likewise treats the actual moving high-frequency phases separately from a limiting count. This result is confined to critical-size clusters with a slow safe interval.
