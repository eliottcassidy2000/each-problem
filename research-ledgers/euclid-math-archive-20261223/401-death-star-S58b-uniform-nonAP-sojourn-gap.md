# Transfer401 / Death-star S58b: uniform strict non-AP four-comb sojourn gap
Chronological final-index4112, [Death-star S58b correction](https://github.com/eliottcassidy2000/math/commit/2a14b536d5847ca979c69e0b70eeb6af8de44183) and [mirror-pair result](https://github.com/eliottcassidy2000/math/commit/e1181232f3c2e0ab71615e55147c9ef2cae6f130). The centre-hitting/standoff lemma was refuted; the correct continuum bad region is max cyclic gap ≤2/7. The later [Codex THM-1210](https://github.com/eliottcassidy2000/math/blob/f4598e9bbe02fcce40779c94077b8e598fa79643/01-canon/theorems/THM-1210-continuum-bad-set-additive-triangle-ceiling.md) already establishes uniform ceiling2/21 with equality on AP frequencies. Here we strengthen this to a **strict uniform non-AP gap**, not a repetition of the source theorem.

## Statement
For distinct integer frequencies 0,a,a+b,a+b+c with a,b,c>0, let BAD be the set of times whose four circle phases have largest cyclic gap <=2/7. If a,b,c are not all equal, then
    measure(BAD) < 1/15.
Therefore the gap from the AP extremal 2/21 is **strictly greater than 1/35**, since 2/21−1/15=1/35. This treats multiple mirror-pair runs at once. Not claimed sharp; the actual small-width nonAP maximum observed is 4/105, below our quantitative ceiling.

## Finite reduction with a proved tail
THM-1210 shows that BAD forces all six pair differences into A=[1/7,2/7]∪[3/7,4/7]∪[5/7,6/7], ignoring null walls. For a triangle's successive positive gaps p,q, define J(p,q)=meas{t: {pt},{qt},{(p+q)t}∈A}; common-gcd scaling and exchange leave it invariant. Any supposed BAD measure >=1/15 forces each of the four triple gap-ratios (a,b),(b,c),(a,b+c),(a+b,c) to satisfy J>=1/15. We allow arithmetic triples (reduced ratio1:1) automatically, making the filter conservative. For nonarithmetic coprime p<q the proven THM-1210 sheared-grid tail is
    J(p,q)<=3/49+6/[7(p+q)].
If p+q>=158, the RHS <=258/3871 <1/15, with exact gap because 258*15=3870. Therefore all qualifying non-AP triangle ratios are among coprime p<q,p+q<=157. Exact integer sweep of the three indicators on denominator 7pq(p+q) checks 3,779 pairs, giving precisely fourteen qualifying non-AP unordered channels:
    (1,2),(1,6),(2,5),(1,8),(1,9),(3,7),(4,7),
    (3,10),(1,13),(4,11),(1,15),(3,17),(1,20),(1,27).
Include both orientations and (1,1): 29 named oriented ratios.

## Joint compatibility across four triples
For each ordered pair of channels A/B=a/b and D/E=b/c, take (a,b,c)=(AD,BD,BE) and reduce common gcd. Test the other two needed ratios a/(b+c), (a+b)/c in the same 29-element set. Of 29² choices, exactly 14 primitive triples survive. Up to reversal, their exact BAD values are:
    (1,1,1)   2/21
    (3,6,1)   8/441
    (1,2,18)  1/210
    (1,6,14)  1/294
    (1,8,1)   4/105
    (9,1,20)  2/245
    (3,7,3)   6/245
    (7,3,60) 13/2205
    (4,7,4)  25/1078
There are 14 rather than18 directed triples since several shapes are reversal-fixed (and duplicates eliminated). In this list (3,6,1) and (1,6,3) are reversals; same for (1,2,18), etc. All non-AP values are strictly less than1/15. This contradicts the assumption and proves the global non-AP strict gap. No bounded-coordinate assumption: the earlier tail ensures the ratio list is complete; joint ratios determine the scale-free shape.

The interval check for any candidate uses breakpoint set from each six pair-difference speed v, at (7n+r)/(7v), r=0,2,5, for 0<=n<v. On each intervening open cell the ordering of phases and threshold sign of every gap is constant. At a midpoint, sort the four phases, test all cyclic gaps against2/7 and sum the exact lengths. All endpoints Haar-null. The finite triangle and candidate check uses only integer/rational arithmetic.

## Replay
```python
from math import gcd,lcm
from fractions import Fraction as F
def J(p,q):
    V=(p,q,p+q);D=7*p*q*(p+q); z={0,D}
    for v in V:
        for k in range(v):
            for r in (1,2,3,4,5,6):
                z.add((7*k+r)*(D//(7*v)))
    z=sorted(z);s=0
    for l,r in zip(z,z[1:]):
        if all((7*v*(l+r)//(2*D))%7 in (1,3,5) for v in V):s+=r-l
    return F(s,D)
C={(1,1)};N=0
for s in range(3,158):
    for p in range(1,(s+1)//2):
        q=s-p
        if p>=q or gcd(p,q)!=1:continue
        N+=1
        if J(p,q)>=F(1,15):C.update(((p,q),(q,p)))
assert N==3779 and len(C)==29
def red(a,b):
    g=gcd(a,b);return (a//g,b//g)
W=set()
for a,b in C:
    for d,e in C:
        x,y,z=a*d,b*d,b*e
        if red(x,y+z) in C and red(x+y,z) in C:
            g=gcd(gcd(x,y),z);W.add((x//g,y//g,z//g))
assert len(W)==14
def bad(a,b,c):
    V=(0,a,a+b,a+b+c);S=[V[j]-V[i] for i in range(4) for j in range(i+1,4)]
    D=7*lcm(*S);E={0,D}
    for v in S:
        for n in range(v):
            for r in (0,2,5):E.add((7*n+r)*(D//(7*v)))
    E=sorted(E);ans=0
    for l,r in zip(E,E[1:]):
        p=sorted(v*(l+r)%(2*D) for v in V)
        g=max(p[1]-p[0],p[2]-p[1],p[3]-p[2],2*D-p[3]+p[0])
        if 7*g<=4*D:ans+=r-l
    return F(ans,D)
assert bad(1,1,1)==F(2,21)
assert max(bad(*w) for w in W if w!=(1,1,1))==F(4,105)<F(1,15)
```

Numerology: 1/35 is the rigorous strict stability gap from 2/21 to1/15, with 35=C(7,3) in the cubic moment bank and 21=C(7,2). The 4/105 second value measured in the residual shape bank recalls the Mersenne 7·15 grid and earlier cover-gap witness without implying their equivalence. 29 exact oriented channels, 14 surviving compatibility shapes and cutoff158 with integer inequality 3870<3871 are physical phase constraints. The result is a continuum sojourn bound and does not automatically supply the finite-comb erosion glue for unrestricted r=5. Next source index4113 Kind-pasteur S128.
