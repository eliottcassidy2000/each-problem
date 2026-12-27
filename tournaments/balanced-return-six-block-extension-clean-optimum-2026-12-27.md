# Balanced next-return coefficient: exact permanent formula and the optimal six-block defect-free chart

Suppose a marked root has transitive outshore O of size r and arbitrary inshore I of the same size r, with crossing adjacency A_(uv)=1 if O site u beats I site v. Use the ordinary root-slot coefficients a_k counting legal words on exterior vertices and k indistinguishable root slots, and ignore the common factor from other strong components. Assume M=per A>0. Then a_(r+1)=r! M, since every excursion uses one matched O,I pair and all labels are spent.

Let M_uv=per A deleting row u and column v, z=#zeros of A, w_u=r-u+1 (1-based transitive O order), d_v=indegree of v inside I. **The exact formula** is
a_r/a_(r+1)=2+z/r + (1/(rM)) Σ_uv w_u M_uv(1+d_v).
No Ferrers nesting or transitivity of I is needed.

## Literal five-sector enumeration

With r-1 excursions exactly one inshore label is in excess of the one-per-excursion minimum.
1. Prefix with nonempty O-run then I (before first root): deleting first root of a top word gives precisely this sector, all O sites are used as endpoints. Inverse inserts the root.
2. Suffix with O-run then I (after last root): delete last root of a top word, likewise bijective. Together these contribute 2 a_(r+1).
3. Prefix consists of the single I label v. Match all other I labels using r-1 O endpoints; unique free O site u can join any run whose endpoint is later in the O order, or the plain suffix. There are w_u choices; each partial matching and ordering of r-1 excursions contributes. Importantly the partial matching need not extend to a perfect matching.
4. Exceptional excursion has a consecutive pair of I labels v' -> v. Delete its final label v; the remaining r-1 matched labels include every possible incoming v'. There are d_v choices for the predecessor; the unique free O site again has w_u choices. Disjoint from sector 3. Both these sectors together yield (r-1)! Σ_uv w_u M_uv(1+d_v).
5. Exceptional excursion has separated I's, pattern O→v'→O→v. All O sites are matched; merging two adjacent ordered excursions requires reverse cross arc v'→the latter O endpoint. On each perfect matching, absent crossings biject with such ordered pairs and there are z of them. The merged piece plus all other excursions can be ordered in (r-1)! ways. Contribution (r-1)! z M.

These sectors are disjoint and exhaust the words. The integer formula was independently replayed by direct root-slot subset DP on 253 sampled saturated boards through r=4.

## Lower envelope, exact small-r optimization

The perfect matching deletion contribution to M_uv is A_uv M_uv. Thus
Σ_uv w_u M_uv(1+d_v)/M >= E_matching Σ_u w_u(1+d_(matched I_v)).
For each matching, each pair of I vertices contributes the weight of its head, at least the smaller of their two matched weights. The minimum is Σ_(j=1)^r j(r-j+1)=r(r+1)(r+2)/6, realized by orienting every I arc toward the smaller weight. Therefore
a_r/a_(r+1) >= 2+z/r+(r+1)(r+2)/6.
A diagonal crossing with transitive inshore indegrees assigned in reverse weight order gives exactly r+1+(r+1)(r+2)/6. Thus the leading minimum is r²/6+O(r). In particular balanced r=2 cannot have a_2=3a_3. Its exact minimum is 17/4, attained by fully complete crossings.

For fixed A define B_v=Σ_u w_u M_uv. The exact minimizing inshore is transitive with edges directed toward smaller B_v (ties arbitrary), since each I edge contributes precisely its head weight. Thus one can scan A alone, not all I tournaments. Exact exhaustive small-r scan:
| r | saturated crossing matrices | minimum ratio | minimizing crossing |
|---:|---:|---:|---|
|1|1|3|complete (unique)|
|2|7|4.25|complete (unique)|
|3|247|6|complete (unique)|
|4|37823|8.25|complete (unique)|

## Defect-free extension charts are exactly disjoint complete blocks

