# Transfer 241/5415: S56 mirror-compatible circulation routes

Source [S56 cycle moves](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session56_rmq_lca_connections_20261025/cycle-moves/REPORT.md) explicitly leaves the mirror-coupled guard open. The following is a bounded-size bundled move theorem, not proof that individual triangles and quadrilaterals suffice.

Let G be any free undirected edge graph invariant under an involution R. Orientations D,E satisfy R(D)=D^op and R(E)=E^op, and identical labelled outdegrees. Locked edges in an ambient tournament agree between D,E and their free complement is R-invariant. Let r be the number of two-element vertex orbits. All physical maps preserve both scores and the very same involution.

## Exact quotient and constructive route

The disagreement arcs in D are balanced, and R pairs each directed arc x→y with Ry→Rx. At each representative vertex v of a two-element orbit, choose the sign + for an outgoing disagreement arc, − for incoming. Its partner vertex has the opposite counts. Each edge orbit contributes either two signed ends at two representative vertices (one sign at each, both signs allowed), or one signed end at a representative (an edge joining a mirror pair, or a pair of edges incident to a fixed vertex). A fixed-to-fixed edge is impossible in a self-converse orientation. A paired edge orbit cannot have two ends at a single representative, because an edge between the two paired vertices is itself fixed. No nonempty single column is balanced.

At every quotient vertex the sum of all end signs is zero. Hence choose any bijection between its plus and minus ends. Each edge orbit is a two-ended segment or a segment terminating in a free tip, and the paired ends concatenate segments into disjoint closed trails or open trails whose tips come from single-ended orbits. All segment occurrences are used exactly once. Every component gives a balanced set of edge orbits. The fixed vertices in the physical graph are automatically balanced because each paired orbit contributes one incoming and one outgoing edge there.

A component need not be small initially. On a trail each internal transition has state (quotient vertex, sign of arriving end); departure uses the opposite sign. If two equal states recur, the intervening closed segment is itself balanced (the departing sign at the earlier transition is opposite the arriving sign at the later one). Removing it leaves another balanced trail or cycle. Repeat until states are distinct. There are precisely 2r possible states, so each closed packet has at most 2r edge orbits, and each open packet at most 2r+1. This also applies to an irreducible balanced support: if its first pairing produces multiple components or a repeated state, it splits. Every packet has at least two orbits. Lifting back and reversing all physical arcs of a packet simultaneously preserves mirror symmetry and all vertex degrees. It touches only disagreements, so each step is legal, and iterating reaches E. Thus a route using at most floor(number of disagreeing orbits/2) moves exists, each involving at most 2r+1 orbits (at most 4r+2 physical edges). Each packet is a union of directed cycles, but reversal must be simultaneous; the individual cycles need not respect R. Mirror-symmetric legal cube moves need not be induced ordinary graph cycles.

The theorem works with an arbitrary R-stable set of locked edges, not merely forest locks. There is also a linear lower bound on packet size for arbitrary free graphs: choose r representative vertices forming a path of r−1 paired edge orbits with opposite end signs, and a single-ended mirror-pair edge at each endpoint cancelling the one remaining imbalance. The endpoint equations force both half-edge choices to agree with the adjacent edge; internal balance forces propagation along the path. The unique nonempty balanced support has r+1 orbits. The free graph may be embedded in a complete self-converse board by choosing one direction per remaining orbit, then locking these edges. Thus no uniform fixed packet cap works for unrestricted mirror-stable locks. This does NOT prove the analogous lower bound for a single locked Hamilton path.

## Independent small full-tournament census

Take R(i)=n−1−i, ascending forward arcs as reference. Every edge orbit under reversing labels has one bit, as R-converse symmetry requires both ascending reference edges to have the same bit. Count every pair of distinct same-score boards and find whether their disagreement support admits a proper nonempty balanced orbit subset; if not it is irreducible. Results:
```json
[
  {
    "n": 2,
    "orbits": 1,
    "states": 2,
    "fibers": 2,
    "pairs": 0,
    "max": 0,
    "witness": null
  },
  {
    "n": 3,
    "orbits": 2,
    "states": 4,
    "fibers": 3,
    "pairs": 1,
    "max": 2,
    "witness": [
      1,
      2
    ]
  },
  {
    "n": 4,
    "orbits": 4,
    "states": 16,
    "fibers": 12,
    "pairs": 4,
    "max": 3,
    "witness": [
      2,
      12
    ]
  },
  {
    "n": 5,
    "orbits": 6,
    "states": 64,
    "fibers": 21,
    "pairs": 116,
    "max": 4,
    "witness": [
      4,
      49
    ]
  },
  {
    "n": 6,
    "orbits": 9,
    "states": 512,
    "fibers": 136,
    "pairs": 1576,
    "max": 5,
    "witness": [
      6,
      145
    ]
  },
  {
    "n": 7,
    "orbits": 12,
    "states": 4096,
    "fibers": 251,
    "pairs": 89960,
    "max": 5,
    "witness": [
      8,
      3137
    ]
  }
]
```
Witness masks refer to edge orbits discovered in lexicographic (i,j), i<j order. Score vector is sum of signed incidence columns (2d^+−degree). The largest irreducible packet through order 7 has five orbits, already attained at n=6; count 91,657 same-score pairs across n=2..7. This tests the packet bound and demonstrates why mirroring one ordinary short cycle need not span all irreducible monotone differences. It does not certify a geodesic threshold for the complete free graph.

## Three historical registers and peer connection

- [S56 valuation LCA](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session56_rmq_lca_connections_20261025/valuation-lca/REPORT.md): keep marked state, not merely traversal length; here sign is part of the state.
- [S56 shared-assignment join](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session56_rmq_lca_connections_20261025/correlated-gluing/THEOREM.md): the physical mirror edge is one shared choice, not independent copies of a row.
- [S56 tournament hierarchy](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session56_rmq_lca_connections_20261025/tournament-hierarchy/REPORT.md): the incidence/Hodge quotient keeps the complementary circulation; here two signed ports generate the literal orbit moves.
- Peer [typed site arm kernel](https://github.com/eliottcassidy2000/each-problem/commit/607511b86fe604bca2a65c7dcd8ea91f470dc81b): endpoint type controls local kernel. In this problem single-ended orbits and two-ended orbits must likewise not be identified.

No Hamilton-count congruence, dyadic guard, or full metagraph is established.
