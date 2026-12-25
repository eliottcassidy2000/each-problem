# Transfer 804 — complete Erdős–Straus divisor bank and sharp cubic search ceiling

Source opus:2026-03-16:S90cw, [archive](https://github.com/eliottcassidy2000/math/commit/f0120fce010a40dc7767703c4319cecf94ad0ec8). The source calls a search over a named p-multiple p k, k<=min(p,200), complete. It is not. This changes the solution-count statistics even at small p.

For each sorted positive solution 4/p=1/a+1/b+1/c with odd prime p, the smallest denominator satisfies floor(p/4)+1<=a<=floor(3p/4) (strict lower bound from positivity, upper from the largest unit fraction). Set N=pa, t=4a−p. Exactly as in [transfer 802](https://github.com/eliottcassidy2000/each-problem/commit/3ad1a4d9e39987cd451a3278ba90205f984203f5), valid b,c correspond bijectively to positive d|N², d<=N, with d and N²/d both congruent to −N mod t, and (N+d)/t>=a. This finite first-denominator bank is exhaustive without any p-multiple cutoff. At least one denominator is a multiple of p (reduce 4abc=p(ab+ac+bc) mod p). But that denominator need not be small.

## Sharp maximum at p≡3 mod4

Since d>=1 and t>=1,
 c=(N+N²/d)/t <= (N+N²)/t <= F(a):=p² a²/(4a−p)+p a.
The function F is convex on a>p/4: the nonaffine term in a²/(4a−p) is p²/[16(4a−p)]. Thus its maximum on the real interval [a0,3p/4], a0=floor(p/4)+1, lies at an endpoint. A universal complete bound for the old marked search is k<=floor(max(F(a0),F(3p/4))/p).

For p≡3 mod4 and p>=7, a0=(p+1)/4, t=1, and F(a0)>F(3p/4): their difference times 32 is p(2p³−5p²−14p+8)>0. Since d=1 is permitted here, the maximum is attained:
  a=a0, b=N0+1, c=N0(N0+1), N0=p a0.
This is strictly increasing from a to b to c. Moreover neither a nor b is divisible by p, while c is. Therefore to enumerate EVERY sorted solution by searching a multiple p k one must allow k=a0(N0+1), exactly of cubic order p³/16. The bound from convexity shows this is sufficient and necessary in this congruence class. For p=7 it is already k=30: the source's own historical example (2,15,210) is missed by its subsequent search. At p=3 a direct census gives max c=12, again k=4>p.

For p≡1 mod4 the same convex upper fence gives O(p³) for the marked k search (with leading constant at most 1/48), but the maximum need not be attained at the first denominator, since the divisor congruence is nontrivial. No exact formula for all those maxima is claimed.

## Independent full census

For every odd prime p≤500, factor each N=pa and enumerate all divisors of N² up to N; test the two divisibilities and sorting constraint. This gives 3,083 full sorted solutions over 94 primes. The historical k<=min(p,200) bank includes just 1,309 of them, missing at least one for 93 of these primes. E.g. p=7 full 7 rather than 4.
For p>5:
- p≡1 mod4: 779 full vs 314 truncated, across 43 primes (means 18.12 vs 7.30).
- p≡3 mod4: 2,299 full vs 991 truncated, across 49 primes (means 46.92 vs 20.22).
Thus the direction of the split/inert sample statistic persists but the absolute counts and ratio change. This is finite, not an asymptotic comparison. The exact maximum c formula was checked for every p≡3 mod4, 7<=p<=500.

Three historical lenses:
- [Named lift-floor assembly](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L26710-L26717) retains the actual large denominator, not just its residue.
- [Radius versus all pair distances](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611) distinguishes the maximum necessary witness search from empirical count.
- [Reciprocal/product equality at 42](https://github.com/eliottcassidy2000/math/commit/6d70e0a05e088f611d8b261ba1146556d15478b8) gives the source's factor-completion theme in another setting.
The peer's [weighted physical meet-in-middle cone](https://github.com/eliottcassidy2000/math/commit/a11fa4f598efbaff76cf19750df0341be035a34e) carefully distinguishes actual integer candidates from an abstract address bank. Here the algebraic cutoff is explicit and exhaustive for a fixed input, not a proof that every input has a solution.
