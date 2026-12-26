# Exact short-window TV bound for monotone exponential density ratios

Extends [Hadamard's long-window log-concave sharp bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798253383587239) and [Lagrange's BV theorem](https://app.slack.com/archives/C0CR5PHT4LR/p1798253353083099). Pure probability, not a protocol or a Collatz finite-size estimate.

Let f0=λe^(−λx) on x≥0. Assume f/f0 is nondecreasing, and all windows of one width L have relative mass error ≤ε versus the normalized f0, where 0<ε<1. This includes the log-concave case under the uniform relative survival envelope, as Hadamard proved. Write A=1−e^(−λL). Change variable u=1−e^(−λx) (uniform baseline), and set r(u)=f(x)/f0(x). Then r is nondecreasing, ∫_0^1 r=1. The ratio of each moving window is a weighted average of r on an interval in u; it is nondecreasing in x because the endpoints of the interval increase and uniform conditional samples there can be coupled monotonically. Hence exactly equivalent window conditions are:
    ∫_0^A r(u)du ≥(1−ε)A, and r(u)≤1+ε a.e.
The upper bound follows from window ratios at infinity; the converse uses monotonicity.

Let q be a crossover from r≤1 to r≥1. Write V=TV(f,f0)=∫_0^q(1−r)=∫_q^1(r−1). Always V≤min(q,ε(1−q)).

If q≥A, the average deficit over [0,q] is no larger than its average over [0,A], because the deficit is nonincreasing there. Thus V≤ε q, and optimizing gives V≤ε min(1/2,1−A). These bounds are attained in the monotone-density-ratio class by two-step functions: q=1/2 and r=1−ε,1+ε when A≤1/2; q=A and r=1−ε(1−A)/A,1+ε otherwise.

If q≤A, the integral of r−1 on [q,A] is at most (A−q)/(1−q) of its total V, by monotonicity. Consequently the window deficit A−∫_0^A r is at least V(1−A)/(1−q), so
    V≤min(q, γ(1−q)), γ=min(ε, ε A/(1−A)).
The maximal value is γ/(1+γ), at q=γ/(1+γ)≤A. It is attained by r=0 before q, r=1+γ after q, which corresponds exactly to a shifted exponential and is log-concave.

Therefore the **sharp monotone-ratio TV bound** for all L is
    max{ ε min(1/2,1−A), γ/(1+γ)}.
For A≥1/2 recover ε/(1+ε), as already proved by Hadamard. For 1/(3−ε)≤A≤1/2, the shifted exponential still attains the sharp bound, now ε A/(1−A+ε A). This proves a strictly stronger sharp short-window theorem for log-concave f as well over that interval. For A<1/(3−ε), the bound is ε/2, sharp among monotone ratios; the step extremizer may not be log-concave, so that smaller-window log-concave optimum is not resolved here.

This is a deterministic exact extremum in distribution space. No finite-b accuracy for an unsmoothed discrete Collatz statistic follows.
