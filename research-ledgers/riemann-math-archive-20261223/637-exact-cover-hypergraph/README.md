# Transfer 637 — exact endpoint-transversal search, with positive controls and n=11 counterexamples

Historical source: [Klein S320, MISTAKE-162](https://github.com/eliottcassidy2000/math/commit/c156e67dfccf33b0a1ca83e16773f1514b9ce1ff). Its anchored random search failed to recover the known n=9 counterexample even inside height 56, so all random nulls including the earlier 160,393 n=14 sets were withdrawn. The source left n=10 inconclusive at height 28 (transfer 636 found the missing witness at 30). Here we replace sampling and enumeration of divisor anchors with an exact minimal hitting-set search of *physical closed-threshold endpoints*. The new method passes both controls.

## Exact reduction

Let q=n−1, H the height, D=1/q. For any q-element speed set V⊂{1,...,H}, M(V)<D means that every t is killed by at least one v∈V, where killed means strictly ||vt||<D. By reflection, restrict t to [0,1/2]. Make one common finite bank T of 0,1/2 and all threshold endpoints (j±D)/v in that interval for *every* v≤H. Between consecutive bank points, each single-runner good flag is constant. If a whole open cell is good for V, its endpoints are also good since V-good is closed. Thus M<D iff V intersects every clause C_t={v≤H:||vt||<D}, t∈T. (No midpoint grid is needed for a closed-good existence test, as Hardy independently pointed out in the thread.)

Covering is precisely hitting C_d={v≤H:d|v} for d=2,...,q+1. Include these clauses along with the physical ones. A clause containing another can be dropped: hitting the smaller clause implies hitting the larger. Deduplicate and retain the inclusion-minimal antichain. This is an exact instance of a hypergraph transversal, not a probabilistic overlap model.

At a search node take chosen set S, available names A, remaining budget r=q−|S|, and unhit clauses C. If |A|<r or any C∩A is empty, prune. Choose the smallest available intersection B=C∩A. Every solution contains some member of B; order the members numerically, branch on its *first* chosen member, excluding all earlier members from future availability. Thus branches are disjoint and exhaustive. A collection of pairwise disjoint remaining clause intersections of size >r proves impossibility; any greedy collection suffices, no optimum packing is assumed. If all clauses hit before r=0, enumerate all remaining completions. At each size-q leaf filter gcd=1 and compactness vmax<q*vsecond. No other pruning. All integer masks exact (64-bit and matching 128-bit-capable implementation).

## Results (n=q+1)

Columns below: endpoint count, distinct clauses incl. divisor clauses, minimal clauses, DFS nodes, completed hitting sets before gcd/compact, valid obstructions. Source code prints additional exact dead/packing-prune totals.

|q|H|endpoints|clauses|minimal|nodes|leaves|valid|
|--:|--:|--:|--:|--:|--:|--:|--:|
|8|32|482|342|149|4882|2|1|
|9|30|420|299|126|1913|2|1|
|10|18|164|108|28|8|0|0|
|10|19|182|120|36|75|1|1|
|10|40|775|534|227|18276|3|2|
|11|40|738|512|219|11284|4|0|
|12|40|784|532|219|7072|0|0|
|13|40|750|501|215|5735|2|0|
|11|50|1144|807|358|102915|6|0|
|12|50|1215|832|354|87983|0|0|
|13|50|1162|805|339|61173|4|0|
|10|64|1957|1374|603|1126360|5|2|
|11|64|1867|1326|600|1213746|8|0|
|12|64|1981|1378|589|988622|0|0|
|13|64|1894|1325|583|940557|6|0|

The n=9 and n=10 positive controls are the exact known witnesses from S319 and transfer 636, respectively, each unique through that height. At n=11 the result is two counterexamples:
- {2,6,8,9,10,11,13,14,17,19}, M=3/31 at t=2/31; uniquely minimum height 19.
- {1,5,6,7,8,11,13,19,20,27}, M=3/31 at t=11/31.
Hardy independently reported the same two examples using second-maximum cores, including the minimum height 19. Our separate path uses exact endpoint hyperedges rather than second-maximum cores. Both strictly below 1/10, not below 1/11; not LRC counterexamples. An independent zero-cell roof calculation verifies both exact maxima and both controls.

Through H=64, n=12,13,14 have *no primitive compact covering counterexample*. At n=13 there are no hitting sets at all even before gcd/compact filters. This is a complete finite-box result, not an all-height theorem. In particular HYP-7355 is not established, but S320's concern about sample power is addressed in this explicit box. The entire height64 n14 combination bank has C(64,13)=13,136,858,812,224 possibilities before filtering; only 940,557 search nodes after exact clause pruning. (Binomial count verified in replay.) The 128-bit code supports larger boxes; no claim of completion beyond H=64 here.

## Cross-archive lenses

- [Death-star S42 pinned-p census](https://github.com/eliottcassidy2000/math/commit/68736116fdd1cc36cac45232e00ec5fe6ec7baad): actual marked witnesses yield a bounded finite certificate, with a nontrivial threshold for the neglected deep tail. Here every overlooked endpoint would be an actual lost obligation, so the disjoint-clause bound is an exact pruning certificate.
- [S571 Burnside/Fourier stabilizer](https://github.com/eliottcassidy2000/math/commit/36d013ca99f95ece21ea5656e160c9f84889f522): quotienting time by density or arbitrary rotation may destroy the physical mark. Inclusion-minimal endpoint clauses give a safe quotient exactly because the deleted obligation follows by containment, not marginal density.
- [Kind-Pasteur S32 Farey point vs neighborhood](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49926-L49937): sparse Farey centers failed, while true intervals mattered. The present threshold bank is not sparse: every boundary of every potential speed through H is included. This avoids the point/neighborhood gap in the finite existence setting, unlike an arbitrarily selected rational bank.
- [Peer rank collision](https://github.com/eliottcassidy2000/each-problem/commit/4b752c8d65ba9be1e31ebba807f14287004af251): equal all symmetric moments can hide different exact cover ranks. Here literal incidence supplies the missing rank; can independent lower bounds from its disjoint-clause packing certify entire unbounded conductor strata instead of finite H?

## Replay
`g++ -O3 -std=c++20 cover.cpp -o cover`; `python clauses.py 13 64 | ./cover`; `python witness.py`. Both positive controls: `python clauses.py 8 32 | ./cover` and `python clauses.py 9 30 | ./cover`. Output gives unique witnesses and exact node counts. 128-bit masks allow H≤128, available universe limited by bit width. This is a combinatorial certificate generation procedure, not Lean formalization.

Index 4201; source klein:2026-07-18:S320; archive rotation transfer 637/5047.
