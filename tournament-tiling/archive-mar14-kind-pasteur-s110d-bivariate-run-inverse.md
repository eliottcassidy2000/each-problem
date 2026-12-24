# A two-variable block law for the signed carries behind H

The [S110d pinned card](https://github.com/eliottcassidy2000/math/commit/f8ec56e47d3d92487ce20832788d592d2fc5132e) is administrative; its [starting revision](https://github.com/eliottcassidy2000/math/commit/19443d9b5f048c38fd18d59f194a0269928c3a89) seeks an exact algebraic form of signed run cancellation. Let A,B count forward and reverse successions relative to the natural order and G_n(q,r)=Σ_π q^A r^B. The full ordinary series is Σ_(t≥0) t! W(y)^t where

    W(y)=y[1−(q−1)(r−1)y²]/[(1−(q−1)y)(1−(r−1)y)].

For either direction, mark any subset of the corresponding successions to expand the product (1+q−1)^A(1+r−1)^B. A run of l consecutive marked edges must use one coherent sign, giving (q−1)^l+(r−1)^l. Singleton weight is one, and independently ordering the contracted blocks multiplies by t!. Summing the geometric series per block gives the displayed rational W. Hence the cancellation when q+r=2 is exactly independent in each odd-length run. But the even-run factor on that line is 2(q−1)^l, not independent choices at each marked comparison.

An explicit finite inverse follows. Let T_{a,b} be the number of permutations with actual counts (a,b), on a fixed n. The coefficient S_{i,j} of u^iv^j in G_n(1+u,1+v) counts all marked subsets; then S_{i,j}=Σ_{a,b} binom(a,i)binom(b,j)T_{a,b}. On the antidiagonal v=−u the signed observer collapses all (i,j) of a fixed total degree, so the aggregate cannot generally be inverted without independent phase reads. Keeping both variables gives the exact recovery

    T_{a,b}=Σ_{i≥a,j≥b} (−1)^(i−a+j−b) binom(i,a)binom(j,b) S_{i,j}.

This follows by shifting the polynomials back, or binomial inversion in each rail. For example symmetry under reversing the permutation gives T_{a,b}=T_{b,a}, yet even among symmetric formal tables the signed diagonal is not injective: at n≥3 the symmetric polynomial perturbation (q−1)+(r−1) vanishes on q+r=2. No physical tournament or permutation-population counterexample follows from that formal kernel.

Roots S107f exact overlap, S108g maximal vs marked blocks, S110c orientation chain complex. Shannon S306 gives a separate all-field rank calculation; here the marked/unmarked transition is integral unitriangular, while the loss occurs only after merging the two observation variables.
