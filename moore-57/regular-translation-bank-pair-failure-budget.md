# Rooted Moore regular bank: at least 400 projected pair failures

Conversation passage 69 gives the pairwise composition condition and an abelian translation contradiction. The exclusion of regular groups is already known (see the cited prior archive and its external Smith–Montemanni source); here we quantify how many *pair constraints* fail in every regular template, independently of actual existence, and derive a corresponding literal rooted matching-edit lower bound.

Let d=57, h=56. A rooted Moore bank has d branches, each with h labels. For every pair i,j the direct matching and all d−2 two-step matchings must send each label at i to the h distinct labels at j. For a translation template on any group G of order h, choose a nontrivial abelian quotient Q of size q, with kernel size b=h/q. Use additive a_ij in Q for the projected matching offsets and a_ji=−a_ij. Call a pair good if the multiset

    a_ij, a_iℓ+a_ℓj (ℓ≠i,j)

contains each Q element exactly b times. This is necessary, not sufficient, for the actual pair constraint. It is independent of the chosen starting label.

**Theorem.** Every such group template fails at least 400 pair tests (out of 1596). If its Sylow 7-subgroup is not normal, at least 685 tests fail. Consequently an actual rooted degree-57 Moore matching bank, if it exists, differs from a regular translation template on at least 202 individual undirected matching-edge replacements in the common labeling (at least 346 in the latter Sylow case).

## A good-pair graph with bounded book size

Write s_i=Σ_j a_ij and S=b Σ_(u in Q)u. Summing the uniform projected list at a good edge gives

    s_i−s_j−a_ij = S,
    a_ij = s_i−s_j−S.

For a pair i,j and a common good neighbor ℓ, the two-step offset is s_i−s_j−2S. In particular if S=0, each such offset coincides with the direct offset of a good edge. Its projected multiplicity is b, so each edge in the undirected graph of good pairs has at most b−1 common neighbors. (Goodness is symmetric, by reversing the matchings.) Therefore for an edge ij, degrees satisfy deg(i)+deg(j) <= d+b−1. If there are E good edges,

    4E²/d <= Σ_i deg(i)² <= (d+b−1)E,
    E <= d(d+b−1)/4.

When this bound is an integer, equality at E>0 would imply regularity, and every adjacent pair's neighborhoods must cover the entire d-vertex set. The latter says that nonadjacency including equality is transitive: otherwise two adjacent vertices share a common nonneighbor. Thus the good graph is regular complete multipartite. Its equal block size must be d−(d+b−1)/2.

## Every order-56 group has the required quotient

Sylow7 order has either one or eight subgroups. If one, quotient by that normal subgroup is an order-eight group and has a C2 quotient (a finite nontrivial 2-group has a maximal subgroup of index 2). In C2, b=28 and S=0. The bound E<=1197 cannot be attained, since equality would force all multipartite blocks of size 15, which does not divide57. Hence E<=1196, at least400 bad pairs.

If eight Sylow7 subgroups, their nonidentity elements comprise 48 distinct elements. Every Sylow2 subgroup consists of all eight remaining elements, so it is unique and normal. The quotient is C7, b=8, and S=0. The bound E<=912 is likewise strict, since equality forces equal blocks of size25 not dividing57. At least685 bad pairs.

The theorem actually concerns any labeled bank whose induced action on equal-size blocks is by these abelian translations, whether or not the within-block permutations are translations.

## Literal edit tariff

For each unordered pair i,j let e_ij count labels whose target changes between the template and a true Moore matching after making all comparisons in the same labeling; the inverse matching changes equally many. For a fixed pair i,j, the number of start labels where a specific direct or composite route differs is at most e_ij for the direct route and e_iℓ+e_ℓj for a composite route (all maps are bijective). For every bad projected pair and every starting label, at least one of its h routes must differ from the true bank, since the true projected list is uniform and the template list is not. Summing over all unordered pairs and routes gives

    56 · (# bad pairs) <= (1+2(d−2)) Σ_(i<j)e_ij =111 Σ e_ij.

Each changed entry in a matching is one undirected removed edge and one added edge. Thus round up 56·400/111 = 201.80... or 56·685/111 =345.58... . This lower bound is for the rooted 57-branch matching chart, not the edge-marked 56×56 exterior chart and not whole matching replacements. This does not exhibit a graph.

## Sources and scope

- [Regular action character tax](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/moore_regular_translation_full_order56_character_tax_20261210.md): earlier spectral impurity and group-type analysis, distinct edge-marked edit metric.
- [Tight sheet synchronization](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/overnight_chanpak_moore_20261126/TIGHT-SHEET-SYNCHRONIZATION.md): credits Smith–Montemanni for the regular group no-go and independently rules out imprimitive holonomy, with a different whole-matching budget.
- [Paley doubling and primitive transport](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/paley_doubling_moore_primitive_20261204/README.md): actual transport is primitive; losing matchings to a projected coordinate is not an automorphism assertion.

Next: refine the good-pair graph via failures of individual route counts instead of the first-moment constraint, or establish a quantitative theorem for partial branch systems. No unrestricted Moore57 nonexistence claim.
