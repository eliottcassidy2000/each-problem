# Exact first denominator in every AP-prefix sieve tier (S563)

Transfer 1862, [Codex S563](https://github.com/eliottcassidy2000/math/commit/3f08eb22025e2f0314323e3eba126841f172241b). The archive's two coarse-blind prefix sets {1,…,12,M} first clear at t=2/27. We can determine the earliest possible reduced denominator in every tier up to tier n, including the exact residue gate for the added runner.

Let n≥4 and prefix A={1,…,n−2}; use δ=1/n (the full threshold after adjoining one distinct runner M). A reduced time t=a/q requires gcd(a,q)=1, q≥2. For 2≤m≤n consider denominator tier
    (m−1)n < q ≤ mn.
Then the minimum denominator admitting prefix clearance ≥δ is exactly
    Q_m=m(n−1)+1.
At Q_m the only reduced safe times are ±m/Q_m. After adjoining M these are valid precisely when the centered residue of mM modulo Q_m has magnitude ≥m.

## Packing proof in the reciprocal register

Let b be the multiplicative inverse of a modulo q. Passing the prefix means that for each 1≤v≤n−2, the centered residue of a v has magnitude at least q/n. The integers j=1,…,m−1 satisfy j<q/n. Therefore the centered magnitude of j b cannot lie in [1,n−2]: if it did, some prefix runner would have centered image ±j. It is nonzero because b is a unit and j<q. Thus all j b have circular separation from 0 at least L=n−1. The m points 0,b,…,(m−1)b consequently have all pairwise circular separations at least L. Consecutive circular gaps have sum q, giving q≥mL. If q=mL, the points form the exact regular m-gon. In particular b is a multiple of L, contradicting that b is a unit.

At q=mL+1, all m successive gaps equal L except one equal L+1. Starting immediately after the long gap, the site set is a translate of {0,L,…,(m−1)L}. L is invertible modulo q. Multiplying by its inverse, we obtain a consecutive cyclic interval of m sites, and translating by b/L overlaps that interval in at least m−1 sites (the original progression loses at most its first point). Since q≥3m+1, the only nonzero shifts having that overlap are ±1: if the centered shift has size d≥2, intersection has size at most max(0,m−d)≤m−2; the two ends cannot wrap simultaneously since q>2m. Hence b=±L, or a=±m because mL≡−1 mod q.

Conversely m/Q_m is reduced and for 1≤v≤n−2 the values m v lie between m and m(n−2)=Q_m−m−1. All centered magnitudes are at least m; m/Q_m>1/n for m≥2. Q_m is in its tier because Q_m−(m−1)n=n−m+1>0 and mn−Q_m=m−1≥1. The added runner passes iff its centered residue is at least ceil(Q_m/n)=m. This proves the theorem.

## The complete first-fine-window gate

For q≤n−2 the prefix runner v=q blocks; q=n−1 and q=n have all units clear the prefix. Both coarse possibilities are suppressed exactly when (n−1)n divides M. In the next tier (n,2n], only q=2n−1 and q=2n can clear the prefix. For q=2n−1 the previous theorem selects ±2/(2n−1). The breaker passes iff its residue 2M is not 0,±1 modulo 2n−1. At q=2n, avoiding the single forbidden residue ±1 requires that the centered inverse b be n−1 or n; the latter is not a unit. The former is a unit iff n is even, and then (n−1)^2≡1 modulo 2n. The only reduced prefix-safe times are ±(n−1)/(2n), with the breaker passing iff the centered residue (n−1)M modulo 2n is at least 2. For a coarse-blind M with n|M this q=2n branch passes exactly when M≡n mod2n.

Consequently the archive's n14 blind M first reaches q27 iff 2M mod27 is not 0,±1 (both archived LCM cases pass). A finite sieve can fail the entire first window: take M multiple of n(n−1)(2n−1) and 2n; it misses both frontier choices. More generally forcing M divisible by every Q_m destroys every frontier through m=n, so no proof using exclusively these earliest denominators can cover arbitrary M. This does not rule out nonfrontier or later times.

## Replay and related work

Independent integer-residue scan through n=30, every 2≤m≤n, denominators (m−1)n<q≤Q_m, all reduced numerators: 570,556 checks, exact agreement with just ±m at the frontier. 
```python
from math import gcd
for n in range(4,31):
 for m in range(2,n+1):
  Q=m*(n-1)+1
  for q in range((m-1)*n+1,Q+1):
   for a in range(1,q):
    if gcd(a,q)!=1: continue
    ok=all(n*min(a*v%q,(-a*v)%q)>=q for v in range(1,n-1))
    assert ok==(q==Q and a in (m,q-m))
```

Connections: [complete AP-prefix maximum](https://github.com/eliottcassidy2000/abstract-structures/commit/0631f0115b9862b4ad85bb75254c990ce65af8f9), [prime skip-half gap](https://github.com/eliottcassidy2000/abstract-structures/commit/60abc9f0cbc3f7b0a74be35e9db5991b83dc94c8), [greedy AP coloring of jth clearance](https://github.com/eliottcassidy2000/each-problem/commit/e7124a52318fcd48fb371fc4fa4589d20f93e975). This is an exact early-door classification for AP-prefix speed sets, not an unrestricted LRC proof or a universal lower-bound improvement on Tao/Bedert.
