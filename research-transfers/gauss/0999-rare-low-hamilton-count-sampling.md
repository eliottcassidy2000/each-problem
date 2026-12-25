# Transfer 999: exact rare low-count sampling law for 1,3,5,9

Source kind-pasteur S17c https://github.com/eliottcassidy2000/math/commit/7977e82ad6bb32e580ca647894ef9692d8a20af1 (sample counts stated in commit title, diff is metadata only). Sampling millions of boards does not establish absolute coverage. Here are exact low-value probabilities valid at every order where the displayed count is possible.

First, a strong tournament of s>=3 vertices has at least s−2 directed triangles. Self-contained proof: start with a directed triangle, a strong induced set S. If an outside vertex has both in- and out-neighbors in S, strongness gives an arc from one of its out-neighbors to one of its in-neighbors (otherwise the out-neighbor set could not reach the other), creating a new triangle and enlarging the strong set by one. If every outside vertex is uniform toward S, strongness of the full board forces both groups A→S→B and at least one arc b→a with a∈A,b∈B (otherwise B cannot reach S). Add a,b; each old vertex supplies a distinct new triangle, and the enlarged set is strong. Repeat. Each added vertex costs at least one new triangle in this accounting. Thus H>=1+2(s−2)=2s−3 by OCF. For H<=9 the only possible strong sizes are 3..6.

Exact finite replay of every labelled strong board at these sizes gives counts for H<=9:
s=3: H3=2; s=4: H5=24; s=5: H9=240; s=6: none.
Replay enumerate all masks per size, forward and backward reachability from vertex0 for the strong filter, then the usual subset endpoint Hamilton DP; output only H<=9. This is a finite certificate after the all-order size bound.

Every tournament has uniquely ordered strong components, with H their product. Hence, writing N_h(n) for the number of labeled n-tournaments with H=h,
N_1=n!,
N_3=n! (n−2)/3 (n>=3),
N_5=n! (n−3) (n>=4),
N_9=n![2(n−4)+binom(n−4,2)/9] (n>=5).
Proof: order the singleton blocks and one strong core (or two size3 cores for H9), with n! times product of core labeled counts/core factorial for each block order. One core size s has n−s+1 possible positions; two triangles have n−4 total blocks and binom(n−4,2) placements. This gives the formulas, treating impossible sizes as zero. For independent uniform samples the exact probability to see count h at least once in L samples is 1−(1−N_h(n)/2^D)^L, so a constant-success budget is Θ(2^D/N_h(n)) for fixed h and growing n. The formulas show how astronomically rare actual attainable values become even without a forbidden-value issue. They do not assert the unobserved sample values are impossible.

Archive connections: Vieta factorization emphasizes multiplying actual component counts; the sequence harvest points to explicit integer formulas rather than inference from sampled ranges; the LRC shrink shows the benefit of first proving a finite kernel. Compare the adaptive radius observer: one appropriate exact read is often stronger than a large unmarked sample.

- https://github.com/eliottcassidy2000/math/commit/f0120fce010a40dc7767703c4319cecf94ad0ec8 — opus-2026-03-16-S90cw: Vieta ES — INERT primes have 3x MORE solutions than split (20.2 vs 7.3), formal group = factorization bridge
- https://github.com/eliottcassidy2000/math/commit/f2fd43400cbb2619ecdfca8966311cb8593142ef — opus-2026-04-04-S13: session close — sequence harvest, Tribonacci, A038375, new sequences
- https://github.com/eliottcassidy2000/math/commit/73d9bfc63ffd9d5514d5f3542fae4d0c4b876994 — klein-2026-07-11-S261: session log (unified formula + shrink)
