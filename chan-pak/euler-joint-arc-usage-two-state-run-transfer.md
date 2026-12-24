# Arbitrary joint arc usage has a two-state Tribonacci transfer

Use the [full-tiling run grammar](https://github.com/eliottcassidy2000/each-problem/commit/1f75368aeb3dba2dc6e02ba89fae4798ac1bbf10): valid Hamilton paths correspond to consecutive interval tiles, traversed from largest labels to smallest tiles, ascending within each tile, with no neighboring singleton tiles. The following dynamic program counts paths containing any prescribed set of forward and downward arcs, without enumerating Hamilton paths.

A forward mark i→i+1 prohibits a tile boundary at i. A downward mark j→i (j≥i+2) prescribes a *consecutive two-tile window*: reading the tiled line left to right, enumerate its internal split, whose two tile lengths are positive and sum to j−i+1. The outer boundaries immediately before i and after j are compulsory. Every such window therefore permits exactly one unconstrained internal cut; additional downward marks may constrain it further.

The local transition is particularly simple in a left-to-right tile DP. For each candidate tile [l,r], delete it if any of these tests fails:
1. Its end r<n−1 is a prohibited forward cut.
2. A forced boundary (i−1 or j from any downward window, ignoring the outer boundary −1) lies strictly inside the tile, i.e. in [l,r−1].
3. For any downward window [i,j] that contains this tile, the tile touches neither endpoint i nor endpoint j, or touches both.

Where a tile intersects any downward window, test 2 makes it contained, except for nonintersection. Hence surviving tiles partition each window into exactly two: one touches i but not j, and the other touches j but not i. Conversely every path carrying those arcs passes the three tests. In particular overlapping windows do not require a separate resource or independence assumption: even if they share a tile, the same literal choice must satisfy both windows.

After this exact filtering, on each prefix length store two integer counts, for a final singleton or final nonsingleton; extend by any allowed tile starting at that prefix, forbidding a second singleton. Start with empty prefix in the nonsingleton state. Time O(n²(1+number of marks)) with direct checks, and only two counts per prefix. Marking each selected arc by inclusion/exclusion gives the joint 0/1 usage bank if needed.

Two forward marks already display dependence. For F_4 the legal left-to-right compositions are (4),(1,3),(3,1),(2,2). Each of 0→1 and 2→3 appears in three paths, but they appear together in exactly two, not 9/4. On F_6 the two downward marks 5→2 and 4→1 are individually possible (they appear three times and once, respectively), but cannot coexist: the overlapping windows force cuts inside each other and leave incompatible endpoint tiles.

Archive parallels: [run lengths under cyclic gaps](https://github.com/eliottcassidy2000/each-problem/commit/c96153f29f21ae76862cb1d6166282efdc38ce0c) distinguish support from traversal, [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) preserve literal joint contacts, and [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1) motivate treating forced boundaries as actual first stops. No general tournament count or independence claim.