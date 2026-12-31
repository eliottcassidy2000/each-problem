# S519: exact swap-aware wrap race and complete correction census

Actual [S519](https://github.com/eliottcassidy2000/math/commit/6127017719cc22a32c4086f1647ef7d09b28f434) corrects the no-swap approximation but leaves the exact race open as a next step. Read actual lrc_gap_race_analysis_s518.py. An elementary min/max affine compiler solves every local race, including simultaneous wraps.

Let a/b be a reduced reset time, include zero and deduplicate simultaneous wraps. Set r_i=(a v_i mod b)/b. Before the next wrap all runner phases are r_i+v_iδ. At clearance h>0 every runner is safe iff
    E_h=max_i ((h−r_i)/v_i,0) ≤ δ ≤ X_h=min_j (1−h−r_j)/v_j.
Any such δ lies strictly before the next wrap automatically. Therefore the race wins closed iff E_h≤X_h, opens positive corridor iff strict inequality. This uses ALL runners rather than only the resetter and initial nearest-CCW runner, and handles equalities and simultaneous resets without branch search. Integer replay at h=1/N compares each numerator b−N(a v_i mod b) or (N−1)b−N(a v_i mod b) against its speed; the common N b factor cancels.

Moreover the exact highest clearance on this reset interval is
    H_reset = min_(i,j) [v_j r_i+v_i(1−r_j)]/(v_i+v_j).
At least one r_i=0, so the pair including this resetter forces any positive h below every upper starting margin, ensuring X_h≥0. Pairwise inequalities are equivalent to E_h≤X_h; at the minimum an opposing pair meets and gives a maximizing time t=(floor(v_i a/b)+floor(v_j a/b)+1)/(v_i+v_j). The numerator of the clearance fraction simplifies to v_i(1+floor(v_j a/b))−v_j floor(v_i a/b), an integer, hence the source's wall-race has an exact all-pair rational compiler and no hidden swap transitions. The global maximum is the maximum of these finite reset optima (still not bounded uniformly below by 1/N here).

**Exact replay of the source windows.** All primitive positive distinct speed sets with source bounds (N,M)=(3,30),(4,20),(5,15),(6,12), including t=0. Count reset once even if multiple runners wrap. The table compares actual closed/open winners to the source's no-swap LL prediction on its nondegenerate nonzero resets.
|N|systems|unique resets|closed wins|positive wins|approx LL|approx LL but no closed win|approx LL but exact tie|
|---:|---:|---:|---:|---:|---:|---:|---:|
|3|277|8123|2869|2731|3146|519|34|
|4|997|27537|8209|7425|9141|2440|209|
|5|1325|34102|10028|8202|11146|4005|471|
|6|786|18714|5044|4616|5632|2026|100|

All 3385 systems have a closed winner; systems with positive winner are 276,996,1323,784 respectively. The approximate code has a separate zero-runway bug: it assigns race_ratio=0 when time_left_to_threshold=0, thus reporting LL despite no forward runway. Counts of those false positives are 141,985,2274,880 by row. Smallest example speeds (1,3), reset2/3 has zero runway. Even removing this bug, speeds (1,6) at reset1/6 give false positive with positive initial runway: the source resetter reaches h at δ=1/18, but slow runner needs δ≥1/6, while fast runner leaves its safe arc at δ=1/9. The exact race loses.

This gives the requested swap-aware finite compiler and shows why no-swap success counts cannot be an unrestricted certificate. It is not a proof that some winning reset exists for every primitive speed bank.
