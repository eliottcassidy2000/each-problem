# Transfer 927: the genuine mean pole and a logarithmic variance cusp

Historical [S18g, the +1 identity](https://github.com/eliottcassidy2000/math/commit/5ceb7ff8d2d9b44b9e7131cff88b3aa94fcbcc88) compares the mean-H exponential generating function with moonshine. These are not the same modular function: for n>=1, E H_n=n!/2^(n−1), so the EGF is z/(1−z/2), not 2z/(1−z/2). There is nevertheless a precise analytic hierarchy for the variance statistic via the [uniform succession expansion](https://github.com/eliottcassidy2000/each-problem/commit/6aa6b92e561bf07ca2d2384b85368efab243a21d).

Let F_n(x) weight permutations with no unit descents by x to their number of unit ascents, and G(x,z)=sum_{n>=1} F_n(x) z^n/n!. Then G extends holomorphically in z to the slit plane C\[1,infinity), jointly locally holomorphically in x. In particular the apparent boundary |z|=1 is not a natural boundary. As z approaches 1 from inside the unit disk,
```
G(x,z)=e^(x−2)[ z/(1−z) − x log(1−z)
              − (x−2)(x−1) Li_2(z)] + R(x,z),
```
where R and its first z-derivative extend continuously to the closed disk, locally uniformly in x. At x=2, for the mean-normalized random Hamilton count Y_n, E Y_n²=F_n(2)/n!. Hence
```
sum Var(Y_n) z^n = −2 log(1−z)+R(2,z).
```
The second-moment fluctuation has a logarithmic cusp, distinct from the simple pole of the mean. At x=0 the logarithm vanishes and the residual dilogarithmic term is present instead. This is an analytic distinction between the actual tournament ensemble and a proposed modular analogy.

## Exact Borel-integral representation
Write
```
w_x(y) = (x−1)y/(1−(x−1)y) − y/(1+y)
       = sum_{l>=1} w_l y^l,   w_l=(x−1)^l+(-1)^l.
```
For q complex define polynomials B_s(x,q) by the formal series
```
sum_{s>=1} B_s(x,q)y^s = q w_x(y)/(1−q w_x(y)).
```
Thus B_s sums all weighted positive compositions of s, assigning q per run. Its exponential Borel derivative
```
K(x,q,u)=sum_{s>=1} B_s(x,q) u^(s−1)/(s−1)!
```
is entire in (x,q,u): on compact x,q, a composition count and bounded w_l yield a geometric bound |B_s|<=C^s, uniformly. The denominator factorial dominates. The claimed continuation is the exact integral
```
G(x,z)=z/(1−z) + z integral_0^1
        K(x,zt/(1−zt),z(1−t))/(1−zt) dt.
```
For the proof, use the earlier run identity. A selection of s reference edges in r runs contributes sum P_{s,r} binom(n−s,r)(n−s)!/n!. For s>=1, the beta integral rewrites the factorial ratio as integral t^(n−s)(1−t)^(s−1)dt/(s−1)!. Sum n>=s+r using the ordinary binomial GF: (zt)^r/(1−zt)^(r+1). Sum r via B_s and s via K, giving the exact formula. The empty selection contributes z/(1−z). All these sums are absolutely convergent for sufficiently small |z| (uniformly on a compact x-set), so the identity is justified there. On any compact subset away from [1,infinity), 1−zt is bounded away from zero uniformly for 0<=t<=1; K is entire, and the integral gives the analytic continuation. The original coefficient series converges for |z|<1 by the uniform asymptotic, and the identity theorem extends equality throughout that disk.

The cusp decomposition follows directly by summing the previously proved compact-uniform n^-3 remainder: its coefficient absolute values and first differentiated coefficient absolute values are summable. The nonvanishing log coefficient at x=2 is exact; no representation-theoretic interpretation of 196884 or modular-form claim is made.

## Coefficient checks
Use the recurrence obtained by multiplying the rational series by 1−q w_x:
```python
from fractions import Fraction
from math import comb,factorial
def via_integral(n,x):
    b=[[0]*(n+1) for _ in range(n+1)]; b[0][0]=1
    for s in range(1,n):
        for r in range(1,s+1):
            b[s][r]=sum(((x-1)**l+(-1)**l)*b[s-l][r-1]
                        for l in range(1,s+1))
    return Fraction(1)+sum(Fraction(b[s][r]*comb(n-s,r)*factorial(n-s),factorial(n))
                           for s in range(1,n) for r in range(1,min(s,n-s)+1))
assert [via_integral(n,2) for n in range(1,7)]==[
    Fraction(1),Fraction(1),Fraction(4,3),Fraction(4,3),
    Fraction(79,60),Fraction(58,45)]
```
These match the weighted variance numerator and prior direct permutation controls. This is a genuine continuation formula for a tournament-related generating function, not moonshine or an unrestricted Hamilton spectrum theorem.
