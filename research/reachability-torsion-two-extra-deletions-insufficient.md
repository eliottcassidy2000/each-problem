# Reachability torsion costs at least three arcs beyond the sphere budget

Following the [sharp sphere deletion budget](https://github.com/eliottcassidy2000/each-problem/blob/88358d90664ea2666e697009574c7c568a668919/research/littlewood-reachability-homology-sharp-arc-deletion-budget-20261225.md), a tournament on n vertices whose arc-deleted reachability complex has torsion in reduced H_d over Z must lose at least n−d+2 arcs. In particular the first two extra deletions above n−d−1 cannot buy torsion. This is a lower bound, not proof that the third extra deletion suffices.

## Double duality and the edge-star complex

Use the incomparability graph G on q SCCs and its e edges; there are no isolated vertices when homology is nonzero. The weighted charge gives r>=e+n−q. The Alexander dual of the independence complex has the nerve N on the e named edges, a face of N being an edge set whose union misses at least one vertex of G. The [integral combinatorial Alexander duality](https://arxiv.org/abs/0710.1172v3) and universal coefficients convert torsion in H_d to torsion in H_(q−d−4)(N). Dualizing N on the e edge labels and applying universal coefficients again gives torsion in H_(e−q+d)(N*). Equivalently the excess s=e−(q−d−1) requires torsion in H_(s−1)(N*). For s<=1 this is impossible. For s=2 we must exclude torsion in H_1(N*).

N* consists exactly of edge subsets that contain no full vertex star of G. Its minimal forbidden sets are among the stars; two stars intersect in at most one edge label and every label is in at most two stars. Remove any forbidden singleton labels. For H_1 only forbidden pairs and triples on the surviving labels matter; call their number of surviving labels K. A label in no such constraint cones off every cycle at the two-skeleton level.

## Large K is easy, small K is a finite exact bank

The missing-edge graph of the two-skeleton has maximum degree two. Any 1-cycle decomposes integrally into chordless simple cycles, which have length at most five. A chordless triangle either is filled, or is a forbidden triple; in the latter case each of its labels has at most one further nonface constraint and no external triple can use two of its labels (linearity). At most three outside labels therefore fail as cone apex for its boundary. For a chordless four-cycle each label uses one of its two constraints on the internal missing diagonal, so at most four outside labels fail as cone apex (a missing spoke or a forbidden coning triangle). For a chordless five-cycle both constraints are spent on its internal missing diagonals; any external label cones it. For K>=9, every such cycle therefore bounds in the two-skeleton, giving H_1=0.

For K<=8 the following integer enumeration exhausts the two-skeletons with no free label. Each effective pair or triple becomes one node of size 2 or 3. Connect two nodes in a simple auxiliary graph if they share a label. Each adjacency supplies one shared label; fill each node's unused capacity with private labels. This enumerates every linear constraint family whose labels have frequency one or two. If q' is the number of nodes, e' the auxiliary edge count, and d_i the capacities, K=sum d_i−e'. Thus q'<=8. Loop over q'=1..8, t=0..q' subject to 2q'+t<=16, with d_i=3 on the first t nodes and 2 elsewhere. Enumerate every simple graph on these nodes with degrees<=d_i and K<=8. Generate globally numbered shared labels in pair order, then private labels in node order. Deduplicate the resulting sorted bitmask families.

For each family, construct the complement of its forbidden pairs as the 1-skeleton. Make a spanning forest and express each allowed triangle boundary in the integer fundamental cycle basis, which is read literally by its signed non-tree edges. Eliminate a unit entry by integral row and column operations, repeat on the remaining matrix. If a nonzero remainder ever has no unit pivot, flag it (the algorithm does not assume such a remainder proves torsion). Among 14,868 auxiliary graphs, 2,287 resulting bitmask families are distinct in this canonical labeling. Every matrix reduced by unit pivots and then zeros, so H_1 is free. The positive-rank counts at K=3,4,5,6,7,8 are 1,3,20,45,68,10; none at smaller K. For a direct pseudo-code replay:

    for q=1..8:
      for t=0..q with 2*q+t<=16:
        d = t copies of 3 followed by q-t copies of 2
        for G' subset of pairs(q) with degree_i<=d_i and sum(d)-|G'|<=8:
          build stars by labeling shared edges and then private slots
          skip if tuple(sorted(star_masks)) already seen
          choose any spanning forest among allowed pairs
          rows = signed nonforest-edge projections of all allowed triangle boundaries
          while rows has a nonzero entry:
            take an entry u=+1 or -1 (a failure if none)
            move it to (0,0)
            replace rows by the bottom-right block - column_below * u * row_to_right

As s<=r−(n−d−1), excluding s<=2 proves the claim with arbitrary SCC weights. It does not identify the true first excess. An explicit loose upper bound is excess 346 in every d>=1: take the face poset of the six-vertex RP² triangulation with facets 123,124,135,146,156,236,245,256,345,346. This has 31 nonempty faces and 90 comparable pairs, so a transitive tournament in any linear extension requires exactly 375 incomparable-arc deletions, and the order complex is a barycentric subdivision with H1=Z/2. For higher d take the ordinal join with d−1 two-point antichains, adding one deleted arc and two vertices per suspension, preserving the excess. This upper construction concerns reachability only, not ordinary path homology.
