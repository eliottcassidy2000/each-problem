# Sparse Hall leakage: exact decomposition across one-vertex seams

In the finite two-parent exit model let h = min_(x≠0) ||Ex||₁/||x||₁, where two-parent coefficients are positive binary rationals. The graph on parents has an edge for each two-parent exit; parallel rows are allowed. Let s be the maximum order of a nonbipartite biconnected block of its underlying simple graph (take s=0 if there is none). Then h, and an exact optimizing parent vector, are computable in 2^s times a polynomial in the input bit length. No global magnitude gauge, prime inventory, or bound on the **number** of odd cycles is required. In particular an arbitrary tree of bipartite graphs and odd triangles is polynomial-time, even if global magnitude or parity repair requires an unbounded number of marks.

## Bipartite subgraphs need no gain alphabet

On a bipartite graph switch the sign on one shore. The two-parent terms become |a y_u−b y_v| with a,b>0. Replacing y by its coordinatewise absolute value cannot increase them, by the reverse triangle inequality, and it preserves all unary terms that depend only on magnitudes. Thus in the bipartite case we may solve the original ratio by one rational LP: y≥0, Σy=1, with epigraph variables for the absolute differences. This works even if products of magnitude ratios around even cycles are hostile to a gauge.

The same simplification works below for blocks with one prescribed value. When that value is 1, choose the overall shore sign to make it remain +1; when it is 0 there is nothing to check. The numerator terms alone require epigraph variables; signed unary costs, including negative ones, are linear after fixing signs.

## Trial objective and articulation recursion

For rational λ use the homogeneous, globally even trial objective
```
Φ_λ(x)=||Ex||₁−λ Σ_v |x_v|.
```
A negative value exists iff λ>h. Work from the leaves of the block-cut forest. Each two-parent row belongs to the block containing its endpoint edge; assign each one-parent term and each norm penalty to exactly one block containing its parent (or to a single-vertex block), for example the nearest such block to the root. A child subtree then interacts with the remaining graph only through its attachment parent a.

First minimize the child trial contribution with x_a=0. If it can be negative, the whole instance can: extend by zero outside the child. Otherwise that conditional minimum is 0. Compute the child minimum c at x_a=1. It is finite and attained. To see this, in each fixed sign chamber of the true variables, absolute row terms may either be linearized by epigraphs or split by output signs. In the latter description every recession direction has x_a=0 and its objective slope is the child trial objective of that direction. A negative slope would contradict the test at x_a=0. Hence each nonempty chamber has an attained finite minimum, and there are finitely many chambers. Global evenness and positive homogeneity now give the exact child response
```
minimum with x_a=u = c |u|, for all real u.
```
This is one unary term on the parent block. It is valid even when c is negative. Arbitrarily many child messages just add to the unary on the relevant attachment parent.

To plug this recursion in, solve each block twice (boundary 0 and 1). In a bipartite block use the sign switch and absolute-value simplification without any sign enumeration. In a nonbipartite block enumerate only the signs on that block, at most 2^s sign patterns, and solve the rational epigraph LP in each. At a root block test unconstrained negativity, equivalently LP unboundedness below by homogeneity; different connected components are independent. Retaining optimizing LP assignments lets one back-substitute: at a nonzero attachment multiply the child's stored unit solution by |u| and give it the sign of u; at a zero attachment choose all zeros. This recovers an actual negative trial vector whenever one exists.

All arithmetic can be kept at polynomial bit length per trial. Each conditional child optimum is itself an optimal value of a global rational LP on one sign chamber of the original subtree with the single equation x_a=1, using the original coefficients and λ. Determinant bounds therefore apply directly to that value independent of how many messages were combined. The tree-certificate proof in the [unequal-exit ledger](https://github.com/eliottcassidy2000/math/blob/f14076d184e6ffa0c631aa4c773aacae4a7ff978/research/erdos600_hall_sparse_exit_unequal_weights_tree_and_minor_certificates_20261214.md) bounds the bit length of h (normalize one root along a tree of rational gain edges). Use rational separation or continued-fraction reconstruction after exact bisection. To recover an optimizer once h is known, add the constraint that one selected coordinate is 1, trying all parent choices. Root at a block containing that coordinate and run the same recursion at λ=h. A globally optimal nonzero vector can be scaled and globally sign-flipped to meet one of these constraints. Choose a root solution of value zero, and back-substitute.

## A seam of one parent is essential

At an attachment the only message is a scalar times |u|; at a two-parent seam the response can instead be |a u−b v| and cannot in general decompose into unaries. Similarly the [marked-gain decoder](https://github.com/eliottcassidy2000/math/blob/21f5b70e621932791d1865e0ca63e926af92b396/research/erdos600_hall_unequal_exit_fpt_marked_gain_defects_20261214.md) and the [self-marking result](https://github.com/eliottcassidy2000/math/blob/774a4aa89dfe74cfb953857f053e85f94d00dc48/research/erdos600_hall_find_unmarked_gain_and_parity_defects_fpt_20261214.md) preserve actual rows, not just guesses of which constraints to ignore. As a three-parent host with two-parent exits take x+y, y+z, z+2x. Marking the last exit makes both the sign and the magnitude transport consistent on the path, but must not remove the last term from the physical objective. The full optimum is 3/5 at (1,2,−2) by the active-tree certificate; deletion would give 0. This is finite sparse Hall leakage, not an unrestricted fixed-order Erdős #600 theorem.
