# Erdős #142: exact half-lift obstruction for cyclic digit alphabets

This is a progression-specific step for the cyclic digit bottleneck in the [preceding plateau note](https://github.com/eliottcassidy2000/each-problem/blob/4762714985827aa80499cebde1ccce263f0b7790/erdos-142/plateau-extremizers-force-both-carry-signs.md), not a fixed-length equivalent. The [dossier's issue #5](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5) still requires both signed arithmetic means for the actual interval maxima.

Let c(n) denote the maximum size of A⊂Z/nZ with no non-diagonal solution x+z=2y, including possible repeated endpoints. To lift a projected set B⊂{0,…,m−1} into Z/2mZ, label each b by a bit t_b and take b+mt_b. There can be at most one element per projection fiber: the antipodes would give a forbidden progression with repeated endpoint. For distinct endpoints x,z∈B and any middle y∈B with x+z−2y=cm, insert the labelled edge

    t_x XOR t_z = 1 − (c mod 2).

This is necessary and sufficient: the original congruence upstairs holds exactly when c+t_x+t_z is even. If both middle choices are present when m is even, their c values differ by one, yielding contradictory parallel constraints. Distinct projected endpoints cannot lift to a repeated endpoint; a projected repeated endpoint would be the same original vertex, and injectivity plus the no-antipode condition rules out a nontrivial repeated-endpoint progression. Hence the full lift count is zero if any signed cycle has inconsistent parity, and otherwise exactly 2^(number of components), counting isolated vertices.

For m odd these equations are especially transparent in the physical parity bits b+mt_b mod 2. Every edge now requires opposite parity, so a lift exists iff the graph on B that joins two sites when their unique midpoint modulo m is also in B is bipartite. Consequently

    r₃(m) ≤ c(2m) ≤ 2c(m)    (m odd).

The lower bound is the no-wrap embedding of an interval extremizer. The upper bound follows because each parity color class is itself cyclically 3-AP-free. The exact lifting criterion is stronger than merely requiring two individually progression-free color classes: a midpoint in the *other* color can still invalidate the lift. It is also stronger than eliminating endpoint triangles. The set {0,1,2,4,7} in Z/11Z has endpoint graph precisely the 5-cycle 0–2–1–7–4–0, so it cannot lift despite having no endpoint triangle. In particular it has no distinct 5-term cyclic progression: the three alternating sites of such a progression would make a triangle.

## Exact independent checks

For m=3,5,7,9,11,13,15,17 the values c(m) are 2,2,3,4,4,4,4,5 and c(2m) are 2,4,4,5,6,7,8,8. One replay enumerates projected masks and checks bipartiteness; the other performs direct include/exclude branching on Z/2mZ, pruning only an actual progression, repeated endpoint or a cardinality bound. Both agree. The ratio reaches two at the tested widths 5 and 15, but is smaller at other widths, so no uniform multiplicative equality is claimed.

## What is still missing

The graph gives an exact odd-cycle deletion problem on projected supports; it does not bound the cost of making a large near-extremal projection bipartite across power scales. The immediate analytic target is therefore to control odd-cycle transversals in endpoint graphs built from large, nearly maximal interval/AP-free alphabets. A proof that only tests triangles cannot suffice. Projected graph bipartiteness, like the archive's named signed-graph frustration, requires the cycle sign rather than just the degree sequence; like the arbitrary timed square repairs, it depends on named constraints, and like the 11th-coordinate polynomial-order gap, quotient compatibility and integer realization are separate.
