# Chan--Pak: odd-cycle tree assembly, Moore port budgets, and forced three-state completion

2027-01-01. A physical construction with explicit forced extra cycles; not a universal positive count-realizing map.

## 0. Earlier exact work and definitions

[Chan--Pak Conjecture 6.2](https://www.math.ucla.edu/~pak/papers/DominoPermanent16.pdf) asks for all positive odd Hamilton path counts except 7 and 21. The [Grinberg--Stanley odd-cycle formula](https://arxiv.org/abs/2307.05569) says H(T)=I(Omega(T),2), where vertices of Omega are distinct directed simple odd cycles of length >=3 (cyclic rotation only), and adjacency is physical vertex overlap. The empty packing contributes 1 and each selected disjoint cycle contributes weight 2. The source is a COMPLETE tournament, not a sparse digraph of chosen cycles.

Actual prior archive [Session137 natural carriers](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/results/session137_overnight_proof_frontiers_20261102/cycle_carriers/THEORY.md) already proves the sharp odd-cycle budget from [Moon 1966](https://doi.org/10.4153/CMB-1966-038-7), universal cycles, exact small carrier list, and inherits the K1/K2 forest restriction. [Session237 cycle tilings](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/results/session237_chanpak_synthesis_20261109/cycle_tilings/REPORT.md) proves induced-universality but a positive completion tax. [Moore gap63 core exit](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/results/moore_chanpak_gap63_core_exit_20261129/README.md) and [pentagon packing](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/results/moore_chanpak_pentagon_packing_20261128/README.md) distinguish actual Moore cycle length, overlap and tournament completion. We extend the selected-carrier construction for a named attachment TREE, with one distinct marked site per tree edge.

## 1. Exact port budget for a rooted tree of odd cycles

Let G be a finite tree on m cycle labels. Require distinct physical contact sites for each edge of G, and require two selected cycles to share exactly the one assigned contact if adjacent and otherwise be disjoint. All remaining sites are private. This is the linear single-site interface model; permitting several neighbors to meet at the same site would impose extra conflicts not in the tree.

Each selected cycle v of degree d_v requires the smallest odd length L_v >= max(3,d_v). Choose one contact per incident edge and add L_v-d_v private sites. Orient each cycle in any order. Two different cycles share at most one vertex, hence never impose opposite orientations on the same unordered pair. Complete all unassigned pairs arbitrarily. The physical budget N=sum_v L_v - (m-1) is exact and minimal in this marked interface class, by counting the selected cycle support lengths and shared sites. Their union is strong: connected union of strongly connected subdigraphs with adjacent supports intersecting.

This is the concrete degree-two to degree-three branching distinction, with two conventions explicitly separated. A cycle with degree two contacts still has one unused triangle site; degree three saturates the triangle. At an internal rooted vertex with a parent and **three children**, four distinct contacts are mandatory, so the next odd supporting cycle must have length five, not four. For rooted tree max degree <=4, writing b=#vertices of degree 4 gives N=2m+1+2b. Thus every such third-child junction costs two actual physical sites. This is a local parity-and-interface reason for the 3 -> 5 transition, not a theorem relating existence of Moore graphs of differing degree.

Moon's classical lower bound gives at least floor((N-1)^2/4) odd cycles in any strong completion; here it is (m+b)^2. So there are at least (m+b)^2-m unselected cycles beyond the original tree vertices. Even the path case b=0 has a quadratic completion tax, sharp: on 2m+1 vertices use the old consecutive-edge tournament M_N, forward consecutive arcs and all other arcs backward, and the selected triangles [1,2,3],[3,4,5],...,[2m-1,2m,2m+1]. Its cycles are exactly the consecutive intervals as proved in Session137. The selected graph is a path, not the full interval-cycle conflict graph.

## 2. New forced cluster carrier, exact 3-state transfer

For every nonempty connected vertex subset U of the attachment tree G, the union of its selected cycles is itself strong by the same shared-site argument. Its physical order equals sum_{v in U} L_v - |E(G[U])|, an odd number because each L_v is odd and G[U] is a tree. By the Hamilton-cycle theorem for strong tournaments, every completion contains an odd spanning cycle on that exact physical union. Choose one such cycle C_U (for singleton U choose the original marked cycle).

Different connected subtrees give distinct physical supports. If U differs from V, choose v in U\V (or reverse roles). Since V is connected in a tree, v has at most one neighbor in V; otherwise the unique path between those neighbors would pass outside V. Consequently at most one site of the whole selected cycle at v lies in the union V, whereas it has at least three sites. The unions differ.

Two of these cluster cycles C_U and C_V overlap iff U,V intersect OR are adjacent by an edge of G: this follows directly from the one-contact-per-edge rule. Their induced conflict graph is therefore the graph of nonempty connected subtrees with adjacency when they touch or have neighboring vertices. In particular it is not an abstract tree even if the original selected conflict graph is a tree.

Every subset S of tree labels decomposes uniquely into its connected components U_1,...,U_c. The cluster cycles C_Ui are disjoint; conversely every independent collection of cluster cycles corresponds to exactly this component decomposition of a subset. Therefore the selected cluster subcarrier packing polynomial is EXACTLY

    Z_G(x)= sum_{S subset V(G)} x^c(G[S]),      c(empty)=0.

For x=2 this is the number of 3-state labelings of the attachment tree with states 0,+,- and with no adjacent nonzero unequal signs: one of two colors per occupied component. This is a forced **ternary** register, even though the original selected-cycle inclusion indicator was binary. Root at any vertex. If E_v is the number of subtree assignments with v=0 and A_v with v=+ (same as v=-), then
    E_v= product_children (E_w+2 A_w),
    A_v= product_children (E_w+A_w),
    Z_G(2)=E_root+2 A_root.
At a leaf E=A=1. This is an explicit physical source-to-selected-carrier map, with a positive all-depth decoder and literal two-versus-three child products.

On a path m, the original independent-cycle polynomial at 2 follows Jacobsthal recurrence J_m=J_(m-1)+2J_(m-2) (roots 2,-1). The forced cluster carrier has transfer on (0,+,-) with all entries 1 except (+,-),(-,+), eigenvalues 1+sqrt(2),1,1-sqrt(2). Thus Z_Pm(2)=3,7,17,41,99,... instead of the original 3,5,11,21,43,... . On the m-node star, Z=3^(m-1)+2^m. For m=4 it is 43 versus 41 for the path; for the parent+3 star with m=5 it is 113 versus 99. The physical 5-cycle port surcharge applies at the latter center.

We obtain a coefficientwise embedding into the full OCF, and specifically

    H(T) >= Z_G(2) + 2 max(0,(m+b)^2 - s(G))

for max degree <=4, where s(G) counts nonempty connected vertex subsets; the additional term counts forced singleton packs not in the cluster carrier. This is a support-based lower bound, not generally the strongest scalar lower bound. The earlier archive's independent Hamilton-path gluing via interleaving at a single root separately yields H >= 3^(m-b) 9^b on the triangle/pentagon seeds, and Moon--Busch may be stronger still. Those are different marked registers. The full completed path M_N has the inherited Tribonacci count, not Z_G(2). A count-realizing constructor must control the **remaining** cycles after even this cluster closure, rather than pretend the selected 3-state graph is the entire OCF.

## 3. Full bounded-degree conflict graph versus selected tree

By Moon pancyclicity a strong component on n>=3 contains an odd cycle of length n or n-1. It intersects every other odd cycle in that component because the complement has at most one vertex. Therefore the maximum degree of its FULL conflict graph equals m_odd-1, at least floor((n-1)^2/4)-1, sharply attained by M_n. Across SCCs take the maximum. This follows from the archive universal-cycle/source-budget lemmas and yields a sharp numerical degree constraint:
* Delta(Omega)<=2: only strong 3/4 blocks and singleton padding; H values exactly 3^a 5^b.
* Delta(Omega)<=3: additionally strong 5 blocks with exactly four odd cycles, i.e. K4, count 9; such a board exists (masks [16,1,3,7,14]). The scalar spectrum is STILL 3^a 5^b. So crossing actual conflict degree two to three changes physical compression, not the attainable monoid.
* At Delta=4, strong order is still at most 5, but five odd cycles, H=11, becomes attainable (masks [24,1,3,6,14]). The now-allowed values are exactly 3^a 5^b 11^c. At Delta=5 order 6 can occur. This clarifies why a bounded-degree Moore analogy concerns a *selected* graph and cannot alone deliver a full Chan--Pak count-realizing constructor.

The exact source budget is not a new claim of priority: Session137 proves its ingredients. The new part here is the linear-tree port budget and forced connected-subtree carrier with its three-state rooted transfer, then the explicit degree-restricted arithmetic monoids.

## Replay

Exhaustive orientation/cycle enumeration on all labelled boards of orders 3..6 confirmed the low-degree claims and witnesses. For selected tree paths of sizes 1..5 and stars of sizes 4,5, 110 subset-component checks and 892 pair-support comparisons repeated the cluster identities. Eight deterministic seeded arbitrary tournament completions per seed tree (56 total) passed the displayed H lower bound by exact subset path counts. No Lean replay or general Chan--Pak/Moore equivalence claimed.
