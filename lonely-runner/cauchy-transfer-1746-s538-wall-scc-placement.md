# Transfer 1746/5412 — S538: exact open/wall SCC classification

Actual [S538](https://github.com/eliottcassidy2000/math/commit/56b22bd49b860c34b4e7551fe99c0d7495043586) uses physical observer-safe arcs, then half-turn orientation on runners, with edge i→j for lower index i at both coincident and antipodal ties. Its full source says the lonely board is a simple stack, one big cycle at the bottom. The position and the distinction between open cells and walls matter.

## Open cells
At a lonely phase the observer is a source by definition. The runner tournament is strict half-turn away from ties, so by [S537](https://github.com/eliottcassidy2000/each-problem/commit/ccfb85fa1103d85dc66dfdb8efc83e7bf111ba81) it is either transitive or strong. Thus among strict lonely phases the ONLY full SCC partitions are all singletons and (1,n-1), in source-to-sink order. The intermediate partitions reported by the source must come from its sampled wall/tie artifacts, not genuine open runner geometry.

## Wall rule: at most one cyclic block, but it can be anywhere
Suppose two distinct nontrivial runner SCCs A and B exist. All cross arcs go in one direction, say A→B. Fix b in B. The points of A must lie in the relevant closed semicircle determined by b. If both semicircle endpoints are not occupied, the half-turn arcs inside A follow the linear order along that semicircle, with coincident points ordered by index. This is transitive, contrary to A being nontrivial. Thus A contains an antipodal pair at b and b+1/2. Any other vertex dominated by both members of that fixed pair must be at one of those same two points (off the endpoints their two half-turn orientations oppose). Hence every site of B lies at one of these two antipodal positions. All its pairwise comparisons are ties, including coincident comparisons, and the source's tie rule orders them by index. This makes B transitive, again a contradiction. Therefore at most one nontrivial SCC even at the actual specified ties.

The cyclic block need not be the bottom block. At n=5, speeds (1,2,3,5), t=1/4, all four distances are >=1/5. The runner arc matrix (in increasing speed order) is
  0 0 1 1
  1 0 0 1
  0 1 0 1
  0 0 0 0
so the full SCC order is observer singleton, 3-cycle, bottom singleton, directly reversing the archive's claimed placement.

In fact EVERY ordered profile (1, 1^p, k, 1^q) with k>=3 and p+q+k=n-1 has a primitive actual wall realization. At t=1/4 take increasing positive speeds with residues mod4 in the exact order
    3 repeated p times; 1; 2 repeated k-2 times; 3; 1 repeated q times.
Choose the smallest successively greater speed realizing its residue (the core 1,2 residue pair has consecutive speeds, ensuring gcd 1). At every site ||v t|| is 1/4 or 1/2, so all are safe for n>=4. The first p sites have residue3 and earlier index, so dominate the entire core by strict or tied comparisons. The last q sites have residue1 and later index, so receive arcs from the entire core. Within the core the antipodal 1→3 tie by index, 3→every 2, every 2→1 gives one strongly connected block; the rest of each shore is an index-ordered chain. Cross arcs from the first shore to the last are tied and index-forward. Therefore precisely the stated ordered SCC profile occurs; all-singleton also occurs by taking all distinct phases in a safe small arc (or all equal quarter phases with the index tie rule). There is no nontrivial 2-SCC in any tournament.

The all-order classification is specific to the archive's tie rule and lonely source condition. It shows why intermediate SCC counts are real *wall artifacts of the chosen abstraction* and cannot be used as open-safe intervals. It neither gives LRC's individual existence nor identifies the sharp five-speed positive mass.

Three archive lenses: [literal inclusion versus score](https://github.com/eliottcassidy2000/math/commit/3132a13d09760cf6fc5222ea23522a13c1e824f2), [named common endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [clopen endpoint language](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352). Peer bridge: [Lagrange's exact positive four-speed gap](https://github.com/eliottcassidy2000/each-problem/commit/565e068ae9b789d191266a3f0adb5a7e5e1b2ff9) discards isolated points in interval clipping; retaining wall witnesses here gives a genuinely larger SCC register.
