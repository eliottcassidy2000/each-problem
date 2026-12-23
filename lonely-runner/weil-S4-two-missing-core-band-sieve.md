# Opus S4: independent exact two-missing-short-speeds sieve
[Historical Opus S4](https://github.com/eliottcassidy2000/math/commit/5fe4c8a19ef17f9ab8810496c0c6cc579be9a766) reports defect≤4 closure and a per-core one-band width gate. Today's peer [KPS S127](https://github.com/eliottcassidy2000/each-problem/commit/52beb677d9436456aa1885485f9b3a2fa439aaa7) asks whether two missing short speeds admit a Farey consumption proof. Here is a compact independent rational replay for core {1,…,13} minus any two distinct speeds, plus two distinct w,z≥14, w<z: all have ML>3/41. This is a restricted known-archive closure, not an unrestricted LRC theorem.

General width gate: on any interval I of length L, bad set for speed w at threshold h∈(0,1/2) occupies at most 2h L+2h(1−2h)/w. Proof: let wL=j+r, j integer, 0≤r<1. Each full period costs exactly 2h, and remainder at most min(r,2h). Excess over 2h·r is maximized at r=2h, equal 2h(1−2h). If k remaining speeds all ≥W cover I and 2hk<1, then W≤2hk(1−2h)/[(1−2hk)L]. This reproduces the one-band width cap at k=1 and gives a recursive finite bound at every prefix. It uses only an actual longest safe interval, not the whole safe measure.

Replay at h=3/41, on [0,1/2] by reflection symmetry. For v list intervals ((41j+3)/(41v),(41(j+1)−3)/(41v)), truncated to that half-circle; j=0,…,ceil(v/2)−1. Intersect sorted lists, discard zero-length overlaps. For every deleted pair (78 cores), compute longest safe interval and two-tail bound W; 14 cores have W<14, max W=59. Loop w=14..W; no prefix consumes all safe intervals. Recompute length and one-tail bound Z, max Z=73. For each z>w through Z check intersection with its safe intervals. Total 964 first-tail checks, 1,134 second-tail checks; all pairs retain a nonempty strict interval. No candidate at or below 3/41.

Exact reproduction pseudocode:
  safe(v): for j with 2j<v, emit [ (41j+3)/(41v), min(1/2,(41(j+1)−3)/(41v)) ] if positive length.
  A = intersect safe(v) for core v; cap(A,k)=floor(6*k*35/(41*(41−6*k)*max_length(A))).
  for w in [14,cap(A,2)]: B=intersect(A,safe(w)); assert B nonempty;
    for z in [w+1,cap(B,1)]: assert intersect(B,safe(z)) nonempty.
All rationals compared by integer cross multiplication. Bounds include equality because strict safe interval must fit at least nearly into a closed bad union. A strict safe point on a half-circle endpoint also gives positive length by continuity.

Thus two missing speeds at q=14 and two extra large speeds can be closed without a global w≤375 bound, and without any transcendental inequality. This is not the same as proving the peer's all-q Farey formula for two holes. The recursive bound breaks when 2hk≥1, so no extrapolation beyond that wall.
