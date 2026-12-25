# Transfer 366 / Boxeph S95: sharp phase-blind concentration threshold

Source: [S95](https://github.com/eliottcassidy2000/math/commit/06cce060864f468fec40c9ea211a94cb38ea573f), HYP-7402. This is a finite inverse certificate for the marked maximizer residue board, not a proof that a global covering family must satisfy it.

Let v>=2, q=13v+1, and R consist of 13 distinct integers in [v,12v+1] containing v and 12v+1. Let n_j count residues modulo v and T(l)=sum_{r in R} exp(2pi i lr/v). Define P=(1/v)sum_l |T(l)|^2.

**Theorem.** P>125 iff R contains either every v,2v,...,12v or every v+1,2v+1,...,12v+1. In this case P=145 and the other point has the opposite endpoint offset. The threshold 125 is sharp. If the orientation is prescribed, P alone cannot decide which of the two cases holds, but the single marked average of T does: n_0=(1/v)sum_l T(l). Reflection r->q-r exchanges n_0 and n_1 without changing any |T(l)|. Thus the archive's pointwise-large magnitude is NOT equivalent to oriented concentration at zero.

Proof: Parseval gives P=sum n_j^2. Offsets 0,1 have 12 available locations each; every other offset has only 11. Since the two endpoints are pinned, n_0,n_1>=1. If the largest occupancy is <=11, convexity bounds P<=11^2+2^2=125, attained by taking 11 of the zero-offset sites (including v) and 2 of the offset-one sites (including 12v+1). If the largest occupancy is 12, it has offset 0 or 1, exhausts its 12 sites, and the pinned opposite endpoint gives the thirteenth point and P=145. These are all possibilities. For v=2 the same proof holds. For v=1 the board has no separate offset information and is excluded.

More generally for k+1 points in [v,kv+1] with both endpoints, k>=3, the sharp non-rigid bound is (k-1)^2+4 and the rigid value k^2+1 (gap 2k-4). For k=3 the sharp values are 8,10. This is the precise phase-blind inverse threshold for the entire class. A magnitude lower bound alone cannot select the named orientation.

Atlas mechanism: named versus phase-blind observers; the reflection ambiguity is like the two unsupported Fourier rungs in the recent scored-tournament discussion, where a scalar read does not carry a named witness. The mixing-profile peer's overlap second moment likewise needs a separate planted-structure witness.

No claim that the global LRC(14) minimizers have P>125: this is exactly the remaining inverse inequality, now separated by an integer gap.