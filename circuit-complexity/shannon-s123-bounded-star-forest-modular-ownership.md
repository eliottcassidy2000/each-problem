# Protected bounded-star repairs: exact capacitated ownership and a forest modulo-d rule

Rotation 32/5413, S123. [Historical protected forest repair](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session123_realizers_and_binary_capacity_20261031/circuits/RESOURCE_COST_AND_BOUNDARY_KERNEL.md) gives the unbounded forest matching tariff. The same session's [all-budget binary Ramsey kernel](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session123_realizers_and_binary_capacity_20261031/monoidal_ramsey/ALL_BUDGET_KERNEL.md) already proves the exact origin period for all A, superseding our S121 explicit rows9–12 as a general capacity result; the three-coordinate pumping derivation remains an alternative proof method for its finite library.

## 1. Arbitrary edge-product bank

Let G=(V,E) be any finite simple graph, with quadratic XOR root Q=⊕_(uv∈E) x_u x_v ⊕ δz (δ=0 or 1). Protect individual externally consumed edge outputs P; all other internal XORs exclusive, no other external intermediate signals. Set U=E\P, e=|E|, p=|P|. Restrict the repair to partitioning U into stars, each with at most d edges, factoring a center times XOR of its leaves. Keep protected products and reduce all star products and δz by an exclusive XOR tree. Count ordinary binary gates; no free change of coordinates.

A star of k edges costs k gates (k−1 XORs and one AND). If the partition uses t stars, the exact constructed gate count is e+p+t+δ−1, saving |U|−t compared to the original monomial implementation. This is the cost of this specific repair family, not a lower bound for arbitrary circuits with shared affine expressions.

Assign each edge to the tail that owns it. The minimal t is

    tau_d(U)=min_orientations sum_v ceil(outdeg_U(v)/d).

Indeed any assignment splits into groups of ≤d and any physical star partition gives such an assignment, with no less than the stated number of groups at a center. For unbounded d this is exactly vertex-cover number τ(U), since owners cover all edges and a vertex cover permits an assignment. Thus the S123 forest theorem extends to all bipartite graphs, by König τ=ν, when d is unbounded. For any graph with d≥2 the saving vanishes iff U is a matching; two neighboring unprotected edges already permit one saving. d=1 always saves zero.

The exact general capacitated formulation is

    min sum_v t_v, t_v nonnegative integers,
    subject to |E(U[S])| ≤ d sum_(v∈S) t_v for every S⊆V.

This is the capacitated ownership criterion used in the [guard-bank follow-on](https://github.com/eliottcassidy2000/each-problem/blob/main/fractran/shannon-s123-optimal-guard-orientation-and-prime-surcharge.md): assign each edge to one of dt_v endpoint slots by Hall. Necessity is immediate for internal edges; for a family of edges with endpoint union S, the constraint gives Hall. Once assigned, split into t_v groups. For arbitrary capacities this does not claim polynomial-time cost minimization.

## 2. Forest formula: one bit per subtree

For a rooted forest U and uniform d≥1, process leaves upward. Send a bit b_v from v to its parent, computed by

    m_v = sum_(children w of v) b_w,
    b_v = [m_v ≡ 0 mod d],
    tau_d(U) = sum_v ceil(m_v/d).

This yields an exact linear-time cost and physical star construction, independently of the choice of roots.

Proof: for a subtree rooted at v, let F_v(t) be the minimum number of stars in the subtree if t=0 or1 indicates whether v owns the edge to its parent (its parent edge is counted only in that case). The difference Δ_v=F_v(1)−F_v(0) is 0 or1 because adding demand cannot reduce the optimum and one extra star suffices. For each child w, assigning the connecting edge to v uses F_w(0), otherwise F_w(1). Let m be the number of children with Δ_w=1. Never assign zero-benefit child edges to v unless free; taking none is optimal for some solution. Among the m beneficial children, selecting k saves k stars in their subtrees but costs ceil((k+t)/d) at v. As k increases by one the ceiling increases by at most one; the objective is nonincreasing. Hence selecting all m is optimal. Therefore

    F_v(t)=sum_w F_w(0)+ceil((m+t)/d),
    Δ_v=[m mod d=0].

At a root take t=0 and telescope the sum. The constructive orientation gives every edge to its parent precisely when the child sends bit1; the other edges are owned by the child, and grouping at each owner costs ceilings. To see that the construction remains optimal when the parent edge is assigned to v, the same rule indeed minimizes both F_v(0) and F_v(1). Thus the one-bit signal suffices for the entire physical orientation. In the unbounded-arity limit, b_v=1 iff m_v=0, and this recovers the maximum matching count. d=1 gives all bits1 and tau_1=e.

For weighted per-star costs c_v≥0 (not necessarily equal), the same subtree recursion works by sorting child benefits F_w(1)−F_w(0), taking the largest k for each 0≤k≤#children and minimizing Σ F_w(1)−sum_top_k Δ_w+c_v ceil((k+t)/d). This gives a direct O(n log n) scalar arithmetic algorithm with backtracking but the uniform one-bit simplification need not survive.

## 3. Verification and archive joins

All Prüfer trees on n=2..6, all d=1..5, plus 1,000 seeded edge-deleted forests from 8-vertex Prüfer trees with the same caps. 12,205 forest/cap cases, 300,625 literal ownership orientations. For each, compare the one-bit recurrence with direct min over all 2^|U| choices of edge endpoints. Exact integer agreement.

Replay: build each named tree by Prüfer elimination; delete protected edges; recursively return (sum child costs+ceil(m/d), [m%d==0]); compare min of Σ ceil(deg_owner/d) over endpoint bit words.

Three archive connections:
- [Ferrers nested outage capacities](https://github.com/eliottcassidy2000/math/commit/88fc8c2f8156a15335a1189812c7e4fc9b152532) makes Hall capacities explicit rather than assuming a total count suffices.
- [Persistent three-port arity](https://github.com/eliottcassidy2000/math/commit/cc2dd94febf0f8738b942790b915385b8a024352) distinguishes actual outgoing choices from mere adjacency; here a modulo-d bit gives the exact marginal cost to own a physical parent edge.
- [Regular equivariant completion tariff](https://github.com/eliottcassidy2000/math/commit/7456182b3c12550dcb9160f723f424ac8905c7f5) shows extra graph conditions can force an ownership surcharge, explicitly quantified in the guard follow-on.
- Peer [S156 integral runner bank](https://github.com/eliottcassidy2000/each-problem/commit/3fdb378b5442aff34c55fcda4d591fa87c770973): nested components retain missing local ownership indices; here the subtree benefit is the exact marginal ticket, not a rank proxy.

No arbitrary-circuit optimality or general NP lower bound claimed.
