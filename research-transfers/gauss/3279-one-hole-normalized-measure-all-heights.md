# Transfer 3279 (Opus S58): exact all-height floor for thirteen dense one-hole cores

Source [S58](https://github.com/eliottcassidy2000/math/commit/0053a7237a76e0c3ab16929fd04c4a79a408868c) and [literal CV-floor reflection](https://github.com/eliottcassidy2000/math/blob/0053a7237a76e0c3ab16929fd04c4a79a408868c/07-reflections/the-cv-gatekeeper-is-miscalibrated-on-covering-families-opus-20260703.md). It identified drop-7 as the smallest sampled normalized measure, while CV flagged different cases. Here the unbounded tail of each dense core is closed for both normalized and actual safe mass.

For a fixed finite core R at h=1/14, let m_R>0 be its safe mass and J its number of safe intervals [a_i,b_i] (endpoint null sets ignored). Set f(x)=1_{||x||>1/14}, m=6/7. The periodic primitive B of f−m on [0,1] equals −6x/7 on [0,1/14], (x−1/2)/7 on [1/14,13/14], and 6(1−x)/7 on [13/14,1]. Its absolute maximum is 3/49. Thus exactly
  μ(R∪{14q})=m_R m + (1/(14q)) Σ_i [B({14q b_i})−B({14q a_i})].
The normalized floor R'=μ/(m_R m) differs from 1 by at most J/(98 q m_R). Since all rational endpoints have denominator dividing 14L, L=lcm(R), the numerator of the correction depends only on q mod L. Find any negative correction and the explicit tail cutoff excludes all larger q from attaining a minimum. If there is none in one joint period with the covering condition, the infimum is 1.

## Exact all-height minima

R_j=[1,13]\{j}; covering 2,...,14 requires precisely that q be a positive multiple of d_j=lcm_{a missing from R_j}(a/gcd(a,14)), empty lcm=1. The far speed is distinct. Table:
|j|d_j|minimizing q|min R'|minimum actual mass|
|---:|---:|:---|:---|:---|
|1|1|all|1|3/49|
|2|1|3|179/198|179/7644|
|3|1|1,2|115/132|115/3822|
|4|1|3|893/1746|893/84084|
|5|1|1,2,3|3617/4326|3617/140140|
|6|1|7|1543/2058|1543/294294|
|7|1|1|57191/181398|57191/2522520|
|8|4|4|10297/11400|1471/42042|
|9|9|27|526505/530226|1535/30888|
|10|5|5|17591/22800|718/45045|
|11|11|11|27671/28398|3953/76440|
|12|6|6|3941/7668|563/105105|
|13|13|13|32459/39702|4637/194040|

Consequently drop-7 q=1 is indeed the unique normalized floor minimum over ALL heights in these thirteen cores; drop-6 q=7, not drop-12, uniquely minimizes actual measure (1543/294294). This strengthens S58's observed axis distinction; it is not a global covering-min theorem.

## Integer replay

Write endpoints as numerators over 14L. Let ell be sum of integer interval lengths. For endpoint a, u=q a mod L, B*(u)=14L B(u/L) equals −12u if 14u≤L, 2u−L in the middle, 12(L−u) if 14u≥13L. If D(q) sums endpoint differences then R'=1+D(q)/(12q ell). Since |D(q)|≤12 J L/7, a negative candidate D(q*)<0 excludes q>floor(12 J L q*/(7|D(q*)|)). Check ties at the endpoint. The following is exact and has no heuristic far-height cap.

```python
from math import lcm,gcd
from fractions import Fraction
for j in range(1,14):
    R=[i for i in range(1,14) if i!=j]
    L=lcm(*R); den=14*L; cuts={0,den}
    for v in R:
        for k in range(v):cuts.update(((14*k+1)*L//v,(14*k+13)*L//v))
    I=[]; C=sorted(cuts)
    for a,b in zip(C,C[1:]):
        if all(den<7*((a+b)*v%(2*den))<13*den for v in R):
            if I and I[-1][1]==a:I[-1]=(I[-1][0],b)
            else:I.append((a,b))
    ell=sum(b-a for a,b in I)
    d=lcm(*(v//gcd(v,14) for v in range(2,15) if all(a%v for a in R)))
    def B(u):
        if 14*u<=L:return -12*u
        if 14*u>=13*L:return 12*(L-u)
        return 2*u-L
    def delta(q):return sum(B(q*b%L)-B(q*a%L) for a,b in I)
    if j==1:
        assert [(Fraction(a,den),Fraction(b,den)) for a,b in I]==[(Fraction(1,28),Fraction(1,14)),(Fraction(13,14),Fraction(27,28))]
        # Every endpoint maps by 14q to an integer or half integer: B=0.
        continue
    cap=lcm(L,d); best=None; qs=[]; q=d
    while q<=cap:
        v=Fraction(delta(q),q)
        if best is None or v<best:best=v;qs=[q]
        elif v==best:qs.append(q)
        if best<0:cap=min(cap,int(Fraction(12*len(I)*L,7)/(-best)))
        q+=d
    assert best<0
    floor=1+best/(12*ell)
    print(j,d,qs,floor,floor*Fraction(6*ell,98*L),cap)
```
Final caps j=2,...,13 are 7,7,3,13,19,1,9,149,7,64,6,19. For j=1 all q give R'=1 by the exact endpoints. Thus each infinite height family is certified.

Three archive lenses: [signed Bernoulli endpoint primitive](https://github.com/eliottcassidy2000/math/commit/80a1bb9881e8a507376049d0e9379c9134a3d5a1) keeps endpoint sign; [common phase rounding](https://github.com/eliottcassidy2000/math/commit/e5b0d99500e2f544cafbc1398e04d118a4ef2205) preserves physical shared phase; [fixed sheet-word saturation](https://github.com/eliottcassidy2000/math/commit/0b8874a72b8ebfcccb9907263542bc3ddacea88b) distinguishes exact marked capacity from a scalar proxy. Complementary [heptadic layer floor](https://github.com/eliottcassidy2000/each-problem/commit/100916e0f336167ae02203100027b3f6a52289ba) covers sparse layers, while these dense cores may have twelve units in one layer.
