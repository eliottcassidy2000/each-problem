# S20z: level-component and isomorphism equivalences are incomparable

[Actual S20z](https://github.com/eliottcassidy2000/math/commit/4497dc730d9c99fcf3108b9358274c1378a7b812), script/output and messages read. The source code correctly counts level components but its final hard-coded prose reverses partition comparisons. Independent replay of all labeled n5 masks, canonical relabeling and equal-H BFS gives:

|H|number and size of level components|
|--|--|
|1|1 × 120|
|3|40 × 1, 40 × 2|
|5|10 × 24|
|9|1 × 240|
|11|30 × 4|
|13|120 × 1|
|15|64 × 1|

Total 306 discrete level components, 12 isomorphism classes. The equivalence relations are NOT ordered by refinement: H9's connected level component contains two distinct isomorphism classes, while at H13 a single isomorphism class splits into 120 singleton level components. Nine out of twelve classes meet more than one component. The common coarsening can be obtained by allowing both same-level arcs and relabelings; neither quotient alone is it. The actual Reeb graph of a continuous piecewise-linear interpolation may involve further intermediate heights, so the table is specifically the discrete equal-value cube-edge contraction.

The source's "almost DAG" count has no down edges because it sorts classes by H and orders unordered pairs by class index. This is tautological for every scalar function, not a consequence of even Walsh degrees. The true orientation toward strictly increasing H is always acyclic, independently of label symmetry. Its BFS of single arc flips preserving sorted scores is not the standard triangle-reversal interchange graph preserving all named scores: a single arc flip necessarily changes two labeled scores. No WQO or finite obstruction theorem for arbitrary tournament hereditary classes follows from those definitions.

Replay lexicographic directed-edge masks for n5, enumerate all 120 relabelings to canonical minimum, count H by subset DP, flood same-H edges with XOR 1<<k; tally component size and number of canonical forms. This corrects the actual finite comparison independently of analogies to Morse or geometric tilings.
