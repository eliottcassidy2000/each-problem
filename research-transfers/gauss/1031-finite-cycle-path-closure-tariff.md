# Transfer 1031 — exact finite path-to-ring closing tariff

Source: [KPS S19f](https://github.com/eliottcassidy2000/math/commit/a85510fb133177a13e259d512396589094928a02), the limiting cycle/path independence ratio. We extend that ratio at finite length, every nonnegative fugacity, and the large-fugacity boundary; no physical conductivity interpretation is assumed.

Write P_n=I(path_n,x), C_n=I(cycle_n,x) for n>=3 and x>0. The cyclic closure forbids independent sets containing both path endpoints. Exactly
C_n/P_n = 1−Pr_x(both endpoint sites occupied),
where the probability is the hard-core distribution on the path. Counting size k independent sets on an n-path gives binom(n−k+1,k) by subtracting the compulsory gap between consecutive selected sites. Among them the number containing both ends is binom(n−k−1,k−2), also for n=3 with k=2. Thus the conditional forbidden fraction at size k is
r_k = k(k−1)/[(n−k+1)(n−k)],
with r_0=r_1=0. It strictly increases for k>=1 through the allowed range. Hence the derivative of the endpoint failure probability with respect to log x is Cov_x(k,r_k)>0: using independent copies K,K', covariance equals E[(K−K')(r_K−r_K')]/2 and is positive because configurations of sizes 0 and 2 have positive probability. Therefore the exact finite ratio C_n/P_n is strictly decreasing in fugacity, not merely the limiting ratio.

## Parity oscillation
Set a=(1+sqrt(1+4x))/2 and b=1−a, q=b/a∈(-1,0). The archive's formulas yield
C_n/P_n = (a−b)/a² * (1+q^n)/(1−q^(n+2)).
It is above its asymptote (a−b)/a² for every even n, below for every odd n; within each parity sequence it approaches monotonically because q^n decreases in magnitude geometrically. More precisely
C_n/P_n − (a−b)/a² = [(a−b)/a²] q^n(1+q²)/(1−q^(n+2)).
At x=2 this gives the literal 3/4 boundary, never attained at finite n. It separates even from odd lengths, not the 4k versus 4k+2 spectral shell classes (both even).

At fixed n as x→infinity the ratio has two distinct endpoints: for n=2k, there are two maximum cycle independent sets versus k+1 path sets, giving limiting ratio 2/(k+1). For n=2k+1 the cycle maximum size is k but the path maximum size is k+1, so the ratio tends to zero (indeed asymptotic n/x since there are n maximum cycle sets and one maximum path set). This gives an exact finite closing constraint with a marked endpoint event; it does not provide a material classifier.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/df28d6853629b17dad547fcf624b3d014ced2263 — klein-2026-07-18-S318: close-out — ladder refuted as general-n covering-min; n=9 threshold located; HYP-7355 shown not n-uniform
- https://github.com/eliottcassidy2000/math/commit/3a619b4901c9874885fa26b99f14c5575727e9ef — opus-2026-06-01-S553b: LRC@14 tight family is exactly the AP (exhaustive <=1.5n); non-unit-pair hole in transversal reduction (HYP-2055)
- https://github.com/eliottcassidy2000/math/commit/3317f1df0a9a969dde795ed5fd5db5a1cacbbbca — opus-2026-07-09-S169: arc-count good-period route partly a-priori/Lean -- LRCArcCount.lean (good_period_of_arccount + pigeonhole, kernel-pure, built 8476 jobs); closing inequality is rho*-pigeonhole NOT c<D3 (fails small-spread k=13); #arcs<=c.spread the one open item (trivial O(k^2 spread) 200-1300x loose, truth spread^0.92); lemniscate node=collision=exact-resonance, elliptic desingularization lead; converges kps-S94/LEM-013; HYP-5547 + reflection
- The previous [signed spectral cycle twist](https://github.com/eliottcassidy2000/each-problem/commit/b1c1afd5748491d940ba5ed315757e802452428d) separates the sign boundary from the unsigned independence closure; the two distinct parity laws should not be conflated.
