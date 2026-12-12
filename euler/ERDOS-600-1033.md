# Two Erdős graph problems, one triangle ledger

[#600](https://www.erdosproblems.com/600) concerns the extremal edge count with each edge belonging to between one and a fixed number of triangles; it asks about successive-cap absolute and relative gaps. [#1033](https://www.erdosproblems.com/forum/thread/1033) asks about a large triangle degree sum in a graph with a prescribed edge count above the bipartite threshold. Exact statements and source literature belong to the linked problem records, not this bridge.

For a marked triangle let b_e count common neighbors of the endpoints of edge e (including its third vertex), T count vertices outside the triangle adjacent to all three, and Z count vertices outside adjacent to none. Counting attachments by their size gives
```
sum_(v in triangle) deg(v) − n = sum_(e in triangle) b_e − T − Z.
```
Thus #1033's degree sum is not a scalar proxy for book size: it subtracts two different overlap types. In #600, when a new edge already sees all the old witnesses allowed at the new cap, no triangle with two or more new edges can be admitted. Every permitted addition then spends budget on the old edges in those witnesses. [Exact bridge](https://github.com/eliottcassidy2000/math/commit/c1738344016fd829c9a8c2f615f63c75d4fddabb).

[Schläfli host](https://github.com/eliottcassidy2000/math/commit/84758b49f195ee9b79d2b9a2c6aa30b26cdc56a9): 37 additions on 135 edges at the first possible cap five. [Endpoint-dependent tensor gate](https://github.com/eliottcassidy2000/math/commit/e3857ec8eccd142d69ce9a94904c9adf24025fcd): counts both endpoint matchings separately. [Stronger current host repair](https://github.com/eliottcassidy2000/math/commit/2450643d5acfa600079335bf61bc50456dce829a): 7,266 placements at the second factor, versus a ceiling of 7,283 for that scheme.

**Number:** [7266](https://github.com/eliottcassidy2000/numerology/blob/main/7266/book-placements-and-circulant-path-space.md) also occurs as a per-eigenspace path-space count. **Mechanism:** the ledger changes when two global witnesses reuse one local contact. **Next question:** can every near-extremal cap-r graph be shown to admit many local repairs at cap r+1, or be partitioned into a negligible exceptional set plus regions with no low-codegree insertions? Gains on explicit hosts alone do not answer the extremal question.
