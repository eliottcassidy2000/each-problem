# S63: off-class double-heal exists; exact first 3 patch layers at n=14

Source [mac-mini S63](https://github.com/eliottcassidy2000/math/commit/38391b648e7652d1e573c03ed39c471a38a39fa0) verified no off-class doubling through n=30 and no extra near-AP sets through finite speed caps. Both issues admit stronger all-height statements: the first global claim is false already at 33; the second can indeed be proved for every set with at most three replacements.

## All high-skip patches

Let n>=5, ceil(n/2)<=k<=n-1, d=n-1-k, and w>=n. Define

    A=[1,n-1] minus {k}, S=A union {w},
    J(k,d)=min_{1<=j<k, gcd(j,k)=1} [j+k*1_{j<=d}].

Since d<k, J is just the least unit in [d+1,k-1] if one exists, and k+1 otherwise. Then

    M(S)=1/k if k does not divide w;
    M(S)=max(1/n,b/(bk+J(k,d))) if w=bk, b>=2.

This extends [S62's penultimate-skip theorem](https://github.com/eliottcassidy2000/each-problem/commit/7404ce22b792479924fe866c508dd7c5f0c51786) from d=1 to all valid doubling positions, even with arbitrarily large multipliers.

**Proof.** The retained AP [1,k-1] forces M<=1/k. At t=1/k every other speed in A has a nonzero residue (because n-1<2k), and so does w in the nonmultiple case. This proves the first formula.

For a multiple w=bk and a putative h>1/n, the full AP [1,n-1] cannot be safe at h by the usual pigeonhole argument; hence the missing speed k has distance <h. Write t=a/k+δ with |δ|<h/k. The fraction a/k must be reduced: otherwise the proper denominator k/gcd(a,k) is retained and its phase distance is smaller than h. Without loss reflect t so δ<0; δ=0 would make w unsafe. Let aj≡1 mod k, 1<=j<k. Since h<=1/k, the phase of j decreases toward zero: its safety forces j|δ|<=1/k-h. If k+j<=n-1, this runner has the same residue and its phase does not cross zero, because (k+j)|δ|< h+(1/k-h)=1/k. Consequently the largest retained decreasing runner V(j)=j+k*1_{j<=d} forces V(j)|δ|<=1/k-h. Safety of bk forces bk|δ|>=h. Combining gives h<=b/(bk+V(j))<=b/(bk+J).

Conversely set H=b/(bk+J). When H>1/n, select a unit j minimizing V and a with aj≡1 mod k; take t=a/k-H/(bk). The decreasing residue-one runners are safe by construction. A runner of residue -1 moves away from zero by at most H, so remains safe: 1/k+H<=1-H for k>=3. All other residues have initial distance>=2/k and motion at most H, since every retained speed is <2k<=bk. Thus they too are safe, the patch has distance H, and equality follows. If H<=1/n, then b(n-k)<=J<=k+1<n. In particular n cannot divide bk (otherwise n divides b(n-k)); at t=1/n all runners have nonzero residue and the floor is attained. This proves the formula.

## Refutation of the off-class conjecture

Tightness for b>=2 is exactly b(d+1)<=J(k,d). For any fixed d>=0 and b>=2, choose k large enough divisible by every prime less than b(d+1), when d>=1. Then every integer from d+1 to b(d+1)-1 is nonunit, so J>=b(d+1). (The d=0 case is exceptional because the unit 1 is always permitted, and has no tight b>=2.) There are thus infinitely many high-skip tight patches outside the penultimate-skip class.

In particular k=30,d=2,b=2 gives n=33, J=7, so [1,32] minus 30 plus 60 has M=1/33. All k=30l,d=2 give n=30l+3, always 3 mod6. More generally choosing d>=1 in each residue class mod6 and a sufficiently divisible k gives an infinite doubled-patch family in EVERY n mod6 class. The exact formula, or 4,872 independent full peak optimizations (n=5..100, every valid k, b=2..8 through n40 and b=2 thereafter), finds no off-penultimate double before n=33; subsequent first examples n63,74 (skip70),93. The source's observation through n30 was correct, but the extrapolation fails.

## Rigorous unbounded one-, two-, three-patch census at n=14

Here the goal is exact for integer speeds, not the unjustified claim that *every* tight set is a near-AP. Let A be [1,13] with r deleted elements, and r distinct replacements all >=14. At h=1/14 intersect the strict safe sets of retained physical speeds on [0,1/2]; let L be the largest surviving open interval length. For one remaining outlier v, this interval can be covered by its closed danger intervals only if v<=2h/L. For two remaining s<t, one component of their union contains at most one slow interval, since a fast one cannot bridge a slow gap. It has length at most 2h/s+4h/t<=6h/s, so s<=6h/L.

For three remaining s<t<u use [Parmenides's center-spacing bound](https://github.com/eliottcassidy2000/each-problem/commit/2119b99411c064678a0c830678c97acb1a73cb34): a component of diameter D has at most vD+1-2h intervals from speed v, since their centers clear the endpoints by h/v. All components are finite: the integer-periodic union has total measure at most 6h<1 in a period. Summing lengths gives

    D <= [2h(1-2h)/(1-6h)]*(1/s+1/t+1/u) <= (9/14)/s.

Thus s<=9/(14L). Recompute L after each replacement. If L is zero at an intermediate step, we must not apply any cap and the search has an unresolved branch; none occurs in the checked two- or three-replacement cases. Exact sorted interval intersections give:

* one replacement: largest cap 52; 97 candidates, only drop12/add24 has no strict safe interval (already proved tight in S62).
* two replacements: first cap at most 68, next at most 62; 1,278 first-stage choices, 714 final candidates, zero with M<=1/14.
* three replacements: successive caps at most 88,134,76; 5,096 first-stage, 35,733 second-stage, 3,036 final candidates, zero with M<=1/14.

In particular the source's finite caps are replaced by a mathematically certified finite search. The AP/GW classification now holds for every set obtained by at most **three** arbitrary replacements, no bound on the replacement speeds. The unrestricted census (four or more missing AP speeds or different skeleton) remains open.

### Exact reproducible replay (Python standard library)

```python
from fractions import Fraction as F
from itertools import combinations
from math import floor
n=14
h=F(1,n)
AP=set(range(1,n))
def clip(I,v):
    J=[(F(j, v)+h/v,min(F(1,2),F(j+1,v)-h/v))
       for j in range(v//2+1) if F(j,v)+h/v<F(1,2)]
    out=[]; i=j=0
    while i<len(I) and j<len(J):
        a,b=I[i]; c,d=J[j]
        if max(a,c)<min(b,d): out.append((max(a,c),min(b,d)))
        if b<=d: i+=1
        else: j+=1
    return out
def search(r):
    cnt=[0]*r; caps=[0]*r; hits=[]
    def extend(I,drop,add):
        depth=len(add); rem=r-depth
        if not I:
            hits.append((drop,add)); return
        if rem==0:return
        L=max(b-a for a,b in I)
        C={1:2*h,2:6*h,3:9*h}[rem]
        cap=floor(C/L)
        caps[depth]=max(caps[depth],cap)
        for v in range(add[-1]+1 if add else n,cap+1):
            cnt[depth]+=1
            extend(clip(I,v),drop,add+(v,))
    for drop in combinations(sorted(AP),r):
        I=[(F(0),F(1,2))]
        for v in sorted(AP-set(drop)): I=clip(I,v)
        extend(I,drop,())
    return caps,cnt,hits
for r in (1,2,3):print(r,search(r))
```

The direct replay used the same arithmetic in integer numerator/denominator pairs, exact products under 2^53; the Python variant uses rational numbers. Strict intervals are important: empty means M<=h, not automatically equality.

Three archive lenses: [S63 bounded classification](https://github.com/eliottcassidy2000/math/commit/38391b648e7652d1e573c03ed39c471a38a39fa0), [S55 primorial ties](https://github.com/eliottcassidy2000/math/commit/1f2165fa155628abb202a054c11ec5614d3bba18), [S58 primitive witness hierarchy](https://github.com/eliottcassidy2000/math/commit/68e357d00d13527d5039bf56dfd2d3e954c9467e). Parmenides's interval-component bound turns a nominal finite bank into one with a genuine all-height completeness certificate for these patch strata.
