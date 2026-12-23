# Two marked endpoints give an exact orbit table, not just marginals

Source: [math Session 232](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session232_automorphisms_20261109/README.md). Its single-endpoint stabilizer law is one marginal of the following two-endpoint version. Allow any subgroup G≤Aut(T).

For n≥2 write P(u,v) for the number of spanning directed paths starting at u and ending at v. For each G-orbit of ordered pairs (u,v), the number of path orbits lying above it is exactly P(u,v)/|G_u∩G_v|. Every path orbit meeting that pair has exactly one orbit under the pair stabilizer among its representatives over that pair; the stabilizer acts freely because a permutation fixing an entire directed vertex word fixes all vertices. Summing over pair-orbits gives H(T)/|G|.

The exact row sum above a start orbit is H_start(u)/|G_u|: for fixed u, choose one v per G_u-orbit and use the same free action, or sum P(u,v) over that orbit and divide by |G_u|. The column law is symmetric. In particular if two endpoints lie in the same single-vertex orbit, that does not authorize replacing the pair stabilizer by either single stabilizer.

**Converse symmetry.** If a named anti-automorphism α normalizes G, reversal followed by α induces an involutive correspondence between the cell at (u,v) and the cell at (α(v),α(u)) (it is an involution if α²∈G, and a bijection regardless). For the full group normalization is automatic. The orbit table therefore detects hidden asymmetry only up to the explicitly named pair transport, not by assuming the raw endpoint marginals determine the individual cells.

This does not claim any particular value is globally attainable in a two-endpoint fiber, and equality of an orbit table is not equality of the graph. It isolates the exact denominator that must be retained when both ends participate in gluing.
