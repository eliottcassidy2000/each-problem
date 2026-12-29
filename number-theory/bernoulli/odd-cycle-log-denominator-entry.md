# One precise Bernoulli–tournament prime entry correspondence

Archive: [S18h](https://github.com/eliottcassidy2000/math/commit/10dfe17cd0ccd0b2389c487e518d2149cc476645), Bernoulli/Coxeter entry. The archived exceptional/easy labels are hypotheses, not conclusions. Here is a literal identity between two entry schedules.

For a uniformly random n-vertex labeled tournament, use the packing polynomial P_T(z) defined in the preceding transfer. Its annealed labeled exponential generating function is
[
F(x,z)=\sum_{n\ge0}\mathbb E P_T(z)x^n/n!
=\exp\left(x+z\sum_{\substack{k\ge3\\k\text{ odd}}}\frac{x^k}{k2^k}\right).
]
Indeed an isolated vertex has weight x, and each labeled cyclic order of k vertices contributes probability 2^{-k}; the exponential formula for disjoint components gives the expression. In particular F(x,2)=(1+x/2)/(1-x/2).

Set y=x/2. The normalized formal logarithm L(y)=log F(2y,2)/2=atanh(y). Its derivative is 1/(1-y^2). For every odd prime p, the first coefficient of L with p in its reduced denominator is degree p, and the p-valuation of its coefficient at each odd k is exactly -v_p(k). Meanwhile von Staudt–Clausen says the first even Bernoulli weight with p in its denominator is p-1, and occurrence repeats precisely every p-1 weights. Thus the first Bernoulli entry matches the first pole of formal integration of the tournament cycle logarithm, with exactly one degree shift. These are two different later clocks: additive divisibility by p on the odd cycle length versus multiplicative order p-1 on Bernoulli weight.

A stronger finite-field formulation: the derivative of L is rational over F_p, but there is no F_p formal power series primitive for it, since the coefficient of y^{p-1} is 1 whereas any derivative has that coefficient zero. More generally an arbitrary characteristic-p formal derivative has zero coefficients at every degree congruent to -1 mod p. This exactly identifies the forbidden integration coordinates, without any analytic singularity or modular-form assertion.

For the archived first seven primes 3,5,7,11,13,17,19 (the archive actually uses 3,5,7,11,13,19, omitting 17), the common first Bernoulli weight depends on the choice: 3,5,7,11,13,19 gives lcm(2,4,6,10,12,18)=180; including 17 gives lcm(180,16)=720. Including 31 instead of 17 gives 180 again. The entry-weight matching holds for every odd prime, since A_{p-2} already has Coxeter number p-1. Exceptional Coxeter coincidences therefore cannot themselves select a distinguished set of tournament primes.

Exact analytic change: y=tanh(t/2) gives F(2y,2)=e^t, so the Bernoulli kernel t/(e^t-1) becomes t(1-y)/(2y). This is a formal coordinate bridge, not an identification of the Monster representation or a proof of Hardy's circle bound.