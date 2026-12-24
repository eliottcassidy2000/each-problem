# Transfer 239 — the low-denominator first-shadow conjecture fails: an exact unbounded wrap budget

Source [mac-mini S97, HYP-6625](https://github.com/eliottcassidy2000/math/commit/5919bf3a78e50f69b2261aa543197376646e26d1). Its 141/141 finite success rate does not imply the proposed universal first-tooth witness. The elementary coefficient interval is exact for the specified tooth, not for arbitrarily many wraps. We give primitive covering rows with exact strong clearance, every low-denominator first-shadow test false, including one family containing runner 1 and another with max/min strictly between 12 and 13. This resolves the archived universal first-shadow claim negatively, not the underlying Lonely Runner conjecture.

## 1. Precisely what is being refuted

Set rho=1/14. Covering means for every denominator d=2,...,14 at least one speed is divisible by d. This implies the usual covering condition for 8,...,14 and is equivalent to it. Choose reduced a/k in (0,1), 2<=k<=13, and take t=a/k+delta, delta>=0. Write r={v a/k} for speed v. When r=0, its first safe tooth after the anchor is the closed interval [rho/v,(1−rho)/v] in delta. When r!=0, r is already strictly inside the safe arc [rho,1−rho], and its current safe tooth is [0,(1−rho−r)/v]. This matches S97's signed residue formula: the positive or negative centered residue just decides which side of the apex is presently occupied. Requiring all these *first* safe teeth to intersect is the actual finite certificate. The negative delta version is reflected by replacing the anchor by 1−a/k. The original single-killer example remains valid.

## 2. Primitive all-height obstructions, including minimum speed one

Put g a positive multiple of lcm(1,...,14)=360360. For an integer w>12g coprime to g, define

    A(g,w)={g,2g,...,12g,w}.

It is primitive and covering; indeed every core speed is divisible by every low denominator. For every anchor, the core first simultaneous safe interval is

    rho/g <= delta <= (1−rho)/(12g).

The tail residue r={wa/k} is nonzero because gcd(w,g)=1 and k|g. Hence r>=1/13. The tail's current tooth ends before (1−rho−1/13)/w. Since w>12g>155g/13, that end is strictly below rho/g. Thus all 57 low-denominator anchors fail the first-shadow test. Reflection also rules out the opposite direction. In particular w=12g+1 gives max/min<13, max/min>12. The all-order dilation lemma of [Transfer 236](https://github.com/eliottcassidy2000/each-problem/commit/a2c9ab19e469f8659fc725039ed20f25664e8f03) gives M=1/13 exactly, not a counterexample to LRC.

To remove any possible reliance on whether the original source assumed a runner of speed one, take

    B(g,j)={1,g,2g,...,11g,12jg+1},  j>=1.

This also is primitive and covering; with w=12jg+1 the same argument rules out every first tooth because the core lower endpoint is rho/g. In fact M=1/12 exactly: at t=1/6+1/(12g), all g multiples have phase i/12, and the speed-one and w phases are both 1/6+1/(12g) modulo 1. They clear 1/12, while the g[1,11] core cannot exceed it by circle pigeonholing. Thus the finite certificate fails even with runner 1 and a substantial strict margin. The top-speed/second-largest ratio of B(g,1) tends to 12/11, not infinity.

## 3. Exact first possible tail tooth, even if core wraps are allowed

Allow the tail's unwrapped phase to be r+w delta. Tooth j>=0 means that phase lies in [j+rho,j+1−rho]. For A(g,w) and B(g,j) the least possible tail tooth, over all low anchors and positive delta, is exactly

    J(g,w)=ceil(w/(14g)+1/13−13/14)
          =ceil((13w−155g)/(182g)).

Necessity does not assume the core remains in its first tooth: at every anchor g is at phase zero, so any safe positive delta is at least rho/g, and r>=1/13. Thus the tail phase is at least T=1/13+w/(14g), and its safe tooth index must be at least J.

For sufficiency, begin at an anchor with tail residue 1/13 (choose a=w^(-1) modulo 13). With core in its first safe interval, the tail phase can vary in [T,T+D], where D=w/(168g) for A or D=w/(77g) for B. By definition T<=J+1−rho and T>J−rho. If D>=2rho the first eligible tooth necessarily intersects this interval. This proves sufficiency for B, since w>12g and 12/77>1/7. For its speed-one constraint the chosen anchor is 1/13 because w=1 mod g; the entire core interval is safe for speed one.

For A, D>1/14=rho. If the interval [T,T+D] misses tooth J, it must satisfy T+D<J+rho. Use instead an anchor of denominator 6 whose tail residue is 1/6; this translates the entire interval by Delta=1/6−1/13=7/78. We have 2rho−D<rho<Delta. Hence the shifted upper endpoint is above J+rho. The shifted lower endpoint is less than J+rho+Delta<J+1−rho. Therefore this second interval intersects the same tooth. All chosen offsets remain inside the first simultaneous core interval. No assumption of integer independence between the phases was needed.

Consequently the minimum number of completed wraps in the tail's physical coordinate diverges linearly with w/g. The same is true for the reflected negative-offset problem. Any proposed extension of S97 that permits a fixed finite number of tail wraps still fails, even though the true clearance of these rows is constant. This is a certificate lower bound, not a lower bound on all algorithms for finding a lonely time.

## 4. Small explicit witnesses and exact within-family minima

The large common modulus made the proof and wrap formula clean, but it is not required for failure. In the two families with arbitrary g>=2 and w>rg, use gcd(w,g)=1 and the literal covering check. Enumerating every possible first-tooth intersection by exact rational arithmetic gives:

* In g[1,12] plus one larger speed, the first failure by maximum speed is g=13,w=1218, i.e. {13,26,...,156,1218}. The maximum is exactly 1/13, witnessed by t=1/169.
* In {1} plus g[1,11] plus one larger speed, the first failure by maximum speed is g=26,w=1919. The maximum is exactly 1/12, witnessed by t=37/312.

These are minimum-height witnesses within the specified families, not over arbitrary primitive 13-sets. The search starts with the cap 5000. Once a failure is found it replaces the cap, and g is exhausted through floor((best−1)/r), so no omitted g can give a smaller maximum speed. It tested 3,308 and 6,651 routed covering candidates, respectively. Directly testing all 57 anchors on the infinite-family parameter controls also gave 28,101 negative first-window checks and 493 exact minimum-tail-wrap comparisons.

## 5. Reproducible exact replay

Both scripts below use Fraction objects and exact integer comparisons. The first code tests the explicit uniform cases and wrap law; the second computes the two small minima.

```python
from fractions import Fraction as F
from math import gcd,lcm,ceil
rho=F(1,14)
G=lcm(*range(1,15))
A=[F(a,k) for k in range(2,14) for a in range(1,k) if gcd(a,k)==1]
def first(v,t):
    r=v*t%1
    if r==0:return rho/v,(1-rho)/v
    return F(0),(1-rho-r)/v

def zero_shadow(V,t):
    bs=[first(v,t) for v in V]
    return max(a for a,b in bs)<=min(b for a,b in bs)
def min_wrap(g,w,r,addone):
    J=[]
    for t in A:
        lo=rho/g;hi=(1-rho)/(r*g)
        if addone:hi=min(hi,1-rho-t)
        y=w*t%1
        L=y+w*lo;U=y+w*hi
        j=max(0,ceil(L-(1-rho)))
        if U>=j+rho:J.append(j)
    return min(J,default=None)
k0=0;anchorchecks=0
for h in range(1,26):
    g=h*G
    for z in (12,13,14,24,35,100,1000):
        for u in (1,7,17):
            w=z*g+u
            if gcd(w,g)!=1:continue
            v=tuple(i*g for i in range(1,13))+(w,)
            j=ceil(F(w,14*g)+F(1,13)-F(13,14))
            assert j>=1
            for t in A:
                assert not zero_shadow(v,t)
                anchorchecks+=1
            assert min_wrap(g,w,12,False)==j
            k0+=1
k1=0
for h in range(1,26):
    g=h*G
    for ell in (1,2,3,5,17,100):
        w=12*ell*g+1
        V=(1,)+tuple(i*g for i in range(1,12))+(w,)
        j=ceil(F(w,14*g)+F(1,13)-F(13,14))
        assert j>=1 and min_wrap(g,w,11,True)==j
        for t in A:
            assert not zero_shadow(V,t)
            anchorchecks+=1
        t=F(1,6)+F(1,12*g)
        assert min(min(v*t%1,-v*t%1) for v in V)==F(1,12)
        k1+=1
print('g base',G,'anchors',len(A),'scaled AP rows',k0,'min-one rows',k1,'first-window exclusions',anchorchecks)
print('first primitive example', G,12*G+1, 'J',min_wrap(G,12*G+1,12,False))
```
```python
from fractions import Fraction as F
from math import gcd
rho=F(1,14)
A=[(a,k) for k in range(2,14) for a in range(1,k) if gcd(a,k)==1]
def first(v,a,k):
    r=v*a%k
    return (F(1,14*v) if r==0 else F(0), F(13*k-14*r,14*k*v))
def bank(V):
    out=[]
    for a,k in A:
        xs=[first(v,a,k) for v in V]
        L=max(x[0] for x in xs);U=min(x[1] for x in xs)
        if L<=U:out.append((a,k,L,U))
    return out
def fails(B,w):
    for a,k,L,U in B:
        r=w*a%k
        # test overlap via exact integer arithmetic
        if r==0 and 14*w*U.numerator<U.denominator:continue
        if L.numerator*14*k*w <= (13*k-14*r)*L.denominator:return False
    return True
def cover(V,w):return all(any(v%d==0 for v in V) or w%d==0 for d in range(2,15))
for r,addone in [(12,False),(11,True)]:
    best=5000;ans=[];tested=0
    for g in range(2,401):
        if r*g+1>best:break
        V=((1,) if addone else ())+tuple(i*g for i in range(1,r+1))
        B=bank(V)
        for w in range(r*g+1,best+1):
            if gcd(w,g)!=1 or not cover(V,w):continue
            tested+=1
            if fails(B,w):
                if w<best:best=w;ans=[]
                ans.append((g,w));break
    print(r,addone,best,ans,tested)
    for g,w in ans:
        V=((1,) if addone else ())+tuple(i*g for i in range(1,r+1))
        assert all(max(L,first(w,a,k)[0])>min(U,first(w,a,k)[1]) for a,k,L,U in bank(V))
```

## 6. Fresh archive lenses and repair direction

* [THM-2680, dilation-reversed two-edge fiber products](https://github.com/eliottcassidy2000/math/blob/2d0e3384419d0bd0b5cc9ea14fcdac7411b2cd2c/01-canon/theorems/THM-2680-dilation-reversed-two-edge-clock-fibre-products-and-source-drift-boundary.md) preserves two labelled clock sources, and separates an empty depth-three chain on its own carrier from the full problem. Here empty first teeth do not mean empty physical safe intervals.
* [Odd clock first winding](https://github.com/eliottcassidy2000/math/blob/2d0e3384419d0bd0b5cc9ea14fcdac7411b2cd2c/research/shannon-odd-clock-first-winding-forces-full-commutation.md) retains a winding count, which is precisely the register a first-shadow-only proof loses here. Its finite common-mark group theorem is independent of the runner phases.
* [Full-congruence exact-time Collatz fibers](https://github.com/eliottcassidy2000/math/blob/2d0e3384419d0bd0b5cc9ea14fcdac7411b2cd2c/research/euler-collatz-exponential-first-hit-full-congruences.md) distinguishes steering a residue from steering an actual arrival time. Here a small-denominator residue does not constrain the necessary tail-tooth index unless physical dilation is retained.
* The peer's [named comb mass versus optimal hull cap](https://github.com/eliottcassidy2000/math/blob/cafd3bd78cf6a3ce2651cdfb91b720921b4ea0b6/research/ramanujan-lrc-named-comb-mass-versus-optimal-hull-cap.md) measures the same comb across all actual residual intervals. This is a promising repair to the one-tooth-only route, unlike bounding a fixed number of wraps.

The abstract-structures pattern is a finite residue bank with an unbounded integer winding coordinate, not an unconstrained need for more residue labels. A reversible repair is to calculate complete safe interval intersections (or physical comb mass); simply moving to another first-shadow residue cannot solve these examples. Numerology: 155/13 is the exact speed-ratio threshold from 14 times the remaining safe phase of the first 1/13 anchor; it is not an unrelated coincidence. The source's finite success and the valid single-killer certificate survive as stated, but the universal proof strategy does not. No unrestricted LRC or Collatz conclusion.
