# Exact regular Ω3 excess: rooted contact cycles and a sharp seven-site DT separation
2026-12-29. Transfer of [Opus S44](https://github.com/eliottcassidy2000/math/commit/17c632fd33fac3c69e9b65933c7ddad211799375), which investigated forbidden-face ranks. The literal [rooted H1 contact graph](https://github.com/eliottcassidy2000/each-problem/commit/3f8bb88d01d63b0b327df5785389f7ca2ce23f01) and [DT mediator quotient](https://github.com/eliottcassidy2000/each-problem/commit/00e2d8f2c860e0cf84680042fe6383a27977ff46) give a new exact comparison of path conventions.

For each vertex v let G_v be the bipartite graph of contacts b→c, b∈N+(v), c∈N−(v). Include only incident vertices (or include all, counting isolated components accordingly). Then
```
Ω3_regular(T) = Ω3_distinct(T) ⊕ ⊕_v Z1(G_v;Z).
```
The second summand sends edge bc to repeated-endpoint path v b c v. This is an equality of free chain modules and an integral splitting, not of higher homology. Its dimension excess is Σ_v (edges−vertices+components). On the summand the boundary is z↦Σ_{bc} z_bc( b c v − v b c ).

Proof: a regular tournament 3-path can repeat a vertex only at positions 0 and 3; distance-two repetition would require a digon. Such paths are exactly directed triangular loops vbcv. Their forbidden faces are vcv and vbv, with signs − and +; these cannot occur in a distinct-vertex path boundary. The coefficient conditions are exactly the signed incidence equations on G_v. The remaining faces are allowed distinct 2-paths. The old and repeated forbidden registers thus separate integrally, and incidence spanning trees give the rank independently of characteristic. This is the explicit regular-only part of the endpoint-block law.

**Doubly regular corollary.** At order 4h+3, each G_v is (h+1)-regular on two shores of size 2h+1 (count common directed mediators). It is connected because two components would each require at least h+1 vertices on each shore. Thus the per-root regular excess is h(2h−1). This adds 1 at Paley-seven (regular per-root Ω3=10) and 6 at Paley-eleven (regular per-root Ω3=76) to [the distinct Ω3 formula](https://github.com/eliottcassidy2000/each-problem/commit/9334ef30fa1af0a958f463b5d7e625e55aaf346d). This law holds for all doubly regular tournaments, not just prime ones.

## When does this extra boundary require new non-DT relations?
In every tournament of order ≤6 the boundary of a regular-only Ω3 chain lies in the integral DT span. Indeed the complete [six-vertex integral census](https://github.com/eliottcassidy2000/each-problem/commit/00e2d8f2c860e0cf84680042fe6383a27977ff46) gives Z2=DT except its two named defect classes; both have forest contact graphs at every vertex (checked by their adjacency lists). The smaller cases have Z2=DT by direct small-order checks (or apply the six-site census to source extensions; the following finite check explicitly suffices). A replay of all 32,768 six-site boards finds 15,120 with positive regular-only excess, sum of excesses 21,120, and no DT rank increase. For n≤5 the same enumeration has no DT deficit.

At n=7 the DT-span assertion fails. In the lexicographic pair mask 1702230 the arcs are
```
02 03 05 10 12 14 23 24 25 26 31 34 35 40 46 51 54 56 60 61 63
```
The six-term repeated-root contact cycle
```
6356 − 6056 − 6346 + 6146 − 6126 + 6026
```
has zero forbidden part, but its boundary is not in the DT span. Unit pivots give raw ∂2 rank 36 on 61 allowed 2-paths; Z2 rank 25; DT rank 24. Adding this repeated-root boundary increases rank to 25, with all pivots units and zero remainder. However the distinct three-term chain
```
1463 − 1263 − 1403
```
has zero forbidden part and supplies the same missing primitive direction modulo the DT span (both extensions are saturated rank 25). Hence this is **not** a distinction between the actual H2 groups, which both vanish integrally on this board. It shows the repeated endpoint contributes an actual non-DT relation, already at seven vertices; one cannot identify it with a DT-only correction. The extra path uses a six-cycle in G_6, and the alternate repair uses different endpoint blocks.

The complete exact n≤6 rank formula and seven-site explicit chain give a new finite fence. For all tournaments the open issue is whether the entire regular-only boundary always lies in the distinct Ω3 image. That is weaker than proving H2=0; the witness above shows why restricting to DT is too strong.
