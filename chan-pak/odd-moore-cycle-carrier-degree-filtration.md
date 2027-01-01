# Odd-cycle constructors: exact degree-two to degree-three Moore carrier tariff

This extends the archived [selected-versus-full conflict graph theorem](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/results/chanpak_cross_problem_theorems_20261114/CONFLICT_GRAPHS.md), [odd Moore pack spectrum](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/results/chanpak_strong_orders_odd_moore_packing_20261209.md), and [degree-two conflict-cycle transfer](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/results/moore_cycle_dictionary_57_61_63_20261130/README.md). The two different graphs must remain distinct: the physical tournament and the graph whose vertices are selected named directed odd cycles, adjacent when the physical supports intersect.

## 1. Minimum physical size of a triangle-selected subcubic conflict graph

**Theorem.** For a finite nonempty triangle-free graph G of maximum degree at most three, let L be the set of vertices of G of degree at most two, and let ν(G[L]) be the maximum matching size of the induced graph. The minimum number of physical vertices needed for a tournament with a specified directed triangle for each vertex of G, such that the selected triangle intersection graph is exactly G, is
[
N_{min}=3|V(G)|-|E(G)|-\nu(G[L]).
]
If G is connected, the minimum carrier can be chosen to be a strong tournament.

Proof: each physical site can belong to at most two selected triangles, since three belonging together would give a triangle in G. Two distinct directed triangles can share at most two sites (there is at most one directed cyclic triangle on any three given sites). Each edge of G therefore corresponds to one or two shared sites. If it corresponds to two, both endpoints of G have degree at most two; no selected triangle can have two doubled contacts, because that would require four sites. Doubled contacts consequently form a matching in G[L]. Each selected triangle uses three sites and every shared site is counted twice. Hence the union contains at least 3|V|−|E|−ν sites; no extra physical spectators can lower this count.

For the matching upper bound, assign one fresh site to each edge, a second fresh shared site to each edge of a maximum matching in G[L], and enough private sites to bring each selected support to exactly three. A support contains at most one doubled contact. Orient the shared pair on every doubled contact in one agreed direction; then each triple can be oriented cyclically without any conflict with the other triples. All unassigned tournament arcs can be oriented arbitrarily. The intersection graph is exactly G; when G is connected the union of directed triangles is spanning and strongly connected.

### The actual Moore transition at diameter two

The degree-two Moore graph C5 has (5 vertices,5 edges,ν=2), so its minimum selected triangle carrier has **8 physical sites**. The degree-three Moore graph (Petersen graph) has (10 vertices,15 edges,L empty), so its minimum selected triangle carrier has **15 physical sites**. These minima hold even if arbitrary directed odd cycles, rather than just triangles, may be selected: triangle-freeness implies each physical site is in at most two selected cycles, each of which uses at least three vertices, so the necessary lower bound is ceil(3|V|/2), attained by these constructions.

With the Grinberg–Stanley [odd-cycle collection identity](https://arxiv.org/abs/2307.05569), the selected conflict polynomial evaluated at 2 is a lower bound for the actual Hamilton count:
- C5 has I(z)=1+5z+5z², so its selected weight is 31.
- Petersen has I(z)=1+10z+30z²+30z³+5z⁴, so its selected weight is 461.

Both polynomials are exact (literal subset census in the replay). But every minimum carrier above is strong and therefore contains a directed odd cycle of length at least N−1. This cycle is not among the selected triangles in either case, and conflicts with all of them. Thus even before accounting for any other mixed cycles, the actual ordinary H is strictly larger than the selected weight. The supplied deterministic forward-completion examples give H=157 on 8 physical C5 sites and H=2,790,093 on 15 Petersen sites, respectively; these are witness values, not claims of minimum possible H. This is a literal 5→10 abstract Moore transition becoming 8→15 physical sites, with an explicit 31→461 selected-count transition. The unselected cycle surcharge must not be ignored.

## 2. Full odd-cycle conflict degree: exact first arithmetic rungs

Let Ω(T) be the full conflict graph of every simple directed odd cycle of T, with cyclic rotations of one cycle counted once. The earlier [full conflict rigidity result](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/results/chanpak_cross_problem_theorems_20261114/CONFLICT_GRAPHS.md) gives one connected component per nonsingleton SCC and a universal vertex in each. For completeness, a strong tournament has a cycle of every length from three to its order: insert any outside vertex having mixed adjacency to the current cycle; if none exists, strongness supplies an arc from the class dominated by the cycle to the class dominating it, and replacing one consecutive cycle vertex by those two grows the length by one. A longest odd cycle has length n or n−1 and intersects every other odd cycle in the SCC.

Therefore in each strong component, Δ(Ω) equals **the total number of odd cycles minus one**. In particular a full regular conflict component must be complete, so a Moore graph of diameter two (C5 or Petersen) cannot itself be that component. Degree-two and degree-three Moore graphs really can be selected, not full, conflict graphs.

We sharpen this into exact numerical spectra for the first five degree bounds. A strong tournament at order n has at least n−2 directed triangles: induct on n using a strong (n−1)-vertex induced subtournament on the cycle found above, and note that the remaining vertex lies in a directed triangle in the full strong tournament. Combining with one cycle of every odd length at least five gives
[
Δ(Ω) \ge n-3+\lfloor(n-3)/2\rfloor quad (n\ge3).
]
For n≥7 the right side is at least six. For n=5, at least three triangles and one pentagon gives Δ≥3. The complete labelled census of strong tournaments n=3,4,5,6 (2,24,544,22320 boards respectively), checking all directed cycles and Hamilton DP, yields the following exact first thresholds:

| bound on maximum conflict degree | all attainable H values (allowing singleton padding and ordinal joins) |
|---|---|
| 0 | powers of 3 |
| 1,2,3 | 3^a 5^b |
| 4 | 3^a 5^b 11^c |
| 5 | 3^a 5^b 11^c 13^d 17^e |

All exponents are arbitrary nonnegative integers; H=1 is allowed. At degree3 the minimum newly possible strong order5 has H9, so the move from degree2 to degree3 adds no new integer to the total monoid. Degree4 first adds prime11. Degree5 adds 13 on five sites and 17 on six sites. In particular there is no fixed tiny-degree full-conflict constructor covering all prime counts.

The census is especially instructive at n6: the minimum total conflict degree is 5, where H17 has six odd cycles and one disjoint pair of triangles (1+12+4=17). The smallest H15 on six sites instead has conflict degree6 and no disjoint pair. Thus a smaller overlap degree need not mean a smaller arithmetic value. The result for degree≤5 is exhaustive over all orders because of the all-order SCC bound above. Each spectrum entry follows by multiplying H over ordinal SCC joins, with no cross-component conflicts; all stated factors have actual SCC witnesses.

## 3. Constructor implication

A count-realizing constructor must distinguish (i) selected cycle supports, (ii) all residual cycles introduced by orienting the remaining complete-graph arcs, and (iii) their vertex-disjoint packs. The exact hard-core recurrence I_G(z)=I_{G-v}(z)+z I_{G-N[v]}(z) is a useful marked calculation, but it is not a tournament edit operation that isolates those two terms. The Moore transition above provides cheap selected carrier templates, while the universal long cycle and the degree filtration supply a concrete obstruction to treating their selected partition functions as ordinary Hamilton counts. No general Chan–Pak surjectivity or degree-57 Moore existence conclusion follows.
