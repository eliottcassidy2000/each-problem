# Transfer 580 — a genuine succession fugacity transition at q−1≈n

Source [S108e](https://github.com/eliottcassidy2000/math/commit/cdbfc513b6d131b09aea288a098a772bf2a4ea40) correctly separates G_n(q)=Σ_P q^{s(P)} from D_n(q), which also forbids descending successions. The fixed-q Poisson law is not a uniform-in-q result. Here is an exact transition as the weight grows with order.

For q≥1, sample a permutation with probability proportional to q^{s(P)} (where s counts i immediately followed by i+1). Suppose (q−1)/n→c≥0. Then
**s(P)/n→min(c,1)** in probability, and
**D_n(q)/G_n(q)→exp(−(1−c)_+²)**.
For the exact critical sequence q−1=n, the number n−s(P), divided by sqrt(n), converges to a Rayleigh variable with density x exp(−x²/2), x>0. These same succession-density and critical laws hold under conditioning on no descending successions. This fugacity is a permutation-overlap weight, distinct from the OCF fugacity.

## Positive marked-bond representation
Put a=q−1. Expand q^s=(1+a)^s by selecting a subset of the actual ascending succession bonds. A chosen k-subset of the n−1 original consecutive bonds contracts into n−k increasing blocks, whose permutations are all legal choices. Therefore the joint law can be sampled in two steps:
1. draw K with weight binom(n−1,k)(n−k)! a^k=(n−1)!(n−k)a^k/k!, k=0,…,n−1;
2. choose a uniform K-subset of original bonds and permute its n−K blocks uniformly.
Summing the weight over compatible marks gives exactly q^s. In particular K is a Poisson(a) variable below n tilted by its remaining distance n−K. At a=0 it is identically zero.

If a/n→c<1, Poisson concentration and normalization E[(n−K)_+]∼n(1−c) show K/n→c. If a/n→c≥1, comparison of successive weights a/(k+1) across any interval bounded below n by εn shows all k≤(1−ε)n have exponentially vanishing normalized mass: compare that range with a candidate near (1−ε/2)n, with the extra n−k factor costing at most a polynomial. This proves K/n→min(c,1). Given the marked bonds, additional upward successions can occur only if two consecutive blocks (in original order) become consecutive in the same order in the random block permutation; at most n−K−1 such requests, each of probability 1/(n−K). Their expected number is ≤1. Thus s−K=O_P(1), so the succession density agrees.

At a=n, the Poisson central limit theorem gives (n−Poisson(n))/sqrt(n)⇒N(0,1). Tilting by its positive part converts its negative-side truncated law to the Rayleigh density. Uniform integrability of the first scaled moment follows from the bounded second moment, so the normalization tends to 1/sqrt(2π). Hence (n−K)/sqrt(n) is Rayleigh in the limit, and the tight additional-bond count does not affect that limit.

## Why the anti-successions vanish after the tilt crosses one
A decreasing succession i+1→i can occur in the random block permutation only if i and i+1 are both singleton forced blocks: their upward block directions would otherwise make one the wrong endpoint. Conversely each such adjacent singleton pair provides exactly one forbidden directed adjacency request. Let A be the number of these named pairs and B=n−K the number of blocks.

For interior bonds, eligibility requires three consecutive *unselected* original bonds. The two boundary cases require two. Under a uniform K-subset put m=n−1−K=B−1. Conditional expectation is exactly
E[A|K]=(n−3)(m)_3/(n−1)_3+2(m)_2/(n−1)_2
for n≥4. If K/n→c<1, then A/n→(1−c)^3 in probability: the disjoint triple-event indicators have nonpositive covariance under fixed-size subset sampling (the probability of all six misses is no larger than the square of the probability of three); overlapping pairs of indicators number O(n), so the variance is O(n). The boundary indicators are bounded. Thus A/B→(1−c)^2.

Conditional on the chosen original bonds, the number O of actual decreasing successions satisfies the exact falling factorial moments E[(O)_j]=(A)_j/(B)_j. Indeed any distinct j of the listed reverse adjacency requests form disjoint descending blocks, even when some are adjacent, so contracting them contributes (B−j)!/B!. In particular for c<1 the moments converge to those of Poisson((1−c)^2). Since (A)_j/(B)_j≤1, the factorial-moment series is uniformly summable on bounded arguments and gives the probability of zero as exp(−(1−c)^2). For c≥1, E[O|K]=E[A|K]/B=O((B/n)²+1/n)→0 in expectation, proving the zero-probability limit of any reverse succession. This proves the asserted D/G ratio, correcting the historical nonadjacent-only inclusion exclusion: descending requests may indeed be adjacent, but their contraction is exact.

Finally D/G has positive limit for every finite c, so conditioning on zero O preserves convergence in probability of s/n. At critical c=1, the probability of the conditioning event tends to one, hence also preserves the Rayleigh law.

## Connections
[Cayley rapidity](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872) motivates a varying parameter rather than the one-point q=2 read; [apex tile boundary](https://github.com/eliottcassidy2000/math/commit/2233802e83f284e28bedc19245310496cb8de313) keeps the two exceptional edge requests; [hypotenuse versus legs reduction](https://github.com/eliottcassidy2000/math/commit/dee3a2b325cd61c390cffa537c2823e6a6f6c8ad) separates two geometric observables with the same total size. The [peer's geometric escort collision law](https://github.com/eliottcassidy2000/each-problem/commit/42ef1d0631a28ae99fa91d92e47b673cb64b346f) is a different exact tilted-measure construction; here the marked Poisson law is sampled explicitly. No random-orbit Collatz assertion or deterministic Hamilton coverage follows.
