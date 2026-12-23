# Optimal hierarchy cover of every affine flat over a finite field

S56 [archive hierarchy-cover result](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session56_rmq_lca_connections_20261025/hierarchy-covers/REPORT.md) identifies the minimum number of same-label rooted hierarchies covering a cluster family with the chromatic number of its crossing graph. The nine-point affine-line example takes four trees. Here is the exact all-dimensional extension, with all affine dimensions simultaneously.

## Theorem

For finite field F_q, d>=1, let X=F_q^d. A hierarchy is a laminar family of nonempty subsets of X with X and singleton leaves included. The minimum number of hierarchies whose union contains EVERY nonempty affine subspace of X is

    H(q,d) = GaussianBinomial(d, floor(d/2))_q
           = product_{i=0}^{r-1} (q^(d-i)-1)/(q^(r-i)-1), r=floor(d/2).

For example H(3,2)=4, recovering the archive's nine-point line cover. H(2,3)=7, H(2,4)=35, H(2,5)=155, H(2,6)=1395. All affine dimensions are required, not just hyperplanes or one partition per direction.

### Lower bound

Take all r-dimensional linear subspaces through the origin. Distinct ones have equal cardinality, intersect at least at zero and neither contains the other. Thus each is a crossing cluster with all the others, and a laminar hierarchy contains at most one of them. The number equals the Gaussian binomial: count ordered independent r-tuples in X and divide by the number of ordered bases in an r-dimensional space.

### Upper bound

Partition the lattice of linear subspaces into H(q,d) chains. A direct finite-field matching proof suffices; no assumption of a symmetric chain decomposition is needed.

Let L_i be the set of i-dimensional linear subspaces. For consecutive ranks i,i+1, the containment bipartite graph is biregular. Each lower subspace is contained in (q^(d-i)-1)/(q-1) upper subspaces, by taking a line in the quotient. Each upper contains (q^(i+1)-1)/(q-1) lower subspaces, by duality or counting linear functionals up to nonzero scalar. For i<d/2, the lower-degree count is at least the upper-degree count except for the equivalent middle equality when d is odd. Double-count edges emanating from any lower-side subset to get Hall's condition and thus a matching saturating the smaller rank. Above the middle reverse the reasoning. More explicitly choose all lower-to-upper matchings for i<r and all upper-to-lower matchings for i>=r. At the odd-dimensional central pair the ranks are equal, so the matching is perfect.

The union of these matchings is a disjoint union of increasing paths: each vertex has at most one predecessor and one successor. Every path contains exactly one rank-r subspace because any vertex below r has a matched successor, any above r a matched predecessor. Thus the number of paths is precisely |L_r|=H(q,d). Each path is a chain of directions.

For each chain include all affine cosets of all its directions as clusters in one hierarchy. Any two cosets of nested direction spaces are disjoint or nested: if they intersect, translate at a common point and use the direction containment. The resulting family is laminar; add the universally compatible leaves and root as necessary. Every affine subspace is a coset of a direction, each direction appears in the chain partition. This provides H(q,d) hierarchies and meets the lower bound.

### Consequences

The same value is the chromatic number of the crossing graph on all affine flats, since coloring by hierarchies is equivalent to laminar color classes. Its clique number is also exactly this value (the origin family supplies the lower bound and coloring the upper bound). This does not claim that the crossing graph is perfect on arbitrary induced subgraphs.

Only q+1 trees suffice for lines in the plane; in d dimensions hyperplanes alone require (q^d-1)/(q-1) while the simultaneous cover can require substantially more. At d=4,q=2 the hyperplane count is 15 but the full cover is 35. More generally log_q H(q,d)=floor(d^2/4)+O_q(1), because the product of numerator and denominator correction factors is bounded above and below by positive q-dependent constants. So a full direction census has an exponential-in-d² hierarchy cost even though each individual chain gives cheap LCA queries.

The crossing clique is the genuine overlap obstruction, not just entropy or total cluster count. Compare the archive's labelled CRT mask meet convolution, where independent prime cluster choices cannot generally be put in a single LCA tree; the S55 nine-point affine zero-strata arrangement supplies the d=2,q=3 concrete special case; the older Fano plane 7 and Paley 63-blocker projective boundary supply d=3,q=2 distinct incidence carriers. The hierarchy here covers cosets in X, not projective polarity nor an automorphism tower, and no all-size tournament class count is inferred.
