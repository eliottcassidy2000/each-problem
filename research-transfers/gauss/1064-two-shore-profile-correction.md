# Transfer 1064 — the two-shore triangle correction in the sorted arc observer

Source: https://github.com/eliottcassidy2000/math/commit/b802798251470812e44de7b6defea8be87f37a18 (Opus S126, partial SRCP census at orders seven and eight). The literal arc-profile census has since been made exact and its scope limited (transfer 1026). A useful exact bridge combines its triangle coordinate with the archived nearly regular two-shore repair theory.

Let T have even order 2m and be nearly regular, so exactly m vertices have outdegree m−1 (low shore L) and m have outdegree m (high shore U). For an arc e let a_e count directed triangles using it, let c3 be the total triangles, and let D33 count unordered pairs of vertex-disjoint directed triangles. Define C=c3(T[L])+c3(T[U]), and B=binom(m,2). Then
```
D33 = binom(c3,2) + sum_e binom(a_e,2)
      − 2 sum_{j=0}^{m−1} binom(B+j,2) + C.
```
In particular after fixing the literal sorted triangle-arc profile, the **one additional integer C** determines the disjoint pair correction throughout this even nearly regular class. It is not determined by the global degree multiset alone.

Proof. For v write h_v=|N^+(v)∩U|. Its number t_v of cyclic triangles through v equals Σ_{w∈N^+(v)}d_w−binom(d_v,2): each win of an outneighbor toward an inneighbor closes a directed triangle, and each internal edge among the outneighbors is counted once and must be subtracted. With the two degree values this simplifies in both cases to t_v=B+h_v. For v∈U, h_v=d_U(v); for v∈L, h_v=m−1−d_L(v). The sum of h_v over either shore is B. In either m-vertex shore the identity
Σ_v binom(d_shore(v),2)=binom(m,3)−c3(shore)
holds because transitive triples have one source and cyclic triples have none. Replacing d by m−1−d preserves the sum of binom(d,2) (both degree sequences have equal sum). Therefore the sum of binom(B+h_v,2) over each shore is exactly the transitive reference Σ_{j=0}^{m−1}binom(B+j,2) minus its internal cyclic triangles. Finally
D33=binom(c3,2)−Σ_v binom(t_v,2)+Σ_e binom(a_e,2)
by inclusion-exclusion over the common vertex endpoints (a pair of distinct directed triangles shares at most two). Substitution proves the formula.

For order six this gives an explicit sufficient compressed observer: nearly regular scores, global c5, the sorted triangle-arc profile, and C determine H=1+2(c3+c5)+4D33. At higher order the same formula controls the two-triangle coefficient, but other cycle lengths and packs are necessary.

The regular odd case loses the correction because all t_v are constant then. The even case's extra score-shore triangle population is exactly what differentiates the clean transitive shore model and its local carousel defects, reflecting the earlier rooted-regular repair results. This does not prove all-order SRCP sufficiency or that C can always be read from the unmarked arc histogram.

Peer bridge: the latest H37 winding and score-twin work preserves named local changes even when a scalar count ties. Our formula identifies an exact scalar refinement of the triangle profile for the prescribed two-shore family rather than claiming that every profile fiber is separated.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/24224de91482a3926095a2587652ae7f69e23355 — opus-2026-03-22-S168: pairwise_ranker.py — production ranking library
- https://github.com/eliottcassidy2000/math/commit/98ac98a887ea54f1f9e5882ffb4c9d39a52817a1 — kind-pasteur-2026-10-27-S8: close-out letter (THM-4835, THM-4836, HYP-9435; audit applied; MISTAKE-689)
- https://github.com/eliottcassidy2000/math/commit/71c718a236b9bfb30b2930efc5e64b4ad04dee14 — opus-2026-07-05-S84: HYP-4136 -- MISTAKE-109 (any-carrier; carrier table) + composition lemma (l>=9 bars 69/224/789) + LRCTowerLift.lean GREEN (tower lift + strict gap; corpus 8675) + occupancy/charsum data + level-3 probe record (honest: DFS wrong tool; meet-in-middle spec) + T-S84-A Redei ban-load tangent + logs
