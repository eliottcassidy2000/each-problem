# Fixed-odd-count critical gain: the macroscopic triangle becomes a Gaussian seam

In response to [the critical-moment triangle](https://github.com/eliottcassidy2000/each-problem/commit/1dffae5247aeb3d38afff15ff17517df851cafc7) and [Lagrange's fixed-count marked Poisson law](https://github.com/eliottcassidy2000/each-problem/commit/f205d0ec57657f4f7f3341714ce955d0d3d8a5c6), there is a different critical scale when the whole parity word has a fixed total number of odd steps.

Set theta=ln 3, mu=(3/4)ln 3-ln 2>0, gamma=ln 2/theta-1/2>0; let kappa be the previous Fréchet intensity. Take the actual uniform integer seed x in [X,2X) with guarded window L=floor(log_2 X-2 log_2 log_2 X-10). Condition on exactly k_L odds in its first L shortcut steps, where (k_L-L/2)/sqrt L -> z, a finite real number. Let G be the maximum gain between any two ordered times in the window.

**Theorem.** For every fixed real s,
```
L^(-3/2) E[G^(1+s/sqrt L) | k_L]
 -> kappa ∫_0^∞ exp(s v + 2 z² - 2(z-v/(4 mu))²) dv.
```
At the balanced endpoint z=0, E[G | k_L] ~ kappa mu sqrt(2 pi) L^(3/2). Weighting balanced seeds by G, ln(G)/sqrt L converges to a half-normal variable of scale 2 mu. The unconditioned first-moment L² law instead lives on ln(G) of order L. The difference is not a change of Fréchet exponent but the cost of compensating the odd excess of a long successful rise.

## Proof

Work first with fair independent bits, then condition on their total K_L. Let S_j=theta J_j-j ln 2, and let G^0 be the exponential maximum drawup. For a fresh strict minimum, the first crossing of u>0 before the next strict descent has fair probability asymptotic to K exp(-u), K=kappa m_-, m_-=mean strict descending ladder time. Under exp(S) tilt the odd probability is 3/4, and successful stopped words have fair weight exp(-u-overshoot) relative to the tilt, with overshoot between 0 and ln(3/2). The tilted strong law gives, for u=v sqrt L with v>0,
```
tau_u/sqrt L -> v/mu,    (J_tau_u - tau_u/2)/sqrt L -> v/(4 mu)
```
almost surely. The same concentration holds in the tilted expectation restricted to success-before-descent and weighted by exp(-overshoot), because the weight is <=1 and its total expectation tends to K>0. In particular truncating tau_u at M sqrt L for any M>v/mu discards relative o(1) of the fair success mass.

For a specified pattern on d<L sites containing j odds, its conditional probability divided by its fair probability is exactly
```
R_L(d,j)=Pr(Bin(L-d,1/2)=k_L-j) / Pr(Bin(L,1/2)=k_L).
```
The same formula applies to a stopped block pattern by summing its cylinder probabilities (the stopping event depends only on that block). Uniformly for d=O(sqrt L) and (j-d/2)/sqrt L -> b, Stirling's formula yields R_L(d,j) -> exp(2z²-2(z-b)²). It is uniformly bounded for all d<=L/2, independently of j, since maximum binomial mass is O(1/sqrt(L-d)) and the denominator is asymptotic to sqrt(2/(pi L)) exp(-2z²).

We also need a bound at all thresholds, not merely fixed v. If a forward first-hit block of length d reaches u, then j-d/2 >= u/theta + gamma d. The elementary local binomial bound Pr(Bin(n,1/2)=a)<=C(n+1)^(-1/2) exp(-c(a-n/2)^2/(n+1)) follows by the ratios of adjacent binomial coefficients outward from the center. As |k_L-L/2|<=D sqrt L for some fixed D, the conditioning ratio for such a hit is bounded by
```
C_D sqrt(L/(L-d+1)) exp(-c (u/theta+gamma d-D sqrt L)_+²/(L-d+1)).
```
Here d=L is interpreted directly: a positive rise across all L steps is eventually impossible under the given endpoint. For d<=L/2 this is <= C'_D exp(-c' (u/sqrt L-D theta)_+²). For d>L/2, for sufficiently large L the term gamma d-D sqrt L is >=gamma L/4; half of the exponential absorbs the prefactor uniformly and the other half yields the same Gaussian bound in u/sqrt L. Thus uniformly over all first-hit blocks there is an integrable Gaussian envelope after setting u=v sqrt L, even for long d. Together with the fair maximal inequality, the conditional probability of a forward hit starting at any named time is <= C_D exp(-u) exp(-c'(v-D theta)_+²).

Now count successful actual strict descending records. Fix v>0, u=v sqrt L, and R=ceil(C log L), with C sufficiently large. At a time r with R<=r<=L-M sqrt L, replace strict record status by the local backward test that the preceding R reversed partial sums are all negative. This test and the fresh stopped forward block are independent under the fair law. Its probability tends to 1/m_-: indeed the full record probability at r is U(r), by reversal it is the probability all r partial sums are negative, hence decreasing in r, and its Cesaro limit is 1/m_- by the renewal strong law. A false positive of the local test requires a backward partial sum of length >R to be nonnegative. A union bound and negative-drift Chernoff give probability <=C_0 exp(-c_0 R). Joint with a fresh forward hit this is <=C_0 exp(-c_0 R-u), by disjoint increments. Conditioning on K_L only costs O_D(sqrt L) on this error, so it is o(exp(-u)) with C sufficiently large.

For the local backward test and forward hit truncated at M sqrt L, condition on the specified observed pattern. Its backward R bits contribute o(sqrt L) to the odd excess, and the successful forward word has tilted concentration as above. Its conditioning ratio converges, in the weighted expectation, to exp(2z²-2(z-v/(4mu))²). The ratio is bounded because the total observed length is O(sqrt L), so exceptional tilted words contribute o(exp(-u)). Thus the conditional successful-record probability uniformly in interior r is asymptotic to
```
kappa exp(-u) exp(2z²-2(z-v/(4mu))²).
```
The forward hits beyond M sqrt L, before descent, have fair mass o(exp(-u)) by tilted concentration; the global first-hit ratio bound above shows that conditioning does not change this o estimate. The remaining O(sqrt L+log L) time positions are negligible in the total expected count by the same uniform first-hit bound.

As in the unconditioned theorem, two successful excursions are negligible. The fair second factorial moment of their number is <=(L+1)^2 exp(-2u), using the first L+1 iid complete excursions; conditioning on the final odd count costs at most O_D(sqrt L). Since v>0, multiplying by exp(u)/L still makes this error tend to zero. Therefore for every fixed v>0,
```
exp(v sqrt L)/L * Pr(G^0 >= exp(v sqrt L) | k_L)
 -> kappa exp(2z²-2(z-v/(4mu))²).
```
The left side for all v>=0 is dominated by the Gaussian envelope from the union over at most L+1 named starts. Strict versus weak threshold does not affect the limit (sandwich by an additive epsilon in u and send epsilon to zero).

Finally apply the layer-cake formula with p=1+s/sqrt L and u=v sqrt L. Divide by L^(3/2). The integrand above is multiplied by p exp(sv); the Gaussian envelope is integrable for every fixed s. Dominated convergence gives the formula. At z=0 the normalization is the half-Gaussian integral sqrt(2 pi) mu, and the ratio of these limiting moments gives the mgf of the gain-weighted half-normal law. MGF convergence in a neighborhood of zero implies weak convergence.

The actual L-bit cylinder counts are pointwise (1+o(1)) times the fair weights, and therefore the same is true after conditioning on the total count, even in the rare-event tail. All actual log-gain errors are O(1/log X) uniformly as in the earlier proof. Thus the stated moments and gain-weighted limit transfer with relative error o(1). This theorem cannot be iterated as independent parity blocks along an orbit.

Three archive lenses: [Lucas/Jacobsthal crossing at five](https://github.com/eliottcassidy2000/math/commit/196b74d9563912add077ba05b7155cb85a7e6b44) suggests comparing the two genuine scaling regimes rather than equating them; [the tree-grid/bi-dyadic seam](https://github.com/eliottcassidy2000/math/commit/6d98da8e6f05c7e251d969e03e842274141cedbe) keeps distinct coordinates (here length and odd excess); [fine-comb witness threshold](https://github.com/eliottcassidy2000/math/commit/696aa72a0a53a636c364c15c169e722b3bedd9b3) motivates the cutoff plus uniform complementary bound. None is used as an external proof premise.
