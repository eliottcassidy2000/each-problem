# Third triangle-flip moment and the exact score-level register

Follow-up to the [first two conditional increment moments and sorted-score memory](https://github.com/eliottcassidy2000/each-problem/commit/688c2662c4a564a6ba27922b228d612c623ccc9f). One arc is chosen uniformly and reversed; C counts directed triangles. The results below are about this move, not directed-triangle reversal.

## One scalar closes the third moment

Let S_i be outdegrees, b_i=2S_i−(n−1), M=binom(n,2), and A be the sign-skew adjacency matrix with A_ij=+1 on i→j. For an arc i→j write g=S_i−S_j. The change in triangle count is Δ=g−1, from C=binom(n,3)−Σ_i binom(S_i,2). Define the additional mixed neighborhood scalar

    J = (S squared coordinatewise)^T A S.

Expand the cubic across oriented edges:

    Σ_arcs g³ = Σ_i b_i S_i³ − 3J,
    Σ_arcs g² = n Σ_i S_i² − (Σ_i S_i)²,
    Σ_arcs g = Σ_i b_i S_i.

Consequently the exact conditional third moment is

    M E[Δ³ | board] = Σ_i b_i S_i³ − 3J − 3 Σ_arcs g² + 3 Σ_i b_i S_i − M.

Thus at fixed named or sorted scores a register closes the third moment iff it determines J, in the sense of information equivalence, not a claim about binary compression length. The fourth moment needs no new scalar, since Δ⁴=g⁴−4g³+6g²−4g+1 and even g moments depend only on the score multiset.

## The full one-step register is identifiable, not automatically Markov

For distinct score levels u,v let C_uv count arcs from level u to level v. Include the level multiplicities. This matrix gives the entire triangle-increment histogram by summing cells with u−v−1 fixed. It is also exactly the minimum static augmentation that gives the distribution of the **next sorted score multiset**. Indeed a nonholding move replaces (u,v) by (u−1,v+1). As a change of multiplicities its negative part identifies the unordered endpoint score pair, and its positive part identifies the direction for unequal u and v. There is no cancellation between positive and negative changes unless u=v+1, in which case the move holds. A holding cell is recovered by subtracting its observed nonholding reverse from the total possible number of edges between those two levels. Within-level cells are already known from multiplicities. Thus any record determining the next sorted-score law determines every C_uv, not just the moments.

For at most two distinct score levels, all C_uv are already determined by the scores: totals between groups and the net outflow of each group fix the only skew variable. For three distinct levels v₁<v₂<v₃, the differences of class-flow tables at fixed scores form circulations on the three-level triangle. Write a=v₂−v₁, b=v₃−v₂. Along the one possible circulation direction the cubic sum changes by 3ab(a+b) times its signed amount, which is nonzero per unit. Thus on **three levels** the scores and third moment recover the full class-flow table and both one-step laws.

This threshold in number of levels is sharp. In lexicographic unordered-pair masks with bit 1 meaning smaller label beats larger, the eight-site masks 25780930 and 10522920 both have named scores (2,3,3,3,4,4,4,5) and Σ Δ³=−112, but the nonzero histogram entries (increment:count) are respectively

    −4:1, −2:6, −1:6, 0:9, 1:6
    −3:4, −2:1, −1:6, 0:14, 1:2, 2:1.

Both are strong, as the sorted proper score-prefix inequalities are strict. No claim of smallest order for this collision.

## Two distinct failures of dynamic closure

The class-flow augmentation itself still fails to be a Markov lumping. Five-site masks 41 and 12 have the same named scores (2,1,2,2,3) and identical full flow table. Let R be the augmented state with sorted scores (1,2,2,2,3) and nonzero class counts C_13=1,C_21=3,C_22=3,C_32=3. A one-flip step from 41 reaches R twice (masks 40 and 553), while from 12 it never reaches R. This finite witness disproves strong lumpability of the augmented quotient. It also disproves the stationary Markov property by the same reversibility argument in the pinned source: conditioning on a common current fiber, the past and future indicator of R have covariance equal to the within-fiber variance of its one-step probability. Complete labeled enumeration through n=4 finds no such augmented failure, and the two order-five transition rows were enumerated over all ten arcs.

For **named** rather than sorted scores, there is a simpler impossibility: any strongly lumpable refinement that retains the named score vector must retain the entire oriented board. Each possible next named score change −e_i+e_j has probability 1/M if i→j and zero otherwise. Therefore the distribution of next named scores itself exposes every arc. The same reversible argument applies to stationary Markov refinements. This does not rule out a coarser Markov projection discarding the named scores.

## Three archive comparisons

- [Failed single-coordinate compression](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L15710-L15720) warns against promoting a local closed statistic to dynamic closure.
- [Bilinear residue coupling versus a product](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L36006-L36018) retains a joint pairing when marginals tie; J likewise pairs each squared score with its signed neighborhood.
- [Vitali reshuffling channels](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L65054-L65065) distinguish net count from identities. Equal third moments at four levels leave genuinely different increment histograms.