Call a crossing graph extension-clean if every (r-1)-matching extends to a perfect matching. Relabel columns along one fixed perfect matching so A has diagonal ones; identify row and column labels with one set. An off-diagonal directed path u_0→u_1→...→u_j in A gives a near-perfect matching: replace the j+1 diagonal matches on its distinct vertices by the j path edges, thereby omitting row u_j and column u_0. Extension-cleanliness forces the reverse edge u_j→u_0. In particular every arc has its reverse, and paths in the resulting symmetric graph force each connected component to be complete. Conversely disjoint complete bipartite components with matched square sizes have this extension property. Thus, up to column alignment, A is block-diagonal with square all-one blocks. This is a genuine characterization of the defect-free carrier, not a classification of arbitrary global minimizers.

Also adding an edge that creates no new perfect matching cannot decrease the optimized coefficient ratio (for any fixed I). For each existing perfect matching, insert that edge u→v and delete the two old edges using row u and column v. This creates a new near-perfect matching containing the added edge, with the two omitted labels uniquely recovering the original matching when the insertion edge is deleted. Thus S increases by at least M, while z decreases by one and M stays fixed. The ratio does not decrease. In particular one may choose a minimizing crossing matrix with all its edges contained in perfect matchings.

## Exact minimization across all extension-clean charts: size six preferred

Let component sizes s_1,...,s_t sum to r. Each minor in a block has ratio M_uv/M=1/s_i, and all offblock minors vanish. Each I vertex in block i receives the mean weight of its O block. Sort blocks by descending mean weights; choose I arcs toward lower assigned weight. For any prescribed block order, the weighted sum is minimized by assigning O sites to consecutive blocks in descending weight order: the coefficient of each assigned O weight is the mean rank of the I block, strictly increasing across blocks, so ordinary rearrangement applies. This contiguous assignment also satisfies the assumed descending mean order. Internal I arcs contribute the same regardless of orientation because weights within an I block are equal.

Replacing the individual decreasing weights by their common block mean increases Σ_(j=1)^r j(r-j+1) by Σ_i s_i(s_i²−1)/12, the variance sum of consecutive ranks. Also z=r²−Σ_i s_i². Thus the exact minimized ratio for these block sizes is
ρ = 2+r−Σ s_i²/r +(r+1)(r+2)/6+Σ s_i(s_i²−1)/(12r)
  = r+(r+1)(r+2)/6−13/12 + [Σ s_i(s_i−6)²]/(12r).
This identifies **six** as the preferred bulk block size, not one or an arbitrarily large complete crossing. For r divisible by six all size-six components attain the exact optimum in this class. For large r in residues 0,1,2,3,4,5 mod6, the minimal penalty Σ s(s−6)² is respectively 0,7,14,15,10,5: choose sixes plus respectively no changes, one seven, two sevens, three fives, two fives, one five. To verify minimality, parts outside {5,6,7} cost at least 16, whereas the stated penalties are <=15. The remaining choices are signed one steps mod6 costing 5 for a five and 7 for a seven; their shortest modular costs are exactly the displayed list. Each choice is attainable for r>=15. Thus the optimum extension-clean asymptotic is r²/6+(3/2)r−3/4+O(1/r). This establishes a specific sharp finite class, not a global second-order minimum.

## Archive connections

[Carousel highest coefficients](https://github.com/eliottcassidy2000/math/commit/9702e2861533e6620121f4914b1b8dc9ffa7260e), [checkerboard Ferrers matching](https://github.com/eliottcassidy2000/math/commit/79e1640e0a1cbc24024cef9c584c3aaf9472ec73), [named endpoint invoice](https://github.com/eliottcassidy2000/math/commit/419482467ae85b462f36420b889762a30593578b), and [S299 root-slot source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session299_three_and_two_holes_20261113/README.md). The [independent balanced identity](https://github.com/eliottcassidy2000/each-problem/commit/bff63919a5c459008ea609cef289b02a73e83e7c) isolates the same weighted minor law. The added contribution is the defect-free characterization, edge-removal monotonicity, and exact size-six partition optimization. Whether arbitrary saturated crossing graphs can beat that second-order coefficient remains open.
