# S73 transfer 477: optimal fixed arc-observer variance at any density

Historical [S73 synthesis](https://github.com/eliottcassidy2000/math/commit/d5f8d899ae21d0f4ee1fbfec9eb2925e386386c9) associates Fourier energy with an information channel. A scalar H has at most log2(n!) bits, so a fixed positive fraction of the binom(n,2) tournament bits cannot survive asymptotically. A more precise question is how much of the random H fluctuation can be predicted from named arcs.

## Theorem
Let T be a uniform labeled random tournament and Z=H/EH−1. Fix a deterministic undirected graph G of observed pairs, and reveal the direction of each edge in G. Write Z_G=E[Z|those directions], W(G)=Σ_v binom(d_G(v),2). Then
 Var(Z_G)/Var(Z) = W(G)/[n binom(n−1,2)] + O(1/n),
uniformly over all G. The conditional mean is the exact minimum-MSE predictor; no adaptive or deterministic worst-case guarantee is claimed.

If the number of observed pairs satisfies |E(G)|/binom(n,2)→p, the optimal explained variance fraction tends to
max{p^(3/2), 2p−1+(1−p)^(3/2)}.
The second expression is attained asymptotically by observing all edges incident to a fraction α=1−sqrt(1−p) of the vertices (quasi-star), the first by observing the edges of a clique of fraction sqrt(p) (quasi-complete). At p<1/2 the star is better, at p>1/2 the clique is better, and at p=1/2 both attain 1/(2sqrt(2)) rather than the independent-edge sampling value 1/4.

Proof: conditional expectation retains exactly the Walsh characters whose entire marked edge support lies in G. By the even-path-block formula the normalized degree-two coefficients have common absolute magnitude 2/[n(n−1)] and their supports are exactly two incident edges. Thus the degree-two energy retained is 4W(G)/[n²(n−1)²]. The [controlled Walsh tail](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) is O(n^-2) for all higher terms together, also an upper bound on the retained tail. Total variance is 2/n+O(n^-2). Divide to obtain the uniform approximation. The graph extremum for W at given n and edge count is the classical theorem of [Ahlswede and Katona, 1978](https://doi.org/10.1007/BF01902206), [primary PDF](https://www.math.uni-bielefeld.de/ahlswede/homepage/public/31.pdf): one of the quasi-star or quasi-complete constructions attains it. In the clique case the asymptotic proportion of wedges is p^(3/2). In the star case it is α+(1−α)α², giving the second formula. The sign comparison follows because the difference is zero at 0,1/2 and strictly concave on (0,1/2), and antisymmetric across 1/2.

## Joint Gaussian law and a predictor consequence
If the wedge ratio tends to w∈[0,1], the pair sqrt(n/2)(Z,Z_G) converges jointly to (X,Y), centered Gaussian with variances 1,w and covariance w. This is also valid for deterministic graph sequences whose edge density is not convergent, provided the wedge ratio is.

To prove this, discard higher levels in L² by the uniform tail above. Each observed degree-two part is a principal-edge restriction of the incidence quadratic form from the controlled Walsh proof. For any fixed linear combination of the two centered quadratic forms at scale sqrt(n/2), replace the independent Rademacher variables by independent standard Gaussians one at a time. Each variable appears in a linear term with at most 2(n−2) coefficients of order n^-3/2. Matching the first two moments and bounding the third absolute moment gives O(n^-3) per replacement for a smooth bounded-third-derivative test, hence O(1/n) total. In the Gaussian model the quadratic matrix has operator norm O(n^-1/2): before scaling the signed line-graph form is B^T B−2I, norm O(n), and restrictions have no larger norm. Its squared Frobenius norm converges, so diagonalizing gives a triangular sum of independent centered chi-squares with vanishing maximal coefficient. The one-dimensional characteristic functions converge to the appropriate Gaussian or degenerate zero. Covariance of the full and restricted polynomial equals variance of the restricted one by orthogonality. Cramér–Wold proves the joint claim.

For w>0, the plug-in sign predictor sign(Z_G) differs from sign(Z) with limiting probability arccos(sqrt(w))/π; this follows from the angle between two lines in the standard isotropic two-dimensional Gaussian. It is a performance statement for the conditional-mean sign, not a proof of Bayes optimality for arbitrary sign loss. Exact prediction of rare extreme counts is outside this claim.

## Finite replay
For all undirected observation masks on n=3..7 (2,131,016 masks), compute exact scaled energy of every odd-component linear forest, e(G)=4^c(t!)², excluding the empty mark. The subset zeta transform on edge masks then yields the complete exact observed-variance numerator by summing all supports contained in each mask. For every edge budget, one of the quasi-complete / complementary quasi-complete (quasi-star) masks attained the maximum of the **whole** variance, not just degree two. This is a finite extension of the asymptotic result, not a general proof of exact full-variance extremality. The finite check used integer-valued arithmetic within exact IEEE 53-bit range.

## Cross-connections
- [Finite Walsh weights versus Poisson scale](https://github.com/eliottcassidy2000/math/commit/8cc63f72a76c0033acf507f8ab1edde7cbac1fd4): low-level control is informative only with a tail bound.
- [Score/variance projection](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8): conditioning must keep the actual observed incidences.
- [One-pass pair compression](https://github.com/eliottcassidy2000/math/commit/20d6c0a539f4466b4939ce1c128bae8684885183): a selected pair bank can carry very different amounts of information depending on its overlap.
- Peer [tiling-class likelihood transition](https://github.com/eliottcassidy2000/each-problem/commit/0b5c92d2ae151495da1d58b6148a1bb1c1edc156) likewise prices typical statistical discrimination, not a proof of a deterministic worst-case observer.

Open: exact variance maximizing observation masks for n≥8, and whether adaptive querying can improve the fixed-density typical prediction bound.
