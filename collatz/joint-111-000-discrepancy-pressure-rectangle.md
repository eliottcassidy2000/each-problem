# Joint 111 and 000 discrepancy pressure: exact saturation rectangle

Extend the [exceptional-111 bivariate run-count bound](https://github.com/eliottcassidy2000/each-problem/commit/77fc166aa47c1a74947decbf3d053ad28601745a) to both named overlapping triple resources. Let delta_1,delta_0 be separate limsups of frequencies of overlapping 111 and 000 occurrences along an ordinary nonrepeating shortcut orbit. The discrepancy span W_N and physical distinct-factor argument are as in that note; no coast grammar or parity-run ceiling is assumed.

Put a=log_2 3. A length-l factor has h odds, h>=log_2(N)/a, and l=log_2 N+a W_N+O(1), for l bounded on the logarithmic scale (otherwise the desired drift conclusion is immediate). Introduce u>=1, 0<t,v<=1. The memory-two transfer matrix on states 00,01,10,11, with appended bit weight u if odd and factor t for 111, v for 000, is

    [[v,u,0,0],
     [0,0,1,u],
     [1,u,0,0],
     [0,0,1,ut]].

For positive parameters its Perron eigenvalue lambda gives a finite upper bound O(lambda^l) on the total weighted factor bank. Endpoint factors affect only a constant. Let d1=log_2(1/t), d0=log_2(1/v). The key is to average **one weighted resource** d1 E111+d0 E000 over the sliding factor windows, not to intersect two separately large selected banks. Its average is <=(delta_1 d1+delta_0 d0+o(1))l. For every additive positive slack, a constant fraction of the N distinct factors are below the corresponding weighted resource bound. Their count is therefore at most

    O(lambda^l u^(-h) 2^(l(delta_1 d1+delta_0 d0+slack))).

The use u>=1 permits substitution of the lower h bound. Comparing to Omega(N), then letting slack vanish, yields

    liminf W_N/log_2N >= (a+log_2u)/(a² B)−1/a,
    B=log_2(lambda)+delta_1 d1+delta_0 d0,

whenever the right side is positive. The supremum over the displayed allowed parameters is the two-resource pressure bound.

## Exact saturation rectangle

Let p=.6090897679238... be the unique solution of H_2(p)=a p, the entropy pivot from the [fixed-horizon endpoint-support crossing](https://github.com/eliottcassidy2000/each-problem/commit/ec074ea5af92b3f4d181187f253536c33c545f19). Write q=1−p. Under iid Bernoulli(p), Jensen applied to the likelihood-ratio expression for the full weighted factor sum gives

    log_2(lambda) >= H_2(p)+p log_2u+p³ log_2t+q³ log_2v.

Indeed the mean weighted logarithm gets the two expected overlapping triple frequencies, with only O(1) endpoint effects; divide by length. Consequently

    B >= p(a+log_2u)+(delta_1−p³)d1+(delta_0−q³)d0.

If BOTH delta_1>=p³ and delta_0>=q³, no tilt beats (1/p−a)/a²=.022623096772... . Equality is attained by t=v=1 and u=p/q, for which lambda=1+u=1/q. Conversely, at those parameters the logarithmic partial derivatives of lambda in t,v are p³,q³: the normalized word distribution is iid Bernoulli(p), or differentiate the simple positive Perron eigenvalue. If either delta is below its named threshold, decreasing its penalty variable from one strictly decreases B while fixing u and the other penalty. Thus that ledger improves the unrestricted bound even if the other density is arbitrarily large.

The exact plateau rectangle is

    delta_111>=.225966423375... AND delta_000>=.059735309022....

## Strict examples beyond the one-resource plateau

If delta_111=.30 and delta_000=.01, take u=t=1,v=1/6. The positive vector (591582,1000000,857049,1000000) bounds the Perron eigenvalue below 1.857051 by the maximum coordinate ratio of its matrix image. The displayed coefficient is >.05571, despite the former density being above its individual plateau. Numerical optimization with rational nearby parameter choices is optional; this is a concrete strict certificate.

If both frequencies vanish, let t,v→0 and u=1. The language forbidding both length-three constant runs has Fibonacci growth lambda=phi=(1+sqrt(5))/2, including endpoint effects (each successive nonempty run has length one or two). Limits of the positive matrices give this spectral radius by continuity. The certified coefficient is then

    1/(a log_2 phi)−1/a = .2778741391119... .

This is a lower bound, not a proof of equality for actual trajectories or all possible tilts. Both density constraints are overlapping occurrence ledgers. The log-span lower bounds concern actual nonrepeating positive integer trajectories through the height-and-injectivity argument; none assumes a Bernoulli law of their parity.
