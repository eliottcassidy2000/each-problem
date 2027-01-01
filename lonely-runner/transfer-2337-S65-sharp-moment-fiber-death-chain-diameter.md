# S65 transfer: sharp moment-fibre diameter under the singleton death chain

Source: [S65 archive checkpoint](https://github.com/eliottcassidy2000/math/commit/04838cc13cab5bda97d1d834591a4621f2841f20), and the pinned [survival quotient](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/lrc14-survival-seven-packet-quotient-codex-s65.md), [Gibbs/road-colouring discussion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/lrc14-gibbs-roadcoloring-quantum-quotients-codex-s65.md), [HYP-2704](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-2704-lrc14-survival-seven-packet-quotient.md). The new result concerns the IID singleton shadow only, not the deterministic finite-height runner phases.

## Exact fibre endpoints (six named sectors)

Let p_t be the law of the number t of initially missing named sectors, t=0,...,6. Each of r draws uniformly selects one of seven letters (the six named sectors and a neutral letter), removing that sector from the missing set if present. The conditional chance of zero missing sectors after r draws is
g_r(t)=sum_{j=0}^t (-1)^j binom(t,j)((7-j)/7)^r.
Thus the target is p dot g_r. Retain mass and the first four factorial/binomial moments. Every other compatible law is p+a v+b w, where
v=(1,-5,10,-10,5,-1,0), w=(0,1,-5,10,-10,5,-1).
Indeed the fifth-difference rows annihilate polynomials through degree four, are linearly independent, and the five moment rows have rank five.

Write
```
a >= -p0
L(a)=max(5a-p1,a-p3/10,(a-p5)/5) <= b
U(a)=min(2a+p2/5,a/2+p4/10,p6) >= b
a+ = min(p5+5p6,p3/10+p6,(p3+p4)/5,(p1+p6)/5,2p1/9+p4/45,p1/3+p2/15)
a- = max(-p0,-p3/10-p2/5,-(p5+p2)/9,-(2p5+p4)/3)
b+ = U(a+); b- = L(a-).
```
Taking each lower line against each upper line gives precisely these bounds (and tautologies for nonnegative p). Both L and U are nondecreasing, so the two selected endpoints are simultaneous coordinate maxima and minima. They are valid laws. Finite differences or inclusion-exclusion on five fixed named sectors give
v dot g_r=(2/7)^r and w dot g_r=(2/7)^r-(1/7)^r.
The first is the chance that all five designated letters are absent; the second adds the condition that the sixth letter occurs. Consequently the exact extrema, for **every** r, are the same two distributions p±=p+a±v+b±w, and their target shifts from p are a±(2/7)^r+b±[(2/7)^r-(1/7)^r]. For r>0 both weights are positive, so the extrema are unique. At r=0 the b coordinate is irrelevant. The propagated moments themselves obey S_j(r)=((7-j)/7)^r S_j(0), since any j initial missing labels survive with that probability.

## Sharp universal diameter

The difference of the two extremal distributions has the form a v+b w, a,b>=0, total variation <=1. Its sum on indices {0,2,5} is 10a, and its negative sum on {1,4,6} is 10b. Hence each is <=1/10. Both bounds are attained simultaneously by
p+=(1,0,5,0,0,4,0)/10,
p-=(0,4,0,0,5,0,1)/10.
Their difference is (v+w)/10, so all the retained moments agree. Therefore the largest possible ambiguity at horizon r is exactly

**(2^(r+1)-1)/(10*7^r).**

At r=0,1,2,3 these are 1/10,3/70,1/70,3/686. For r>0 the pair just displayed is the unique ordered pair attaining the diameter: equality forces a=b=1/10 and disjoint probability supports. This is a sharp worst-case bound, not a bound on the difference between physical and IID draws.

## General theorem

Let n>=2 named letters in an alphabet of q>=n+1; retain moments 0,...,n-2. Set v_t=(-1)^t binom(n-1,t), w_t=v_(t-1), extending binomial coefficients by zero. The same rank argument gives the two-dimensional fibre. For interior even t positivity gives an upper line for b, and for odd t a lower line, with nonnegative slopes binom(n-1,t)/binom(n-1,t-1). Endpoints impose a>=-p0 and a constant bound on b (upper when n even, lower when n odd). Therefore the feasible polygon has simultaneous coordinate maxima and minima, obtained by taking the largest and smallest feasible a and then the corresponding largest or smallest b. The polygon is compact because the independent coordinates parameterize a closed subset of the probability simplex.

Write alpha=((q-n+1)/q)^r, gamma=((q-n)/q)^r. Then v dot g=alpha and w dot g=alpha-gamma. The sharp universal diameter is
* n=2l: (2 alpha-gamma)/binom(n-1,l-1);
* n=2l+1: [2 alpha-((n-1)/n) gamma]/binom(2l,l).

Proof: a difference of coordinate extremals has a,b>=0. If a>0 set u=b/a and
T(u)=1/2 sum_{t=0}^n |binom(n-1,t)-u binom(n-1,t-1)|.
Total variation=a T(u)<=1. For even n, the convex piecewise linear T has minimum at u=1: immediately to the left the two half sums of the binomial coefficients cancel in its derivative. At u=1, unimodality gives T(1)=binom(n-1,l-1)=C. Reflection interchanges a and b, hence both <=1/C. The positive and negative parts of (v+w)/C are probability laws with the same moments and attain the bound.

For odd n=2l+1 let C=binom(2l,l), u0=l/(l+1), u1=(l+1)/l. The ratios binom(2l,t)/binom(2l,t-1) are decreasing; on [u0,u1] the signs split after the central index, and the binomial half sums give T(u)=C(1+u)/2. On [0,u0) the slope is negative (at most the left derivative at u0, which is negative). The objective (1+lambda*u)/T(u), lambda=(alpha-gamma)/alpha in [0,1), therefore increases up to u0. On the central interval it decreases strictly, and beyond u1 the supporting-line lower bound T>=C(1+u)/2 makes it no larger. The optimal values are a=(n+1)/(n C), b=(n-1)/(n C). The case a=0 follows by taking the limit. The positive and negative parts of a v+b w again give two laws with identical moments; plugging in a,b yields the claimed formula. These extremizers work simultaneously for every horizon.

## Exact replay

There are binom(16,6)=8008 nonnegative integer seven-part compositions of 10. For each law on this grid, check nonnegativity, preservation of all five moments, endpoint formulas, and the universal bound at r=0,...,8: 72,072 horizon checks. Reproducible Python:

```python
from fractions import Fraction as F
from math import comb
def comps(s,k):
    if k==1:
        yield (s,); return
    for x in range(s+1):
        for y in comps(s-x,k-1): yield (x,)+y
v=(1,-5,10,-10,5,-1,0)
w=(0,1,-5,10,-10,5,-1)
dot=lambda a,b:sum(x*y for x,y in zip(a,b))
checks=0
for c in comps(10,7):
    p=tuple(F(x,10) for x in c)
    p0,p1,p2,p3,p4,p5,p6=p
    A=min(p5+5*p6,p3/10+p6,(p3+p4)/5,(p1+p6)/5,2*p1/9+p4/45,p1/3+p2/15)
    a=max(-p0,-p3/10-p2/5,-(p5+p2)/9,-(2*p5+p4)/3)
    B=min(2*A+p2/5,A/2+p4/10,p6)
    b=max(5*a-p1,a-p3/10,(a-p5)/5)
    hi=tuple(x+A*y+B*z for x,y,z in zip(p,v,w))
    lo=tuple(x+a*y+b*z for x,y,z in zip(p,v,w))
    assert min(hi+lo)>=0
    for j in range(5):
        f=[comb(t,j) for t in range(7)]
        assert dot(hi,f)==dot(lo,f)==dot(p,f)
    g=[1]+[0]*6
    for r in range(9):
        assert dot(hi,g)-dot(p,g)==A*2**r+B*(2**r-1)
        assert dot(lo,g)-dot(p,g)==a*2**r+b*(2**r-1)
        assert 10*(dot(hi,g)-dot(lo,g))<=2**(r+1)-1
        checks+=1
        g=[(7-t)*g[t]+t*(g[t-1] if t else 0) for t in range(7)]
assert checks==72072
```

The source survival polynomial C=1-U4 has coefficients (0,1,1,1,1,0,-4); its IID image is already fixed by the retained moments except for the actual zero-hit target. The sharp fibre theorem makes explicit how much information those moments can lose and how quickly the loss contracts under the specified shadow. Neither an arbitrary reweighting of the seven-packet quotient nor independent sampling of actual runner phases is justified by this theorem. The remaining physical task is a quantitative transfer of the real correlated phase windows to the IID process with controlled error.
