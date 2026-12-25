# Ω3 is a graph-cycle lattice on forbidden faces

Source [Opus S43b](https://github.com/eliottcassidy2000/math/commit/ca78083c7b478f04d4b531f86461d0046b01fa48) distinguishes individual doubly-transitive paths from cancellation chains. The entire cancellation bank has an exact integral graph interpretation.

For any tournament (or oriented graph) on n sites, use distinct-vertex paths. The allowed 3-path w=(a,b,c,d) has boundary

    (b,c,d) − (a,c,d) + (a,b,d) − (a,b,c).

The first and last faces are always allowed. Only the two internal faces may be forbidden; their coefficients have opposite signs. Form a directed multigraph separately for each ordered endpoint pair (a,d). Its vertices are the forbidden triples (a,x,d) that occur in these internal deletions, and a ground node *. For each 3-path:
* if both internal faces are forbidden, add an edge from (a,c,d) to (a,b,d);
* if only the negative face is forbidden, add an edge from that face to *;
* if only the positive face is forbidden, add an edge from * to that face;
* if neither is forbidden, add a loop at *.

The forbidden-row matrix is exactly the incidence matrix with the ground row removed from each endpoint block. A graph incidence row sum is zero, so removing its ground row does not change its kernel. In disconnected components not containing *, all their rows are retained. Therefore Ω3 is a direct sum of **integral cycle lattices** of those multigraphs. Its basis consists of all loops and all fundamental oriented circuits relative to any spanning forest. Every basis coefficient is ±1. Every simple fundamental circuit has length at most n−1 (at most n−2 possible middle-site faces plus ground), including parallel-edge two-cycles. This gives a constructive bounded-support Ω3 basis even where individual allowed 3-paths fail to lie in Ω3. It also proves every nonzero Smith factor of J3 is 1 and base change in Ω3 is exact over any field.

For tournaments the nonground graph is bipartite: negative faces have a↛x, x→d; positive faces have a→x, x↛d. The types cannot coincide, and each middle site supplies at most one forbidden row for a fixed pair a,d. Edges within this bipartite block are determined by the actual relation b→c, so this is a named interaction graph, not just a dimensional rank estimate.

## Census

Independently enumerated all 3-paths and raw forbidden bitset columns over F2 for all labeled tournaments through order 6. A forest of endpoint graphs gives the cycle count by incrementing once for every non-tree edge and ground loop. It agrees exactly with |A3|−rank J3. Also tracked the longest circuit length in the lexicographically generated forest.
[
  {
    "n": 4,
    "checks": 64,
    "maxFundamentalCycle": 0,
    "minOmega": 0,
    "maxOmega": 1
  },
  {
    "n": 5,
    "checks": 1024,
    "maxFundamentalCycle": 3,
    "minOmega": 3,
    "maxOmega": 10
  },
  {
    "n": 6,
    "checks": 32768,
    "maxFundamentalCycle": 4,
    "minOmega": 9,
    "maxOmega": 33
  }
]

There are 33,856 boards in this n=4..6 census. The largest fundamental circuit encountered is of length four, even though a particular filling in a selected basis may require many such circuits.

This does not alone prove H2=0. The next matrix consists of the *allowed* boundaries of these graphic circuits, and its image must be compared with the primitive degree-two cycle lattice; saturation of J3 is not saturation of that image. Compare the [actual relative rank audit](https://github.com/eliottcassidy2000/each-problem/commit/c57fe951686b4a4a0639bb71ea7da0a53b7a790b): the nearby absolute and quotient rank questions have different targets. This also explains why unit elimination succeeded repeatedly in the earlier Paley 7 and 11 forbidden banks through degree 3; in higher degrees a forbidden column can have more than two entries, so the graph theorem alone does not apply there.
