# A parity lift reads one literal defect magnitude

This strengthens the [ordinary two-translate packing](https://github.com/eliottcassidy2000/each-problem/blob/5bedda8aa079841aa6d426c4eb223ea91852a356/erdos-142/literal-defect-packing-by-translated-extremizers.md) in a different regime. It pays the **dyadic loss** instead of the full base cardinality, but needs only the two signs of one preassigned magnitude.

Write r(n)=r₃(n) and Δ(n)=2r(n)−r(2n)≥0. For any odd t>0 and 3-AP-free A⊂[0,n) let B_t contain the endpoints of pairs in A with difference t. On A consider the hypergraph of distinct triples admitting a designation (a,b,c) with a−2b+c=±t. Its vertex cover number satisfies

    τ_t ≥ |A|−|B_t|−r(2n+t)/2.

Indeed delete B_t and a vertex cover, leaving D. Now use **2D and 2D+t**, not D and D+t. The copies are disjoint by parity. If 2a+ε₁t, 2b+ε₂t, 2c+ε₃t form a nonconstant progression then ε₁=ε₃: the lifted endpoints must have equal parity. If all three bits agree, D contains a progression. Otherwise the projected defect is (ε₂−ε₁)t. The projected endpoints cannot coincide, since their bits agree and the lifted endpoints are distinct. A coincident center and endpoint would leave a pair of difference t, already deleted. Thus the lifted union is AP-free and 2|D|≤r(2n+t). This is why the previous ±2t defect and the differences t/2,2t are no longer needed.

Write R=r(n) and let A be an actual extremizer. Using r(2n+t)≤r(2n)+t gives

    ν_{±t} ≥ [Δ(n)/2−t/2−|B_t|]/3.

Here a maximal disjoint matching gives a cover by its vertices. Assign a sign to every matched edge: at least half share the same sign. Hence one of +t or −t alone supports at least [Δ(n)−t−2|B_t|]/12 disjoint physical triples, with negative lower bounds understood as vacuous. We do not prescribe the sign, any geometric lane or the order of the three sites.

## The measurable dyadic expense cannot vanish at almost every rate

The primary [Kelley–Meka bound](https://arxiv.org/abs/2302.05537v6) gives a fixed 0<α<1 and c>0 with r(n)/n≤exp(−c(log n)^α) for sufficiently large n. [Behrend's lower bound, e.g. Elkin](https://arxiv.org/abs/0801.4310), gives f_j=log(2^j/r(2^j))=O(√j). Put b_j=f_(j+1)−f_j. Partitioning into halves gives b_j≥0; inclusion of the first half gives b_j≤log 2. Exactly,

    Δ(2^j)/(2r(2^j))=1−e^(−b_j)≥b_j/2.

For every sufficiently large J and every fixed 0<γ<2α, the sum of b_j over J^γ≤j≤J is ≥c' J^α: subtract f_ceil(J^γ)=O(J^(γ/2)) from f_(J+1)≥c''J^α. Consequently there are Ω(J^α) distinct j in this range satisfying Δ(2^j)≥c₁ r(2^j)J^(α−1). To see it directly, shells with b_j<c₂ J^(α−1) can supply at most c₂ J^α, and each remaining b_j≤log 2. In particular infinitely many dyadic n have Δ(n)≫r(n)(log n)^(α−1): alternatively telescope the hypothetical eventual reverse bound b_j≤c₃j^(α−1) with c₃ chosen too small.

On each infinite favorable shell take H=floor(√n). Summed over t≤H, |B_t|≤2R r(H), since each left endpoint sees a translated progression-free subset of [1,H]. The average is exponentially small relative to Δ(n) by Kelley–Meka, also when restricted to odd t; t≤H is itself o(Δ(n)) by Behrend. Thus for every extremizer and all but o(H) odd shifts in that range, one sign of the **already fixed magnitude t** has Ω(r(n)(log n)^(α−1)) disjoint literal witnesses. The same applies uniformly to the Ω(J^α) shells above, replacing (log n)^(α−1) by J^(α−1), because j≥J^γ suppresses the errors faster than every power of J.

Finite check: 2,442 exact boards and admissible odd shifts, using all progression-free subsets of [0,n), n≤10 and 2n+t≤23. Removing pair endpoints and maximizing the remaining ±t-independent subset always respected twice its size ≤r(2n+t). The asymptotic positivity is a deduction from the growth bound, not from these small cases.

This is progression-specific but cannot read either sign of a square or cube residual in [dossier issue 5](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5). It converts a proved cumulative expense between adjacent dyadic scales to a named literal matching; it does not show where that expense concentrates across powers of a common N.
