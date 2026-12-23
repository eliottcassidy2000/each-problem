# S162 — integer-only Fejer verifier and 26 stencils for all one-swap heights

Named rotation 2347. [Source HYP-2981/S162](https://github.com/eliottcassidy2000/math/commit/c559ff6340e5511d55dcd6fad7ec8fdd47261500) asked to replace the prototype interval package and compress certificates by family. Both are done for the entire one-swap ladder.

## Theorem

For S=({1,...,13} minus {r}) union {w}, r in 1..13, integer w>=14, except (r,w)=(12,24), one of these fixed **26 Fejer stencils** has negative quadratic form. Centers x=j/4096, degree d<=178. The first stencil for each r works for EVERY w>d regardless of w; at most three stencils per removal. The infinite family is reduced to 311 finite positive rows and 13 tail obligations. GW is excluded, not declared strict.

```text
1: 14,255
2: 29,1926  36,1935
3: 34,1459  49,1440
4: 47,1087  93,977
5: 28,830  52,764
6: 71,712  105,709  90,666
7: 24,1174  32,548
8: 23,515  29,514
9: 31,471  48,887
10: 44,1214  137,1219
11: 33,1486  60,1487
12: 56,1714  178,1703
13: 47,296  138,309
```

Entries (degree,center numerator). The worst certified upper bound among obligations, selecting the best available stencil, is -173220191445261/10^18 < -0.00017. Numerical search only selected the bank; actual verification uses integers. No optimality of bank size or degree asserted.

## Exact Fejer form and tail reduction

For D_S(t)=#{v:||vt||<1/14}, F=D_S-1 has mean6/7. Fourier coefficient at k>0 is sum over v|k of sin(π(k/v)/7)/(π(k/v)). Its Fejer form is the integral against the nonnegative normalized square of sum_{j=0}^d exp(2πij(t-x)):

    Q = 6/7 + sum_{v∈S} sum_{m>=1,mv<=d}
           [2(d+1-mv)/(d+1)] sin(πm/7)cos(2πmv x)/(πm).

If Q<0, F is negative on positive measure, hence strictly safe somewhere outside the finite set of threshold equalities. For a fixed removal r, if w>d there is zero outsider contribution to every retained frequency; only the 12 core speeds enter the sum, **with the original 13-speed constant 6/7**. Exact period support, not independence.

## Integer interval method

Scale E=10^18, take p0=314159265358979323846/10^20. Machin's identity and alternating atan series give p0<π<p0+10^-20, verified below. Reduce any sine/cosine argument to (a/b)π with |a/b|<=1. Evaluate terms 0..20 of the Taylor polynomial at (a/b)p0, truncating each absolute monomial to E-scaled integers, then adding its sign. Roundoff <=21/E, alternating Taylor remainder <=4^42/42!<1/E, and replacing π by p0 changes sine/cosine by <1/E. Every trig integer therefore approximates its target within 24/E.

A product of two such approximations has error <=48/E+576/E²<49/E. Weight<=2, m>=1 and p0>3 imply error including 1/π is strictly below 100/E per atom. Signed truncation of the final rational atom introduces less than1/E more. If Z is the sum of scaled truncated atoms and the truncated constant 6/7, A is the number of atoms,

    Q <= (Z+101A+1)/E.

This uses no transcendental float evaluation, rounding-mode assumption or interval package.

## Reproducible integer verifier

```python
from fractions import Fraction as F
from functools import lru_cache
from math import factorial, gcd
E=10**18; PN=314159265358979323846; PD=10**20
def atan(n,N):
    return sum((F((-1)**k,(2*k+1)*n**(2*k+1)) for k in range(N)),F(0))
assert F(PN,PD)<16*atan(5,20)-4*atan(239,9)
assert 16*atan(5,21)-4*atan(239,8)<F(PN+1,PD)
assert F(4**42,factorial(42))<F(1,E)
def trunc(a,b):return (1 if a>=0 else -1)*(abs(a)//b)
@lru_cache(None)
def local(a,b,sine):
    x=PN*a; y=PD*b
    return sum((-1)**j*(E*x**i//(y**i*factorial(i)))
               for j in range(21) for i in [2*j+int(sine)])
def trig(a,b,sine):
    a%=2*b
    if a>b:a-=2*b
    sign=-1 if a<0 and sine else 1
    a=abs(a); g=gcd(a,b)
    return sign*local(a//g,b//g,sine)
def upper(V,d,j,b=4096):
    Z=6*E//7; A=0
    for v in V:
        for k in range(v,d+1,v):
            m=k//v
            si=trig(m,7,True); co=trig(2*k*j,b,False)
            Z+=trunc(2*(d+1-k)*si*co*PD,(d+1)*E*PN*m)
            A+=1
    return Z+101*A+1,A
BANK=[[[14,255]],[[29,1926],[36,1935]],[[34,1459],[49,1440]],[[47,1087],[93,977]],[[28,830],[52,764]],[[71,712],[105,709],[90,666]],[[24,1174],[32,548]],[[23,515],[29,514]],[[31,471],[48,887]],[[44,1214],[137,1219]],[[33,1486],[60,1487]],[[56,1714],[178,1703]],[[47,296],[138,309]]]
worst=[]; count=0
for r,stencils in enumerate(BANK,1):
    R=[v for v in range(1,14) if v!=r]
    d,j=stencils[0]
    U=upper(R,d,j)[0]; assert U<0; vals=[U]
    for w in range(14,d+1):
        if (r,w)==(12,24):continue
        U=min(upper(R+[w],d,j)[0] for d,j in stencils)
        assert U<0; vals.append(U); count+=1
    worst.append(max(vals))
assert count==311
assert max(worst)==-173220191445261
# Source's nine named positives plus smallest full-bank margin
named=[[[12],[36],159,2089,5040],[[10],[20],115,1161,3920],[[13],[26],65,53,728],[[10,12],[20,24],280,1161,3920],[[10,12],[20,36],124,1161,3920],[[12],[84],64,1627,3920],[[12],[168],63,9767,23520],[[6],[14],38,643,3696],[[6],[28],106,643,3696],[[12,13],[14,29],41,347,4312]]
out=[]
for h,ad,d,j,b in named:
    V=[v for v in range(1,14) if v not in h]+ad
    U,A=upper(V,d,j,b); assert U<0
    out.append((U,A))
assert out==[(-237712660576857,490),(-1318831853093425,354),(-1428059421357018,199),(-959294839965335,862),(-603075537782392,376),(-385676844431506,194),(-13020290180794,190),(-3592799460506235,111),(-860445932965368,318),(-336091421263,122)]
```

Explicit enclosures:
* Drop 12, add 36: d=159, x=2089/5040, upper -237712660576857/10^18, 490 atoms.
* Drop 10, add 20: d=115, x=1161/3920, upper -1318831853093425/10^18, 354 atoms.
* Drop 13, add 26: d=65, x=53/728, upper -1428059421357018/10^18, 199 atoms.
* Drop 10,12, add 20,24: d=280, x=1161/3920, upper -959294839965335/10^18, 862 atoms.
* Drop 10,12, add 20,36: d=124, x=1161/3920, upper -603075537782392/10^18, 376 atoms.
* Drop 12, add 84: d=64, x=1627/3920, upper -385676844431506/10^18, 194 atoms.
* Drop 12, add 168: d=63, x=9767/23520, upper -13020290180794/10^18, 190 atoms.
* Drop 6, add 14: d=38, x=643/3696, upper -3592799460506235/10^18, 111 atoms.
* Drop 6, add 28: d=106, x=643/3696, upper -860445932965368/10^18, 318 atoms.
* Drop 12,13, add 14,29: d=41, x=347/4312, upper -336091421263/10^18, 122 atoms.

Thus the worst full-bank floating margin from S162, drop12,13 add14,29, Q_41(347/4312), is provably negative with upper -336091421263/10^18; the 280-degree P10+GW 862-atom packet is also certified.

## Historical mechanisms

* [S45 divisor-cover height budget](https://github.com/eliottcassidy2000/each-problem/commit/b9b338b4a6981c451e6ce4097156af868cb1d63d): a finite generator bank replaces inspecting every height; here the cutoff is the literal first impossible divisor atom.
* [S46 Cramer chamber radius](https://github.com/eliottcassidy2000/each-problem/commit/0241deb736d83e0539a632b11f7512392b7a6f18): effective local precision replaces qualitative eventual existence.
* [S51 analytic all-order one replacement](https://github.com/eliottcassidy2000/each-problem/commit/bbe5f6863f2ad6152b11663f0ffd9a7ee648cd3d): the same scoped strictness theorem has an independent finite Fourier proof without the original geometry.
* Fermat's [S6026 physical boundary-born unit](https://github.com/eliottcassidy2000/each-problem/commit/59f8af1ce5160739f74e30aeac7c6b7070636c34) gives the complementary mechanism: a signed boundary correction can survive identical projected menus. Our atom bank declares exactly which outsider contributions truly vanish and encloses the ones that remain.

The general F6/F7 coverage, correlated multiple-outside families and unrestricted LRC are open. This is a reusable exact interval kernel and a finite all-height scoped Fourier bank.
