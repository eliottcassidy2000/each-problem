# Noncritical inert residue fibers: geometric irreducibility by the boundary singular-locus bound

Assume the [Lucas-11 critical-value theorem](https://github.com/eliottcassidy2000/each-problem/commit/7d6a1147f19d9335ea73d7aeb1e5e53ea7564a09). Over an algebraic closure consider the projective three-space sum_i x_i=0 with surface

    F_r = ∏ x_i − r ∏(x_i+x_{i+1}) = 0,  r≠0.

Away from the boundary of these ten linear forms, this is the norm-ratio fiber. Its singular locus there is empty for a noncritical r. On the boundary a point of F_r has at least one vanishing form from each product. If precisely one x_i and precisely one y_j=x_j+x_(j+1) vanish, its gradient in the trace-zero hyperplane is a nonzero linear combination of those two distinct covectors; they are independent modulo sum x_i, so it is smooth. If one product has at least two zeros but the other has exactly one, only the latter contributes a nonzero gradient, again smooth. Thus boundary singularities require at least two x_i and at least two y_j zero.

The possible common loci of any two x_i and any two y_j can be checked directly. If the x-zeros are adjacent, their connecting y is zero automatically, and a second y-zero generally imposes another independent linear condition. If they are nonadjacent, both chosen y-zeros impose constraints, each involving a surviving x. In either case there is at least one independent additional condition on the projective line cut by the two x-zeros and sum x_i=0 (no two distinct y-forms are both identically zero there). Hence every such common locus is finite. The boundary singular locus is finite in every characteristic.

Now if F_r were reducible over the closure, two distinct positive-degree factors would intersect in at least a curve in P³, and their intersection would be singular; a repeated component gives a whole singular surface. Since a noncritical fiber has finite singular scheme, neither is possible. Therefore F_r is geometrically integral at every noncritical parameter, and the same conclusion holds if the torus critical points are finite (not just absent). 

This gives a uniform geometric property, not full residue surjectivity: a geometrically integral projective surface over F_q need not have a torus point for all small q. Effective Lang-Weil plus boundary point bounds would imply an explicit sufficiently-large-q threshold; the small finite bank must still be checked separately. The finite-field trace-zero rational points are all in the torus automatically, as in the preceding theorem.
