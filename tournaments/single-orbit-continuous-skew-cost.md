# One isomorphism class already costs as much as all tournaments

Use the [continuous symplectic instrument](https://github.com/eliottcassidy2000/each-problem/commit/cc2c225ddc870e91ebc1078db46758ed66699457): each site has $d$ pairs of real readings, and the $(i,j)$ output is the sum of their signed areas. Require arbitrarily accurate uniform approximation of mean skew matrices by readings continuous in the target. The same lower bounds hold if readings may depend on the **whole mixing law**, continuously.

Fix **one** tournament on $n\ge3$ named vertices. Allow arbitrary mixtures of its relabelings. The sharp cost, in pairs per vertex, is

* $n-2$ for a regular board;
* $n-1$ for any nonregular board;
* $n-2$ if the board is even nearly regular and we only relabel **within each score shore**.

These costs persist in any neighborhood of the uniform mixing law. Mixtures need not be exchangeable; requiring the law itself to be invariant under the relabeling group would freeze the mean. Nor do these bounds hold just for reading signs.

## The orbit span via finite differences

Write $a\wedge b=ab^t-ba^t$. Let $S$ be the skew sign matrix and $G$ the allowed permutation group. Differences of orbit points span a space $V$. Any linear combination of orbit matrices with coefficients summing to zero belongs to $V$.

For three vertices $i,j,k$ permutable in one group, sum the six relabelings by their signs. Entries involving an outside vertex vanish by pairing permutations, and the resulting matrix is
$$2(S_{ij}+S_{jk}+S_{ki})(e_i-e_k)\wedge(e_j-e_k).$$
The coefficient is never zero since it is twice an odd number. Holding $k$ fixed gives a basis of all skew forms supported on that group's sum-zero space.

For the full symmetric group this yields $\bigwedge^2\mathbf1^\perp$. If scores are not constant, applying $M\mapsto M\mathbf1$ to differences of relabelings gives every direction in $\mathbf1^\perp$: swapping unequal scores yields a nonzero multiple of one difference, then permute. The kernel is exactly the skew forms on $\mathbf1^\perp$, so $V$ is the entire skew space. In both cases the uniform mean is zero.

For the fixed-shore action $G=S_L\times S_R$ let $W_L,W_R$ be the within-shore sum-zero spaces, and $W=W_L\oplus W_R$. The preceding argument gives both internal wedge spaces (zero in dimension one). For $i,j\in L$, $k,l\in R$ apply the product of two differences $[I-(ij)][I-(kl)]$ acting by relabeling. It gives
$$(S_{ik}-S_{il}-S_{jk}+S_{jl})(e_i-e_j)\wedge(e_k-e_l).$$
At least one coefficient is nonzero. Otherwise the binary cross matrix of low-to-high wins is row-plus-column additive. Two distinct rows then differ by a constant nonzero vector, forcing a full row of ones, impossible for score $m-1$ on $n=2m$ vertices. If rows agree, a column of ones would leave a high site with at most $m-1$ wins. A zero cross matrix is impossible because the lows would all have to win all their internal games. Permuting both pairs now gives every mixed wedge. Consequently $V$ contains $\bigwedge^2 W$ even for $m=2$.

The uniform within-shore mean is $A_0=(s\mathbf1^t-\mathbf1s^t)/n$ with $s=S\mathbf1$: its diagonal blocks vanish by symmetry, and the row sums force the constant cross entries.

## Why the local calculation forces the global cost

The map from signed perturbations of the uniform law of total mass zero onto $V$ is linear and onto, so has a linear right inverse. On a sufficiently small ball about zero its lifts preserve strict positivity and lie arbitrarily close to the uniform law. This gives **continuous** probability weights on the test families, even if a factorization is allowed to see more than their means.

Use a small positive multiple of the oriented-plane family of the [lower-bound proof](https://github.com/eliottcassidy2000/each-problem/blob/cc2c225ddc870e91ebc1078db46758ed66699457/tournaments/continuous-skew-instruments-and-two-physical-readings.md#lower-bound-by-oriented-planes): respectively planes in $\mathbf1^\perp$, in the entire space, or in $W$ added to the fixed $A_0$. In the last case the fixed orthogonal plane supplies a trivial complex summand. The inverse Chern-class obstruction applies to an arbitrarily small **fixed** positive multiple, giving the stated bounds. The continuous wedge formulas there give the matching upper bounds.

In particular fix either of the [two types with $H=45$ at order six](https://github.com/eliottcassidy2000/each-problem/commit/ee6de5aefa858ccabe05aaa67206046d9dff441f). A single board costs three pairs. Tiny redistributions over its within-shore labelings already cost four; freeing the names across shores costs five. No change in the Hamilton path count of any sampled board is required.
