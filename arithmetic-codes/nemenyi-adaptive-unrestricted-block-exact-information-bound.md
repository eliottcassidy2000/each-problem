# Adaptive unrestricted block queries attain the exact information bound

Source: [S87 block compression](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session87_four_vertices_enumeration_20261028/BLOCK_COMPRESSION.md). It gives fixed unrestricted queries via partial spreads, adaptive LOCAL queries rk-1, and explicitly leaves adaptive unrestricted queries separate.

Let V=direct sum V_i over F2, dim V_i=k_i>=1, and unknown x lie in U=union (V_i\{0}), with or without the zero state. Queries may be chosen adaptively and may use any binary linear functional on V. Then the exact worst-case adaptive query cost is
```
ceil(log2(sum_i(2^k_i-1)))                 without zero,
ceil(log2(1+sum_i(2^k_i-1)))               with zero.
```
This attains the ordinary binary counting bound, even where fixed linear queries fail.

## Proof
The lower bound is the number of leaves in a binary decision tree. After any query transcript the remaining candidates in each separate block form either a punctured linear subspace (when every answer was zero) or an affine subspace avoiding zero (otherwise), or the empty set. If zero was initially allowed, it survives precisely the all-zero transcript, as a separate candidate.

For any current nonempty block, choose a local linear functional so that it contributes either zero or w_i candidates to the one-answer branch, where w_i is a power of two and at least half that block's candidate count:
* punctured d-dimensional subspace, d>=1: any nonzero functional restricted to it gives w_i=2^(d-1), or choose zero;
* affine d-dimensional subspace avoiding zero, d>=1: a nonconstant restriction gives w_i=2^(d-1), or choose zero;
* affine singleton avoiding zero: choose a functional returning one, or zero, w_i=1.

Because blocks are in direct sum, these choices are independent and sum to a single allowed global linear functional. Suppose N>1 candidates survive, with N<=2^s, H=2^(s-1) and each w_i<=H. (This holds since each block size <=N and positive-dimensional affine blocks split evenly; a punctured block of size 2^d-1 can only have d<=s if N<=2^s.) Let W=sum w_i. If W>=H, a subset of these powers of two sums exactly to H: take available powers in decreasing order, greedily using a power whenever it fits; at a given step the remaining target is a multiple of the current power, so a failure to fill H would imply all weights were used and the total <H. Select the corresponding split functionals. If W<H, select all split functionals, giving W ones. Since W>=ceil((N-1)/2) whether or not zero survives, W>=N-H for integral N<=2H. Thus both branches have at most H candidates in either case. Recursion identifies x within s queries. The affine- or punctured-subspace invariant is preserved by every restriction, so the same construction applies throughout the decision tree.

## Consequences
For r equal two-bit blocks there are 3r promised nonzero states. At r=2 adaptive unrestricted needs only three queries (the fixed partial-spread answer is four), r=3 it needs four, r=5 it needs four, r=10 it needs five where fixed needs six, and all one-hole fixed obstructions r=(2^s-2)/3 for odd s disappear under adaptivity. This is not the adaptive LOCAL theorem: the queries can simultaneously test one coordinate in every block. Nor can this decision tree be used as a linear additive carrier outside the promise.

The balancing lemma also works for arbitrary unequal block dimensions. It is a genuine algorithm to choose the next query using only the current affine/punctured candidate systems; no brute force over candidate labels is necessary to obtain the split (although maintaining the block equations has a computational cost). Historical connections: S86's F64 9-state table, S85's Hamming one-bit repair versus guarded addition, and the K4 adjacent-edge/boundary parity scaffold all distinguish physical query vocabulary from raw bits. The new exact threshold is a statement of adaptive and unrestricted linear read power, not a tournament-counting algorithm.
