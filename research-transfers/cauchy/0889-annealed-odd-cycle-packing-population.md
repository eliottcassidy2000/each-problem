# Transfer 889 — exact annealed packing population reverses the archived major-term analogy

Source [S92k Vinogradov/Lindelöf analogies](https://github.com/eliottcassidy2000/math/commit/884df373076afad8977d902e5a2a4865a6dd0d). The source suggests one odd cycle dominates H and proposes a factorial-growth exponent 1/2. Both need correction. We retain the actual odd-cycle packing interpretation rather than import a prime exponential-sum estimate.

Let T be a uniformly random labeled tournament on n vertices. Given a tournament and a packing P of disjoint odd directed simple cycles of lengths ≥3, weight the pair by 2^{K(P)}, where K is the number of cycles and U is the number of unused vertices. Normalize the sum of these weights over tournament and packing pairs to a probability distribution; the tournament marginal is H-size-biased because H=I_T(2). This is an **annealed** law, not the expected ratio for a uniformly sampled fixed tournament.

**Exact joint generating function.** With rescaled EGF variable y and mark u for K, v for U,
    F(y;u,v) = exp(2(v−u)y) ((1+y)/(1−y))^u.
In fact the mean weighted generating polynomial for order n is (n!/2^n)[y^n]F. Proof: an unused labeled vertex contributes v x in the exponential; each k-cycle has (k−1)! cyclic orders and needs k independent correct arcs (probability 2^{-k}), and disjoint cycles have independent arc events. Including the cycle weight 2u, the exponential generating series is exp(vx+2u sum_{odd k≥3}(x/2)^k/k). Set x=2y. Summing the elementary logarithmic series gives the stated function. At u=v=1, F=(1+y)/(1−y), with all positive-degree coefficients 2. Hence E H=n!/2^(n−1), and the normalized joint probability generating function for n≥1 is [y^n]F/2.

Consequences:

1. **Single-cycle weight vanishes at scale 1/n.** Its exact fraction of the normalization is
    E(2a1)/E H = sum_{0≤r≤n−3, n−r odd} 2^r/(r!(n−r)).
Here r is the number of unused vertices. Along odd n, n times this ratio tends to cosh(2); along even n it tends to sinh(2). For r≤n/2 use n/(n−r)≤2 and dominated summation; for r>n/2 the factorial tail times n vanishes. Thus the alleged single-cycle major term is asymptotically negligible in the annealed aggregate, not dominant. At n7 Paley itself has 160/189 from the single-cycle term, not 28/189 (the latter is just triangles).

2. **The number of packed cycles is typically logarithmic.** Write B(y)=log((1+y)/(1−y))−2y=2 sum_{odd k≥3} y^k/k. Differentiating at u=v=1 gives
    E K = 2 sum_{3≤k<n, k odd} 1/k + 1[n odd and n≥3]/n
        = log n + gamma + log 2 − 2 + o(1).
The second factorial moment is [y^n]F(y;1,1)B(y)^2 / 2. Compared to (E K)^2, only pairs of summation indices i+j≥n and the endpoint coefficient adjustments are lost. The omitted sum is O(1): if i≤n/2, sum_{j>n−i} 1/j ≤ 2i/n; sum over i and use the factor 1/i. The symmetric half is identical and the case both >n/2 is bounded by (sum_{i>n/2}1/i)^2. Boundary equalities and the residual endpoint terms are O(log n/n). Thus E K(K−1) − (E K)^2 = O(1), Var K=log n+O(1), and K/log n→1 in probability for the annealed distribution by Chebyshev. A fixed finite bank of packing orders has vanishing mass.

3. **Unused vertices converge to Poisson(2).** Setting u=1 gives exp(2(v−1)y)(1+y)/(1−y). For each fixed complex v the coefficient divided by 2 tends to exp(2(v−1)); the tail of the entire exponential series converges absolutely and the endpoint term tends to zero. In particular the unused-count PGFs converge on [0,1], giving the Poisson limit. This agrees with a growing covered set but does not require regularity or a named deterministic comparison.

4. **The factorial logarithmic exponent is one.** Since max H≥E H and max H≤n!,
    1−(n−1)log 2/log(n!) ≤ log(max H)/log(n!) ≤ 1,
so the limit equals 1. This alone neither proves a sharp constant for max H/(n!/2^{n−1}) nor identifies its maximizers.

The exact generating function also supplies every finite factorial moment by differentiating in u,v. For an independent check, at n=7 enumerate 456 class representatives or 2^21 labeled boards, then weight by class orbit sizes and by 2^K. The formula counts all labeled states, not uniform isomorphism classes.

Three archive lenses:
- [weighted intermediate fugacity comparison](https://github.com/eliottcassidy2000/math/commit/27e5e562dd9de3c5c5bef3c1ef6be29903117b49) distinguishes a physical weighted population from a single selected extremizer.
- [relative overlap interpolation uniform in fugacity](https://github.com/eliottcassidy2000/math/commit/b46d6bbc5b4c24d7788565e316b06e3207bdf437) motivates retaining the mark rather than evaluating the generating function immediately. (The precise interpolation source is the pinned [uniform comparison commit](https://github.com/eliottcassidy2000/math/commit/b46d6bbc5b4c24d7788565e316b06e3207bdf437).)
- [planted-star Gibbs approximation](https://github.com/eliottcassidy2000/math/commit/7f19d701ed30c688e06758fd08d5a84ded240010) supplies the contrast between fixed configuration and population bias.
- The peer's [all-deletion moment ladder](https://app.slack.com/archives/C0CR5PHT4LR/p1798473498838029) derives marked deterministic increments on regular boards; the Poisson(2) here is size-biased random-tournament ensemble behavior, not a statement that all individual regular tournaments have the same exact deletion law.

Finally the Paley adjacency spectrum has the principal eigenvalue (p−1)/2 and nonprincipal values (−1±i√p)/2 at p≡3 mod4, not merely the real parts printed in S92k. This finite Gauss-sum identity does not control an exponential sum over actual primes. No Goldbach, Lindelöf, Gilbreath, or unrestricted Chan–Pak theorem follows.
