# Exact triangle-interchange metric and the five-fan pentagon geodesic law

Transfer 1168 from [Opus S203](https://github.com/eliottcassidy2000/math/commit/fc40314e91c29f80b27caa3600af00f9f89a0237), the Brualdi-Li interchange comparison. We give an all-order distance formula on the labeled score fiber and a literal pentagon model for shortest flips. This does not claim the quotient by isomorphism has identical distances.

## Triangle-reversal distance equals a cycle-decomposition deficit

For tournaments T,T' with identical named scores let D be the directed graph of arcs of T oriented oppositely in T'. It is Eulerian (divergence zero), simple, with no oppositely directed pair. Let c_max(D) be the largest number of simple directed cycles in any partition of its arcs, with c_max(empty)=0. Then the minimum number of directed-triangle reversals from T to T' is exactly

**dist_3(T,T')=|E(D)|−2c_max(D).**

Upper bound: reverse every cycle of a maximum decomposition, returning to T'. A directed l-cycle can be reversed by exactly l−2 directed-triangle reversals, using a chord between first and third vertices, and restoring that chord. If the chord already points from the third to the first, reverse the little triangle first and then the shorter (l−1)-cycle; otherwise reverse the shorter cycle first and then the little triangle. Induction works for every orientation of other chords; all non-boundary arcs are ultimately restored.

Lower bound: write F(D)=|E(D)|−2c_max(D). One directed-triangle reversal changes D to D' by removing k of its arcs (k in 0..3) and adding the opposite of the remaining 3−k arcs. Append the reversed triangle cycle to a maximum cycle decomposition of D. Cancel each of the k resulting antiparallel pairs. Cancellation between two distinct cycles leaves a closed walk which decomposes into at least one directed cycle, so reduces the cycle count by at most one. Cancellation within the same simple cycle is possible only for a length-two cycle, removing precisely one cycle. Intermediate cycles may have length two in the multigraph, but after all cancellations the resulting simple Eulerian D' contains none. Thus c_max(D')≥c_max(D)+1−k. Since |D'|−|D|=3−2k, F(D')−F(D)≤1. Reverse the argument to get absolute difference≤1. F(empty)=0, proving the lower bound. In particular the fiber is connected and its physical triangle metric is controlled by the *maximum* cycle decomposition, not merely by Hamming size.

Under the simpler score-multiset graph or upon quotienting by vertex permutations, one must minimize over compatible representatives and the allowed move type; the named metric here is for fixed scores and directed-triangle reversal.

## Literal 5-gon geodesics: six, eight or ten

Fix an actual directed pentagon 0→1→2→3→4→0 in T, and let T' reverse exactly its five arcs. Then D is one directed cycle and distance is three. Every shortest sequence uses three triangles in the pentagon, and their undirected boundary XOR is the pentagon. No spectator vertex can occur: three triangles have nine edge incidences, so exactly five boundary incidences plus four extra incidences are available. An external vertex appearing in just one triangle would contribute two odd nonboundary edges. If it appears in two triangles, both must have the identical two neighbors (otherwise some outside edge is odd), making those triangles identical and cancelling, leaving only one triangle unable to cover the pentagon. If it appears in all three triangles, at most three inside-only boundary edges occur. Thus spectators cannot help.

The three-triangle decompositions of a labeled pentagon boundary are exactly its five triangulations (all fan triangulations at a vertex). This can also be checked directly: the center triangle has one boundary edge and two chords, the other two triangles have two boundary edges and one chord each; each chord must occur twice. No other assignment of the two internal diagonal chords gives the required three triples. For each fan, the dual adjacency of triangles is a three-node path. In the orientation of the polygon boundary, each internal chord wants opposite directions in its two incident triangles. Its initial direction therefore forces which adjacent triangle must be reversed first. This gives a precedence orientation on a path, and any linear extension is physically legal since all outer arcs initially follow the boundary and previously used internal chords are reversed precisely when needed.

The fan has two permissible orders exactly when the two internal diagonals at its central vertex point in opposite directions (then both precedence arrows point toward or both away from the middle triangle); otherwise it has one. The five diagonals of the pentagon themselves form a 5-cycle, the pentagram. Let b be the number of its vertices with one incoming and one outgoing diagonal. Total shortest directed-triangle sequences is therefore **5+b**. The number of unbalanced diagonal vertices is the number of sign switches around that five-edge cycle, necessarily even. Thus b∈{1,3,5}; counts over the 32 possible chord directions are:

| shortest sequences | chord assignments |
|---:|---:|
| 6 | 10 |
| 8 | 20 |
| 10 | 2 |

Indeed choosing the even number 4,2,0 of sign switches determines the direction tape up to one global sign, giving 2*C(5,4), 2*C(5,2), 2*C(5,0). The maximal ten occurs exactly when the actual pentagram diagonals form a directed cycle (either direction). The combinatorial pentagon of five triangulations is precisely the associahedral pentagon; the physically realized shortest words retain its extra precedence register. This is a literal finite connection to the Mac Lane pentagon, not a new associativity obstruction or a proof of an open number-theory conjecture.

Independent finite check: enumerate 32 diagonal orientations preserving the directed pentagon; test all ordered triples of directed-triangle reversals, each checked in the updated board and requiring final board T'. Exact histogram:

```json
{
  "hist": {
    "6": 10,
    "8": 20,
    "10": 2
  },
  "rows": [
    {
      "chord": 0,
      "count": 6
    },
    {
      "chord": 1,
      "count": 6
    },
    {
      "chord": 2,
      "count": 8
    },
    {
      "chord": 3,
      "count": 6
    },
    {
      "chord": 4,
      "count": 8
    },
    {
      "chord": 5,
      "count": 8
    },
    {
      "chord": 6,
      "count": 8
    },
    {
      "chord": 7,
      "count": 6
    },
    {
      "chord": 8,
      "count": 8
    },
    {
      "chord": 9,
      "count": 8
    },
    {
      "chord": 10,
      "count": 10
    },
    {
      "chord": 11,
      "count": 8
    },
    {
      "chord": 12,
      "count": 8
    },
    {
      "chord": 13,
      "count": 8
    },
    {
      "chord": 14,
      "count": 8
    },
    {
      "chord": 15,
      "count": 6
    },
    {
      "chord": 16,
      "count": 6
    },
    {
      "chord": 17,
      "count": 8
    },
    {
      "chord": 18,
      "count": 8
    },
    {
      "chord": 19,
      "count": 8
    },
    {
      "chord": 20,
      "count": 8
    },
    {
      "chord": 21,
      "count": 10
    },
    {
      "chord": 22,
      "count": 8
    },
    {
      "chord": 23,
      "count": 8
    },
    {
      "chord": 24,
      "count": 6
    },
    {
      "chord": 25,
      "count": 8
    },
    {
      "chord": 26,
      "count": 8
    },
    {
      "chord": 27,
      "count": 8
    },
    {
      "chord": 28,
      "count": 6
    },
    {
      "chord": 29,
      "count": 8
    },
    {
      "chord": 30,
      "count": 6
    },
    {
      "chord": 31,
      "count": 6
    }
  ]
}
```

This strengthens the original observation that triangle reversals connect fibers but a quotient graph need not be complete; [score-only distance](https://github.com/eliottcassidy2000/each-problem/commit/8dc9836c6989ef6226dda5e778ccfafec1bfa5b2) is a different, coarser graph. No unrestricted Chan-Pak/Gilbreath result is inferred.
