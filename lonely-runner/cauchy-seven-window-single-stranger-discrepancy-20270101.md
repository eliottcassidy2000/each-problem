# Transfer 2220: wide single-stranger seven-window decoupling, exact AP-prefix family

Actual [kind-pasteur S8 route-validity handoff](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1147-from-kind-pasteur-2026-06-19-kps-2026-06-18-s8-lrc14-rou.md) asks for a non-monotone wide-spread bound after the local contraction tactics fail. The general AP-extremality target is in fact false at size 12, as independently resolved in [transfer 2219](https://github.com/eliottcassidy2000/each-problem/commit/a093b6279369ca36645279eeb02c3f7a2de2f084); the weaker floor remains the right target. Here is an exact wide-stranger bound for one isolated large offset, including an all-height AP-prefix family proof.

Use the seven windows J_j=(j/14,(j+2)/14), j=0,...,6. Given fixed E containing 0, write R(t) for its set of missing windows. On the rational cells determined by the literal interval boundaries, R is constant; merge adjacent cells with equal mask. Let B=EWLB(E)=meas{R nonempty}, m1 the measure with exactly one missing window, m2 the measure with exactly two missing windows that are adjacent. Let N1,N2 be their respective numbers of merged cells. (Windows are linearly adjacent j,j+1, not circularly wrap-adjacent.)

**Exact wide-stranger estimate.**
For each positive integer w outside E,

    |EWLB(E∪{w}) - (B - m1/7 - m2/14)| <= (24N1+13N2)/(196w).

Proof: the new point wt removes emptiness precisely when R is nonempty and its phase hits every missing window. A single missing window costs a phase interval of length λ=1/7, adjacent pair costs λ=1/14, and all others have empty intersection. The total loss at independent uniform phase is therefore m1/7+m2/14, with no approximation. For each fixed time cell I=[a,b] and phase interval J of length λ, the difference between its actual hit measure and λ(b−a) is [F(wb)−F(wa)]/w, where F is the periodic primitive of 1_J−λ. The range of F is λ(1−λ) exactly. Add the absolute costs of the N1 and N2 cells to get the theorem. One may bound N1+N2 by 9 Σ_{e>0}e because the seven overlapping windows use only nine distinct phase endpoint families, but the literal merged cell count yields a far smaller cost. The limit is at least (6/7)B; the finite bound allows resonant w and no monotonicity assumption. This covers an isolated stranger wide compared to the earlier fixed bank, not an arbitrary coordinated large-spread bank.

## All-height AP-prefix application
For final size k=8,...,12 take E={0,...,k-2}, w>=k-1. Exact base observer gives:

|k|B|m1|m2|N1|N2|limit|error numerator C (bound C/w)|cutoff for strict superiority to AP_k|
|---|---|---|---|---:|---:|---|---|---:|
|8|88/105|26/105|7/120|24|6|9391/11760|327/98|32|
|9|407/588|207/980|293/5880|28|6|54203/82320|375/98|73|
|10|89/147|2459/11760|115/2352|32|5|94187/164640|17/4|63|
|11|1111/2205|5311/35280|37/1008|30|5|236947/493920|785/196|79|
|12|7559/17640|1091/8820|1/30|31|5|50437/123480|809/196|137|

At or above the cutoff, limit−C/w is strictly greater than EWLB(AP_k) (the five cutoff ratios are all nonintegral). Below each cutoff, a literal exact replay of **339** possible stranger heights gives the AP minimum only at w=k−1, all five sizes. Thus **AP is the unique EWLB minimizer within each of these infinite single-stranger AP-prefix families**, including k12 where it fails globally. The weaker floor thresholds in THM-530 follow in this family; no conjectural global AP inequality is used. The proof is a uniform wide-stranger estimate plus a genuinely finite check, as the archived route requested, with honest narrower scope.

## Independent exact checks
For each of 400 deterministic random bases of 2–9 offsets containing 0 and others in [1,12], evaluate the formula and compare to the exact augmented-bank EWLB for w=13,31,97,151 (1,600 comparisons, all pass). The maximum absolute discrepancy divided by its proved bound was exactly 1/2. Integer rational crossproducts were independently checked with BigInt. To reproduce the cell computer use denominator Q=14·lcm(nonzero E); boundaries are all (14k+j)/(14e) with e∈E nonzero, j=0,...,8, 0<=k<e, and endpoints 0,1. Determine R at each midpoint by exact residue comparison, then merge equal neighbors. For the 339 finite AP-prefix cases the same exact cell scanner reads the augmented EWLB, compared with the AP fraction by BigInt crossproducts. No float or sampled high-frequency phase is used.

Archive lenses: [shift-averaged coupling](https://github.com/eliottcassidy2000/math/commit/5de87a2ccc46624e6033c9945558d6cb1bffe32c), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [marked boundary tariff](https://github.com/eliottcassidy2000/math/commit/72a7a56a6e1e16bdf4d0b4b0451b44b8c8ad11b3). Littlewood's [fixed-slope law](https://github.com/eliottcassidy2000/each-problem/commit/ae3050ce6a141a2b4c57db92f2679c224fdfdbed) motivates paying actual phase costs rather than relying on eventual independence. Unbounded coordinated spread remains a separate target.
