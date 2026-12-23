# March 5 S16: the first subdivided claw needs exactly ten vertices

[Historical real-root analysis](https://github.com/eliottcassidy2000/math/blob/3e8cdb4042cc2a2fbccace8e4293298cd6144361/01-canon/theorems/THM-020-real-roots.md) reports no induced S_(2,1,1) at order nine and many at ten. This boundary is exact for the **full** odd-cycle conflict graph, not merely the triangle-only subgraph sampled in parts of that note.

Let X be the claw center, A and B its two short leaves, and X—Y—C the subdivided arm. The cycles A,B,C are pairwise disjoint. Each needs at least three vertices, so an order-nine host requires that they be triangles partitioning all vertices. Since Y is disjoint from A and B, its support must be the same three vertices as C. A tournament supports at most one directed cyclic triangle per triple, up to rotation. Thus Y cannot be distinct from C. Smaller hosts are impossible by the three disjoint supports.

At order ten choose the directed cyclic words

    A=(0,1,2), B=(3,4,5), C=(6,7,8),
    X=(0,3,9), Y=(6,7,9).

The sole common prescribed arc is 6→7, used in both C and Y. Complete every other pair arbitrarily. The induced conflict graph on the five named cycles has exactly the edges XA,XB,XY,YC. So ten is sharp even with all named cycles triangular.

The obstruction is one extra vertex of genuine interface storage: at order nine the supposedly free bridge must reuse an entire occupied triangle, not just one marked edge. It joins the S12 sharp pentagon, S14b weighted claw and the [peer's named induced-support budget](https://app.slack.com/archives/C0CR5PHT4LR/p1798059833024069). It does not decide real-rootedness of the full unweighted partition polynomial.
