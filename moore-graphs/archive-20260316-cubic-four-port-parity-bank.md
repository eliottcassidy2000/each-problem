# The four-port parity register behind cubic splicing

[Archive source](https://github.com/eliottcassidy2000/math/commit/92e0a379c6ae00459c86bf1e4ab00f818f0d3e8b).

For a properly 3-edge-colored cubic fragment with N internal vertices and four dangling edges, write c_i for the count of boundary edges of color i. Counting the i-colored incidences at internal vertices gives c_i≡N mod 2, and summing degrees gives N even. Thus the boundary multiplicity vector is either (4,0,0) or (2,2,0), up to permuting colors. These options are genuinely different from the parity-only all-zero label. In the second case the two named equal-color pairs still matter.

For instance take two disjoint cubic fragments, each made from two vertices joined by an edge, with two dangling edges at each vertex. On either fragment the four dangling colors are two copies each of the two colors other than the respective internal edge color. It is impossible for the two ports of one vertex to coincide in color, and all choices obeying this constraint and the (2,2,0) counts are realizable. This gives two allowed equality pairings and forbids the one that pairs the ports at the same vertex. When gluing fragments, actual colorings compose by agreeing on the named matched ports, not merely by summing their color multiplicities. This is a local splice invariant, not a number-theoretic factorization law for snarks.
