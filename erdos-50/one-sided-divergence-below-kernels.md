# Erdős 50: divergent translation weights exclude a positive derivative

[Problem statement](https://github.com/google-deepmind/formal-conjectures/blob/main/FormalConjectures/ErdosProblems/50.lean). Work in logarithmic coordinates Y=-log(φ(n)/n) in the limiting distribution, with CDF F and weights a_p=-log(1−1/p). The [prime-packet model](https://github.com/eliottcassidy2000/math/blob/d29d2ad7f83a550906e587a2f16651c78b4ff212/05-knowledge/results/conjectures_io_totient_lacunary_kernels_20261129/README.md) is Y=sum_p B_p a_p, with independent P(B_p=1)=1/p. An ordinary positive finite derivative for the original totient distribution at an interior point is equivalent to one for F at its logarithmic address.

**Criterion.** Fix t>0 and let S(t) be any set of primes for which F has finite derivative at t−a_p, interpreting t−a_p<0 by extending F as zero. If F is differentiable at t with derivative d>0, then it is impossible to have
```
sum_{p∈S(t)} (d−F'(t−a_p))_+/(p−1) = ∞
```
under the additional condition F'(t−a_p)≤d for all p in S(t), **provided each prime's one-coordinate absent density at t exists**. This is a conditional translation-budget test, not a claim that every candidate address meets the hypotheses.

For a Borel interval I containing t, write μ_p^0 for its measure with B_p=0 (unnormalized), and likewise μ_p^1. Exact socket transport gives μ_p^1(I)=μ_p^0(I−a_p)/(p−1). Thus μ_p^1≤μ(I−a_p)/(p−1). Moreover all such μ_p^1 account for a counted number of prime marks. A finite sum does not by itself bound that count: conditional on landing at t the count of small primes can diverge just as it does unconditionally. The meaningful budget is a **signed excess relative to the incoming product law**. Here is a finite consequence not needing any limiting commuting assertion.

For any finite prime set S, let w_p=1/p and J_p=1−B_p. Suppose μ has derivative d at t and F'(t−a_p)≤d−c_p for p∈S. Then
```
liminf_{ε↓0} E[ ∑_{p∈S}(J_p−(1−w_p)) | |Y−t|<ε ]
≥ ∑_{p∈S} [(c_p/d)−1/p]/(p−1).
```
Indeed divide the translated-measure inequality by μ((t−ε,t+ε)). The bound on the p-conditioned presence becomes (1−c_p/d)/(p−1), and subtracting from w_p gives the result. Consequently, if the missing derivative ratios pay a divergent sum then the pointwise conditional absence excess must be unbounded across growing finite panels. In particular it rules out any positive d at a point with both a divergent deficit panel and a uniformly bounded signed conditional excess. No unconditional bound of that kind has been proved here; do not use the criterion without it.

**Next test:** use two-sided prime-packet cancellation or an exact negative-correlation argument to bound the signed conditional excess at a candidate t, rather than bounding separately the total positive and negative mass.
