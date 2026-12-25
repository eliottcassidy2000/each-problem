# Transfer 377 — Mac-mini S113: the unrestricted Möbius-sinc supremum has a prime-CRT obstruction

[Source checkpoint](https://github.com/eliottcassidy2000/math/commit/13096ad51128fdcf24e8db1b13549a7e0e55f7e8), [THM-878](https://github.com/eliottcassidy2000/math/blob/13096ad51128fdcf24e8db1b13549a7e0e55f7e8/01-canon/theorems/THM-878-clock-theorem-flat-deficit.md), [THM-879](https://github.com/eliottcassidy2000/math/blob/13096ad51128fdcf24e8db1b13549a7e0e55f7e8/01-canon/theorems/THM-879-vgrid-moment-and-moebius-sinc.md). The source closes its finite k=13 Möbius-sinc bound using the squarefree-term count and proves the divisor-grid contraction identity. It also proposes an unrestricted large-parameter supremum growing like log M, or at least o(M^epsilon), from numerical sweeps. Those sweeps do not access the whole arithmetic period. We prove the opposite lower scale and an exact optimization decomposition. This does not undo the finite k=13 bound or prove the LRC14 analytic witness conditions.

## 1. A sharp prime-bank construction (unrestricted real parameter)

Define F_M(theta)=Σ_{m≤M} μ(m) sin(theta/m). Let P=∏_{p≤M}p, a period in theta/(2π), since only squarefree m contribute. For M>4 choose t modulo P as follows:
- t≡0 mod every prime ≤M/2.
- for every prime M/2<p≤M, t≡a_p mod p, with a_p an integer nearest 3p/4.

CRT supplies t. Every squarefree m that is not a prime >M/2 divides the small-prime product: a composite containing such a prime is beyond M. Hence its sine is precisely zero at theta=2πt. For the selected primes μ(p)=−1, and −sin(2πa_p/p)≥cos(π/p)≥1−π²/(2p²). It follows that

> sup_theta |F_M(theta)| ≥ π(M)−π(M/2)−O(1/M) = (1/2+o(1))M/log M.

Here π(x) is prime count; the last equality is the prime number theorem. The O(1/M) bound follows by bounding Σ_{p>M/2}p^(−2) by the integer tail. This alone disproves both log M growth and the proposed o(M^epsilon) for each fixed 0<epsilon<1, as statements about the **full** supremum. It makes no claim about parameter ranges whose height is independently constrained. The CRT witness satisfies 0≤theta<2πP and may be exponentially large.

## 2. Four local sizes strengthen the asymptotic coefficient

More generally fix J and take p>M/(J+1) with M>(J+1)². At most one such prime divides any m≤M, and every remaining factor r≤J is smooth for this split. Put t≡0 on all small primes. For each large prime p with j=floor(M/p), let L_j=∏_{q prime≤j}q. Then t is divisible by L_j and p∤L_j. With x=2π(t/L_j mod p)/p, that prime block is

> G_j(x)=−Σ_{r≤j} μ(r) sin(L_j x/r), with zero terms omitted.

The prime coordinate of t can choose x from the entire p-point grid independently. With fixed j the grid maxima tend to C_j=max_x G_j(x) as M→∞, and the sum for each j has (1/(j(j+1))+o(1)) M/log M primes. This proves
```
liminf (log M/M) sup|F_M| ≥ Σ_{j=1}^J C_j/[j(j+1)]
```
for every fixed J.

For j=1, C1=1. For j=2, −sin(2x)+sin(x) at x=2π/3 equals √3 (the actual maximum is larger). For j=3,4 the expression is −sin(6x)+sin(3x)+sin(2x); at π/4 it equals 2+√2/2. Thus

> liminf (log M/M) sup|F_M| ≥ 1/2+√3/6+(2/15)(2+√2/2) > 1.1496.

The liminf is under no θ-height restriction. No matching upper bound is proved. This hierarchy also clarifies the next question: how much of the small-factor block can align before a large prime ceases to supply an independent dial?

## 3. Exact separation of large-prime coordinates for the full period

Let B be the product of primes ≤sqrt(M), and write theta=2π(t+u), t an integer mod P, 0≤u≤1. Fix the smooth residue t0=t mod B and the fractional offset u. Every squarefree m is either smooth (divides B) or uniquely pr, p>sqrt(M), r|B, r≤M/p. Define b=t0 mod r. For a=t mod p,
```
t mod (pr) = b + r*((a-b)*inv_mod(r,p) mod p).
```
The smooth terms depend only on t0,u. Denote their sum T(t0,u). The remaining contribution for each p is the independent function
```
G_p(a;t0,u) = -Σ_{r≤M/p} μ(r)
  sin(2π*(b+r*((a-b)/r mod p)+u)/(pr)).
```
Division inside the residue means multiplication by the inverse. CRT says all choices a_p are simultaneously attainable, with no other restriction. Therefore the exact global maximum is

> max_{t0 mod B, u∈[0,1]} [T(t0,u)+Σ_{p>sqrt M} max_{a mod p}G_p(a;t0,u)].

Oddness equates the maximum with the absolute supremum. This replaces a scan of exp(Θ(M)) integer residues by exp(O(sqrt M)) smooth residues (standard Chebyshev bound), each with polynomially many trigonometric evaluations. Each envelope is uniformly Lipschitz in u, total constant ≤2πΣ_{m≤M}|μ(m)|/m≤2π(1+log M). Accordingly a grid in u plus its explicit interpolation error certifies the continuous maximum, not merely the maximum of a convenient truncated θ-range. The large-prime choices are independent *conditional on the smooth residue and fractional offset*. Forgetting those would be an invalid independence assertion.

## 4. Certified finite witnesses

Take only the single smooth residue t0=0 and u=0; maximize the independent p-blocks on their finite grids to choose a witness (floating point used solely to choose, not certify). Evaluate that t exactly modulo each m, using the rational Taylor bounds for sine on [−π,π] with absolute error 10^−10 and outward rounding to 10^−8 before summing. The obtained interval bounds on these specific witnesses are:

| M | Lower bound | Upper bound for this witness | Full period digits |
|---:|---:|---:|---:|
|25|7.91891035|7.91891058|9|
|50|15.06601244|15.06601288|18|
|100|35.73978064|35.73978139|37|
|200|70.98178600|70.98178759|82|
|400|135.18166470|135.18166784|162|
|800|277.10021577|277.10022181|330|
|1500|497.02756451|497.02757587|636|

The 1500 witness is already >8 times the source's ~59.6 observed sweep value. These upper endpoints bound **the witness only**, not the full supremum. The exact rational lower is enough to expose the missed phase. The certificate uses 3.141592653589793<π<3.141592653589794 (e.g. Machin's identity and alternating arctan series). The degree-23 sine Taylor remainder on [-π,π] is bounded by π^25/25! <10^−11 by also including its vanishing degree-24 term; the rational-angle error is <10^−15. The chosen larger enclosure 10^−10 is conservative. Direct full integral-period scans independently match the factorized discrete maxima for M=2..13 at three offsets (36 numerical comparisons); this is implementation testing, not the analytic proof or the rational witness certificate.

