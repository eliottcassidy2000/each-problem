# Hadwiger–Nelson ordered reading §21: exact global phase feasibility in a marked Dyads window

Owner-supplied paper SHA256 94b692e32940f7e57da8c3af112f0c4b61b4dee55017efe703f54351376d7c75 verified against local 248-page PDF; pinned [source](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/paper.pdf). Read every page 113–118 inclusive, section 21 and boundary of 22. Previous ordered §20 [receipt](https://github.com/eliottcassidy2000/each-problem/commit/079c6aaba4d00e55b90c4dd81df7f6ae82dbf059). Not a SAT/kernel replay.

## Source ledger
- 21.1: a Ray gives two local triples, opposite pivot adds 6 to gap modulo 12; orientation changes sign. Phase comparison and endpoint permits are explicitly coupled.
- 21.2 (Def. 21.1): simultaneous choices for physical nodes and active edges, one Voice preferred coordinate system, all marks at specified angles (once/twice), same Link for entire edge; reversible ordering, Stage relation of actual pair phases, split/joined Choir semantics.
- 21.3 (Lemma 21.2): crown pressing via carrying Sheet; T/S marked pipe test via two-gap sumset, simultaneous inverse deletion; diagonal zero clean test; Stage arcs on (slot,left letters) advance at end, cyclic performance and Column lemma.
- 21.4 (Lemma 21.3): choose all node Voices first; enumerate compatible spending fans and lexicographic stabilizer representative; choose actual spine edge view, orbit representative for side 0 but full stabilizer side 1; build Stage and Links; preservation through pressing.
- 21.5 (Lemma 21.4): tidy retains actual diagonal and layer witnesses; receive retains each mark and all 12 gap codes in one designated row; play writes actual active-pivot pair to designated Voice; fork partitions Link possibilities and transfers each edge by its actual designated Link. The same designations persist; a union of unrelated witnesses would not justify this.

## 1. Exact all-length gap support
Use floor slots x=u+f modulo 6, f in [0,1), code d=2u if f=0 and 2u+1 otherwise. This is the floor-origin equivalent of the source's ceiling-slot/end convention; do not mix the two. For independent successive gaps with specified codes d_1,...,d_k, put h=#odd codes. If h=0, the sum code is exactly Σd_i mod12. Otherwise it takes precisely

    { Σd_i + j mod12 : −(h−1)≤j≤h−1 }.

Indeed the sum of the h independent positive fractional parts has full range (0,h): each value can be split equally. Its code before reduction covers integers 1,...,2h−1 relative to twice the sum of floor slots. Hence exactly min(12,2h−1) distinct codes; first complete local ambiguity at h=7. This extends the source's two-gap sumset but assumes independent gaps rather than shared angles or a predetermined complete winding.

## 2. Global fixed-pivot phase constraint theorem
Fix a finite bank of named marked angle occurrences, their root-relative codes d_i, and any allowed Dyads gap mask for each ordered pair (intersect with the reverse masks). Write x_i=u_i+f_i as above. d_i fixes u_i and whether f_i=0 or 0<f_i<1. The code of x_j−x_i is exactly
- 2(u_j−u_i)−1 if f_j<f_i,
- 2(u_j−u_i) if f_j=f_i,
- 2(u_j−u_i)+1 if f_j>f_i,
modulo 12. These three codes are distinct. Each mask therefore reduces to a subset of {<,=,>} for the pair of fractions.

For any bank of nonempty such comparison subsets, build a directed weak-inequality graph: add i→j (f_i≤f_j) if '>' is forbidden; add j→i if '<' is forbidden; record a disequality mark ij if '=' is forbidden. Empty masks fail outright. Add a zero-anchor vertex, enforce equality for all prescribed endpoint fractions and strict positivity for the others (weak arrows from the anchor and disequality). Then the bank has an actual simultaneous fractional assignment iff **no disequality has both endpoints in one strongly connected component**.

Necessity: weak inequalities along mutual paths force equality. Sufficiency: collapse SCCs. Each component must have a single chosen fraction. The condensation is acyclic; choose a topological ordering and put distinct nonzero rank fractions k/(c+1) on all nonanchor components, with anchor value 0, where c is the number of nonanchor components. Every component is reachable from the anchor, so it is first. Weak inequalities, strict inequalities and disequalities all hold. All allowed comparisons are exactly the intersection of these elementary requirements for each of the seven nonempty subsets. The witness has denominator at most c+1; all checks and construction are linear in the comparison graph size. If a forbidden equality lies in an SCC, two directed paths between its endpoints plus the disequality give a finite obstruction certificate.

If no mask is the unoriented disequality {<,>}, all strict edges are oriented. In that special case the minimum number of distinct positive fraction levels is the largest strict-edge count on a condensation path from the zero anchor (with anchor-to-open edges strict); assign each component its longest-path strict count. Lower bound from strict increases along any path. Upper bound by the weak/strict constraints satisfied by these levels. In general minimizing levels includes graph coloring: for an arbitrary graph impose {<,>} on edges and allow all comparisons elsewhere. Exactly the chromatic number is the minimum number of positive fraction levels, although feasibility is easy. Thus compressed feasibility must not be confused with minimal physical phase palette.

Four open marks illustrate a genuine higher-order obstruction: impose f1<f2<f3<f4<f1, leaving diagonal pairs unrestricted. Every three-mark subbank passes, but the whole bank fails. This is distinct from mere independently repeated applications of the two-gap sumset.

## Replay
All 7^6=117,649 nonempty comparison-mask banks on four open marks, exact SCC test versus literal enumeration of all 75 ordered weak partitions. Exactly 71,254 feasible, all predictions agree. Also 13 repeated odd-gap additions h=0,...,12 checked modulo12 against the closed interval formula. This tests the isolated fixed-mark compiler, not the entirety of band.rs or the existence of all angles on an edge. Unknown root codes, movable marks, actual pipe identity, Sheet coverage, serial performance and whole-Choir shared designation still need their own outer constraints. It can only be used as a necessary restriction on candidate physical mark records unless these inputs are authenticated.

Archive lenses: [irreducible SCC order decomposition](https://github.com/eliottcassidy2000/math/commit/3a700f3de3e77b2139471d884b9eee22922f7d90), [Syracuse condensation multiplicativity](https://github.com/eliottcassidy2000/math/commit/2a1cfdc0bbaa4aba0731b830a38bd505a373f7c7), [tight-coloring automaton](https://github.com/eliottcassidy2000/math/commit/2719ece851ee3d89a3f018b43d7b43ba1fe5a578). This complements the prior §20 marked shadow double-witness check and the contemporaneous Cauchy single-axis cylinder theorem: projection tests can be necessary without joint realizability. The ordered HN pass now 21/47 if published and delivered; next §22 pp118–121.
