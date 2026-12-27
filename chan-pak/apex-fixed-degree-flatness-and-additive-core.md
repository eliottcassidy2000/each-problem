# Exact flatness and the additive core of a fixed-degree apex slice

The [Paley example](https://github.com/eliottcassidy2000/each-problem/commit/eb7aa450e73e6d927cba085a03e490c75c3b529c) collapses the apex Hamilton read to one value at each cut size. The following characterizes **all** exactly flat slices at central degrees and identifies what remains after covering the nonzero four-site swap rectangles.

Write the apex quadratic, or any multilinear quadratic on cut bits, as
```
F(S)=h+Σ_{i∈S} l_i+Σ_{i<j in S} b_ij,
b_ji=b_ij.
```
On a fixed-k slice with 2≤k≤n−2, F is constant iff there are numbers a_i such that
```
b_ij=a_i+a_j  (i≠j),   l_i+(k−1)a_i is independent of i .
```
Thus flatness at **two different** central degrees forces every b_ij to be equal and every l_i to be equal. For an apex polynomial, F(∅)=F([n]) then gives F(S)=h+c|S|(n−|S|), c>0. This is a coefficient characterization, not a claim of arc transitivity. If flatness holds at one central degree k₀ and the a_i are not all equal, every other central degree is nonflat and differs only by the explicit linear slope (k−k₀)a_i.

## Four-site necessity and exact reduction

For four distinct indices use a common base set S₀ of size k−2 avoiding them, and put one member of each of two pairs into S₀. The alternating difference of the four resulting values is b_ac−b_ad−b_bc+b_bd. Flatness makes every such rectangle zero. Conversely if all off-diagonal rectangles vanish, fix index 0 and let d_i=b_ji−b_j0 for any j distinct from i,0. The rectangle identity makes d_i independent of j. Symmetry gives b_i0−d_i as one constant c for all i≠0. Put a₀=c/2 and a_i=d_i+c/2. Then b_ij=a_i+a_j on every off-diagonal. Its quadratic contribution on the k-slice is exactly (k−1)Σ_{i∈S}a_i. A linear form is constant there exactly when every slope agrees, by individual swaps.

The criterion also isolates the complementary regime to the disjoint-rectangle anticoncentration test. Delete the union E of a maximal collection of m pairwise vertex-disjoint nonzero rectangles; |E|≤4m. No nonzero rectangle remains on G=[n]−E. Assume |G|≥4. Condition on any assigned choice Y⊂E, and put k'=k−|Y|. On that residual slice F is **exactly affine**, with explicit slopes
```
L_i(Y)=l_i+Σ_{j∈Y} b_ij+(k'−1)a_i,   i∈G.
```
There are no hidden second-order terms on that conditioned slice. This states precisely what needs measuring when the rectangle bank is small.

## Atom bound from the remaining linear slopes

If δ|G|≤k'≤(1−δ)|G| and u=|G|−maximum multiplicity of a slope value in L(Y), the largest atom on that uniform conditioned slice is O_δ((1+u)^(-1/2)). To prove it, greedily choose disjoint pairs with unequal slopes. In a maximal such family all unpaired slopes are equal, so there are at least u/2 pairs. With g such pairs, a pair is active if its two bits differ; its probability is 2k'(|G|−k')/(|G|(|G|−1)), bounded below. For two distinct pairs the joint active probability is 4(k')₂(|G|−k')₂/(|G|)₄; subtracting the squared marginal gives O(1/|G|), uniformly. The count of active pairs therefore has variance O(g+g²/|G|)=O(g), so by Chebyshev only O_δ(1/g) mass has fewer than a constant times g active pairs. Conditional on the active set and all nonactive bits, orientations of active pairs are independent fair swaps. Orient each unequal slope positively; every same-value subset of the swaps is an antichain and Sperner's bound gives O(1/√g). Combine these two errors.

Consequently, if outside assignments of conditional probability at most ε are exceptional and on the others k' is central with u≥u₀, the original slice has maximum exact-count atom ≤ε+O_δ((1+u₀)^(-1/2)). If an attained wheel residue has positive slice mass, this gives separation of actual counts even in the affine-core regime, provided the exceptional probability is smaller than that attained mass. The completely flat criterion explains exactly why the circle-symmetric Paley example defeats a blanket fixed-degree separation claim. This is neither an arbitrary forced lower bound on u nor a prime coverage theorem.

## Archive parallels
- [Paley gap-Walsh sign census](https://github.com/eliottcassidy2000/math/commit/0485efbe4321eebc7c6079d3cf75577189fa9b57) contrasts named second-order coefficients with a highly symmetric board.
- [Two-apex quadratic dictionary](https://github.com/eliottcassidy2000/math/commit/f0ddd6fcd8a7ea527b581f216264ad3f6d664ec8) keeps the marked count operator rather than assuming its two-variable footprint is arbitrary.
- [Split-norm quadratic collision moments](https://github.com/eliottcassidy2000/math/commit/645031964738846bba2c5bdd776ac2fad75fa7c3) distinguish unconditional moment information from a conditional stratum; here conditioning turns the residual into a linear atom problem.
- [Named quadratic cut atlas](https://github.com/eliottcassidy2000/abstract-structures/commit/1f3389ab9104ce99175253afebf6f8046ef9cb7c) motivates preserving the actual rectangle footprint before taking a rank or cut statistic.
