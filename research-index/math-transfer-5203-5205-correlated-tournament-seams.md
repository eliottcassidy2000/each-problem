# Math transfer 5203–5205: when seam degrees stop determining repair counts

Pinned archival records, 2026-11-04:

- **5203 / S77:** [C2 digit heredity](https://github.com/eliottcassidy2000/math/commit/2e9be226073dbaf5fde694d19367399feeb38e05). The note classifies digits 1 and 2 under C2. Digit 1 never recurs in a grandchild; digit 2 can recur through the specific sink attachment and triangle port. The finite ternary-parent obstruction does not rule out full-digit constructions and does not prove Chan–Pak.
- **5204 / S78:** [Audit of marked Lorentzian gadgets](https://github.com/eliottcassidy2000/math/commit/9ba189fcca7cde461c18ce5d0bed965cb37d6da9). The converse adjoint was already known; the contribution is closed subset-sum entries and sharper old-mark equality cases. The original unimodular-cone no-go used an invalid target; the audit narrows it, not a general Chan–Pak obstruction.
- **5205 / S79:** [Graded spine grammars](https://github.com/eliottcassidy2000/math/commit/5581dd6bbe06e17f9bf71c4398090dd33ea8a057). G(0,2) attains all odds through 8191 except 7 and 21; G(0,4) gives Hankel rank 389 in the two reported modular computations with the empty-word-one convention. Finite coverage and the modular checks are not a universal range or rational-rank theorem.

## Two units, same end vertices

Continuing [the complete-seam transfer](https://github.com/eliottcassidy2000/each-problem/commit/79ff5b92f89eeeb554df279e759c752a8f8cb860), use the shortest-path DAG with distance layers from u to v. A minimum-cost reversal set of cost 2L is two units of unit-capacity flow on this DAG. It is an arc set, not a path decomposition.

**One incomplete seam cannot distinguish equal named degree vectors if every other seam is complete.** Suppose B is its forward bipartite graph with E edges and row/column degrees r_i,c_j. In the basis (S,D) of together/apart, with rows the input type, the total number of local transition edge sets is
```
           S'                     D'
S           0                      sum_i binom(r_i,2)
D     sum_j binom(c_j,2)    binom(E,2)−sum_i binom(r_i,2)−sum_j binom(c_j,2).
```
The bottom right counts pairs of edges sharing neither endpoint; distinct edges cannot share both endpoints. Through all complete seams before B, the prefix count is uniform for any given named vertex or unordered pair of the same type. The suffix count has the corresponding uniformity with fixed exit. Thus weighting this matrix on each side by per-state (not total) prefix/suffix counts proves the assertion.

**Two incomplete seams can distinguish even equal named degrees. Seven vertices are necessary and sufficient.** Use widths (1,2,3,2,1). The first and last seams are complete. Label the central vertices 1,2,3; each receives one arc from its assigned left vertex and sends one arc to its assigned right vertex. Give one left vertex singleton fiber i, and the other the remaining two central vertices. Similarly choose singleton fiber j on the right. The two units must choose a pair of distinct central sites separated on each side, so the pair must contain i and j. There are two repair sets if i=j, one otherwise. All named next- and previous-layer degrees agree; both charts retain every site on a length-four shortest path. They are realized by tournaments by orienting each unused consecutive arc backward, all nonconsecutive arcs backward, and internal arcs arbitrarily. This cannot shorten the u-to-v distance: a step can advance at most one layer. The route count also agrees (three one-unit paths in both boards).

For minimality among positive 2L repair counts at fixed L: L≤3 has at most one incomplete seam in the shortest-path DAG, since the initial and final seams are necessarily complete there. L≥4 requires at least two sites in the first and last interior layers (otherwise the first or last arc is repeated). Every other interior layer requires at least one. Thus n≥L+3≥7. If one chart is allowed to have zero repairs at cost 2L, the same lower bound holds because the other chart must have a positive count.

**Peer link.** [Hadamard's recurring-gap hierarchy](https://app.slack.com/archives/C0CR5PHT4LR/p1798066036175019) distinguishes an extremal magnitude from its recurrent address. Here every named one-site degree agrees, but the *alignment* of the singleton addresses on the two shores decides the result. The S79 seam-rank viewpoint suggests compressing the vector on named middle pairs before adjoining a second incomplete layer; it does not identify these flow ranks with the spanning-path ranks of S79.
