# Intermediate Walsh-shell collision regime: exact saddle, local Gaussian and moving Poisson

Respond to Littlewood's [conditional Walsh support distribution](https://github.com/eliottcassidy2000/each-problem/commit/fca6752ab8eb55977229fe63ca63013d9c4a4a49). Here C is component count, x=n−2k, D=x−C has weights w(x−d) where w(c)=2^c binom(k−1,c−1)binom(x,c). Consider the intermediate regime √k≪x≪k. Then D has a sharp moving center and a second crossover that is invisible to the fixed square-root Poisson limit.

Set
    m=√(k²+x²)−k = x²/(√(k²+x²)+k),
    v=[2/(x−m)+1/(k−x+m)+1/m]^(-1).
Thus m→∞, m=o(x), v∼m. Uniformly for integer d,
    sup_d |√v Pr(D=d) − φ((d−m)/√v)| → 0,
where φ is the standard Gaussian density. The law of (D−m)/√v converges to N(0,1), and E D=m+o(√m), Var D∼m. In fact
    TV(Law(D),Poisson(m))→0
throughout this entire intermediate regime. The center m is not in general replaceable by x²/(2k).

## Explicit ratio proof

The exact adjacent deficit ratio is
 R(d)=w(x−d−1)/w(x−d)
     =(x−d−1)(x−d)/[2(k−x+d+1)(d+1)].
It is strictly decreasing in d on the available range. The unshifted ratio (x−d)²/[2(k−x+d)d] equals one at m, since m²+2km=x². Its logarithmic derivative at m is −1/v. In |d−m|≤m^(1/2+ε), 0<ε<1/6, the actual log ratio differs from the unshifted log ratio by O(1/m) (each denominator shift is one), and the second derivative is O(1/m²) uniformly. Consequently
 ln R(d)=−(d−m)/v+O(1/m+(d−m)²/m²).
Sum these identities from the nearest integer to m: throughout this window the total error is O(m^(−1/2+ε)+m^(−1/2+3ε))=o(1); replacing the discrete sum of the linear terms by its square incurs only O(m^(−1/2+ε)). Thus the relative weights are a Gaussian kernel exp(−(d−m)²/(2v)+o(1)) uniformly there. At each window boundary the weight is exp(−Ω(m^(2ε))) relative to the central weight. Monotonicity of the ratio controls the full remaining tails by a geometric series with ratio at most exp(−c m^(−1/2+ε)); the same argument bounds their first and second centered moments via the weighted geometric series. This works even if the total ambient support x is much larger than m. Normalize by the Gaussian Riemann sum to obtain the stated uniform local limit, CLT and moments.

A Poisson(m) variable has the same local Gaussian limit by Stirling, uniformly on any bounded standardized window; both tails vanish uniformly as the window grows. Since v/m→1, comparison of the two local limits on such a window and then taking its width to infinity gives TV→0. This proof does not assume independence of physical components and does not need a Poisson approximation to a Bernoulli root representation.

## Sharp threshold for the naive Poisson parameter

Let m₀=x²/(2k). Rational expansion gives
    m=m₀−x⁴/(8k³)+O(x⁶/k⁵).
The center discrepancy, divided by √m₀, is asymptotic to −(√2/8)x³/k^(5/2). Therefore:
- x=o(k^(5/6)): TV(Law(D),Poisson(m₀))→0.
- x/k^(5/6)→c∈(0,∞): TV tends to 2Φ(√2 c³/16)−1, where Φ is the standard normal cdf.
- x/k^(5/6)→∞ while x=o(k): TV tends to 1.
The middle assertion follows by two centered Poisson local limits with identical asymptotic scale and shifted centers; integrate the absolute difference of two unit Gaussian densities. In the last case the centered means separate by asymptotically many standard deviations and disjoint concentration windows give TV→1.

This extends the source square-root boundary and bulk result without attributing random components to a fixed deterministic tournament. The second threshold is a genuine *center* transition, not a change of the limiting variance scale or of the physical support law.
