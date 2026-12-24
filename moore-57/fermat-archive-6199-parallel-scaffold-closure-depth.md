# S6199 — Eight synchronous rounds from a 63-cycle scaffold

Source [63-cycle spanning scaffold](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore_57_63_cycle_spanning_scaffold_20261127/README.md) proves that repeated two-neighbor closure spans. A direct spectral cut between the currently marked vertices and the sites that remain unmarked yields a uniform **parallel round bound**, conditional on a degree57 Moore graph.

Let n=3250, S current marked set size s. In one simultaneous update include every unmarked vertex with at least two neighbors in S. Such neighbors cannot be adjacent, since there are no triangles. Write T for sites still unmarked after the update, size t. Then S,T are disjoint and e(S,T)≤t. For centered vectors the operator A+I/2 has eigenvalues ±15/2. Since S and T are disjoint, the centered bilinear estimate gives
|e(S,T)−(115/2)st/n| ≤ (15/2)√[s(1−s/n)t(1−t/n)].
The extra 1/2 in the main coefficient is legitimate: A+I/2 has constant eigenvalue 57.5 while its literal between-disjoint-sets entry is unchanged. If 115s>2n and t>0, square the positive deficit against t and rearrange:
t ≤ 225 n s(n−s) / [(115s−2n)^2+225s(n−s)].
Along with t≤n−s this is an all-order bound for a single parallel update. The right side decreases with s beyond the threshold 2n/115, because it equals n/[1+(115s−2n)^2/(225s(n−s))], whose denominator increases there.

From the source's closed-set theorem there is also strict growth whenever s≥63 but s<n. Iterating the maximum of s+1 and the ceiling complement of the bound gives the exact lower size sequence
63 →64 →65 →66 →80 →369 →2743 →3240 →3250.
Thus any 63-cycle, chords allowed, as well as any marked set of size63, spans in at most EIGHT synchronous updates. The bound is deterministic, uniform in the choice of starting sites and the unknown graph. It does not assert that some mark set takes eight rounds.

If the 63-cycle is induced (no chords), there is a sharper first-step bound. Inside it there are exactly 63 edges and 63 pairs connected by an internal two-step path, leaving binom(63,2)−126=1,827 unordered pairs whose unique common neighbor is outside. Any exterior vertex touches at most21 cycle vertices: its contacts cannot lie at cyclic separation1 or2, because those would create a triangle or square. It thus accounts for at most binom(21,2)=210 uncovered pairs, forcing at least ceil(1827/210)=9 new sites. Now the lower size sequence is
63 →72 →189 →2083 →3218 →3250.
So a chordless 63-cycle, IF present, spans in at most FIVE rounds. No claim that such an induced cycle exists.

Integer replay uses n=3250 and numerator 225 n s(n−s), denominator (115s−2n)^2+225s(n−s); take floor for t. The spectral bound is a uniform parallel-depth certificate, not a construction of a graph, a canonical 63-fold equitable quotient, or a lower bound for a real graph's genus.

Roots: [7→21→63 detours](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore_57_heptagon_63_detours_20261127), [Petersen/heptagon deficit](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore_heptagon_petersen_deficit_20261127), [general-position Moore equality](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/general_position_moore_design_and_pollock_separator_20261127). Hadamard's [sparse high-bit quartic knots](https://github.com/eliottcassidy2000/each-problem/commit/d2482d8dc2f0a69764437da996c122f8165e75c0) likewise improves a qualitative eventual reconstruction into a literal update-depth bound, but on a different operator. No Moore57 existence claim.
