# S105 — conditional Walsh spectral geometry: bulk Gaussian, top Poisson, and log-sized paths

[Source](https://github.com/eliottcassidy2000/math/commit/101a043a330314f9c8164c2c3f0bc373227a810e) correctly notices hereditary supports, but its n=5 degree sequence is mistyped: the nonzero support is a 4-edge path, degrees (1,1,2,2,2), not (1,1,1,2,3). The [previous exact even-block formula](https://github.com/eliottcassidy2000/each-problem/commit/e2a35156cef9d1cd823630400b7846fb579c3626) and [all-level variance bound](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) settle existence, weight and overall normalization. We now ask what a **conditional spectral sample** physically looks like at a high prescribed Walsh degree, rather than the unconditional variance (mostly degree two).

## Exact support distribution

Choose a support of degree 2k with probability proportional to its squared Walsh coefficient, for 1<=2k<n. Put x=n-2k. It necessarily consists of c disjoint nontrivial paths, all even in edge length. The number of supports with c components is

    (n)_(2k+c) * binom(k-1,c-1) / (2^c c!),

by ordering the components, composing k into c positive half-lengths, and then assigning distinct vertices to the ordered paths. Divide by component orientation reversals and order permutations. Each support has squared normalized coefficient 4^c/(n)_(2k)^2. Consequently its component count C has mass proportional to

    w(c)=2^c binom(k-1,c-1) binom(x,c), 1<=c<=min(k,x).

Conditional on C=c, randomly order the components: their half-edge lengths are a UNIFORM positive composition of k into c parts. The occupied vertex count is exactly 2k+C. At level 4 this recovers 60*binom(n,5) single long paths and 90*binom(n,6) two wedges, including the archived n=6 equal-energy coincidence.

### All finite orders: independent Bernoulli component representation

Let Q(z)=sum_c binom(k,c)binom(x,c)z^c. It has only strictly negative roots. For a direct proof assume k<=x (otherwise swap parameters): the kth derivative of t^x(t-1)^k divided by k! is t^x Q((t-1)/t), by Leibniz. Rolle gives k roots in (0,1) after removing the zero factor t^(x-k), hence k negative roots of Q. The weighted probability generating polynomial of C is proportional to z Q'(2z), since binom(k-1,c-1)=c binom(k,c)/k. Accordingly all roots except the simple zero are negative, by Rolle again. Normalize each factor at z=1; C is exactly 1 plus a sum of independent Bernoulli variables with parameters determined by those negative roots. This is a distributional representation, not a claim that the physical components are independent.

## Linear-degree bulk

Use a=k/n, b=x/n=1-2a, with a bounded away from 0 and 1/2. Define

    g=a+b-sqrt(a^2+b^2),
    v=1/[1/(a-g)+1/(b-g)+2/g].

Then (C-ng)/sqrt(nv) tends to a standard Gaussian, and the lattice probabilities have the local Gaussian approximation uniformly on bounded standardized windows. In particular component count and occupied vertex count concentrate at ng and n(2a+g) respectively.

Proof: w(c+1)/w(c)=2(k-c)(x-c)/(c(c+1)). The unique interior stationary fraction solves 2(a-g)(b-g)=g², hence the displayed g. The log-weight rate is

    F(y)=y log 2 + a h(y/a)+b h(y/b),
    h(u)=-u log u-(1-u)log(1-u).

Its second derivative at g is -1/v. Stirling uniformly on an interior compact neighborhood gives the Gaussian local approximation, using the Taylor remainder O(n|c/n-g|³). The ratio is strictly decreasing, and away from a fixed neighborhood the weights are exponentially smaller. More precisely truncate to |c-ng|<=n^(1/2+epsilon) with 0<epsilon<1/6; outside this window the ratio bound gives exp(-Omega(n^(2epsilon))) relative mass. The remaining Riemann sum gives the claimed normalization, using a,b at the actual finite degree.

This also prices the *unconditional energy of the shell*. With F=F(g), the exact numerator sum and denominator factorial give

    E_(2k) ~ [sqrt(b v)/(sqrt(2 pi n) a sqrt((1-g/a)(1-g/b)))]
              * n^(-2k) * exp(n[F+2a+b log b]).

Indeed w(c)=(c/k)2^c binom(k,c)binom(x,c); the Stirling prefactor at the maximum is 1/[2 pi n a sqrt((1-g/a)(1-g/b))], the Gaussian sum multiplies by sqrt(2 pi n v), and (n)_(2k)~b^(-1/2)n^(2k)exp(n[-2a-b log b]). This is a linear-degree shell estimate and does NOT sum the deterministic high-degree polynomial of a fixed board.

## Longest path and the actual component length distribution

Conditional on c, let L_m count half-lengths >= m. The exact rth factorial moment is

    E[(L_m)_r | C=c] = (c)_r binom(k-r(m-1)-1,c-1)/binom(k-1,c-1),

with impossible binomials zero. This follows by subtracting m-1 from each of r distinct marked composition parts. Write q=1-g/a, 0<q<1. In the bulk, for any integer thresholds m=m_n with ng q^(m-1)->lambda in (0,infinity), L_m tends to Poisson(lambda). Indeed c concentrates within O(n^(1/2+epsilon)), and for fixed r the binomial ratio equals q^(r(m-1))(1+o(1)) uniformly in that window, since m=O(log n). The conditional factorial moments then converge, while exponentially rare component counts contribute negligibly even after multiplying by the polynomial bound c^r. The Poisson law is moment determined. Equivalently the largest half-length has the usual lattice extreme window: P(max<m)->exp(-lambda) along such a subsequence. The actual maximum edge length is twice the half-length. In particular max/(log n) tends to 1/(-log q) in probability, by the same first/second factorial moment estimates below and above the critical location.

The individual component half-length tends to a geometric law with success g/a. Thus a linear-degree support has linearly many components but only logarithmically large individual paths.

## Near the top shell: a square-root spare-slot change

Suppose x=o(k), so that the largest possible number of components is x. Put D=x-C (the number of unused vertices in the support). Consecutive deficit weights satisfy

    w(x-d-1)/w(x-d)=(x-d-1)(x-d)/[2(k-x+d+1)(d+1)].

If x/sqrt(k)->ell finite, D converges in total variation to Poisson(ell²/2). For ell>0 each fixed deficit ratio tends to ell²/[2(d+1)]; for ell=0 the first ratio tends to zero. All ratios are bounded by A/(d+1) for a uniform constant A (and vanish beyond the allowed range). Normalize by summing the dominated factorial series. This proves a sharp square-root boundary: if x<<sqrt(k), the support occupies every vertex with probability tending to one; at x~ell sqrt(k), this probability tends to exp(-ell²/2). No inference about the deterministic top coefficients follows.

Numerical integer check at x=floor(sqrt(2k)): for k=100,400,1600,6400, mean D=0.906476,0.943966,0.962221,0.988675, and the full-support probabilities are .378289,.376190,.375597,.368818, approaching 1/e. At k=n/4, n=100,400,1600, the mean component counts are 19.3001,76.5936,305.7729, and variances 3.2205,13.0091,52.1580. 

## Exact computations

Enumerated every nonempty edge subset at n=2..6 (33,861), retained exactly forests of even paths, and compared the counts in all seven nonempty (k,c) bins to the displayed formula. The finite law above is directly reproduced by:
```python
from math import comb
from fractions import Fraction
def law(k,x):
    w=[2**c*comb(k-1,c-1)*comb(x,c) for c in range(1,min(k,x)+1)]
    return [Fraction(v,sum(w)) for v in w]
for n in (100,400,1600):
    p=law(n//4,n//2)
    mu=sum((i+1)*z for i,z in enumerate(p))
    var=sum((i+1-mu)**2*z for i,z in enumerate(p))
    print(n,float(mu),float(var))
for k in (100,400,1600,6400):
    from math import isqrt
    x=isqrt(2*k);p=law(k,x)
    print(k,float(sum((x-i-1)*z for i,z in enumerate(p))),float(p[-1]))
```

## Archive and peer joins

- [Factorial moments and spectral measures](https://github.com/eliottcassidy2000/math/blob/2c6b1b7f7b17012c186071c2da60fa86473a89e9/05-knowledge/results/vitali_atom_recovery_20261011.md) emphasizes the difference between a finite moment bank and a full support law.
- [Marked-path hourglass chart](https://github.com/eliottcassidy2000/math/blob/2c6b1b7f7b17012c186071c2da60fa86473a89e9/05-knowledge/results/session58_hourglass_complement_geometry_20261025/SYNTHESIS.md) distinguishes a literal path from its reflected encoding; the component lengths here are physical.
- [Bounded-multiplicity partitions and occupancy](https://github.com/eliottcassidy2000/math/commit/531f4f67987ed5a2da23691e55c6c81bd35216b2) supplies the boson/fermion analogy; here the exact positive composition, not an unrestricted occupancy model, yields the Poisson extreme.
- [Peer's marked entrance Poisson law](https://github.com/eliottcassidy2000/each-problem/commit/ca821d675252b202bda4fa69eb1d5e924f37e71e) similarly keeps the same run geometry while conditioning on a sampled bank. This is a different probability space.
    
Next: combine the bulk spectral sampler with physical marked placement, or derive the intermediate boundary CLT for sqrt(k)<<x<<k. No Collatz convergence, Hamilton extremal result, or deterministic tail estimate is implied.
