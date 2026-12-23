# S153: exact matching law for twin-tower growth

Source: [S153](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S153.md), connections/automata.md. This sharpens the fixed-template bound to an exact polynomial-time base selector, not a solution of the Hamiltonian spectrum conjecture.

Let B be a fixed tournament split into I (beats every vertex of transitive twin tower U_k) and O (loses to every vertex of U_k). Define a bipartite graph on O,I with edge oi iff o->i in B. Let M be its maximum matching number.

**Theorem.** The exponential growth base of H(B+U_k) is exactly M+1, including constant base 1. More precisely S153's polynomial P(t) has degree M+1 and positive leading coefficient C, so

    H(B+U_k) = C (M+1)^k + O(M^k), M>=1.

When M=0, H(B+U_k)=H(B) for all k.

Proof. In S153's gap formula each fixed ordering of B contributes a product of a_i+b_i(t-1), where a_i says an empty gap is legal, b_i a nonempty one is legal. Thus P has nonnegative coefficients in t-1. Its degree is the maximum number of nonempty tower runs that can appear on a Hamiltonian path (allowing k to vary). In any such path with q tower runs, each of the q-1 intervening nonempty B paths starts in O and ends in I. It contains an O->I edge; these edges are vertex-disjoint, giving a matching of size q-1. Hence q<=M+1.

Conversely choose a maximum matching o_j->i_j. Use M+1 tower vertices in the path

    u_0 o_1 i_1 u_1 o_2 i_2 ... u_(M-1) o_M i_M u_M.

Insert all remaining B vertices by the ordinary tournament path insertion rule. The original subsequence persists, including all its separated tower vertices. Hence the resulting path has exactly M+1 tower runs, since it cannot have more. This proves the degree and the positive integer leading coefficient. The S153 diagonal expansion gives the asymptotic. If M=0 then all I beat O and the tournament is the ordinal sum I->U_k->O (allow empty shores), so the count is H(I)H(O)=H(B) for every k.

**Dual closure.** The same base minus one is the minimum number of original template vertices whose deletion eliminates every reversed O->I port, by the bipartite matching-cover theorem. In particular deleting that many vertices exactly removes exponential growth, and fewer never suffice. Changing one cross-shore orientation moves the base by at most one; flipping all edges incident to a single named template vertex likewise. Minimum template size for base q is 2(q-1), attained by a complete set of reversed cross arcs between shores of size q-1. For q=1 use any one-sided template.

The sevenfold symmetry packet concerns physical orbit names not merely H. Here the growth exponent similarly reads the named disjoint-port budget, not the scalar number of reversed arcs. S145's common-source closure detects shared matching edges; S152's residual rank detects hidden two-port energy; S147's square-sum triangles detect private bridge endpoints. They suggest varying the template to control Hall deficiency rather than tuning only the asymptotic rate. Connection to the digit-one readiness obstruction: exact attainability of an interface target is not implied by knowing its growth base, but the base is now computable without enumerating any Hamiltonian paths.

Audit: exhaustive 33,866 labeled tournament/interface pairs n=1..5; direct enumeration of every template ordering and legal positive-gap count compared to exact bipartite maximum matching, all agree. This uses no assumed strong-parent property. The fixed-template sparsity obstruction remains; no cofinite spectrum claim.

## Parallel proof connection

Shannon independently obtained the same maximum return-index law and a stronger leading-coefficient / sharp height bound in [S142](https://github.com/eliottcassidy2000/each-problem/commit/4142f51d87dd588c0c6342ab72af57fb0f2d51fb). The present minimum vertex-deletion tariff and single-vertex perturbation statement follow from the matching law; credit both independent routes. The stronger coefficient is not derived here.
