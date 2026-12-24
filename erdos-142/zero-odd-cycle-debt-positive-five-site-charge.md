# Erdős #142: a positive five-site tariff when the reflection graph is bipartite

Expand the [zero odd-cycle-debt construction](https://github.com/eliottcassidy2000/each-problem/commit/6866efd4b18f21b19f93aaf5dd7a8a81fd343970). Let odd m≥8L+5, C⊂[0,L] contain 0,1, and suppose C is cyclically 3-AP-free and 2C−C fills [−L,2L]. In [0,2m) prescribe exactly C as the doubled residue core. Eligible singles have residues V=[2L+1,m−L−1]. Although all of V can be lifted if only progressions centered at doubled points are tested, a full AP-free lift must omit at least D residues of V, where

    w = (m−1)/2−2L,
    D = floor(ceil(w/2)/3) + floor(floor(w/2)/3).

Thus the total is at most 2|C|+m−3L−1−D. This applies to every positive depth in the ternary {0,1} construction.

## Disjoint unsatisfiable five-site paths

Let I=[2L+1,(m−1)/2]. Split its even and odd representatives into disjoint consecutive groups of three within their parity, dropping any remainder. For each group x,x+2,x+4, take the following path of five distinct residue positions:
    
    x, m−x, x+2, m−x−2, x+4.

Each lies in V. Three are below m/2 and two above: the latter are the reflections of the first two lower points. Groups yield vertex-disjoint paths. Write the actual lift of y as y+m b(y) with b(y)∈{0,1}. Adjacent displayed representatives sum to m,m+2,m,m+2 respectively. If the bits at any such edge differ, its endpoints make a nondegenerate AP with the upper doubled center m or m+1. Consequently all five bits are equal if all five positions are occupied, and the three lower representatives then lift to a genuine 3-AP by a common translation. At least one residue per path is therefore missing. This depends on the joint constraint, not on odd cycles: the path itself is bipartite and centered-only satisfiable.

For a direct replay, loop L=1..55, odd m=8L+5..8L+203, and the groups in I. Check that every listed residue belongs to V and appears in only one path. For all 32 actual-lift assignments on a path, test the four literal endpoint sums against 2m and 2(m+1), or the first, third and fifth actual lifts for an AP. 6,189,344 assignments passed.

## Connections and scope
- [March relative-permutation observer](https://github.com/eliottcassidy2000/math/commit/dad92633c6bc1be6e2501a5c9802a6ad3dbc7ea0): orientation constraints depend on comparisons of pairs; here the ordered path turns those comparisons into a common single sheet, before testing the triple.
- [June 27-to-28 unit-distance nonextension](https://github.com/eliottcassidy2000/math/commit/1be4556f53b827b02633e5dfa84501581b3fcf1f): a structured near-model's local extension is a separate problem from its standalone optimality; here the exact first extension obstruction is witnessed by five eligible sites.
- [July common-residue phase dispatch](https://github.com/eliottcassidy2000/math/commit/42249e4348a848d7db024135a0dc81dbc24fa163): one arithmetic relation forces phase equality. Here the relevant equality is propagated by four explicitly matched edges, not inferred from aggregate parity.
- [Peer shared-apex packing distinction](https://github.com/eliottcassidy2000/each-problem/commit/7d572ca37d0bc6491a6a4e4b1f4cac56118665e2) shows why a counting-only family of forbidden patterns is insufficient: the tariff above uses actual vertex-disjointness, not merely distinct edges. The [peer forbidden-triple example](https://github.com/eliottcassidy2000/each-problem/commit/04ff7f4d4ca724d6720c41df7ff864b26c194f52) is the distinct observation that all local pair tests can allow a forbidden triple.

This supplies a linear full-lift penalty for a prescribed high-collision family with zero odd-cycle debt. It does not show that actual extremizers have this core, bound the signed means, or give a fixed-length equivalent.
