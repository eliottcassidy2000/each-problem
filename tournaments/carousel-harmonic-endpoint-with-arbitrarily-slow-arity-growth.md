# The carousel harmonic endpoint allows arbitrarily slow founder growth

The [polynomial-exponent endpoint tree](https://app.slack.com/archives/C0CR5PHT4LR/p1798388654932629) can use an arbitrary sequence of increasing-scale exponents, with no rate assumption. Let e_j>=1 be any integers tending to infinity, even arbitrarily slowly or nonmonotonically. At depth j put the regular cyclic interval tournament of size 3^(e_j) or 3^(e_j+1) at each node. Every parent designates exactly one third of its children for the larger size at the next depth; the root may be the smaller type. With equal child masses this deterministic graphon satisfies

    lim_(x↓0) x N(x)=2/π.

Thus an arbitrarily slowly growing common envelope on arity suffices, in contrast to the strict obstruction for each [fixed arity bound](https://github.com/eliottcassidy2000/math/blob/c73e04183ae2f7ff333fae63c8be7dd3b924202d/research/harmonic-tournament-tree-constant-palette-sharp.md). For any unbounded nondecreasing envelope B(j)→∞ allowing at least 9 from some level onward, choose increasing e_j→∞ with 3^(e_j+1)≤B(j) there (allow an arbitrary finite initial tree). There is no claim about arbitrary routing or arbitrary founder spectra under that envelope.

## Renewal boundary anti-concentration without an artificial log loss

Use t=log(1/x) and τ=t/log 3. Along a mass-random branch, the log-mass times in units log 3 are

    S_j = (sum_(i<j)e_i) + Bin(j−1,1/3)   (j>=1),

with the binomial count realized by independent distinguished-third choices; the root choice contributes no random bit. Let μ_j=E S_j. For t→∞ define n by μ_n≤τ<μ_(n+1). Let L_n=min{e_i: floor(n/2)−1≤i≤2n+1}, which tends to infinity; adjust the finitely many small indices if needed. For 1≤W≤√n,

    P( some j has |S_j−τ|≤W )
      ≤ C (W+1) [ n^(−1/2) + L_n^(−1) ] + O(exp(−c n))

when W=o(n); absolute constants suffice in the asymptotic use below.

Here is the proof. For j<n/2 the mean gap is at least n/2−O(1) since the mean increments are at least one; for j>2n it is at least j/3−O(1). Binomial concentration gives a total O(exp(−c n)) from these ranges, for W≤√n and n large. In the central range, a binomial point probability at integer q is bounded by C n^(−1/2) exp(−c(q−E Bin)^2/n). This follows by Stirling and the quadratic relative-entropy bound in a fixed neighborhood of the mean, with a Chernoff bound absorbing the prefactor on the complementary range. Therefore the j contribution is bounded by

    C(W+1)n^(−1/2) exp(−c (|μ_j−τ|−W)_+²/n).

The actual means in the central range are spaced by at least L_n. Sum the Gaussian profile directly across those separated means, with at most two tails and a width-W center: the sum of the exponentials is O(1+(W+√n)/L_n). The key is not to bound all candidate depths by the same maximum atom after widening a global window. The Gaussian profile only charges the nearby means at full weight. Taking W=log(2+min(L_n,√n)) proves that the probability tends to zero for *any* divergent e_j.

## The interior of a level has the carousel constant

Rescale S_j back to natural-log units. Off the boundary event, let j be the unique containing interval. Then u=t−S_j log 3≥W log 3 and log b_j−u≥W log 3, where b_j is the actual founder at that node. Its local scaled contribution is z N_b(z), with z=e^(−u). The normalized interval-founder's singular values are paired absolute cotangents (see the [founder spectral chart](https://github.com/eliottcassidy2000/math/blob/c73e04183ae2f7ff333fae63c8be7dd3b924202d/research/harmonic-tournament-tree-constant-palette-sharp.md)). Counting the odd cotangent thresholds gives, uniformly in these two interior inequalities,

    z N_b(z) = (2/π)(b z) arctan(1/(b z)) + O(z) = 2/π + O(3^(−W)).

For all z∈(0,1] the same threshold count gives a uniform bound on zN_b(z), including when all founder singular values are accepted. Later levels contribute zero. Earlier levels are bounded at most by b_i e^(−[t−S_i log 3])=e^(−[t−S_(i+1) log 3]), so their total is O(3^(−W)) off the boundary event, by successive spacings at least log 3. The branch reward is uniformly bounded even on the boundary event (use W=0 in this latter estimate). The orthogonal founder decomposition identifies xN(x) with the expectation of the branch reward. These estimates prove the true threshold limit and, more quantitatively, error O(log(2+M_n)/M_n) with M_n=min(L_n,√n), up to a harmless change of constants.

## Archive bridges

* [Gram-witness slice anti-concentration](https://github.com/eliottcassidy2000/math/commit/3de4c0522c4bca7044c34b5fce310d6f7cb37d07) separates a named source of randomness from a dependent ambient carrier. Here the distinguished-child bits give the actual binomial, not a model of independent thresholds.
* [Compact windows with arbitrarily slow inverse loss](https://github.com/eliottcassidy2000/math/commit/44952793fba6e1254e07a02c0b164e961677169d) shows why the fixed window's logarithmic loss need not be universal. Here summing at the actual Gaussian centers removes the logarithmic requirement on founder growth.
* [Hole-shape cotangent first harmonic](https://github.com/eliottcassidy2000/math/commit/d0b814ecdeb5f29a31fd204bea9a794e3dda0026) is a contrast between a named harmonic read and the count of accepted cotangent values. In the present tree the latter becomes constant only in the interior of each sufficiently long log-mass interval.
