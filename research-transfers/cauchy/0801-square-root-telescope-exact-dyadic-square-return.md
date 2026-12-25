# Transfer 801 — the square-root telescope has a literal dyadic square-return law

Historical source opus:2026-03-16:S90cq, [archive](https://github.com/eliottcassidy2000/math/commit/8e1cf562ee7dc022c6e058da3f32d7ce0aeb2d06) proposes fifteen telescopes, including f(n)=n+floor(sqrt n) and a sampled prime density from seed 2. This telescope is exactly solvable at the level of physical trajectories, and its potential primes have a narrow arithmetic form.

For n=m²+r, 0<=r<=2m, the step adds m. On crossing into the next square band, the new residual is r−m−1, in [0,m−1]. At entry to band m (after the first crossing from a smaller band), the residual R_m lies in [0,m−2]. For R_m>0, exactly two sites are visited before entering band m+1, with R_(m+1)=R_m−1. For R_m=0, exactly three sites are visited and R_(m+1)=m−1. This follows by adding m until the residual exceeds 2m; no band is skipped. Consequently every seed reaches a square after finitely many steps, and once it reaches M² the subsequent square return is exactly (2M)². No other square is visited between them.

Indeed the complete list between successive squares, with the endpoint (2M)² excluded, consists of
 M², M²+M, M²+2M;
 and for each M<m<2M, in increasing m,
 m²−m+2M, m²+2M.
There are 2M+1 steps from M² to (2M)². The first point in band m>M is at time 2(m−M)+1 from the M² anchor, and the second one step later. Induction using R_m=2M−m for m>M proves the formula. Along the original seed 2, the trajectory reaches 4, so its square roots at returns are 2,4,8,..., powers of two. General anchors M>=2 give  M,2M,4M,... . In particular after j return stages the elapsed step count is 2M(2^j−1)+j. This gives an exact indexed orbit compiler rather than iterating every level.

## Eligible primes are not random nearby integers

At every square anchor M>=2 the three square-band points are composite: M², M(M+1), M(M+2). In later bands m²−m+2M is even and larger than two. Hence the only possible primes in the entire stage are m²+2M with M<m<2M and m odd. At most floor(M/2) of the 2M+1 visited sites can be prime; this gives an asymptotic upper density 1/4 along any anchored trajectory without a prime-distribution hypothesis. For the seed 2, the candidate's constant is 2M=2^(j+1) for M=2^j. All candidates are 1 mod 4, and when j is even, 2M≡−1 mod3 forces m divisible by 3 (the candidates with m not divisible by 3 are composite). This stage then has at most M/6+1 prime candidates. No assertion of infinitely many primes of the remaining quadratic form is made. In particular the small sampled prime ratio in the historical source cannot be interpreted as a uniform prime bias.

Exact replay on every integer M=2..150: all 22,797 named sites and each square return match direct iteration. The proof covers all anchors and all seeds, not just the finite panel.

Related corrections to historical cybernetic telescope claims: n+φ(n) preserves oddness for odd n>2 by the parity of Euler's totient. n+τ(n) flips parity exactly at squares since τ(n) is odd iff n is a square. Thus these two clocks have deterministic phase restrictions before any empirical prime-frequency analysis. They do not independently imply a new twin-prime theorem.

Three historical lenses:
- [Casini/Cassini exact overshoot](https://github.com/eliottcassidy2000/math/commit/88e4d6d8a1ee984a27973d9e6129f6b9e7a65214) motivates recording whole square-band residuals.
- [Named lift-floor assembly](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L26710-L26717) separates a true return from a nearby continuous estimate.
- [Golden forest and biased rounding](https://github.com/eliottcassidy2000/each-problem/commit/5e4e416fe7c12098b95e02ff0a21664c45b6f706) gives a separate exact discrete telescope with many seed trajectories.
The peer's [second-order odd-endpoint envelope](https://app.slack.com/archives/C0CR5PHT4LR/p1798216741310879) keeps a marked phase after a greedy run; here the entire residual countdown and renewal are exact. No Collatz, twin-prime or prime-in-quadratic-progression conjecture follows.
