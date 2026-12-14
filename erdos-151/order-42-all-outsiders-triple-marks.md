# Order 42: all outsiders fit the pair-and-triple mark test

**Proved, as a necessary test for a remaining case.** Suppose a graph on 42 vertices has maximum degree nine, an untouched degree-nine center v (all nine incident edges lie in triangles), and no safe ten-set. In the initial-neighborhood replacement model, **all 32 outsiders** can be included with only pair and triple marks. A mark-free family of at least ten outsiders gives an immediate contradiction. In particular, the marked hypergraph requires a vertex cover of at least **23**. This does not prove that such a cover must be smaller, or solve the order-42 or unrestricted problem. Order 43 was [closed separately](https://github.com/eliottcassidy2000/math/blob/33f62ac8f18cb2bac51f69e31c59399a135b3660/research/erdos151_untouched_center_order43_doubled_and_transversal_20261214.md).

The [bicircular/contact-mark atlas](https://github.com/eliottcassidy2000/math/blob/e2a0f517d1cd55bcefbc90a59eb1cacae97d8b66/research/fermat_erdos151_bicircular_support_and_clique_conflicts_20261214.md) considers only singleton/doubleton supports. We use the same common-parent exchange with all supports, retaining the higher contacts rather than deleting them before the test.

## An excess budget bounds the Helly witness size

Write S=N(v), let P_y be the exact S-neighborhood of outsider y, and put L=Σ_y |P_y|. A zero-contact outsider directly extends S. An outsider with one contact also extends S unless its incident edge is free. Thus the singleton outsiders are simple mates, at most one for each parent (otherwise replace that parent by two mates). Let w count them and call their parents simple. All other outsiders have at least two contacts. Since S has no isolate, L≤9·8−2·5=62. The total number of contacts above two at the nonsingleton sites is exactly
```
E = L−2·32+w ≤ w−2.
```

Suppose a family of supports has a minimal empty intersection of size h. For every member i there is a parent p_i contained in all the other members but not in i. These p_i are distinct, so each of the h supports contains at least h−1 parents. For h≥4 this spends at least **h(h−3)** units of E. At h=4 the exact-size-three members are the faces of a tetrahedron on the four named parents. At most E−4 of its faces can be larger than size three.

## A pair of exact tetrahedron faces forbids simple parents on their shared edge

Suppose the four outsiders realizing the minimal empty intersection are a clique, and two of them have exact supports {a,b,c} and {a,b,d}. If a or b is simple, remove a,b from S and insert these two outsiders and that simple mate. Every clique among the three new vertices extends by the omitted simple parent. The only contacts from the new sites to the retained S are the first outsider to c and the second to d. Each is nonfree: another vertex of the original four-clique also contacts that retained parent. No triangle in the replacement set can contain one of these contacts, because each new site has at most one retained contact and c,d each see just one new site. Hence this is a safe ten-set. Consequently the shared pair of *any* two exact faces must consist of nonsimple parents. If there are three exact faces, the union of their pairwise shared edges is all four named parents, so all four must be nonsimple.

First exclude w=9. There would be at least 3·32−62−2·9=16 exact doubleton outsiders. By the [all-contact support lemma](https://github.com/eliottcassidy2000/math/blob/21ac6008c7335220c75159946f144d2636a5d1cb/research/hadamard_erdos151_unmarked_center_order44_20261214.md) their pairs are distinct and form a triangle-free K(2,3)-free chart. On nine vertices 16 edges are impossible: the minimum degree-binomial sum at total degree 32 is 42, larger than the codegree budget 2(36−16)=40. Larger edge counts only worsen this inequality. Thus w≤8 and E≤6. Minimal empty intersections with h≥5 cost at least 10, so they cannot occur. For h=4:
- w≤5 gives E≤3, too little for any tetrahedron.
- w=6 or 7 gives E≤5, hence three exact faces and a requirement for four nonsimple parents, though at most three exist.
- w=8 gives E≤6. Two exact faces demand two nonsimple parents, though only one exists.

There is thus no minimal four-way empty intersection among the supports of any outsider clique in a counterexample.

## Smaller marks are enough, and the threshold is sharp for support families

Mark a pair only if its exterior edge is free and its two supports are disjoint. Mark any exterior triangle whose three supports have empty intersection. A family Y avoiding all marks may have nonfree pairs with disjoint supports; such pairs alone cannot be ambient maximal cliques. Every clique of size at least three in Y either has a common parent, or contains a witness of size two or three with no common parent. A size-two witness can be enlarged inside the clique to a marked triple. Thus all cliques of size at least three in Y extend through a parent. Replace R=∪_(y∈Y)P_y by Y. No new vertex sees the retained portion of S, and any marked-size clique remaining in the replacement has an ambient extender. In particular, if |Y|>|R| this is a safe expansion. If a cover of all marks had size at most 22, the remaining family would contain at least ten vertices and at most nine parents, giving the desired contradiction. The same argument applies to every subfamily with its full transversal rank, not just the bicircular special case.

The E=4 threshold is sharp for general support data: use four exterior sites with the four distinct triangular faces of a tetrahedron as supports, and make them a four-clique. Add one isolated exterior site with singleton support on a tetrahedron vertex. The five outsiders have four parents, no empty parent intersection in any exterior triangle, yet the four-clique has no parent extender and can be made ambient maximal. This is a counterexample to dropping the high-arity witness in unrestricted contact data, not a counterexample to Erdős #151.
