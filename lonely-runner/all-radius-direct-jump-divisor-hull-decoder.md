# Exact all-radius direct-jump census for arbitrary integral runner banks

2026-12-29. Extends [Gauss's finite cap-aware local moment recovery](https://github.com/eliottcassidy2000/each-problem/commit/48a616b251cdf08b7de2cfaf3fb5ae4e98b1670e) and [initial Farey radius jet](https://github.com/eliottcassidy2000/each-problem/commit/af653f3a258a80ccdb04c1d7a5e854fad2790256). A direct jump refers to one-sided values of congestion C(t)=# {v∈S: ||vt||<r}, from 0 to k≥2 or vice versa. Radius 0<r<1/2 throughout.

## Exact arithmetic candidate counts

For two distinct speeds u,v put d=|u−v|, g=gcd(u,v). Same-side endpoint coincidences occur at t=j/d and r=||ut||. At any reduced rational r=a/b (0<r<1/2), there are exactly
    2g · 1[b divides d/g]
candidate coincidence positions from this named pair, since the image of t↦ut on that d-cycle has order d/g and every image has multiplicity g. The signs ±a/b are distinct. These are candidates, not necessarily direct live-boundary jumps: a third runner may cover the point, or there may be active endpoints on both sides.

At a direct 0↔k jump all k coincident endpoints must have the same sign branch and no runner strictly inside its danger interval (otherwise both sides have positive congestion). Thus the exact direct-jump count at denominator b satisfies
    Σ_{jumps} binom(k,2) ≤ 2 Σ_{u<v : b | (v−u)/gcd(u,v)} gcd(u,v).
In particular no direct jumps at irrational radii, or at rational denominator b>max_{u<v}(v−u)/gcd(u,v) (which is ≤V−1). For such radii the local first-moment decoder is exact when the mesh really separates distinct physical endpoints, with no extra cap or second moment needed. The average loss coefficient at a sufficiently separated mesh h obeys
    Loss/h = Σ_{jumps} (k−1)/(2k) ≤ (1/2) Σ_{u<v : b | (v−u)/gcd(u,v)} gcd(u,v),
using (k−1)/(2k)≤binom(k,2)/4. This is attained for S={1,4}, r=1/3: two genuine pair jumps.

Sum instead over all possible radii, finite because every collision has rational radius. The exact same-side candidate count for this named pair is
    d−g(1+1[2 | d/g]).
Indeed (d/g) possible image values, discard zero and the half-turn when it exists, and give multiplicity g to each remaining image; taking its distance to the nearest integer uniquely matches a radius and sign. Thus the total weighted loss coefficient over ALL radii is bounded by one quarter of the sum of these pair counts. This counts endpoint coincidences by actual residues, not simply number of speeds.

A useful exact zero test: if for every named pair u,v some speed in S is a positive multiple of v−u, then no direct jumps at any positive radius. A same-side collision has (v−u)t integral, so that speed is strictly inside danger. In particular *every consecutive AP bank {1,…,N} has zero direct-jump loss at every radius*, despite arbitrary global higher-order overlap. More generally at one rational radius only the pairs in the displayed divisor bank need this exclusion condition. No implication of a uniform mesh independent of V.

## Exact exposed-envelope decoder at all radii

Let P be the union of the distinct centers j/v mod 1, sorted cyclically. In each open gap I=(s,t) between consecutive centers the integer floor k_v=floor(vx) is fixed for every v. Define
    L_I(x)=min_v(vx−k_v),    R_I(x)=min_v(k_v+1−vx).
Both are lower envelopes of explicitly named lines. L is strictly increasing, R strictly decreasing; at the left endpoint L=0<R and at the right R=0<L in the appropriate one-sided limits. Hence they cross exactly once at a point x*, with peak h_I=L(x*)=R(x*). The clearance f(x)=min_v||vx|| is exactly min(L_I,R_I) on I.

For every radius 0<r<h_I the live part of I is the single closed interval [L_I^{-1}(r),R_I^{-1}(r)] (its endpoints have measure zero). Above h_I its live measure is zero; at equality the singleton peak also has zero measure. Summing over every distinct-center gap gives an exact piecewise affine all-radius profile with explicit rational breakpoints and slopes. This is an envelope algorithm with O(|P|·|S|²) elementary rational operations by direct line intersections/lower-hull evaluation; a sorted slope hull retaining all tied intermediate slope marks improves this, but no stronger complexity is needed for the theorem. |P|≤Σ_v v. The origin tangent and first merge follow by taking the initial segment at the actual centers, in agreement with Gauss's formula.

Moreover all genuine direct jumps over all radii are exactly the strict-side multiway ties of the lower hull: a tie of k lines in L before x* is the direct transition k→0 at radius L(x), since all R lines are strictly higher and every active positive slope crosses from below to above. Similarly a tie of k R lines after x* is 0→k. Conversely every direct jump has this form. The peak itself cannot be a direct jump (both a rising and falling danger branch are active, so there is no adjacent live interval). This is an exact exposure filter for the preceding divisor count, with k recorded even if some tied line is only active at the single vertex and never an open segment.

As a consequence the total number of direct jumps with multiplicity k−1 across all radii is at most 2(|S|−1)|P|: on either strict side inside a gap, the lower envelope has monotonically decreasing slopes, and each k-fold tie uses k−1 of the slope transitions. Intermediate tied lines that only touch at that location cannot touch another envelope vertex except if identical, which distinct speeds exclude. Hence Σ(k−1)/(2k) across all radii is at most (|S|−1)|P|/2. This is a second all-radius loss bound complementary to the arithmetic pair bound. Each is finite and exact as a counting/decoding mechanism, not a proof of a height-uniform positive live measure.

Example S={1,4,7}: at r=1/3, t=1/3 and2/3 give threefold one-sided jumps, while at r=1/6 t=1/6 and5/6 give pair jumps with the third runner safely away. The same-side arithmetic coincidence does not in general imply exposure: e.g. adding speed 3 removes the r=1/3 jumps by covering both centers. The exact hull test decides rather than assuming all coincidences contribute.

Next: use this exposure criterion, rather than unmarked moment sums, to control the number of near-critical simultaneous endpoints for special prime-gap cores and possible counterexample speed banks. No general Lonely Runner floor follows.
