# Approximate even marks repair dense hosts whose exact kernel is too small

The [exact parity-kernel calculation](progression-parity-kernel-exact-rank-obstruction.md) shows that cyclic two-tag progression hosts can have only three nonzero even marks, all too heavy for the [parity cloning repair](https://github.com/eliottcassidy2000/math/blob/12b2cc3a3382c18ffa9f16a59c7a36c24e12c9ca/research/erdos600_same_order_gain_triangle_parity_cut_20261214.md). The approximate version does work on the same hosts, without using their explicit tag insertion. The decisive quantity is the **mean circular displacement on one join**, not the rank of the triangle matrix.

Let a regular tripartite cap-one host have three cyclic parts of size N, odd or even. Suppose its AB edges are precisely all shifts from a nonempty set D⊂Z/N; the other triangle contacts are arbitrary. Then e=3N|D|, since every triangle contributes exactly one edge to each join, and the triangles partition the edges. For any register origin j∈Z/N define the average circular distance

    B(j) = (1/|D|) sum_(d in D) min(|d−j|, N−|d−j|),

where the distance is computed on the cyclic group. Let h=floor(N/2), k=2h, n=3N. Mark an interval of h consecutive sites in A, its translate by j in B, and nothing in C. The number T₁ of triangles with exactly one mark is exactly 2|D|B(j). In fact for shift d the bad positions are the symmetric difference of two length-h intervals at relative shift d−j, with size twice their circular distance; every AB edge owns one triangle. T₃=0.

Clear all touched triangles; the surviving edge fraction is exactly

    e(H)/e = 1 − 3k/(2n) − B(j)/N.

To see this, the k marked sites give k times (regular degree)/2 incidences with triangles, so the number touched is half that incidence count plus T₁/2. Multiply by three for edges. Duplicate k uniformly chosen surviving vertices (and keep no edges inside a fiber), as in the parity repair. The exact expected edge ratio is

    [1 − 3k/(2n) − B(j)/N] · n(n−1)/( (n−k)(n−k−1) )
      − [1 − 3k/(2n) − B(j)/N] · 2k/( (n−k)(n−k−1) ).

Equivalently the multiplier is (n²−n−2k)/[(n−k)(n−k−1)]. Every edge has one or two pages, because it projects to an edge with a unique surviving page and all fiber sizes are one or two. In particular the same-order relative gain is at least

    1/8 − (9/4) B(j)/N − O(1/N),

with an absolute error. A mean displacement below (1/18−ε)N therefore guarantees a proportional gain, even when the binary kernel contains no usable exact mark.

For the two-tag progression graphs, D={10s,10s+1:s∈S}. Write d_min,d_max for the extremes as integers. Taking j to be the nearest integer to their midpoint gives B(j)≤(d_max−d_min)/2+1/2≤5 max S+1. We may choose a prime N>100(1+max S); then B(j)/N<1/20 while the exact kernel still has dimension two. The displayed repair obtains a proportional gain (at least 1/80−O(1/N)); prime N of comparable size preserves the known near-quadratic family. This is weaker numerically than the bespoke half-gain, but it applies to every regular cap-one host with that one concentrated join, without requiring a second-join tag ledger or any nonzero exact codeword of the right weight.

Thus the exact rank obstruction does not survive a metric read: the two joined intervals are only approximate parity marks, and their distance costs can be measured directly on the AB shifts. It remains open whether unrestricted extremizers necessarily offer such an approximate mark or an equivalent concentration on some marked interface.
