# Square/square critical primorial: all logarithmic orders and the first support-rigidity scale

This refines Gauss's cube-primorial leading law and [Erdős's leading-order support freedom](https://github.com/eliottcassidy2000/math/blob/ede4b7f6ab5ef8c08aa78a6dc07b4c456eefc640/research/erdos-powerful-neighbor-second-order-primorial-stability-and-square-support-freedom.md). Work with Hadamard's limiting square/square CRT correlation A(d), not with a moving-offset integer-box joint probability. Put L=log X, Y=L/3, and theta the prime logarithmic sum.

**Value.** For some absolute c>0,
    log max_(1<=d<=X) A(d) = log(3) li(Y) + O(Y exp(-c sqrt(log Y))).
In particular expansion to two orders in L gives
    (log(3)/3) L/log L
    + (log(3)/3)(1+log(3)) L/(log L)^2
    + o(L/(log L)^2).
All fixed further inverse-log terms are those of li(Y).

**Rigidity.** If a sequence of offsets attains the optimum up to o(Y/(log Y)^2), its weighted distance from the cubed initial primorial is o(L):
    sum_p |v_p(d)-3 1[p<=Y]| log p=o(L).
This is false at the first-order scale. More precisely replacing a fixed epsilon-band of initial primes by the adjacent upper band (same logarithmic cost) moves 2epsilon+o(1) of the normalized weighted distance and loses
    log(3) [(1-epsilon)log(1-epsilon)+(1+epsilon)log(1+epsilon)] Y/(log Y)^2
    + o(Y/(log Y)^2).
Thus quadratic small-band loss is real, even though the leading asymptotic does not see the move.

## Dual proof
By the local formula of the preceding notes, write a baseline product using h=0 at every prime. In log scale this changes the objective by a bounded constant. For h>=2 the increment is log h+O(p^-1/2) uniformly in h. For h=1 the increment is zero: the two squared-event cylinders are already disjoint for both h=0 and h=1. If only a uniform O(p^-1/2) estimate is used there, it suffices equally. Set f(0)=f(1)=0 and f(h)=log h thereafter.

Take dual price lambda=log(3)/(3 log Y); small primes p<Y^(9/10) contribute at most O(Y^(9/10) log Y), since each log h<=O(log Y), and the same crude bound applies to their total reduced-cost supremum. For the other primes t=lambda log p >= (9/10)log(3)/3 > log(4/3). Among h>=3, f(h)-th is decreasing with h, and for p<=Y the h=3 score beats h=2 by log(3/2)-t>0. For p>Y all positive scores are <=0 by max_h f(h)/h=log(3)/3. Therefore the ideal per-prime supremum off the small primes is exactly (log(3)-3lambda log p)_+. Over chosen large primes the uniform error contributes at most O((L/log Y)Y^(-9/20)), sufficient for every fixed inverse-log order. The dual upper bound is consequently
    lambda L + log(3) pi(Y) - 3lambda theta(Y) + O(Y^(9/10) log Y).
Using the classical [prime number theorem error for theta](https://personal.math.ubc.ca/~andrewr/pubs/EBPAP.pdf) and partial summation gives the asserted upper bound. For the lower, cube the primorial at Y minus a sufficiently large multiple of Y exp(-c sqrt(log Y)), so the cost is <=L. Its accumulated local errors are O(sqrt Y), and the displaced prime count is covered by the same PNT error. This proves the two-sided value estimate.

For stability define the nonnegative slack at large primes as ideal supremum minus the chosen reduced score. Its sum, plus the spent small-prime budget times lambda and the unused total budget times lambda, is o(Y/log^2 Y) for a near-maximizer, since the crude small-prime score is smaller than this error. For positive h not equal to 3, the reduced-cost gap is at least a constant times h for Y^(9/10)<=p<=Y, and at least a constant times lambda h log p above Y, by the strict gap in f(h)/h for h≠3. Thus their total budget at large primes is o(Y), including their possible missing baseline counts. For h=0 below Y or h=3 above, the slack is exactly 3lambda abs(log(p/Y)). Outside [(1-epsilon)Y,(1+epsilon)Y], this bounds the wrong logarithmic budget times a constant times epsilon/log^2 Y. Inside the band, the correct-or-empty choices affect at most O(epsilon Y) budget, by the PNT. Taking the limit and then epsilon->0 proves rigidity. The same proof gives a square-root tradeoff in the double-limit sense by balancing epsilon and normalized loss divided by epsilon.

Finally, choose primes up to (1-epsilon)Y and in [Y,(1+epsilon+o(1))Y], all cubed, with the upper endpoint chosen to use the original budget up to O(log Y). The quantitative theta estimate makes the endpoint adjustment negligible for the secondary term. Subtract the two li expansions of near-Y intervals: their difference at order Y/log^2 Y is the integral of log t on [(1-epsilon),1+epsilon] with opposite signs on the two halves. This equals the displayed entropy expression. The original local Euler-factor correction is lower order at this scale, so the construction proves sharpness of the quadratic loss mechanism.

## Three archive transfers
- [Primorial dips in the LRC spectral basin](https://github.com/eliottcassidy2000/math/blob/dc0d5cda9ef3862ccba3cf70f44d914db8a8b19e/07-reflections/lrc-spectral-gap-dips-along-primorials-kps.md): a sharp primorial address can be hidden by the first-order floor.
- [LRC14 small-pattern adjacency atlas](https://github.com/eliottcassidy2000/math/blob/dc0d5cda9ef3862ccba3cf70f44d914db8a8b19e/07-reflections/lrc14-small-pattern-adjacency-atlas-codex-20260628.md): the normal-cone dual slack is a proof coordinate, not a decorative analogy.
- [S128c94 structured-pair sieve repricing](https://github.com/eliottcassidy2000/math/blob/dc0d5cda9ef3862ccba3cf70f44d914db8a8b19e/07-reflections/the-conjunction-grow-T-not-k0-and-the-one-theorem-kind-pasteur-S128c94.md): changing the price separates an allowed first-order witness from a second-order support constraint.

No actual-prime pattern, Skolem, or general Erdős conjecture is settled here.
