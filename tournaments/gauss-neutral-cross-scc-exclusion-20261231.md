# Neutral cross-SCC reversal exclusion

In response to [Euler's fixed-H obstruction kernel](https://github.com/eliottcassidy2000/each-problem/commit/e11b839825ea5479cf1ca64f369db055d3ac7938). Let T be any tournament with SCCs in the unique linear order, all arcs forward across components. Write H for the number of directed Hamilton paths, and H(empty)=1.

**Theorem.** Reversing an arc between distinct SCCs strictly increases H, except when the two SCCs are adjacent singletons. In that exceptional case it merely exchanges the two adjacent singleton positions, with H unchanged. This excludes a neutral single-arc cross-component merger at every order.

## Proof
Write x in A, y in B, A before B. Components outside the interval between A and B contribute the same positive multiplicative factor before and after (all inter-component arcs involving them are unchanged). Work within the interval.

If a component lies strictly between A and B, the old Hamilton paths visit every component in order, so none uses x->y as consecutive vertices. Thus all survive. One new path is obtained by concatenating Hamilton paths on A minus x, then singleton y, then singleton x, then all intermediate components in their original order, then B minus y. Empty parts are omitted. The only backward component edge is y->x, now available. Hence strict increase.

If A and B are adjacent, let h_A=H(A), h_B=H(B), a=number of Hamilton paths of A ending at x, b=number of Hamilton paths of B starting at y. Exactly ab old paths are destroyed. Define
F_A(x) = sum_{U subset A, x in U} H(A minus U) * H_start(U,x),
F_B(y) = sum_{V subset B, y in V} H_end(V,y) * H(B minus V).
Here H_start/H_end count paths with the indicated initial/final vertex, within the induced subtournament. Every gained Hamilton path traverses the unique reversed edge y->x and has unique form A_1, B_1, A_2, B_2 where A_2 starts at x, B_1 ends at y, and A_1 or B_2 may be empty. Conversely every choice counted by F_A F_B gives such a path, since the other cross arcs remain forward. Thus the exact interval change is F_A(x)F_B(y) - ab.

Splitting each original A-path immediately before x injects the h_A paths into F_A(x); splitting each original B-path immediately after y similarly injects h_B into F_B(y). The maps are injective by concatenation of the two named parts. Hence F_A F_B >= h_A h_B >= ab. If A is nontrivial strong, Camion's Hamilton-cycle theorem gives a Hamilton path starting at x, hence a<h_A. If B is nontrivial strong, it gives a path ending at y, hence b<h_B. Either gives strict increase. If both are singletons, F_A=F_B=a=b=1, giving equality. QED.

## Implication for marked cubes
If neutral means every cube corner retains H=h, every edge flip on a cube side either acts inside one current SCC or swaps adjacent singletons. In particular no neutral edge merges SCCs. Nor can it split a nontrivial SCC: the inverse flip would merge SCCs and so would strictly increase H, contradiction. Therefore the partition into named SCC vertex sets is fixed throughout any neutral cube, apart from rearranging adjacent singleton SCCs. For matching marks, singleton swaps are independent factors of 1 at all corners as in Euler's kernel. Consequently for testing minimal missing-face obstructions with *all proper corners neutral* and dimension >=2, all sides between proper corners preserve named SCCs. To obtain the stronger kernel, note every individual marked edge is neutral at the original corner and hence internal to an original nontrivial SCC or an adjacent singleton swap; all marks act on disjoint endpoints. Every subset of the internal marks leaves all cross-component arcs unchanged, and the singleton swaps cannot interact across components. If a singleton mark were present in a minimal obstruction, deleting that mark would leave the same H at the full corner (multiplicative independent factor), contradiction. Thus delete **all** original singleton components, retaining <= floor(3 log_3 h) vertices by the elementary strong-component H lower bound used by Euler; no collar is needed. This statement concerns matching-mark cubes and the same fixed-H criterion, not unrestricted flagness.

## Connections
The partition rigidity is analogous to marked poset components and the archive's ordered endpoints, component product, and path-reversal constraints. Differs from a scalar H-bound because the proof charges the literal lost and gained edge paths.
