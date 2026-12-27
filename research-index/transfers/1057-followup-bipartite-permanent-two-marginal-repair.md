# Two marginal banks repair the permanent variance to second order

This extends the [total-edge projection and its sparse threshold](https://github.com/eliottcassidy2000/each-problem/commit/ade234c70132f9b71075189f3f425918834aa1a8). The setting is an i.i.d. Bernoulli(p) n-by-n matrix, with 0<p<1 and n≥2.

Let P be the permanent divided by n! p^n. Write R,C for the products of the row and column sums, respectively, each divided by (np)^n. For total edge count M let T=(M)_n/((n²)_n p^n), where (u)_j is a falling factorial. Then the three statistics are precisely the conditional expectations of P given the respective margins or total count. For the row projection, fix the row sums and use independence of the rows and uniform placement in each. For the total projection, condition on the uniformly chosen M occupied cells.

## Exact repair

Use W=R+C−T. It is measurable even with both margins sorted and is an unbiased predictor of P. Set a=(1−p)/p, b_k=(n)_k/n^k, h_k=(n)_k²/(n²)_k. Then

    Var(P) = sum_{k=1}^n a^k/k!,
    E[(P−W)^2] = sum_{k=1}^n (a^k/k!) (1−2b_k+2b_k²−h_k).

The contribution of degree k to the row-only squared loss is (a^k/k!)(1−b_k). Thus the row projection alone already captures exp(−1/(2λ²)) at p√n→λ in (0,∞), instead of exp(−1/λ²) from total count alone.

Proof: let Y_e=(A_e−p)/p. Squarefree products Y_S are orthogonal with squared norm a^|S|. In the k-th homogeneous component of P, the coefficient of Y_S is 1/(n)_k if S occupies distinct rows and columns, zero otherwise. For R the coefficient is 1/n^k if the rows are distinct; for C the same with columns. For T the coefficient is (n)_k/(n²)_k for every k-set of cells. Count the partial permutation matchings: there are (n)_k²/k!. Consequently, in units of a^k/k!, the variances of P,R,C,T are 1,b_k,b_k,h_k, respectively. The covariances of P with R,C,T are b_k,b_k,h_k; the R–C covariance is b_k²; the two covariances of R,C with T are both h_k. Subtract to obtain the formula. In particular R−T and C−T have a nonpositive overlap, not necessarily zero: their k-th covariance is (a^k/k!)(b_k²−h_k). The exact formula concerns the squared loss of the specified predictor and is not asserted to equal the full joint projection error.

## Consequences

For fixed p, the exact normalized error of W is

    E[(P−W)^2]/Var(P) =
    e^a (a³+a⁴/4)/[(e^a−1)n²] + o(n^−2).

Indeed, write B=k(k−1)/2. At fixed k, n(1−b_k)→B and n²(h_k−b_k²)→B. The degree error is (1−b_k)²−(h_k−b_k²), between zero and B²/n² by the collision union bound. Dominate the series, and use B²−B=(k)_3+(k)_4/4. The whole joint margin bank therefore has residual fraction **at most** this value, compared with the first-order loss of the scalar total.

At p√n→λ, divide the error series by its variance and regard k as a Poisson(a) variable conditioned on 1≤k≤n. Then k/√n→1/λ, b_k→exp(−1/(2λ²)) and h_k−b_k²→0 in probability. Bounded convergence gives the guaranteed fraction of variance
     
    liminf OCR(full margins) ≥ 1−(1−exp(−1/(2λ²)))².

This strictly improves both one-shore and total-only capture. It does not settle the exact limit for both margins or whether the joint observer still captures nonzero variance below that scale. For this particular repair the explained fraction tends to zero below the scale: the positive k weights stochastically increase with a by the likelihood ratio, b_k decreases, and the predictor improvement at each degree is between 0 and 2b_k.

## Reproducibility and archive comparisons

Enumerated all 66,064 binary matrices of orders 2, 3, and 4 for each p=1/5,1/2,4/5 (floating-point check, absolute tolerance 10^−8). At p=1/2 the three predicted variance fractions are 0.94444444, 0.92504409, and 0.93765422. Replay: enumerate matrices, evaluate the permanent by permutations, evaluate W by row and column products and (M)_n, and sum the squared residual with weight p^M(1−p)^(n²−M).

- [Exact live-gap wrap](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L5128-L5141) keeps the last gap, the term that forces the block offsets to vanish. The finite-population correction h_k−b_k² likewise has to be kept: dropping it introduces a false degree-two residual.
- [Two half-tiling diagonal coordinates](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L32106-L32114) distinguishes interchanging two coordinates from recovering the joint object. Transpose exchanges R and C here but does not make the two centered projections statistically independent.
- [Paley Parseval simplex](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L66337-L66350) separates lower-degree spectral cancellations from higher-order variation. Here the first residual collision diagrams have degree three (one shared corner) and degree four (disjoint row and column collisions), not degree two.

This is an information statement in an explicit random-matrix model, not exact reconstruction of a given permanent or a complexity separation.
