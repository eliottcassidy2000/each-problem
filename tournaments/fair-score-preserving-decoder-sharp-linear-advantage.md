# Every score-preserving decoder has leading fair Hamming advantage n/2

For a uniform fair tournament on n labels, let S be its observed named outdegrees, and let a decoder produce any tournament with that exact score vector, using only S and independent randomness. Its expected number of correctly oriented edges, minus half the number of edges, is

    (n−1)/2 + O(sqrt(n) log n),

uniformly over all such decoders. Hence optimizing the decoder cannot change the leading constant 1/2. This sharpens the [exact score-conditioned identity and linear band](https://github.com/eliottcassidy2000/each-problem/commit/4fb0602d44ed4e1d35fad4ab82ed18250544d527). The proof uses the journal-strength dense-orientation enumeration of [Isaev, Iyer and McKay, Theorems 1 and 4 and Lemma 2](https://arxiv.org/html/1908.01309v2#S1). Neither an unquantified asymptotic for fixed subdigraphs nor a heuristic independence claim would give the needed error.

## 1. Uniform typical-score comparison for two fixed arcs

Use skew scores s_i=2S_i−(n−1), and let the typical event be max |s_i|≤B=sqrt(30n log n), which has complement O(n^−14) by a union bound and Hoeffding. Work on G=K_n and G'=K_n minus a fixed graph H of at most two edges, with any prescribed orientation of H having imbalance vector b. Compare orientation counts at s on G and at s−b on G'. Both are feasible: the residual imbalance has the required parity and sum zero, and every vertex subset U has |Σ_(u in U) (s_u−b_u)|≤(B+2) min(|U|,n−|U|), strictly below the G' cut size for nontrivial U and n large. The standard integral orientation flow follows by assigning one unit for each edge to its tail with demands (degree+imbalance)/2; its cut conditions are precisely these inequalities.

Write Bradley–Terry parameters as exp(θ_i), with Σθ_i=0. Both graphs have maximum degree n−1 and Cheeger constant Ω(n), so the cited Theorem 4 gives |θ_i−θ_j|=O(B/n) on each edge and hence uniformly (diameter at most two). Put Λ_G(θ)=Σ_{ij∈G} log(2 cosh((θ_i−θ_j)/2)). The canonical θ minimizes Λ_G(θ)−s·θ/2 on the zero-sum hyperplane, and similarly θ' minimizes Λ_G'(θ')−(s−b)·θ'/2. The Hessian of the latter objective on the segment between the two parameters is bounded below by c n times the identity on that hyperplane: every G' edge Hessian weight is bounded below, and the Laplacian of K_n losing two edges still has nonconstant spectrum ≥ n−4. The changed objective has gradient of Euclidean norm O(1) at θ (only the two edge terms and b have changed). Consequently ||θ'−θ||₂=O(1/n) and its minimum differs from its value at θ by O(1/n). Evaluated at θ without refitting, the difference of the two entropy objectives is exactly Σ_{i→j in H} log λ_ij(θ), where λ_ij=exp(θ_i)/(exp(θ_i)+exp(θ_j)).

In the cited enumeration formula (5), the remaining ratios have logarithms O(log n/n):

* Both matrices A have least eigenvalue Ω(n), and the added all-ones term is unchanged. Removing at most two edge terms changes the log determinant by O(1/n). Refitting changes each remaining edge weight 2λ_ijλ_ji by O((B/n)|(θ'_i−θ_i)−(θ'_j−θ_j)|), since the derivative vanishes at zero. Summing these absolute changes costs O((B/n) n√n ||θ'−θ||₂)=O(sqrt(log n)). Integrating the log determinant's derivative along the affine matrix segment then costs O(sqrt(log n)/n), using the rank-one edge Laplacian and the Ω(n) lower bound.
* Lemma 2 gives the correction exponent ψ=−1/2+O(log n/n) separately in both graphs: its leading degree sum is −(1/4)Σ_edges(d_i^−1+d_j^−1)^2=−1/2+O(1/n), and R=O(B/n). All the higher terms in ψ obey the stated error. The explicit remainder in formula (5) is smaller than log n/n; the common degree-size prefactors cancel.

Therefore the probability of either prescribed two-edge event conditional on typical scores is its Bradley–Terry product probability times 1+O(log n/n), uniformly in the labels and the two orientations. For a given outside v, the two mixed contacts a→v→b and b→v→a have complementary edge signs. Their Bradley–Terry probabilities therefore sum to 1/2+O((B/n)^2), because the linear terms cancel in the sum of the complementary products. It follows that

    E[r | S]=n/2+O(log n)

on the typical event, where r is one plus the number of mixed outside vertices for the marked pair a,b. This cancellation, rather than the independence approximation to one orientation alone, provides the improvement.

## 2. The divergence-free posterior is too small to contribute at leading order

Set D=S_a−S_b and p=E[X_ab|S]. The cited exact sign-sum identity is p=D E[1/r|S], with unconditional r=1+Bin(n−2,1/2) and E[D²|r]=r. Let c=n/2. The exact reciprocal identity

    1/r = 1/c − (r−c)/c² + (r−c)²/(c²r)

implies E|p−2D/n|=O(log n/n^(3/2)). For the linear correction use the typical-score mixed-mean estimate and E|D|≤sqrt(n/2); the exceptional scores contribute o(n^−2) since |p−2D/n|≤3. For the last term use that D is S-measurable and

    E[|D|(r−c)²/r] ≤ E[(r−c)²/sqrt(r)] = O(sqrt(n)).

The first inequality conditions on r and uses Cauchy; the last splits at r≥n/4 and uses binomial concentration on the negligible lower tail. It is not necessary to estimate the reciprocal's second-order term uniformly at every typical score vector.

For any feasible output with signs Y_ab, the cut component Σ_{a<b} (2D/n)Y_ab is fixed by the observed scores and has expectation n−1. The remaining expected dot product in absolute value is at most Σ_{a<b} E|p−2D/n|=O(sqrt(n)log n), even after optimizing the output over the score fiber or randomizing. Dividing the dot product by two yields the theorem. It concerns expected Hamming agreement on a fair board, not H-count reconstruction, not an exact finite optimum, and not a Chan–Pak statement.

## Three archive connections

- [Exact Farey re-verification after a coarse screen](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L22683-L22691) suggests splitting typical-score certification from the exceptional tail instead of pretending a local approximation holds on every fiber.
- [Tournament certificate toolkit](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L42216-L42229) separates realizability from extremality; the small-edge deletion must pass the cut-flow test before applying asymptotic counting.
- [Unique completion of a disjoint Baer pair](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L63906-L63910) retains a named pair constraint. Here the key statistic is a specific pair of complementary two-arc patterns, not a pooled single-edge marginal.
