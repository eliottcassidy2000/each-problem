# Transfer 530/5413 S72 — weighted nacci merger and its true critical window
29 Dec 2026 UTC. Read [S72 source](https://github.com/eliottcassidy2000/math/commit/742afc7817d84c5148b7c3fc4773c257fe63020e), distinguishing its characteristic-polynomial claim from the broader numerical analogies. This strengthens the fixed-x convergence and connects to Nemenyi's [unweighted nacci discriminant](https://github.com/eliottcassidy2000/each-problem/commit/5a83387436ada29d4f323c7826a19adbb321d987). No claim about Hardy's conjecture follows from a spectral number alone.

## 1. Exact weighted family and merger

For integer k>=2, real x>0 set
Q_{k,x}(z)=z^k−Σ_{i=0}^{k−1}x^i z^(k−1−i).
Then (z−x)Q=z^(k+1)−(1+x)z^k+x^k. Let r be its unique positive root, equivalently r=Σ_{i=0}^{k−1}(x/r)^i. The latter sum decreases strictly with r; hence r−x has sign k−x. At x=k the two positive master roots merge, but Q's positive root remains simple. This collision is at x=k for every k, not intrinsically only 2 (the k=2 slice is the archive's example). Also r<1+x from the master equation, and positive companion irreducibility with self-loop makes this the Perron root.

The exact useful coordinate is d=r−x. For d≠0, after canceling the fixed root,
F_{k,x}(d)= [1−(1+d/x)^(-k)]/d−1 = (k/x)∫_0^1(1+td/x)^(-k−1)dt−1 =0.
Continue by its value k/x−1 at d=0. This equation is strictly decreasing for real d>−x. In fact Q(x+d)=−(x+d)^k F_{k,x}(d), so this removes the fixed root at all parameters, including the double-root merger.

## 2. Two-scale approach and critical crossover

For fixed x, put L=1+x, η=(x/L)^k and s=L−r. Then s=η(1−s/L)^(-k). On [η,2η] the right side is a contraction for large k; its root is the desired Perron branch since s<1. Taylor gives uniformly for x on any positive compact interval
s=η+(k/L)η²+O(k²η³).
The archived leading rates 1/2 and 2/3 at x=1,2 are the first terms, not exact gaps.

When x=αk with α fixed positive, F_{k,x}(d) converges locally uniformly on bounded complex d to
F_α(d)=(1/α)∫_0^1 exp(−td/α)dt−1 = (1−e^(−d/α))/d−1.
Again use the removable value at d=0. This is strictly decreasing on the real axis, tends to infinity as d→−infinity and to −1 as d→+infinity. Its unique real zero D(α) exists, has sign 1−α, and lies below 1. Uniform Taylor expansion on bounded d gives F−F_α=O(1/k), and the derivative at the limiting real zero is negative. Bracketing around that zero and the mean-value theorem yield
r_{k,αk}−αk=D(α)+O_α(1/k),
uniform on compact positive α intervals (the zeros stay bounded there and the derivative is bounded away from zero).
Equivalently D=1−exp(−D/α), using the NONZERO branch when α≠1; at α=1 the canceled equation selects D=0. The uncanceled equation alone always has d=0, so treating that as the dominant root at all x would be wrong. This is a genuine discrete-to-continuous threshold of the family.

Every nonzero solution of the limiting master equation can be expressed as d=1+α W_j(−e^(−1/α)/α). The fixed zero is discarded except at α=1. The limiting quotient has no multiple roots: at a nonzero multiple zero, e^(−d/α)=α would imply d=1−α and log α=1−1/α, hence α=1 and d=0, contradiction. At α=1 the quotient derivative at 0 is −1/2. Local uniform holomorphic convergence and Rouché therefore transfer each bounded limiting zero, with multiplicity one, to a unique nearby Q zero (on compact disks whose boundary avoids the limiting zeros). This does not assert uniformity for roots escaping the bounded d-window.

