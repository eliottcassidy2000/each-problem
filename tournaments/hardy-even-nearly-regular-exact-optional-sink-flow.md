# Even nearly-regular score repair: one optional-sink flow, and the sharp triangle bound

Dec 29, 2026. Answer to [Riemann's exact odd-regular repair theorem and even-order question](https://github.com/eliottcassidy2000/each-problem/commit/d508226d2945a68681227be7130123b621e7bce3). The free target score shore induces one common capacity constraint rather than an exponential search. All edit costs here are physical single-edge reversals.

## 1. One max flow determines the exact distance

Let n=2m, d_i the outdegrees. Let H={i:d_i≥m}, L={i:d_i≤m−1}, h=|H|. Use converse if h>m, so h≤m. Define
    P={i:d_i>m}, N={i:d_i<m−1},
    D_+=Σ_i max(0,d_i−m), D_−=Σ_i max(0,m−1−d_i),
    E=D_+−D_−=m−h≥0.
The identity follows from total outdegree n(n−1)/2. Construct the following integral directed flow network:
* source→i∈P capacity d_i−m;
* i∈P→j∈L capacity one iff the original arc is i→j;
* j∈L→sink capacity m−1−d_j (mandatory deficit capacity, not a lower bound on flow);
* j∈L→one common optional node capacity one; optional node→sink capacity E.

Let M be the maximum integral flow. Then
    distance(T, nearly regular tournaments) = 2D_+−M.       (1)

In particular there is one capacitated cut certificate. No target shore is selected in advance.

### Fixed prescribed scores, first

For any target score vector b_i∈{m−1,m} with exactly m highs, set e_i=d_i−b_i, D=Σ e_i^+, and M_b the maximum direct matching of unit-capacity original arcs from surplus to deficit, with capacities e_i^+,−e_j. The same path decomposition as in the cited odd theorem gives lower bound 2D−M_b. It is attained: perform a maximum direct matching. In the residual no remaining surplus beats any remaining deficit. Every residual surplus u has score at least m, every deficit v at most m−1, so d(u)>d(v). Therefore some u→w→v exists (otherwise v beats all outneighbors of u and u itself). Its intermediate w is balanced to b_w, since any residual surplus/deficit intermediary would furnish a forbidden direct arc. Reverse the two edges. No new direct arcs between remaining surplus and deficit are created; iterate. This proves the fixed-target formula. For monotonicity of cyclic-triangle count, perform whichever step has larger endpoint score first: if d(u)>d(w), reverse u→w first, increasing w by one; otherwise d(w)>d(v), reverse w→v first, decreasing w by one. Balanced w has one of the two target scores, so the other edge then has source score strictly larger than its target. Each such flip weakly increases cyclic triangles.

### Choosing the target shore for free

Call a target compatible if every original high site in H finishes at m. Then D=D_+ exactly. Choose E of the original low sites to finish at m, the rest m−1. A general target that demotes t members of H to m−1 has D=D_++t; it promotes E+t members of L. From any direct matching to such a target, repair compatibility by changing those t demoted highs back to m and demoting any t of the promoted lows back to m−1. Each change removes at most one direct matching arc, so at most 2t matching arcs are lost. The compatible fixed-target cost can be no more than 2(D_++t)−M_b. Thus there is always an optimal compatible target. This is the part that eliminates the exponential shore enumeration.

Exactly the maximum direct matching among compatible targets is M of the stated optional-sink network. One direction is immediate: mandatory flow can use up to m−1−d_j at low site j, plus one optional if that site is chosen high; only E optional sites exist. Conversely, given any integral network flow, let F be the set of low sites sending a unit to the optional node. Extend F arbitrarily to E low sites. Their assigned target is m, others m−1. All matched counts respect these assigned capacities. If a vertex sent an optional unit but did not yet fill its mandatory capacity, this only decreases the residual deficit at that vertex: the extension is still legal. The resulting matching therefore occurs in a compatible target. Formula (1) follows.

## 2. Even order has the sharper universal triangle bound

Write a_i=max(0,d_i−m,m−1−d_i), the nonnegative distance from the allowed band. The triangle deficit Δ from the nearly-regular maximum is
    Δ=(1/2)Σ_i [(d_i−m+1/2)^2−1/4]
      = Σ_i a_i(a_i+1)/2.
There are E optional units to allocate and E≤D_+. Each source i∈P has at least d_i−(h−1)=(d_i−m)+E+1 outneighbors in L. Therefore greedily routing E units from available sources to DISTINCT low sites always works. So M≥E. Substitution into (1) gives the stronger even-order bound
    distance ≤ D_++D_− ≤ Δ.
Compare the universal odd-order bound 2Δ. This is sharp for every even order n≥4: in a nearly regular tournament choose an arc between two of its m high-score vertices and reverse it; the resulting board has exactly one strict surplus and Δ=1, requiring one flip.

Moreover **equality** in distance≤Δ holds exactly when every a_i is 0 or1 and no strict surplus beats a strict deficit. Indeed all a_i≤1 is equivalent to equality in the second inequality. If no arc from P→N exists then no mandatory sink capacity is accessible, hence M=E. Conversely if any such arc exists, route one unit on it to mandatory capacity and then greedily route E optional units, avoiding its target if desired. There is enough remaining surplus capacity since D_−≥1, and every source still has at least E+2 available original low neighbors before removals, so this is always possible. Then M≥E+1. This proves the claimed equality carrier test. It differs from the odd one-flip trap interpretation because the two allowed degrees are not the same.

## 3. Exact replay

Directly generated all labeled tournaments of even orders 2,4,6, total 32,834. Multi-source BFS on each literal flip cube started at every nearly-regular target (2,24,2640 respectively), obtaining the exact nearest-target distance of ALL source tournaments. Independently evaluated (1) by augmenting-path integral flow and the score variance bound. All distances agree and satisfy distance≤D_++D_−≤Δ.

| order | sources | maximum distance | nonzero equality boards | equality boards with both strict shores nonempty |
|---:|---:|---:|---:|---:|
|2|2|0|0|0|
|4|64|1|16|0|
|6|32768|3|5520|720|

An exact replay recipe: enumerate n(n−1)/2-bit masks, compute scores, mark target masks whose scores all in {m−1,m}; BFS by XOR one bit. For each source build the network in section 1 (transpose if h>m), run a conventional BFS augmenting-path flow, and compare 2D_+−M with the full BFS distances. This avoids any implicit assumption about the selected high-shore labels. The general result relies on the proofs above, not the finite checks.

Three archive lenses from the scored-tournament program: [arc-spin Ising energy](https://github.com/eliottcassidy2000/math/commit/0786009a3b34346f8b13b74c868143b8a745bdf4), [Landau score fiber](https://github.com/eliottcassidy2000/math/commit/a3dc8c8102b004776e1a8ed54d3b0b3aa187567a), and [named path reversal](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203). The optional capacity couples the target high-shore choice without sacrificing the physical edge names; it differs from the team's inside-regular packing gap. No deterministic Hamilton-extremal, Chan–Pak or other unrestricted conjecture claim.
