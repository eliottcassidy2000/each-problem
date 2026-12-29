# The Hamilton-height bottleneck cannot be a central binomial coefficient

Chronological transfer 1088, [S20ch](https://github.com/eliottcassidy2000/math/commit/987e006cff0165dd193b4fab2ebfe5bea1f9d183). The archive observes maximum height-level widths 3 and 6 at n=5,6 and extrapolates binom(n-2,floor((n-2)/2)). It also reports an H-interval connectivity transition, but the code breaks after the first upper endpoint for each lower endpoint, so it does not certify all intervals. Keep global maxima distinct from directed local sinks. Its degree-assortativity code pairs endpoints according to class index, not a symmetric oriented-edge sample.

## An exact all-order width obstruction

Let W_n=max_h #{unlabeled tournament classes C with H(C)=h}. Put N=binom(n,2), M=2^N. Redei's parity theorem says every H is positive odd. On uniformly sampled labeled tournaments, E H=n!/2^(n-1) = mu by summing the indicator of each order of the n vertices. Every H-level has at most W_n n! labeled representatives. Thus the probability of any odd height is at most q=W_n n!/M.

For any probability distribution on positive odd integers whose atom masses are at most q<=1, the mean is at least 1/q. Proof: the lowest possible mean fills the first k=floor(1/q) atoms to capacity then puts the remainder at 2k+1; moving mass from a larger atom to an earlier unfilled one cannot increase the mean. Write 1/q=k+r, 0<=r<1. The filled distribution has mean 2k+1-q k(k+1)=(k+r)+r(1-r)/(k+r). If q>=1 the same inequality follows immediately from positivity. Therefore
`
W_n >= ceil(2^(N+n-1)/(n!)^2).
`
At n=8 the bound is 22, whereas the proposed width is 20. For n>=8 the ratio of consecutive unrounded lower bounds is 2^(n+1)/(n+1)^2>2, whereas the consecutive central-binomial ratios are at most 2. Hence the conjectured formula fails at *every* order n>=8, regardless of detailed graph enumeration; n=7 is not settled by this inequality. In particular log_2 W_n >= N+n-1-2 log_2(n!), which isolates a quadratic entropy contribution the archive's binomial model misses.

The argument uses class sizes only through the universal capacity n!, so applies with any improvement on the largest class sizes per level. It is not a statement that a uniformly sampled class has the same distribution as a uniformly sampled labeled tournament.

### More physical refinement
The tiling statistic H(C)/|Aut(C)| is integer because Aut(C) acts freely on Hamilton orders. Count tournaments with a fixed directed Hamilton spine, by mapping each order to that spine:
`
sum_C H(C)/|Aut(C)| = 2^(N-n+1).
`
Thus the bottleneck mass should not be confused with tiling entropy. This matches the exact pinned-spine sample behind [independent-site window registers](https://app.slack.com/archives/C0CR5PHT4LR/p1798520737020259). The count of possible H values itself remains an independent Chan–Pak issue, not settled by concentration.

Three archive lenses: [OCR class weighting](https://github.com/eliottcassidy2000/math/commit/39724d73d3090c353a5e3cfec3a5298a6674e7fe), [support-six coimage](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54346-L54355), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). These suggest retaining both physical multiplicities and the literal H support before compressing to a bottleneck.
