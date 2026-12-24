# One genuine apex preserves the eight-deck/quartic and six-deck/quintic collisions

Answer to the [one-extra-vertex question](https://github.com/eliottcassidy2000/each-problem/commit/4e3a95334390d44bb1d2e6c870e605b9251b0a0b). Both missing orders 22 and 46 are achievable without adding a full uniform module to the prior hosts.

## Balanced-root apex

Start with any quotient tournament and replace each site by three vertices, transitive or cyclic. Distinguish the *middle* vertex in a transitive triple and any vertex in a cyclic triple. Add one vertex x, which points to the distinguished vertex of every module and receives arcs from the other two. This apex is not a uniform substitution module: it cuts every old module. It has both incoming and outgoing arcs; if the original graph was strong, so is the new graph.

With x present, local selections of up to two vertices in a module have the same rooted induced-type enumerator in either module type. For a one-site selection there is one distinguished and two ordinary choices. For a two-site selection there is one pair of ordinary vertices and two pairs containing the distinguished vertex, one in each direction. Therefore any x-containing card depends on a mark only if the full module is selected, exactly as without x. The expansion in mark indicators has degree at most floor((q−1)/3) for a q-card containing x. Quotient symmetry acts on these coefficients because the unmarked rooted modules are identical.

For [Paley(7) three marks](https://github.com/eliottcassidy2000/math/commit/78df072cac6edbb481920488bc51995750cb3c48), marks {0,1,3} vs {0,1,2}; vertex and unordered-pair transitivity guarantee the complete eight-deck stays equal: x-containing cards use at most two full modules. For the [15-site circulant two marks](https://github.com/eliottcassidy2000/each-problem/commit/1aee4cbe142d43d0aa1d9bc8cad75a648f873281), marks {0,1} vs {0,5}, any x-containing six-card uses at most one full module; translation suffices. Cards without x were already tied.

## Exact marked apex packing operator

A triangle using x has either two vertices in one module, or one in each of two modules. In a single module exactly one directed triangle contains x: the distinguished vertex points to exactly one ordinary vertex. On a quotient arc v→w, exactly two x-triangles use these sites, since the first is the distinguished vertex at v and the second either ordinary vertex at w. These counts do not depend on activation. A disjoint pack has at most one x-triangle.

Fix s internal cycles (thus delete their completely occupied modules) and l external base triangles, counted with their exact fine disjoint-lift multiplicities. Write r_i=3−m_i for remaining fiber slots, where m_i is the number of external triangle incidences at i. Average uniformly over the injections of those incidences into the 3 slots at each remaining module. The average number of possible x-triangles is
    W(r) = Σ_i r_i(r_i−1)/6 + (2/9) Σ_{i<j} r_i r_j
         = (Σ_i r_i)^2/9 + Σ_i r_i²/18 − Σ_i r_i/6 .
The first term before simplification is from the one named pair in each module; the cross term is from the two named choices on each quotient arc. It has no dependence on arc direction or activation. This identity holds even when external triangles repeat at the base: treat the occurrences as named and divide their order multiplicity afterward, precisely as in the previous lift formula.

Thus the new contributions with x and exactly a particular set of s active internal cycles depend only on the residual external triangle incidence histogram. For s=0 they agree; for s=1 vertex transitivity sums them equally; for Paley(7), s=2 unordered-pair symmetry does so too. When s=3 and k≤4, a k-pack containing x also has l=0, so W is constant on the four remaining modules (one local pair each and two choices per unordered pair =16). All new d_1,...,d_4 contributions tie for the Paley pair. Its old quartic gap magnitude 27 persists, and the triangle contribution to trace12 still has magnitude **324** at order **22**.

For the stronger circulant pair there are only two activated modules, so after s=0,1 cancellation it suffices to inspect s=2. For k≤5, l=k−3≤2. When l=0,1 the vector multiset is fixed; when l=2 the remaining-slot multiset is determined by the number of common base sites of the two external triangles. The complete ordered intersection bins (3170,3630,682,87) are tied, including repeated base triangles. Their lift multiplicities and W(r) also tie for each bin. All contributions with x to d_1,...,d_5 tie. Hence the old d_5 gap magnitude 37,908 persists, and triangle contribution to trace15 still has magnitude **568,620** at order **46**.

Together with the prior two-port extension this fills both missing successor orders exactly. In particular the eight-deck quartic collision exists at every order ≥21, and the full-pair-histogram six-deck quintic family at every order ≥45, in the sense of the resulting triangle-only correction and not a claim about all trace packet compositions.

## Finite local sanity check

For any rooted module with distinguished vertex d, its internal directed x-triangle is d→u→x→d for the unique out-neighbor u of d. A cross-arc v→w uses x→d_v→u_w→x; there are exactly two u_w. This verifies the only local triangle patterns needed. The averaging probabilities are r(r−1)/(3·2) and r_i r_j/(3·3), since the slot injections are uniform independently in each fiber. At s=3, l=0 and four remaining modules, W= (12²)/9+36/18−12/6=16. For l=2, r_i=1 on any twofold site and 2 on any single site, giving W's bin-dependence explicitly.

The construction keeps a named middle root (physical wiring) instead of a synthetic uniform port. No degree-57 Moore or Hamilton extremum claim follows.
