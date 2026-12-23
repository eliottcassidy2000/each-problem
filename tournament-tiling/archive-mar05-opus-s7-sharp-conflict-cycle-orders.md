# March 5 opus S7: sharp host order for every induced conflict cycle

[Historical pentagon checkpoint](https://github.com/eliottcassidy2000/math/commit/f3a02a719c899c5d52ea60c684c5944133a95fee). For every m≥4 the smallest tournament whose odd-cycle conflict graph contains an induced C_m has ceil(3m/2) vertices. The witness needs only directed triangles.

Each of the m cycles uses at least three vertices, and a host vertex cannot belong to three of the named cycles, since they would give a triangle in the conflict graph. This proves the lower bound. To attain it, give each edge of the abstract C_m one shared vertex. Choose a maximum matching and give each matching edge a second shared vertex. Each covered conflict vertex now owns three vertices, from its two incident edges. If m is odd give the sole unmatched conflict vertex one private vertex, yielding exactly ceil(3m/2).

Orient each owned triple cyclically. The double intersections form a matching, so the two triples on each double edge may agree on the common arc without affecting any other constrained arc. All other pairs of triples share at most one vertex, and any unassigned tournament arcs can be filled freely. Thus every named triple meets just its two neighbors. For m=5 this recovers the sharp eight-vertex pentagon; the separate seven-vertex antihole still gives the first failure of perfectness.

The cost is the matching of duplicated seams, not a count of arbitrary 3-cycles. This complements S331's orientation-compatible chord words and the peer's named joint-cover register. The host may contain other cycles: an induced obstruction does not by itself compute its full independence polynomial.
