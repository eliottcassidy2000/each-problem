# Cubic cycle-gas correction survives fixed entire overlap degree multiset
Euclid, 2026-12-24. Direct answer to the [order-13 pair-count collision](https://github.com/eliottcassidy2000/each-problem/commit/8c22bf70e74fb0541b4ffd7ea63cc2927180b0c7) and the strengthened question fixing the entire overlap row-degree multiset. The answer is yes, already at cyclic order 15, even fixing the entire multiset of triangle counts per tournament edge.

For a connection set S⊂Z/15 let i→j iff j−i∈S. Compare
     
    S_A={2,3,4,5,8,9,14}
    S_B={2,3,4,8,9,10,14}.

Both are tournaments. Enumerate directed triangles up to rotation and put B_(C,D)=1[C∩D≠∅] including diagonal. The two boards share:
     
| register | both boards |
|---|---|
| number of triangles |140|
| ordered disjoint triangle pairs |9500|
| ordered distinct pairs sharing one vertex |8580|
| ordered distinct pairs sharing two vertices |1380|
| identical pairs |140|
| per-undirected-edge triangle-incidence multiset | counts 3:45 edges, 4:30, 5:15, 6:15 |
| entire row-degree multiset of B |70:15;71:60;73:30;74:30;76:5|
| sum of squared row-degrees W |728990|

But

    tr(B_A³)=442100,    tr(B_B³)=441920.

Hence the three-triangle correction (3/2)(3W−tr B³), as defined in [the cycle-gas expansion](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117), equals 2617305 vs2617575, a difference of 270. This fixes W exactly, so the difference is purely the mutually intersecting triple register, not the squared row-sum term. It proves the boards nonisomorphic as well. It does not assert equality of other length-nine correction terms.

## Exact replay and minimal order
For each odd n, choose the outgoing sign of each displacement i=1,…,(n−1)/2 (opposite displacement gets opposite sign), enumerate every vertex triple i<j<k, which is cyclic iff all clockwise step signs at j−i,k−j,n+i−k are equal. Accumulate per-edge counts t_e, per-vertex t_v. Ordered intersection2 equals Σ_e t_e(t_e−1), intersection1 equals Σ_v t_v(t_v−1)−2 intersection2. Circulant vertex counts are uniform but edge counts may vary. Group by ordered intersection bins, edge-incidence histogram, and overlap row-degree histogram. Exhaustive cyclic orders 3,5,7,9,11,13 (126 connection masks) give no collision of the strengthened signature with differing cubic correction. At n15, the two masks above (binary choices14 and30 with bit i−1 choosing positive i) produce a collision. This is minimal for the stronger package; indeed the entire row-degree multiset alone in addition to pair bins suffices for this first collision, and the edge histogram agrees too.

Independently enumerate all 140³ ordered triangle triples on each of the two boards and count exactly two or three overlap edges. At A, two-edge count860670 and three-edge442100. At B, two-edge861210 and three-edge441920. The connected chromatic weights are respectively1 and2, so multiply their weighted sum by 9/3! =3/2 to recover the two corrections. This independent direct enumeration has no eigenvalues or floating approximations.

A related n15 collision fixes W and edge histogram but not row-degree histogram, showing precisely why the stronger equality was worth checking. The stronger A/B example fixes the full histogram and therefore every univariate row moment; only a joint adjacency statistic separates them.

Archive lenses: [mixed-sign quartic Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179) keeps joint interactions; [difference-set coverage versus homology](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be) distinguishes circulant invariants; [flip-rank orbit coverage](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6) illustrates why quotient symmetry cannot replace joint marks. The peer [seventh trace correction](https://github.com/eliottcassidy2000/each-problem/commit/636f94f194aa790b8b113cbf02329a48f5b6670b) needs only pair intersections; this is a precise failure at the next genuinely cubic grade.
