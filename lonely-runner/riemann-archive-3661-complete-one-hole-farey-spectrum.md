# S247: complete one-hole Farey-window spectrum, with an all-height single-tail evaluator

Chronological index3661; [Opus July 11 S247](https://github.com/eliottcassidy2000/math/commit/9da39a87b6a1a0ce1872e23862f409a7690fb01a) correctly retracts the unrestricted empty window because {1,...,11,13,36} has M=3/41. It has E3=30, just outside the E3>=31 rigidity established in our [S246 continuation](https://github.com/eliottcassidy2000/each-problem/commit/10715557d68fa711b559539af1b0dfda5493faf4). The new theorem classifies *all* one-deletion constructions at arbitrary height and scale and gives a constant-size analytic evaluator for an arbitrary tail speed. This refines the earlier [S226 near-AP two-tail work](https://github.com/eliottcassidy2000/each-problem/commit/9ab5bd9c942563d391a99a7181ae607a0c2edbf1) from a threshold at 1/14 on that subclass to an exact 2/27-window classification of all one-hole cores.

## Exact all-height one-hole law
Write C_d={1,...,13} minus d, and V=g C_d union {w}, with positive g,w, thirteen distinct speeds, gcd(g,w)=1 (each C_d has gcd1, so this is precisely primitive). Then:
- For g>=2, M(V)=M(C_d) exactly, independent of w.
- For g=1, the **only** V with M(V)<2/27 are the AP (w=d), GW (d=12,w=24), and the S247 window filler (d=12,w=36). Their values respectively 1/14,1/14,3/41. In particular no one-hole family beats 1/14 at any height, and 3/41 is the sole value strictly in the Farey window in this whole class.

This is a theorem for the specified 12-speed core, not all families.

For g>=2: upper bound M(V)<=M(C_d) by dilation. At a core maximizer y, the g times (y+j)/g are all core-optimal. The phases of w are a translated g-grid since gcd(g,w)=1. Each of the following exact core maxima is <=1/7, so the bad open arc of width 2M(C_d)<=2/7 contains at most ceil(2g/7)<g grid sites. One of the remaining times is also optimal for the outsider. This strengthens mere strict clearance.

For g=1: compute the complete closed safe set I_d at rho=2/27, by intersecting each speed's union of intervals [(k+rho)/v,(k+1-rho)/v]. Let L_d be its longest component. If w L_d>2rho, this interval cannot be contained in a single bad arc for w (all connected components of its bad set have length 2rho/w). Hence all w>floor(2rho/L_d) clear without inspecting heights or arithmetic. The finite endpoint test for each remaining w is exactly ceil(w*l-1+rho)<=floor(w*r-rho) on some [l,r] in I_d, because this asks for an integer k with the two safe intervals intersecting. The exact table:
```
d | M(C_d) | L_d       | w cutoff | values w with M(V)<2/27
1 | 2/15   | 4/117     | 4        | 1
2 | 2/17   | 5/351     | 10       | 2
3 | 2/17   | 10/891    | 13       | 3
4 | 2/19   | 2/297     | 22       | 4
5 | 2/19   | 8/1215    | 22       | 5
6 | 2/23   | 2/891     | 66       | 6
7 | 1/7    | 1/72      | 10       | 7
8 | 1/8    | 22/1701   | 11       | 8
9 | 1/9    | 2/195     | 14       | 9
10| 1/10   | 2/351     | 26       | 10
11| 1/11   | 5/648     | 19       | 11
12| 1/12   | 1/315     | 46       | 12,24,36
13| 1/13   | 1/324     | 48       | 13
```
All arithmetic rational, including exact M of exceptional rows by cusp-denominator search. No dependence on a supposed global LRC estimate.

## Constant-size exact evaluator for one arbitrary tail, any fixed core
Let f(t)=min_{v in C}||vt||. On [0,1/2], split at all p/q with q=a+b or |a-b| (nonzero), a,b in C, allowing a=b for 2a, plus endpoints. This contains all triangle-wave cusps and every meeting of affine pieces. On each open segment f is affine with nonzero slope. Orient the segment from its higher endpoint t0 of value rho downwards, direction epsilon in {+1,-1}, length ell, slope -c<0 in the directed coordinate u. Then f(t0+epsilon u)=rho-c u.

For any added positive integer w, compute signed phase s=epsilon*center(w t0) in [-1/2,1/2]. If |s|>=rho the higher endpoint already attains segment optimum. Otherwise define u*=(rho-s)/(w+c), the first intersection on the increasing side of the tail's distance in the directed coordinate. The exact segment optimum is max of the two endpoint joint values and rho-c u* if 0<=u*<=ell. Why: for u between0 and u*, s+w u stays between -rho and rho, so no wrap near the signed endpoints; before crossing zero the tail distance decreases, after zero it grows until meeting f. Any earlier intersection on the decreasing branch does not beat the starting value. Once u* is reached, decreasing f bounds the whole remaining segment. If u*>ell, the best is at an endpoint by the same V-shape argument. Thus the maximum of these segment values is M(C union {w}), with work bounded only by the fixed number of core segments and logarithmic arithmetic in w, not a scan of denominators growing with w.

Core C_d data is small and exactly rational. 1,014 literal full pair-sum denominator comparisons across the 13 cores and w through80 plus ten random w81..600 per core all agree with the constant-size evaluator. The argument works for arbitrary fixed finite integer C, including a nonprimitive core, because all lower-envelope intersections are included. This is an explicit exact refinement of the archived wall (not a proof that every extremal candidate has a one-hole core).

## Three recovered lenses and peer
- [Marked congruence noncoverage](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/gauss-marked-congruence-noncoverage.md) pairs a local constructive lift with an entire period-family veto. Here the exact interval intersection tests a contact, while longest component gives an all-large-w veto of noncoverage.
- [S128 Farey excess to divisor fiber](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s128-farey-excess-to-divisor-fiber.md) keeps the actual binding owner and denominators rather than a scalar excess. The piecewise tail formula keeps the actual active slope and signed phase.
- [41](https://github.com/eliottcassidy2000/numerology/blob/main/41/README.md) records the sharp odd five-step cube span41 and Ogg prime41; our 41 is the denominator of the S247 window filler, distinct meanings.
- [Euclid S25 variable-width chain](https://github.com/eliottcassidy2000/each-problem/commit/28aa0b850a0ed282427f2f8a9bd55151d9229ad7) bounds safe interval capacity by actual width rather than a global speed ratio. Our exact longest-component cutoff implements the same separation of boundary and raw height and then evaluates the surviving finite cases.
- [Shannon's weighted seam inverse](https://github.com/eliottcassidy2000/each-problem/commit/824061d65c981c45afdfa970da05ae82cdcb06f2) similarly keeps a compact fixed named base and computes a local edit's full response; the scalar piecewise envelope here is different from a signed chord determinant.

## Replay

```python
from fractions import Fraction as F
from itertools import combinations_with_replacement
from math import gcd
rho=F(2,27)
def good_intervals(V,c):
    I=[(F(0),F(1))]
    for v in V:
        J=[((k+c)/v,(k+1-c)/v) for k in range(v)]
        A=[];i=j=0
        while i<len(I) and j<len(J):
            l=max(I[i][0],J[j][0]);r=min(I[i][1],J[j][1])
            if l<=r:A.append((l,r))
            if I[i][1]<J[j][1]:i+=1
            else:j+=1
        I=A
    return I
def live(I,w,c):
    return any((w*l-1+c).__ceil__()<=(w*r-c).__floor__() for l,r in I)
# interval meets [ (k+c)/w,(k+1-c)/w ]
def maxM(V):
    return max(F(min(min(v*p%q,-v*p%q) for v in V),q)
       for q in {a+b for a,b in combinations_with_replacement(V,2)}
       for p in range(1,q//2+1))
for d in range(1,14):
    C=[v for v in range(1,14) if v!=d];I=good_intervals(C,rho)
    longest=max(r-l for l,r in I);B=(2*rho/longest).__floor__()
    bad=[]
    for w in range(1,B+1):
        if w in C:continue
        if not live(I,w,rho):bad.append((w,maxM(C+[w])))
    print(d,'longest',longest,'bound',B,'bad',bad)
    assert all(m<rho for w,m in bad)
def segments(C):
    Q={a+b for a,b in combinations_with_replacement(C,2)}|{b-a for a,b in combinations_with_replacement(C,2) if b>a}
    T=sorted({F(p,q) for q in Q for p in range(q//2+1)}|{F(1,2)})
    fm=lambda t:min(min((v*t)%1,(-v*t)%1) for v in C)
    Y=[fm(t) for t in T]
    ret=[]
    for l,r,a,b in zip(T,T[1:],Y,Y[1:]):
        assert a!=b
        if b>a:l,r,a,b=r,l,b,a
        ell=abs(r-l);eps=1 if r>l else -1;c=(a-b)/ell
        ret.append((l,ell,eps,c,a,b))
    return ret
def signed(t):return (t+F(1,2))%1-F(1,2)
def value(segs,w):
    M=F(0)
    for t,ell,eps,c,rho,low in segs:
        s=eps*signed(w*t)
        if abs(s)>=rho:M=max(M,rho);continue
        u=(rho-s)/(w+c)
        candidate=max(abs(s),min(low,abs(signed(w*(t+eps*ell)))))
        if u<=ell:candidate=max(candidate,rho-c*u)
        M=max(M,candidate)
    return M
from random import Random
R=Random(247)
total=0
for d in range(1,14):
    C=[v for v in range(1,14) if v!=d];seg=segments(C)
    for w in list(range(1,81))+R.sample(range(81,601),10):
        if w in C:continue
        assert value(seg,w)==maxM(C+[w]),(C,w)
        total+=1
print('segment literal controls',total)
```
