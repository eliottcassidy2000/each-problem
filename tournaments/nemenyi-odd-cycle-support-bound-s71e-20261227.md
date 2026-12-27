# Uniform odd-cycle support bound and the three-cycle gap

Source: [S71e](https://github.com/eliottcassidy2000/math/commit/2c4fe37bc03c442d18b06bb3e3f8b5b0ad2dcd2c). The archived simplex construction is correct; its alpha-one gap is about the number of **all odd directed simple cycles**, not just triangles. Here is an all-order replacement for the finite tests.

## Root-preserving extension

In a strong tournament every vertex lies on a triangle: partition its other vertices into out- and in-neighbors; both are nonempty, and some arc from out- to in-neighbor exists by strong connectivity. Given a directed cycle of length k<n through a marked vertex, if an outside vertex has both directions to its vertices, insert it in a consecutive gap. Otherwise all outside vertices are either dominated by or dominate the whole cycle. Both classes must occur (strongness), with an arc from the dominated class to the dominating class. Take k-1 consecutive old cycle vertices including the marked vertex, then append these two new vertices and close the cycle. Thus every marked vertex lies on a directed cycle of every length 3,...,n. In particular there is an induced strong (n-1)-card.

Induction on n gives c_l >= n-l+1 for each 3<=l<=n: retain all cycles in the strong (n-1)-card, then use the omitted vertex's l-cycle as one new cycle. Consequently

    alpha_1 = sum_{l odd>=3} c_l >= floor((n-1)^2/4)

on every strong n-vertex tournament. (For n=2 there is no strong tournament.) By the odd-cycle packing identity H=I(Omega,2), H>=1+2 floor((n-1)^2/4). This is a quadratic order fence, not an optimal minimum Hamilton count.

## Exact alpha_1=3 classification

Strong components are ordered, and every directed cycle lies in exactly one component. The only nonsingleton strong components with alpha_1<=3 are C3 (one odd cycle) and the unique strong four-vertex type (two triangles). Any strong component of size >=5 contributes >=4 odd cycles. Thus alpha_1=3 means precisely three C3 components or one C3 and one strong four-component, with arbitrary singleton spectators and arbitrary SCC order. The independence polynomials are respectively (1+x)^3 and (1+x)(1+2x); H=27 or 15. There is no alpha_1=3 case with only zero or one disjoint pair, and the actual support size can be arbitrarily large via spectators. The archived pigeonhole argument alone did not establish this.

The simplex family is exactly one of these two cases at alpha_1=3. For general m, ordinal sum of m C3 copies gives H=3^m. No claim about primality or general k-bonacci limits follows from this count.

Cross-lens: the root-preserving extension is a stronger certificate than a scalar lower count; the recent explicit short-relation ladder of Weil (https://github.com/eliottcassidy2000/each-problem/commit/0611b37cfdcc6cdb8c3d421f0e57563e837a4ee4) likewise converts an unbounded search into a finite fence, but in a different setting.