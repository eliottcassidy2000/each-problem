# Named root slots: Hall charge and mixed-flip order on a triangle rail

## Setup and two refinements

Take k disjoint directed triangles in a tournament, r other distinguished vertices called roots, and any number of additional vertices. Every nonroot vertex outside a given triangle has uniform contact with that triangle. For each root take its two possible path slots (incoming predecessor and outgoing successor); draw an edge from either slot to a triangle iff the root's contact with the triangle is nonuniform. Let mu be the maximum matching size.

**Hall charge.** The Hamilton-path count H is divisible by 3^max(0,k−mu). This can improve the root-capacity tariff even when every root and every triangle has nonuniform contact somewhere.

**Mixed flips.** Let F be a set of h distinct undirected root-root edges and take the h-fold Boolean difference of H over their reversals, holding everything else fixed. If F is not a linear forest (isolated vertices ignored), the difference is exactly zero. Otherwise remove from the slot graph the slots consumed by one chosen directed orientation of each component of F as a path. Let mu_F be the largest remaining matching capacity over these component orientations. The mixed difference is divisible by 3^max(0,k−mu_F), in particular by 3^max(0,k−2r+2h). This is an order statement for the exact Boolean polynomial, not a probabilistic claim.

## Proof

For any Hamilton path assign every triangle incident to a nonuniform root along the path to one incident slot. No single slot can serve two triangles, so this is a matching. Partition paths by the set of these triangles. Rotate each other triangle independently: nonroot external contacts are uniform, its root adjacencies in the path have uniform contact, and its own arcs are invariant under rotation. This preserves the stratum, and the action is free on ordered named paths. Every stratum is divisible by the asserted power.

For the mixed difference, partition each term's path count by which of the named edges it uses. A path that omits any edge in F contributes identically on the two corresponding settings and cancels. The used bank must be a subgraph of a path; if possible, each component's coherent direction occupies exactly two root slots per edge. On strata with that orientation and the same nonuniform-contact set, the above rotations do not touch roots or F. Each stratum again has the asserted divisibility, with the alternating signs from the Boolean difference constant on it. The argument also works with p^a in place of 3 if each charged block admits a free action of a group of order p^a on its vertices, and no assumption on the other internal arcs except that the action preserves them.

## Exact checks

1. Five ordered directed triangles, with internal arcs x→x+1 mod 3; root u beats their first 2,1,1,1,3 vertices respectively. Root v loses to the entire first four triangles, beats only vertex 0 of the fifth, and beats u. This board is strong. Only u connects nonuniformly to the first four triangles and only v to the fifth, giving mu=3. Subset/end-point DP gives H=150021=9·16669, so this is an exact Hall shortage, not just unused roots. By comparison the coarse slot bound gives only one factor of 3.
2. Join two seven-vertex boards in order, each formed from two ordered triangles and a root beating one vertex of each. H=41²=1681. Reverse the first-root→last-root edge to obtain a strong board with H=7009. The difference is 5328=9·592: the additional two powers in the single-flip theorem are sharp.

Replay recipe: start D[{j},j]=1 for each vertex. For each subset S and j in S, add D[S,j] to D[S∪{i},i] for every i outside S with j→i. Sum the full-set row. All counts in the two displayed examples are exact integers.

## Interpretation

The [sharp one-root digit](https://github.com/eliottcassidy2000/each-problem/commit/cbc5728dbe0ea0b582727182c355c9e01701da26) and the successive free-orbit/strongness observations separate saturation of k−2r from saturating the actual graph of nonuniform contacts. A linear population of roots is insufficient if its slots are concentrated. The mixed difference also separates a free Boolean bank of arc switches from the low-order digits those switches can in fact reach. No exact numerical window or Chan–Pak proof follows.

Three archive comparisons:
- [Annular braid center](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/07-reflections/lrc-annular-braid-the-center-is-the-shift-s541.md): a common rotation is invisible to relative winding, just as rotations of unobserved modules disappear; here *independent* rather than diagonal rotations count.
- [19/37 elliptic Ferrers carry](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/elliptic_19_37_ternary_ferrers_20261208.md): order-three actions and residual signs live in different registers; in this rail the actual occupied slot is the register that decides whether the orbit can be divided out.
- [Neményi pressure periods](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/nemenyi-three-hole-pressure-period-rank.md): a visible collection of holes does not prescribe period rank; counting roots likewise need not prescribe the matching capacity.
