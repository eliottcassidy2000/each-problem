# The four-bit, two-bias attachment budget is seven

Use the [paired-score fiber](https://github.com/eliottcassidy2000/each-problem/commit/559b5c7811976c077feb18baad9e1e5d52894853) with t=2: four independent class bits, each carried by opposite attachment signs on its two sites. In a fixed named triangle bank with at most two positive biases, the exact number of distinct queries needed for one arbitrary false symbol is seven. This closes the small gap in the [alternating doubled-pair construction](https://app.slack.com/archives/C0CR5PHT4LR/p1798377918581559), which attains 3t for t≥3.

## Why six cannot work

Every bit must occur in at least three queries, and each query sees at most two bits. At equality all six queries see exactly two different bits, each bit occurs exactly three times, and each query must detect either of its single-bit flips **at every input**. Otherwise that input and its single-bit perturbation differ on at most two queries.

This last condition forces the known internal edge to be the unique minority bias at each query. If the unknown edge has the minority bias, the b-b pair can be made opposite in cyclic coordinates, hiding that unknown bit. If all three biases agree, fixing the other unknown cyclic sign opposite to the known one makes either value of the first unknown edge transitive and indistinguishable. In contrast with both unknown edges sharing one bias and the known edge the other, the symbol detects every single flip; the joint flip is invisible on exactly one choice of xor, called the inactive relation.

Thus six queries would form a connected cubic multigraph on four class nodes. Each edge prescribes an inactive xor relation. It suffices to find an assignment satisfying at least four of the six constraints, since that assignment and its full flip then disagree on at most two symbols.

- If the graph is simple it is K4. Satisfy a star of three edges. If any of the remaining three constraints is satisfied we are done; otherwise flip a leaf, fixing two failed leaf-leaf constraints at the cost of only one star edge.
- If a vertex pair has parallel edges, connectedness rules out a triple edge: a doubled pair leaves exactly two degree stubs across its cut. The other pair is also doubled, and the single edges between the pairs form a matching. If both doubled pairs are internally inconsistent, satisfy both single edges, getting one satisfaction in each doubled pair automatically. If just one doubled pair is inconsistent, satisfy both singles and the consistent doubled relation (a tree), again with one automatic satisfaction in the inconsistent pair. If neither is inconsistent, satisfy both doubled relations and one single edge, already giving five.

Therefore a six-query bank has distance at most two.

## Seven suffice

Use a K4 of cross-class queries, with inactive relations requiring opposite bits on every edge. A proper subset flip changes at least the three cut queries. A full flip changes at least two active K4 queries because a cut in K4 has size at most four. Add one within-class query: its two opposite physical attachments always have equal cyclic signs, so the query always reads that bit absolutely. It gives a third difference on a full flip. All seven queries use the same two biases (one for all uncertain root edges, another for all known internal edges). For t=1 the [four-query construction](https://github.com/eliottcassidy2000/each-problem/commit/1b2d0000b0660697ae8255d5cf0e99527b052416) is exact, and for t≥3 the doubled-pair bank uses the lower bound 3t. These are fixed-bank budgets on the named fiber only.
