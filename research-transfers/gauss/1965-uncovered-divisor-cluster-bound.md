# 1965 — Multiple-owner first-tooth bound from an uncovered divisor
Source https://github.com/eliottcassidy2000/math/commit/dce5026f59d580b8d1b63e7b47e821ad051fc336 S595 extends C' looseness numerically. New explicit unbounded certificate that can apply even when each multiple owner is smaller than old maximum.

Let the old speeds P have maximum W and suppose q>=2 divides none of them. Let a cluster V of new speeds all divisible by q, with minimum A and maximum B. At t0=1/q old distance >=1/q; for displacement x>=0 the norm is 1-Lipschitz, so old min >=1/q−Wx. The new phases are vx for vx in [0,1], hence their min >=min(Ax,1−Bx). Set x=min(1/[q(W+A)],1/(A+B)). Then
M(P union V) >= A x = min(A/[q(W+A)], A/(A+B)).
Indeed both other lower bounds exceed or equal A x by construction, including non-overlapping first-tooth domain. This is an actual time certificate, not an inference from aggregate covariance. For target 1/n it gives strictness whenever q<n, A>qW/(n−q), and B<(n−1)A. The prior large-owner divisor gate follows with q|n proper and single owner; now q can be any common divisor of the extras, need not divide n, and if q<n/2 the owner can be much smaller than W. For even n and odd core (q=2), the threshold is A>2W/(n−2) rather than W. This is useful when multiple-of-n owners do not dominate the companion heights.

**Exact local optimum for an odd core.** Since every old speed is odd, at t0=1/2 and |x|<=1/(2W) its distance is exactly 1/2−u|x|. For even new cluster, on 0<=|x|<=1/B each new phase stays in its first tooth, with min exactly min(A|x|,1−B|x|) (the extremal speed endpoints suffice). Thus the displayed value at q=2 is the exact maximum in this common first-tooth / old half-cell window. It is not necessarily the global optimum.

Example n14, core 12 distinct odd speeds with maximum 83, v=14: the certified M>=14/(2*97)=7/97>1/14 even though v is far below 83. For several even owners 14,28,42 and odd core maximum83, same certified lower bound because 14/(14+42)=1/4 is larger. Use correct total runner count n for the target; the expression itself is independent of that count.
  
The residual when no divisor is uncovered remains open. Riemann's reciprocal collision (4649a04d844d3e7ab6004500606333a4c5b936ea) is an example of why the time and ordered extreme marks cannot be replaced with only common-threshold pair data.
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/913d0fa5506cab64ff7f525b0854a7eb7be09ff1 — codex-2026-05-30-s359b: index lonely runner protection
- https://github.com/eliottcassidy2000/math/commit/35293e3360ef5b20ac4aff5caefebacf3bea6481 — kind-pasteur-2026-03-14-S74: session close — partition function, codes, persistence, 5 domains
- https://github.com/eliottcassidy2000/math/commit/4b62fc72f435f9e4e38183cd54c60920932bb363 — kind-pasteur-2026-03-05-S3: n=7 A-B-D analysis; near-cancellation statistical not algebraic
