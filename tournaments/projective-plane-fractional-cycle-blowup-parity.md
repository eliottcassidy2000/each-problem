# A fractional cycle gap repaired on even blowups only

Follow the [exact cycle-partition metric and blowup criterion](https://github.com/eliottcassidy2000/each-problem/commit/a2d1c6a526bd7c4c721d0bf303470c9fae565b9a). Here is a literal Eulerian difference graph whose integer and fractional optima differ. Uniform even blowups repair the lack of an exact triangle partition, and every odd blowup retains it. This is an obstruction/remedy for labeled triangle-interchange, not reconstruction from spectra.

Use the ten triples
123, 124, 135, 146, 156, 236, 245, 256, 345, 346.
Take the 31 nonempty faces of this abstract complex as vertices, in three classes according to size. For each inclusion of faces of unequal size, take the corresponding arc oriented 1→2, 2→3 or 3→1. Every directed triangle is exactly a full flag v⊂e⊂f. There are 60 flags and 90 arcs, each arc in exactly two flags (check the original fifteen size-2 faces each occur in two of the ten triples). Thus half a copy of each flag is a fractional triangle partition and also proves Eulerian degree balance. The fractional cycle packing value is exactly 90/3=30.

The graph on flags sharing one arc contains the following explicit odd cycle of length fifteen, shown as v/e/f:
4/45/345 → 4/45/245 → 4/24/245 → 2/24/245 → 2/24/124 → 2/12/124 → 1/12/124 → 1/12/123 → 1/13/123 → 1/13/135 → 3/13/135 → 3/35/135 → 3/35/345 → 3/34/345 → 4/34/345 → 4/45/345.
In a uniform t-fold blowup every directed triangle still projects to a flag, since arcs only go between size classes and an original face contains no internal arc. Let n_f count lifted triangles projecting to flag f. On each shared coarse arc between f and g, a full partition requires n_f+n_g=t². Traversing the odd cycle requires 2n_f=t², impossible for odd t. In particular the original integer cycle packing has at most 29 components.

## Exact repair at t=2

Write fiber labels as bits. On each coarse arc give one of its two adjacent flags one parity class x+y=ε and the other flag the complementary class. An individual flag lifts to exactly two triangles that exhaust its allotted pairs iff the XOR of its three edge parities is zero. Begin with arbitrary choices of which flag receives parity zero on each arc. The sum of all 60 face syndromes equals the number 90 of arcs modulo two, hence is zero. The shared-flag graph is connected: its explicit breadth-first search reaches all 60 flags. Choosing a spanning tree of that graph, fix each leaf's syndrome by changing its shared-arc assignment with its parent and removing the leaf. Even total syndrome leaves the last one zero. Every lifted arc then belongs to exactly one lifted triangle. Direct bit replay checks all 360 arcs and 120 triangles. For t even, blow each vertex of this two-fold lift up by t/2 and use the three-index Latin-square lift for each already directed triangle. For t odd the preceding contradiction still applies.

A concrete graph with two distinct full labeled tournament realizations is obtained by orienting missing pairs arbitrarily to get T and reversing all D-arcs to get U. The completed tournaments have the same named scores because D is Eulerian. Complete uniform blowups with identical internal fibers on both sides have differing graph exactly D[t]. Their labeled interchange distance is exactly 30t² for t even and at least 30t²+2 for t odd. The exact excess for odd t is not computed.

Conceptually this is the barycentric face chart of the six-vertex projective-plane triangulation, but neither the topology identification nor an external classification is needed for the proof: the ten triples and explicit odd cycle suffice. The \(\mathbb F_2\) gluing test is on shared arcs, not on a spectrum or summed triangle count.
