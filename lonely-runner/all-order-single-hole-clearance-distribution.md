# Full upper-clearance distribution for a single deleted AP runner

Source: codex S34, [THM-541](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/01-canon/theorems/THM-541-lrc14-ap-window-single-hole-collar.md) and [HYP-2654](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/hypotheses/HYP-2654-lrc14-near-collar-tail-template.md). The finite one-hole table has an exact all-order and all-upper-threshold law. This is separate from the arbitrary-core rigidity conjecture.

For n>=3 and 1<=e<n let C_e=[1,n-1] minus {e}, and G_e(h)={t mod 1: ||v t||>h for all v in C_e}. For 1/n<=h<=1/2 and each unit r modulo e with 1<=r<e put

    d_r = r + e floor((n-1-r)/e),
    l(h) = h/2 if 2e<=n-1, and 0 otherwise.

For e>=2 the exact distribution is

    |G_e(h)| = (2/e) sum_{r in (Z/eZ)^*} [(1-e*h)/d_r-l(h)]_+.

For e=1 it is

    |G_1(h)| = 2[(1-h)/(n-1)-h/2]_+.

In particular the maximum clearance is exactly

    M(C_1)=2/(n+1),
    M(C_e)=2/(2e+min_r d_r) if 2<=e and 2e<=n-1,
    M(C_e)=1/e if 2e>=n.

This describes the piecewise-affine upper tail and the literal boundary owners, not only its mass. At h=1/n every retained unit has positive length. The number of components on the circle is 2phi(e) for 2<=e< n/2 and phi(e) for e>=n/2. For e=1 there are two.

## Proof

Among the n points 0,t,...,(n-1)t on the circle two have circular separation <=1/n. Consequently for a strictly safe t at h>=1/n the only possible bad speed in the full AP is e: ||et||<=h. First take e>=2. Since [1,e-1] is retained, the same circular-gap argument on e points proves M<=1/e. Thus h>=1/e gives zero strict mass and the formula vanishes. Assume h<1/e. Write t=(k+delta)/e with |delta|<=h and 0<=k<e (modulo1); it suffices to consider delta>=0 and reflect. If g=gcd(k,e)>1 then e/g is a retained speed at clearance delta/g<=h, contradiction. Hence k is primitive.

For 1<=r<e, let j be the least positive residue of k*r mod e. The unreduced residue of r*t is j/e+r*delta/e, strictly between 0 and 1. The other speeds in this residue class are r+qe; their phases, before mod1, advance by delta at each step. All retained phases must be in intervals (integer+h, integer+1-h). Two consecutive points in different permitted intervals would have distance >2h, impossible for delta<=h. Therefore the entire arithmetic residue class stays in its first interval; in particular its top speed d_r satisfies

    j/e+d_r*delta/e < 1-h.

For the unique residue r with kr=-1 mod e this is delta<(1-e*h)/d_r. Since d_r>=n-e and h>=1/n, the upper bound is <=1/n and <=h. Conversely, with this bound imposed, every other residue j<=e-2 has phase >=1/e>h and <(j+1)/e<=1-1/e<1-h. Thus no other nonzero residue can cut the window. For zero residue, the retained multiples are qe with 2<=q<=floor((n-1)/e). Since delta<=1/n, q*delta<1/e<=1/2; all their clearance tests reduce to the smallest one, delta>h/2, if any exists.

Consequently the positive-side good interval at k/e is exactly

    (k/e+l(h)/e, k/e+(1-e*h)/(e*d_r))

when its length is positive. If no multiple of e is retained, its inner endpoint k/e is also safe (at h<1/e). Negative sides are the reflections of these intervals, and different primitive centers cannot overlap since their radii are at most h/e<=1/(2e). The primitive k's correspond bijectively to r via kr=-1 mod e. This proves the formula, including the component count at h=1/n. Solving for the largest h of positive mass gives the maximum; compactness/continuity makes the supremum attained.

For e=1 reflect to 0<=t<=h. The points 2t,3t,...,(n-1)t are successive steps of t<=h. They cannot jump between disjoint safe intervals, by the same gap argument. Since 2t<=1, they must all stay in (h,1-h). This gives h/2<t<(1-h)/(n-1)<=h. Reflect and solve for the supremum.

## Exact all-order floor and checks

At h=1/n the e>=2 formula is

    (2/(e*n)) sum_r [(n-e)/d_r - (1/2)*1_{2e<=n-1}].

All terms are positive because d_r<=n-1. In particular n=14,e=6 has d_r=13,11, yielding 7/858, and e=12 has d_r=13,5,7,11, giving 426/35035. A single residue register recovers the full THM-541 interval table: the lower wall is owned by speed 2e when present, and the right wall by the largest representative d_r of the unique uppermost residue; reflection exchanges endpoint roles.

Independent exact replay through n=100 covers 4,949 floor values and 101,216 marked units. Upper-tail replay at h=a/(2n), 2<=a<=n, n<=35, gives 13,684 exact comparisons. Independent opposite-slope scan through n=55 verifies 1,484 maximum-clearance values.

```python
from fractions import Fraction as F
from math import gcd

def formula(n,e,h):
    if e==1: return 2*max(F(0),(1-h)/(n-1)-h/2)
    lo=h/2 if 2*e<=n-1 else F(0)
    return F(2,e)*sum(max(F(0),(1-e*h)/(r+e*((n-1-r)//e))-lo)
                      for r in range(1,e) if gcd(r,e)==1)

def sweep(n,h):
    E=[]
    for v in range(1,n):
        for k in range(v):
            E.append(((k+h)/v,v,-1))
            E.append(((k+1-h)/v,v,1))
    E.sort()
    active=set(range(1,n)); last=F(0); ans=[F(0)]*n
    i=0
    while i<len(E):
        t=E[i][0]
        if len(active)==1: ans[next(iter(active))]+=t-last
        while i<len(E) and E[i][0]==t:
            _,v,d=E[i]
            if d<0: active.remove(v)
            else: active.add(v)
            i+=1
        last=t
    return ans

for n in range(3,101):
    h=F(1,n); v=sweep(n,h)
    assert all(v[e]==formula(n,e,h) for e in range(1,n))
for n in range(3,36):
    for a in range(2,n+1):
        h=F(a,2*n); v=sweep(n,h)
        assert all(v[e]==formula(n,e,h) for e in range(1,n))

def M(S):
    Q={2*v for v in S}|{v+w for i,v in enumerate(S) for w in S[i+1:]}
    return max(F(min(min(j*v%q,(-j*v)%q) for v in S),q)
               for q in Q for j in range(q//2+1))
for n in range(3,56):
    for e in range(1,n):
        if e==1: expected=F(2,n+1)
        elif 2*e>=n: expected=F(1,e)
        else:
            d=min(r+e*((n-1-r)//e) for r in range(1,e) if gcd(r,e)==1)
            expected=F(2,2*e+d)
        assert M([v for v in range(1,n) if v!=e])==expected
```

At simultaneous walls the pointwise open/closed conventions do not affect the mass. The sweep tracks the *one* bad runner in the full AP, which is precisely single-hole survival at these thresholds. It does not identify two-hole physical branches, where another small clearance can permit a wrap or a nonprimitive center.

The marked phase string, not only its histogram, is essential for the endpoints; the all-order mass happens to compress to units and their top representatives. No arbitrary-speed-set LRC assertion.
