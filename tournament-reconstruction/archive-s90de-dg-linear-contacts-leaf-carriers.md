# Exact leaf correction for prescribed linear odd-cycle contacts

This completes the degree-one boundary of the [prescribed pair/triple discussion](https://github.com/eliottcassidy2000/each-problem/commit/a3209d6031b278f3b404440e2c16ef5acc98fe95). Work with a linear contact hypergraph H on names of distinct selected directed odd cycles. Each contact e has one mandatory site occupied by exactly e. Every other shared site must have its occupancy contained in some contact. This is a minimum for a prescribed incidence system, not an optimization over different hypergraphs representing the same unmarked graph.

Let d_i be the contact degree, call names of degree one leaves, and write q_e for the number of leaves of contact e. Let Z be the degree-zero names and U the names of positive even degree that have no incident contact carrying a leaf. For q≥1 define b(q) as the smallest number of sites other than a root in a tournament having at least q distinct directed odd cycles through the root. Set W to be the maximum savings of disjoint groups S⊂U of size at least two, each contained in a leaf-free contact, with weight |S|−1. Then the minimum host order, even for a strongly connected host, is
```
|H| + 3|Z| + sum_(e:q_e>0) b(q_e) + |U| − W.
```
For pair/triple contacts the local values are b(1)=2, b(2)=3, b(3)=4. In particular three leaf cycles at a single triple contact require five sites, not four. The result covers all permissible odd cycle lengths, not just a shortest-length family.

## Lower bound

Work on the union of the selected cycles. Each isolated cycle uses at least three private sites. All leaves of contact e are rooted at its mandatory site and cannot use other mandatory sites. Their union off the root needs at least b(q_e) sites. For different leaf contacts these sets are disjoint, since no shared site can serve leaves from two distinct contacts.

Each positive-even-degree name in U uses at least one nonmandatory site by parity. Choose one such site for each name. None can belong to a leaf union: a site with such a leaf could serve the given name only if it too belonged to that leaf's unique contact. Group the names by their chosen sites. The groups of size at least two lie in leaf-free contacts, are disjoint, and save at most W, so these choices use at least |U|−W sites. All four kinds of charged sites are disjoint. This avoids any trimming claim about long cycles.

## Attainment

At each leaf contact realize b(q_e) with a smallest rooted host and choose q_e rooted odd cycles for the leaf names. Every extra host vertex is used by a chosen cycle, since otherwise it could be deleted. Choose an outgoing neighbor h_e of the root on one selected leaf cycle. A positive-even-degree nonleaf with access to a leaf contact uses that contact's h_e as its single padding site, block-oriented root→h_e. There is no limit on reuse by other nonleaves at that contact, and they all prescribe the same arc. A core of odd degree at least three needs no padding. Cover U using an optimal group packing; each group uses one new shared site oriented consecutively after the mandatory site of its parent contact. Use private singletons for uncovered U and private triangles for Z.

Every nonleaf now has odd length at least three. Concatenate its contact blocks and any private site cyclically. Two nonleaf cycles can meet only at one contact by linearity; if they share its two sites they both traverse the root→padding arc. A leaf cycle shares at most those same two sites with any nonleaf and cannot prescribe the opposite orientation since the local rooted host has that arc. Thus all chosen cycles coexist in a tournament. Distinctness follows from the choice of rooted leaf cycles and from the at-most-two common sites for distinct nonleaf cycles, or a leaf and a nonleaf. Overlap-connected components are strong by their chosen directed cycles. If there is more than one component, orient cross-component arcs to make a cyclic chain (for two components use one distinct arc each way); each component has at least three sites, and no chosen cycle is changed.

At a root with s other sites, the number of directed triangles through it is at most floor(s²/4), by its incoming/outgoing split. On at most four sites there are no longer odd cycles. This proves minimality of b(1),b(2),b(3); attain each by one common out-neighbor and q other sites returning to the root. For larger permitted contact sizes a complete directed-tournament census on 3 through 6 sites, root fixed, gives maximum rooted odd-cycle counts 1,2,6,15. Thus b(q)=4 for 3≤q≤6 and b(q)=5 for 7≤q≤15. The census enumerates all labelled orientations and counts simple odd directed cycles starting at the fixed root, once each.

## Three historical lenses

- [S90de, chart versus converse pairing](https://github.com/eliottcassidy2000/math/commit/f4ff52bb433c262ffa141540e5aeb273929ec4d4) motivates enforcing distinct directed leaf cycles, not just multiple names on an identical vertex set.
- [S90df, exact labelled flip counts](https://github.com/eliottcassidy2000/math/commit/19e340ec76dd35faba2fd1b85918712e1425ed04) likewise separates named incidences from an aggregate graph. Here an edge count cannot recover the named contacted parent.
- Index 577 [S90dg](https://github.com/eliottcassidy2000/math/commit/fe9d3f1ab8ee9fd05434b5562591ee031c74b868) is metadata-only. The substituted third source is the [relation-code marginal-matching LP](https://github.com/eliottcassidy2000/math/commit/0f9d8ceeb4445daa2c9569b5c01224bd2c4e96df), a separate use of disjoint charged marginals; no runner conclusion is imported.
