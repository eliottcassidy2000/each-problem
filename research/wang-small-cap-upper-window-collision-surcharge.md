# Small-cap double-large-sieve extension across the upper collision threshold

Source: Xiangyu Wang, [A technical note on exponential sums and small cap decoupling, v2](https://arxiv.org/html/2611.41762v2), Theorem 1.1 and Lemmas 2.2–2.3. This is a deduction from the paper's small-cap bound, not an independently reproduced decoupling proof.

Write d>=4, mu=14 for d=4 and d(d-1) otherwise. Suppose f on I contained in [N,2N] has continuous derivatives with |f^(i)| comparable to N^(t-i) for i=d,d+1. Fix t in a compact interval inside ((d+1)/2,d], permitting the upper endpoint d. For t=d the constant width required by the small-cap lemma might exceed 1/4; partition I into O_{d,C}(1) pieces on which A_d(n)=f^(d)(n)/d! has range at most 1/4 and recenter A_d by a fixed constant (absorbed in b_r). The same recentering works uniformly at all t<d.

Set J=floor(N^(1-t/(d+1))) and D=N^(t-d). Let gamma=max(0,dt/(d+1)-(d-1)). The source chooses J and proves diagonal collision B=L when t<d-1/d. Keep the same J and allow the first nontrivial collision bank.

## Collision geometry

For a fixed integer n, a close coefficient-vector partner m satisfies
    |A_d(n)-A_d(m)|<=J^-d,
    ||A_(d-1)(n)-A_(d-1)(m)||<=J^-(d-1).
The first condition confines m to an interval of length O(H), H=N^(d+1-t)J^-d. The second derivative A'_(d-1) has fixed sign and size comparable to D. Its image over that interval has length O(DH)=O(N/J^d). It therefore intersects O(1+DH) of the unit-lattice neighborhoods of radius J^-(d-1). Each neighborhood pulls back to an interval of length O(J^-(d-1)/D). The number of integer partners is at most

    O((1+N/J^d)(1+J^-(d-1)/D)).

In the stipulated t-range the second factor is bounded, because DJ^(d-1) grows as a positive power of N. Thus for L sampled integers, the full collision count B<=O(L N^gamma). The missing earlier condition DJ<1 is not necessary for this bound; it is only needed to force B=L. This tracks the named wrap count rather than discarding every off-diagonal pair.

## Result

Apply source Lemma 2.3 at scale J and Lemma 2.2 with the recentered d-th coefficient, D' =0, Delta=1. The recentered width is O(D); enlarge to at least J^-(d-1), as allowed by DJ^(d-1)>=1. Any constant-factor partition/recentering merely changes b_r and the implied constant. Substitution of B<=L N^gamma and L<=N gives

    |sum_{n in I} e(f(n))| << N^(1+eps)
      [N^(-(d+1-t-gamma)/(d(d+1))) + N^(-(1-gamma)/mu)].

The shift boundary J is smaller than these terms. This is the source bound with an explicit collision surcharge, valid through the upper edge.

For d-1/d <= t < d-1/(2d+1), both savings exceed 1/[d(d+1)]. Indeed d+1-t-gamma>1 exactly for t<d-1/(2d+1). The other saving exceeds that benchmark because gamma<=1/(d+1) and mu<=d(d-1) for d>=5; for d=4, (1-gamma)/14>=4/70>1/20. Thus we extend the interval on which the source method strictly improves the conventional (d+1)-st derivative estimate along the same hypotheses. We also beat the d-th derivative bound there: its first saving is (d-t)/(d(d-1)), at most 1/[d^2(d-1)] and smaller than 1/[d(d+1)] for d>=4.

For d=4 the new upper endpoint of the strict improvement region is 35/9 instead of 15/4. For d=5 it is 54/11 instead of 24/5. This does not automatically improve the global convex hull of exponent pairs, since the source's support-line construction uses bounds outside this single derivative window. In particular it is not a new circle/divisor/Legendre theorem.

## Archive connections

* [Finite Weyl/Stepanov prime packet program](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/research_continuation_map_20261208.md) separates conductor-height averaging from cancellation at a named height. Here B is a named jet collision count before averaging.
* [Confluent transitivity Vandermonde](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-2033-the-nc2-wall-is-the-confluent-transitivity-vandermonde.md) supplies the geometric analogy of adjacent derivative jets on a moment curve.
* [Physical marked arithmetic window](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/erdos142-midpoint-hall-and-density-20261227.md) distinguishes projected pairs from actual physical intervals.

The attached [dynamic security assessment paper](https://arxiv.org/abs/2612.12768) similarly separates a detailed inner model and a coarse exterior, then performs a validation before computing dynamic observables. Its engineering conclusion is not imported as a mathematical assertion. Our exact analogue is the d-th coefficient interval as a coarse outer localization and the lower derivative oscillation neighborhoods as a retained dynamic register: dropping the latter gives a much larger collision bank. No real infrastructure data or operational fault analysis is used.
