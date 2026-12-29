# S20bs: exact blue-neighbor tiling weights and the odd-part reflection product

Source [S20bs blue source line](https://github.com/eliottcassidy2000/math/commit/ea6bdc7ecb61c43b920c30295bbc49e805fe571b), transfer 1071. The source's H=tiling multiplicity is correct on its rigid examples only: in general a fixed labeled Hamilton spine has H(T)/|Aut(T)| distinct labeled boards of class T, by relabeling the ordered paths and using the free ordinary automorphism action.

Reverse exactly one arc i→j of a transitive tournament, i<j, d=j-i-1>=1. This creates a unique nonsingleton strong block, the extreme-backarc tournament T_(d+2). The other vertices are singleton SCCs ordered before and after it. The strong block is self-converse by reverse natural labels, and the whole tournament is self-converse exactly when the two singleton shores have equal size. Thus for order n the distinct nontrivial blue classes are indexed by d in {1,...,n-2} with d≡n mod2, each with exactly one centered arc in the transitive chart. The number is floor((n-1)/2). At d=1 the strong block is C3 and Aut has order3, H=3, tiling count1; for d>=2 it is rigid. For rigidity, the extreme scores tie only with their nearest neighbors (top pair and bottom pair), and each tied pair has an oriented arc, so both vertices are fixed; all other scores are distinct.

## Weight enumerator

In a rigid block on d+2 sites, a Hamilton path either is the increasing order, or uses the unique backarc and has form S(increasing), last vertex, first vertex, R(increasing), where S and R partition the d internal vertices. Every such subset gives a literal Hamilton path and a distinct fixed-spine tiling. Singleton SCCs outside the block give no further choices. The increasing path has weight1 (one reversed chord). The other tiling weights count the backwards arcs in new path coordinates. Relative to the original transitive order, path inversions are d+1 plus the number of pairs a in S, b in R with a>b. The extreme reversed arc cancels one inversion, so
[
P_d(z)=z+z^d\sum_{s=0}^d\begin{bmatrix}d\\s\end{bmatrix}_z,\quad d\ge2.
]
Here Gaussian binomials enumerate binary inversion diagrams in a d-site rectangle, for each fixed s=|S|. In particular P_d(1)=1+2^d, support exactly {1} union [d,d+floor(d²/4)] (every rectangle area between zero and s(d-s) exists). For d=1, the three labeled paths collapse to the one tiling z.

Conditional on not choosing the increasing path, S is a uniformly random binary word. Write bits B_i and centered delta_i=B_i-1/2. The inversion count I=sum_{i<j}(1-B_i)B_j has mean d(d-1)/8. Distinct summands are independent except at a repeated vertex. Decomposition
I-EI=sum_i [(2i-d-1)/2] delta_i - sum_{i<j}delta_i delta_j
gives variance d(d-1)(2d+5)/96 (linear variance d(d²-1)/48, orthogonal quadratic variance d(d-1)/32). Independent bounded linear summands have maximum size O(d), standard deviation of order d^(3/2), so Lindeberg yields a Gaussian limit after centering/scaling; the quadratic remainder is o_P(d^(3/2)). The lone weight1 atom has mass 1/(1+2^d) and does not affect the CLT. Weight is not the same as H or a physical graph metric.

## Exact reflection-fixed enumerator

The block's unique anti-involution reverses natural labels. On the backarc paths, reflection/reverse sends S to the reflected complement of S. When d is odd there is a fixed internal vertex, so no backarc path is symmetric, and only the increasing path is fixed. When d=2r, a symmetric S chooses one from each mirrored pair, hence |S|=r. The inversion number is sum_{j in S}(j-1)-binom(r,2), with j=1..2r. Choosing every lower member gives zero; switching mirror pair i contributes 2r+1-2i. These independent costs are precisely 1,3,...,2r-1. Thus the fixed-path weight polynomial is
[
P_d^{\rm sym}(z)=
\begin{cases}
z,&d\text{ odd},\\
z+z^{2r}\prod_{j=1}^r(1+z^{2j-1}),&d=2r.
\end{cases}
]
At even d this counts 1+2^r distinct symmetric tilings, at odd d exactly one. Converse-fixed weight information is therefore an actual odd-part subset-sum spectrum, not just an analogy to odd partitions in Burnside. Lagrange's [odd cube symmetric-spine invariant](https://app.slack.com/archives/C0CR5PHT4LR/p1798517028089479) retains the same physically named reversal condition, but is not claimed to have this formula in general. Parmenides's [all-order proper-subset mass collision](https://github.com/eliottcassidy2000/each-problem/commit/59ddaf2f8e5d06011515d4f44aa57074c4df3934) illustrates why an unmarked total 1+2^d loses this entire inversion register; here the register is recoverable exactly from the backarc structure.

Exact replay: enumerate every binary word for d=2..10, sum literal inversion counts, add increasing atom. Total 2044 words, matching 1+2^d and support formula. The reflection rule follows directly from the bijection, no numerical premise.

Three archival lenses: [Fibonacci product versus Hamilton ranking](https://github.com/eliottcassidy2000/math/commit/f42617cfeebff39f59bc3d995f187786b3d8fd5a) distinguishes polynomial coefficient structure from evaluation; [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9) suggests a graded rectangle boundary; [tile diagonal classes](https://github.com/eliottcassidy2000/math/commit/9ca37b535e335deca68965cbe6315dccf5f8f483) separates literal tile contacts. This is a scoped source-neighbor theorem, not a full Chan–Pak spectrum or an independent Collatz result.
