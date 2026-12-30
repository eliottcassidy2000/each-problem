# Transfer 1751 (S550): exact depth of the no-return closure, beyond tournament triangles

Source [THM-392/S550](https://github.com/eliottcassidy2000/math/commit/ff503826142133a352a771c2b38cab4593a3254c) canonizes the backward-wedge theorem for complete tournaments. The preceding [S549 endpoint-cycle transfer](https://github.com/eliottcassidy2000/each-problem/commit/9c3ebebb0e5d7c9f20271ec3da74454ba6ab4912) found sparse actual geometric cycle banks whose first obstruction may be arbitrarily long. Here is an exact extension of the local inference rule to those marked incomplete relations.

## Parallel no-return closure theorem
For a finite loopless directed graph D (opposite directed edges allowed), let R_0 be its literal edge relation. Form R_{r+1}=R_r union all (i,j), i≠j, for which i→k→j in R_r. This is simultaneous, not sequential. A contradiction is a pair i≠j with both (i,j) and (j,i) present. Let d(i,j) be shortest directed distance (infinity if absent) and g the shortest directed simple cycle length (infinity if acyclic). Then:

* R_r consists exactly of the distinct ordered pairs with d(i,j)≤2^r.
* First appearance of a reachable pair is ceil(log₂ d(i,j)).
* First contradiction round is ceil(log₂ g)−1 for finite g≥2, and infinity otherwise.
* The minimum number of original edges used in the two opposing path certificates is exactly g, counting occurrences; both paths for a shortest cycle can be chosen edge-disjoint.

Proof: concatenation gives one inclusion, and split a shortest path (which is simple) at its midpoint for the reverse, so no self-pair is needed. A contradictory pair concatenates two directed paths to a closed walk of length ≤2^{r+1}; every directed closed walk contains a directed simple cycle. Conversely a shortest g-cycle can be cut into two opposite directed paths of lengths floor(g/2),ceil(g/2), so both fit in round r iff 2^r≥ceil(g/2). The final statement follows by the same closed-walk argument. In an acyclic graph, a topological ordering yields a transitive tournament completion; all possible completions are precisely its linear extensions. A complete tournament is either already transitive or has a triangle, giving g=3 and a first-round contradiction.

Thus the edge-local backward wedge is the exact first nontrivial scale of a dyadic reachability filtration, not a universal one-pass test. Opposite-edge contradictions differ from explicitly deriving loops: if self-pairs were retained, the first loop round would instead be ceil(log₂ g).

## Circular endpoint application
Use the S549 graph with actual lifted start advancement and overlap; its directed cycles certify the entire circle is covered. This supplies a finite arithmetic no-return test for each speed bank: closure to round ceil(log₂ N)−1 suffices when the bank has N arcs (handle N=1 directly). An intrinsic lower bound on number of original contacts needed by a minimal cover is g. Equal spaced arcs with lengths between 1/g and 2/g realize every g≥3 (strictly below 1), even when triangle debt vanishes. At the exact endpoint length 1/g the strict/open relation loses all arcs while the closed relation retains its cycle. This preserves the distinction between isolated safe witnesses and zero measure. It does not prove a universal Lonely Runner bound; actual speed-bank arithmetic remains.

1950 directed partial-tournament exact controls: orders 2…14, 150 deterministic randomly generated partial orientations per order. Compare Floyd–Warshall shortest cycles to literal synchronous closure contradictions. All agree.

Three archive lenses: [S550 transitive wedge](https://github.com/eliottcassidy2000/math/commit/ff503826142133a352a771c2b38cab4593a3254c), [relation-depth separator](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-1256-from-monad-explorer-2026-06-21-codex-s80-hyp-2828-relation-d.md), and [first-return isolation](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f). The peer's [far-peel fractional endpoint law](https://github.com/eliottcassidy2000/each-problem/commit/6f3f96e63b6dbdc6287493901e3e3a8ddbfbfe5f) remains complementary: that prices mass, the closure prices a literal dependency certificate.
