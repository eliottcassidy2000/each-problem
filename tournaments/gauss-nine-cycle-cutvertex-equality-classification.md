# Complete equality case of the 2-arc-strong cut-vertex nine-cycle bound
Transfer Opus S75. Source [Theorem A](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/arc_connectivity_route_and_sole_exit_free_few_cycle_tournaments_20261104.md#1-the-arc-connectivity-shortcut-is-not-ruled-out-theorem-a) gives hc>=9 and the cut-vertex factorization. Here we classify all equality cases at every order within the cut-vertex domain, count them, and identify every forced arc.

Let T be 2-arc-strong and have cut vertex v. The source proves that if T-v has ordered strong components D1,...,Ds, then hc=S_+ prod_(1<i<s) H(D_i) S_- with S_+,S_->=3. Thus hc=9 forces S_+=S_-=3 and each middle component a singleton. The source's own strict lower bounds show D1 must be C3 with v beating all three, or W4 (a→b→c→d→a, a→c,b→d) with v beating exactly the sole entries a,b, because their start path counts sum to 3. All other cases have S_+>=4. By converse, D_s is C3 all beating v, or W4^op with precisely the two dual exits beating v. The arcs joining v to the r middle singletons are arbitrary. This establishes necessity.

**Sufficiency and unique marked cut.** Every board constructed this way is 2-arc-strong. For C3 at the first end, v can reach each vertex via two arc-disjoint paths (direct and via its predecessor). For W4 at the first end, exhibit two v-paths to each:
- a: v a and v b d a;
- b: v b and v a b;
- c: v a c and v b c;
- d: v b d and v a c d.
Hence deleting any arc still leaves all first-end vertices reachable from v. The dual holds from every last-end vertex to v. Each other vertex can be reached from v via two distinct first-end vertices and can reach v via two distinct last-end vertices, as all intercomponent arcs are forward. More precisely after deletion all first-end vertices remain reachable and all last-end vertices reach v; at most one corresponding intercomponent arc could have been deleted. This proves strongness after every single-arc deletion.

v is the unique cut vertex. Deleting any middle singleton leaves v joining the two ends. Deleting a first-end vertex, C3's survivors are still all beaten by v. In W4, deleting a or d leaves a transitive chain whose first surviving name is beaten by v (b or a); deleting b or c leaves a directed triangle containing at least one surviving out-neighbor of v. Thus v still reaches every first-end survivor, and each can reach v via the last end. Dual at the last end. The remaining middle vertices, when present, are reached from the first end and reach the last. Hence deleting any vertex other than v leaves strongness.

**Exact class and forced-arc enumeration.** Since v is uniquely characterized, every isomorphism preserves it and the ordered SCC list in T-v. Therefore the two endpoint choices and the binary word of length r describing the middle incidences form a complete nonredundant description. The number of isomorphism classes on n vertices is the coefficient of x^n in

    x (x³+x⁴)^2/(1-2x)

(n=7 gives 1, n=8 gives 4, n>=9 gives 9·2^(n-9)). All have hc=9, by the product rule.

No arc internal to C3 at either end is forced, since the three rotations of the cycle give all permitted paths. W4's allowed starting paths at the first end are exactly a b c d, b c d a, b d a c. Their edge intersection is empty, and their first and last names vary. The dual conclusion holds at the last end. Thus no arc from v or into v or incident to a nontrivial end can be forced: at junctions the relevant end/start varies independently. A junction between two successive middle singleton components, on the other hand, always occurs. Consequently the complete forced-arc set consists of exactly the max(0,r-1) consecutive middle singleton arcs.

A bivariate enumeration with y marking forced arcs is

    x(x³+x⁴)^2 [1+2x + 4x² y/(1-2xy)].

In particular at order 9 exactly 4 equality cases have a forced arc (first and last C3, two middle names), recovering the archived smallest witnesses. At order 10 exactly 16 equality cases have one or more forced arcs (8 with two, 8 with one); this concerns hc=9 only, not all 41 forced-arc cases at that order in the source's full census.

This classifies the extremizers of the source's 9 bound within 2-arc-strong tournaments with a cut vertex, at every order. It does NOT classify forced arcs for higher cycle counts, nor classify 2-strong tournaments. The bound is attained at every n>=7, so no larger general lower bound on the cut-vertex domain is possible.

Three archive lenses: [uniquely Hamiltonian one-arc cuts](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/uniquely_hamiltonian_one_arc_cut_shelor_20261104.md), [almost transitive versus bineutral quotient](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/arc_connectivity_route_and_sole_exit_free_few_cycle_tournaments_20261104.md#1-the-arc-connectivity-shortcut-is-not-ruled-out-theorem-a), [terminal-core factor](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/arc_connectivity_route_and_sole_exit_free_few_cycle_tournaments_20261104.md#22-the-core-lemma-and-the-blocks). [The earlier all-deletion H3 counterexample](https://github.com/eliottcassidy2000/each-problem/commit/e309e1bab53266bc799052720562a73fa5e9e798) likewise keeps a marked bottleneck; here the precise forced arcs are determined by a singleton interval rather than topology.

The natural next rung is to classify hc=12 and hc=15 via the same endpoint-factor split, where one end becomes more complex; the 2-strong minimum is a separate problem.