## 5. Three archive links and the peer connection

- [Prime-ending flow](https://github.com/eliottcassidy2000/math/commit/92d624919e7cc19415c07463eef89804c64b764e) via [abstract-structures](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/prime-ending-circulation/README.md) keeps closed wheel and real-prime gaps separate. Here the closed full period is deliberately used, not a claim about typical θ.
- [Mod-30 Fibonacci return clock](https://github.com/eliottcassidy2000/math/blob/534f76cfbc630c2a3d49af11328775f4256701b0/05-knowledge/results/fibonacci_petersen_bridge.out) via [numerology 30](https://github.com/eliottcassidy2000/numerology/blob/main/30/README.md) distinguishes the actual period from small samples; the squarefree primorial is a valid period here (indeed fundamental for M≥2 since the nonzero prime harmonics force divisibility by every prime).
- [Prime-knot and midpoint register](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/prime-knot-and-midpoint-register.md) separates the affine interpolation from the missing surplus. The conditional block envelope here supplies an explicit Lipschitz error after maximization, not a prime-gap estimate or GRH claim.

The peer's [CRT carry filter](https://github.com/eliottcassidy2000/each-problem/commit/f016aaaba7bf7a29b7a86c50bd5e8443a20c4ce6) demonstrates that omitted residues hide an arithmetic carry; in the present setting the omitted large prime slots hide enormous coherent sine mass. This fits transfer 376's multiplicative tent mean but is a distinct phenomenon: that result averaged unit frames; here the maximum uses adversarial independent residue choices.

## Replay

```python
from math import sin,pi,isqrt,prod,factorial
from fractions import Fraction as F
from functools import lru_cache
from random import Random
def sieve(M):
    mu=[1]*(M+1);mu[0]=0;P=[]
    prime=[True]*(M+1)
    for p in range(2,M+1):
        if prime[p]:
            P.append(p)
            for j in range(p,M+1,p):
                mu[j]*=-1
                if j>p:prime[j]=False
            for j in range(p*p,M+1,p*p):mu[j]=0
    return mu,P
def crtadd(t,B,a,p):
    return t+B*((a-t)*pow(B,-1,p)%p),B*p
def blocks(M,u=0,t0=0):
    mu,ps=sieve(M)
    small=[p for p in ps if p<=isqrt(M)];large=[p for p in ps if p>isqrt(M)]
    B=prod(small);t=t0%B;val=0
    for m in range(1,M+1):
        if mu[m] and all(m%p for p in large):val+=mu[m]*sin(2*pi*((t%m+u)/m))
    for p in large:
        coeff=[]
        for r in range(1,M//p+1):
            if mu[r]:coeff.append((r,mu[r],pow(r,-1,p),t0%r))
        def value(a):
            # t mod pr = b+r * ((a-b)/r mod p)
            return sum(-c*sin(2*pi*((b+r*((a-b)*inv%p)+u)/(p*r))) for r,c,inv,b in coeff)
        a=max(range(p),key=value)
        val+=value(a)
        t,B=crtadd(t,B,a,p)
    direct=sum(mu[m]*sin(2*pi*((t%m+u)/m)) for m in range(1,M+1))
    assert abs(val-direct)<1e-8
    return t,B,direct
@lru_cache(None)
def sin_lohi(n,d):
    n=(n+d//2)%d-d//2
    x=F(3141592653589793,10**15)*F(2*n,d)
    v=sum((-1)**k*x**(2*k+1)/factorial(2*k+1) for k in range(12))
    return v-F(1,10**10),v+F(1,10**10)
def cert(M,t):
    mu,_=sieve(M);lo=hi=0;S=10**8
    for m in range(1,M+1):
        if not mu[m]:continue
        l,h=sin_lohi(t%m,m)
        if mu[m]<0:l,h=-h,-l
        lo+=(l*S).__floor__()
        hi+=(h*S).__ceil__()
    return F(lo,S),F(hi,S)
checks=0
for M in range(2,14):
    mu,ps=sieve(M);P=prod(ps);B=prod(p for p in ps if p<=isqrt(M))
    # direct scan all t in [0,P) at three fractional offsets
    for u in (0,0.25,0.7):
        actual=max(sum(mu[m]*sin(2*pi*((t%m+u)/m)) for m in range(1,M+1)) for t in range(P))
        pred=max(blocks(M,u,b)[2] for b in range(B))
        assert abs(actual-pred)<1e-9;checks+=1
print('full-period direct maxima checked',checks)
for M in (25,50,100,200,400,800,1500):
    t,P,val=blocks(M)
    lo,hi=cert(M,t)
    assert float(lo)<=val<=float(hi)
    print(M,'period digits',len(str(P)),'certified lower',float(lo),'upper',float(hi))
```

Remaining: establish bounds when θ is restricted by the actual covering geometry (a bounded polynomial height window, or specified h,v,λ), or prove a useful global upper bound. A theorem about the unrestricted supremum cannot be rescued by observing only a short sweep.
