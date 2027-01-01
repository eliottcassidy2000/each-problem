# Full signed lift reverses the truncated opposition (rotation S25)

Source: [actual June 19 S25](https://github.com/eliottcassidy2000/math/commit/d75d603b73a681f2e5ba7021d1a8c4058e067d28), HYP-2634. The bounded reciprocal H=16 sign opposition is genuine, but it does **not** survive removal of the truncation. For fixed core (1,8,15,22) and two moving consecutive-period speeds M,M+7 with M≡2,3,4,5,6 mod7, the full ambient d=9 exact support-six correction is strictly positive at EVERY height. Its unique minimum is at M=4, exactly 76459/181179460. This is a restricted-family sign theorem, not a general LRC lower bound.

## Exact physical integral

For T subset {1,...,6}, use the source's centered sector function G_T(t)=(|T|-7*1_T(floor(7{t})))/7. Its nonzero Fourier coefficients are precisely chat(n,T), and its zero coefficient vanishes. Expanding the six-fold product and integrating gives the full support-six reciprocal sum exactly:
    I(M)= sum_T (-1)^|T| ((7-|T|)/7)^3 integral product_{v in [1,8,15,22,M,M+7]} G_T(vt) dt.
Justification: use Fejér approximations and dominated convergence of bounded step functions. The original relation sum is absolutely convergent: on max norm [R,2R), solve for a maximizing coordinate, costing 1/R, and bound the remaining five independent harmonic sums by O(log^5 R). Dyadic summation converges. Hence this computes the actual signed limit, not a different summation convention.

Use a lifted fast phase u={Mt}. The two moving sector labels are floor(7u) and floor(7{u+7t}). Let W(t,u) be the integer weighted sum before division by 7^9. Core-sector boundaries t=j/(7v) for v in (1,8,15,22) and relative-phase boundaries t=j/49 give 336 exact physical cells. Their common denominator L=64680. On each, u-boundaries consist of the static j/7 and moving j/7−7t mod1. They never cross inside a cell. Between successive u-boundaries W is constant. Their lengths are affine in t, so the average over u and then t is exactly a midpoint evaluation. The resulting mean is
    I_inf=1066733623/478313774400 = 0.00223019632737551...
independent of M mod7.

At an internal u-boundary l(t)=c/7−dt (d=0 or7), with signed jump J, the centered threshold is
    1_{u>=l}−(1−l) = {Mt}−{(M+d)t−c/7}.
The primitive of {F t−r}−1/2 is f({F t−r})/F, f(x)=x(x−1)/2. Thus the full correction is exactly a finite endpoint read with two denominator clocks M,M+7. At endpoints t=T/L group signed coefficients J by (T,c mod7,d). There are 3528 nonzero grouped coefficients; their absolute sums are 1959469820 (d=0) and 1897654360 (d=7), and the signed sum vanishes in each family. Since f ranges in [-1/8,0], balancing the signs gives
    |I(M)−I_inf| <= [1959469820/M + 1897654360/(M+7)]/(16*7^9)
                 < 5.973945805/M.
This inequality implies strict positivity beyond M=2679 and I(M)>76459/181179460 beyond M=3304. For the finite residual, the exact integer endpoint compiler below checks all 2360 permissible M≤3304 (1914 through2679 and 446 more), no nonpositive values and unique minimum at M=4. The first five full seed values (M=2,...,6) are
- M=2: 1984291/543538380
- M=3: 710023/217415352
- M=4: 76459/181179460
- M=5: 995151/362358920
- M=6: 13942961/4710665960
The historical M=4 bounded negative value therefore becomes positive in the actual infinite signed limit; low-height defect deletion alone is insufficient to deduce the full sign.

## Reproducible integer certificate (Python 3)

```python
from math import lcm
from collections import defaultdict
from fractions import Fraction as F
core=[1,8,15,22]
L=lcm(*(7*v for v in core),49)
D=2*L
den=7**9
pts=sorted({j*L//v for v in [*(7*c for c in core),49] for j in range(v+1)})
assert (L,len(pts)-1)==(64680,336)
def weight(c):
    s=0
    for T in range(64):
        k=T.bit_count()
        z=(-1)**k*(7-k)**3
        for v in c:
            z*=k-(7*((T>>(v-1))&1) if v else 0)
        s+=z
    return s
meanN=0
coeff=defaultdict(int)
for a,b in zip(pts,pts[1:]):
    mid=a+b
    cs=[mid*7*v//D%7 for v in core]
    U=[(j*D//7,j,0) for j in range(8)]
    for j in range(7):
        raw=j*D//7-7*mid
        n=raw%D
        c=j+7*((n-raw)//D)
        U.append((n,c,7))
    U.sort()
    W=[]
    for x,y in zip(U,U[1:]):
        um=x[0]+y[0]
        w=weight(cs+[um*7//(2*D)%7,(um+14*mid)*7//(2*D)%7])
        W.append(w)
        meanN+=w*(y[0]-x[0])*(b-a)
    for j in range(1,len(U)-1):
        J=W[j]-W[j-1]
        _,c,d=U[j]
        coeff[b,0,0]+=J
        coeff[a,0,0]-=J
        coeff[b,c%7,d]-=J
        coeff[a,c%7,d]+=J
terms=[(t,c,d,J) for (t,c,d),J in coeff.items() if J]
mean=F(meanN,2*L*L*den)
assert mean==F(1066733623,478313774400)
assert len(terms)==3528
ab=[sum(abs(J) for t,c,d,J in terms if d==dd) for dd in (0,7)]
assert ab==[1959469820,1897654360]
assert all(sum(J for t,c,d,J in terms if d==dd)==0 for dd in (0,7))
def value(M):
    z=0
    for t,c,d,J in terms:
        r=((M+d)*t-c*(L//7))%L
        z+=J*r*(r-L)*(M if d else M+7)
    return F(meanN*M*(M+7)+z,2*L*L*den*M*(M+7))
target=F(76459,181179460)
assert mean-F(sum(ab),16*den*3305)>target
bank=[(value(M),M) for M in range(2,3305) if M%7>=2]
assert len(bank)==2360
assert min(bank)==(target,4)
assert sum(v==target for v,M in bank)==1
assert all(v>0 for v,M in bank)
```

Literal midpoint integration of all physical discontinuities independently agreed on 20 initial cards; 65 cards through shift 12 were separately positive. The key exact comparison is overlapping moving fast sector windows, not the mod-7 packet or a finite reciprocal-height truncation.