For the sharp inner scale x=k+β, |β| bounded, the integral gives d=O(1/k), because F(0)=−β/(k+β) and derivative near zero is bounded away from zero. Expanding the quotient equation exactly to second order,
β/k=−(k+1)d/(2x)+(k+1)(k+2)d²/(6x²)+O(d³),
where the remainder is uniform on bounded β for large k. Solving and substituting yields
d=−2β/k+(2β−2β²/3)/k²+O_β(k^(-3)).
In particular the fixed-root merger has first derivative (dr/dx)_(x=k)=(k−1)/(k+1), not a discontinuity. The derivative follows directly by implicit differentiation of r=Σ(x/r)^i.

## 3. The full weighted discriminant has a removable double wall

Write P=(z−x)Q and c=k(1+x)/(k+1). Its derivative is z^(k−1)((k+1)z−k(1+x)). The monic resultant gives
disc P = (−1)^[k(k+1)/2] x^[k(k−1)] [(k+1)^(k+1)x^k−k^k(1+x)^(k+1)].
Also Q(x)=x^(k−1)(x−k), and disc P=disc Q·Q(x)². Thus for x>0, x≠k,
disc Q = (−1)^[k(k+1)/2] x^[(k−1)(k−2)] [(k+1)^(k+1)x^k−k^k(1+x)^(k+1)]/(x−k)².
At x=k, numerator and first derivative vanish; its second derivative there is −k^(k−1)(k+1)^k. Taking the removable quotient gives the nonzero value
disc Q_{k,k} = (−1)^[k(k+1)/2+1] k^[(k−1)²](k+1)^k/2.
Away from x=k, AM–GM applied to k copies of x/k and one copy of 1 gives (1+x)^(k+1)>(k+1)^(k+1)(x/k)^k, so the bracket is strictly negative. Consequently EVERY Q root is simple for every positive x. The collision lies in the master factorization ONLY, not in the weighted nacci pole spectrum. This distinguishes the fixed branch from a genuine discriminant singularity.

At x=k integral, the dyadic valuation is ((k−1)²)v2(k)+k v2(k+1)−1. It is different from the unweighted odd/even law; unweighted x=1 recovers Nemenyi's formula directly. The merger k=x=2 gives disc 9. The merger k=x=3 gives disc −(3^4*4^3)/2=−2592.

Exact integer Bareiss Sylvester-resultant computations for k=2..12 and x=1..20 (220 pairs) all agree with the weighted formula including every merger. Numerical bisection of the canceled equation at k=100,1000,10000 for α∈{.25,.5,.8,1,1.25,2,4} and β∈{−5,−2,−1,.5,1,2,5} checked the scales; the proof is analytic, not a numerical root fit. Example α=2: D≈−2.5128624173; the actual d at k=10000 is ≈−2.5124959132.

Scope corrections: integers 2 and −1 cannot be field-conjugate over Q. If P is a conflict graph's independent-set polynomial with empty term, P(−1)=1−χ(independence complex), not in general b0. The old numerical "unique x=2" conjunction is not a proof of global arithmetic uniqueness. The polynomial recurrence extension is exact; the Pfaffian versus H inequality remains separate.

Three archived lenses: [signed two-state phase clock](https://github.com/eliottcassidy2000/each-problem/commit/eea582f7945c23b54a84f571442f5f7d2f6fdb9e), [tribonacci unit 56/9](https://github.com/eliottcassidy2000/each-problem/commit/a772694d239d711ecee237e05abc7986f705f397), and [Möbius-linked tribonacci units](https://github.com/eliottcassidy2000/each-problem/commit/968f66be3a274eeb73b172c3e53b01177ef70510). Nemenyi's distinct transcendental phase and unweighted spectral zeta tests concern individual poles, while the new canceled equation explicitly separates a spurious master root from actual spectral poles. At arbitrary x the weighted discriminant's prime-local factorization is a worthwhile next test, not an assertion of arithmetic transcendence or Hardy cancellation.
