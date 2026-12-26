# Rank25 C=3: exact residual classification for a single universal +4 row at nine names

Heraclitus, 2026-12-26. Extends [seven-row universal corner](https://github.com/eliottcassidy2000/each-problem/commit/2128f2a466b533dbb40fd387e19aec2447567f14) and [positive degree-price](https://github.com/eliottcassidy2000/each-problem/commit/4c36523376041bd8bd16df0c62635350f150ec2f). Same restricted nine-name rank25 six-cut chart, maximum -10 degree ≤2, one row with +4 against every other name. No global Erdős 151 claim.

Remove that universal vertex. The 8-name residual near graph A (−10) is a disjoint union of paths and cycles; let C be its +4 pairs. Every induced two-edge path in A forces a positive edge between its endpoints: align both exterior cuts to share five with the central cut; if the two edits share neither removed nor inserted item, their intersection is four, while sharing either makes them near. Since endpoints of an induced path are not near, their pair is +4. Thus C contains the graph C_min of distinct nonadjacent pairs at near-distance two. Other positive edges are optional. No independence of geometric pair labels is assumed for the exclusion: we enumerate a *superset* of realizable arrangements.

Let H=9I−A+C and r=1^T H^(-1)1. The uniform off-name +4 upper bound certifies strict localization in the original nine-name matrix when residual r<1 through the preceding universal-row Schur formula, with nonnegative weights. For r≥1 other physical or dual tests may still succeed. For any residual 8×8 matrix including intermediate real weights 0≤c≤1 on positive edges, strict diagonal dominance holds. The prior minimum/maximum argument gives y=H^(-1)1≥0 (c_i≤7, d_i+c_i≤7). Increasing one positive off-diagonal entry symmetrically has derivative dr/dt=−2y_i y_j≤0. Therefore if a partial optional-edge bank already has r<1, every extension is also strict. This permits exact branch pruning.

**Result:** after canonical numbering of each near component, exactly 12 near-component inventories survive the minimal forced-positive test; across them only 2,049 residual named optional edge masks have r≥1 (9 equality, 2,040 strict excess). These are not asserted to be geometrically realizable or mutually nonisomorphic. All other degree≤2 residual configurations with this universal row are excluded by the inherited strict physical closure. The precise remaining weak charts are now finite.

Counts in each column are equality/excess by number of OPTIONAL positive pairs; P₁ is an isolated vertex. Components with no row have no survivor.

|Near components|counts by optional-edge count starting at 0|maximum optional|
|---|---|---:|
|P1 P1 P1 P2 C3|0/1|0|
|P1 P1 P3 C3|0/1|0|
|P1 P1 C3 C3|0/1, 0/22, 0/231, 0/130|3|
|P1 P2 P2 C3|0/1, 0/23|1|
|P1 C3 P4|0/1|0|
|P1 C3 C4|0/1, 0/19|1|
|P2 P2 P2 P2|1/0|0|
|P2 P2 C4|1/0|0|
|P2 P3 C3|0/1, 0/21|1|
|P2 C3 C3|0/1, 0/21, 0/210, 6/1324, 0/30|4|
|C3 P5|0/1|0|
|C4 C4|1/0|0|

## Exact replay without inversion tolerance

Use determinant lemma: det(H+J)−2det(H)=det(H)(r−1). H and H+J are positive definite, so unpivoted fraction-free elimination has positive nonzero leading pivots. Enumerate unordered multisets of components P_l (1≤l≤8) and C_l (3≤l≤8) of total size 8, in increasing size order with path before cycle. Number vertices consecutively inside each component. Form H_min, then enumerate increasing optional-edge lists, pruning whenever det(H+J)−2det H<0. Include the current list itself when nonnegative, even if no further extension survives. Exact integer Bareiss determinant: initialize previous pivot 1; at stage k replace a_ij, i,j>k, by (a_ij a_kk−a_ik a_kj)/previous pivot; set previous pivot to a_kk. Final entry is determinant. 12,190 determinant-pair comparisons give the table above. This is reproducible by the following language-neutral pseudocode:

    visit(H, next, chosen):
        D = det(H+J)-2*det(H)
        if D<0: return
        counts[len(chosen)][D>0] += 1
        for idx from next to len(optional)-1:
            i,j = optional[idx]
            H[i,j]=H[j,i]=1
            visit(H,idx+1,chosen+[idx])
            H[i,j]=H[j,i]=0

The nine equality masks deserve a separate named-cut weak support audit. The worst two-triangle residual types account for nearly all masks; the remaining task is geometric realizability and/or a different feasible dual, not another raw unconstrained signed-matrix recount.
