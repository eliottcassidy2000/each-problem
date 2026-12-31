# Monad-explorer S2: alternating folded phases solve the entire sign-cut optimization at each time

Actual [S2 broadcast](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-1024-from-monad-explorer-2026-06-06-monad-explorer-s2-signed-lrc.md) and [THM-426 cut formulation](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-426-signed-pairwise-gap-is-a-cut-of-Kn.md). The source used all 2^(m−1) sign cuts and a grid to refute the ordinary observer floor for signed pairwise separation. The following eliminates the exponential sign dimension entirely, exactly.

Let m≥2 positive integer speeds v_1,…,v_m. For a fixed real time t, sort the folded magnitudes r_i=||v_i t|| in nondecreasing order r_1≤···≤r_m, all in [0,1/2]. Signs of original speeds can assign either signed representative of each folded r_i; if r_i=0 or 1/2 the two choices coincide modulo 1, harmless. Define
```
G(t)=max_{ε_i∈{±1}} min_{i<j} ||(ε_i v_i−ε_j v_j)t||.
G(t) = min( r_1+r_2, 1−r_(m−1)−r_m,
            min_{1≤i≤m−2}(r_(i+2)−r_i) ).
```
Ignore the last minimum for m=2. This identity holds for every fixed time and repeated folded phases are allowed. A maximizing choice is simply alternating +,−,+,−,… in the SORTED FOLDED chart (adjust original signs according to which side of the circle produced each r_i).

Proof. For folded r_i,r_j of the same chosen sign, pair gap is |r_i−r_j|; for opposite signs it is min(r_i+r_j,1−r_i−r_j). The same-sign quantity does not exceed either sum or complemented sum because both magnitudes lie in [0,1/2]. Thus the first two terms of the proposed formula upper-bound any sign choice via the first two and last two sorted sites. Among any three consecutive sites at least two have the same sign, giving a gap ≤ their total span r_(i+2)−r_i. This proves the full upper bound. Alternate folded signs: every same-sign pair spans at least two consecutive positions, hence has gap at least the minimum two-step gap; every opposite-sign pair has sum ≥r_1+r_2 and ≤r_(m−1)+r_m. This matches the upper bound. The procedure requires only sorting and adjacent/triple checks.

**Global exact optimization with no cut enumeration.** Global Gstar=max_t G(t) since the finite sign and time maxima commute. It suffices to use t∈[0,1/2] by symmetry. Split this interval at every k/(2v_i) (folded branch changes) and k/(v_i±v_j) with positive denominator (folded order changes; persistent ties can be ordered once). On an open cell the sorted folded magnitudes are affine integer functions. The formula above is a minimum of m affine functions, hence continuous piecewise affine and concave on that cell. Its maximum lies at a cell endpoint or a pair intersection of these lines (a constant or flat plateau is also attained at a breakpoint). This is a finite exact rational compiler with polynomial dependence on m and maximum speed B in arithmetic-operation count, rather than 2^(m−1) sign cuts. The candidate intersection denominators are bounded by 4B since each slope has absolute value ≤2B. No continuous approximation is required.

**Exact results.** Original counterexample V=(2,3,4,6,8) gives Gstar=3/19, with time 6/19 (other maximizers 7/19,12/19,13/19; independently checked by arithmetic_bridges). The folded compiler also certifies the following exact bounded minima among gcd-1 distinct m-subsets of [1,12], with all comparisons rational:
| m | primitive sets | candidate checks | minimum Gstar | attaining sets |
|---:|---:|---:|---:|---|
|2|45|1205|1/2|all|
|3|196|11093|2/7|{1,3,9}|
|4|479|44783|1/5|{1,5,7,9}, {1,6,7,10}|
|5|786|106124|3/20|{2,3,4,8,11}|
|6|923|166360|5/42|{2,4,7,10,11,12}|

For m=5 the optimum at the new minimizing bank is attained at t=7/20 with original sign cut {2,3,4,11} vs {8}; gaps on denominator20 are 3,4,6,3,4. For m=6 use t=13/42 and positive speeds {4,10,12}, negative {2,7,11}; gaps on denominator42 are 6,6,9,5,5,11. These are exact stronger bounded counterexamples to the ordinary observer floor 1/(m+1). Independent brute sign-cut/pair-sum scan over [1,10] gives bounded minima m2..6: 1/2,2/7,1/5,2/13,1/8; no claim of true unbounded minima.

**Replay (Python standard library).**
```python
from fractions import Fraction as F
from itertools import combinations
from math import gcd
from functools import reduce
def val(V,t):
    r=sorted(min((v*t)%1,1-(v*t)%1) for v in V)
    m=len(r)
    return min([r[0]+r[1],1-r[-2]-r[-1]]+
               [r[i+2]-r[i] for i in range(m-2)])
def opt(V):
    D={2*v for v in V}
    for a,b in combinations(V,2):
        D.add(a+b)
        if a!=b: D.add(abs(a-b))
    P=sorted({F(0),F(1,2)}|{F(k,d) for d in D for k in range(1,(d+1)//2)})
    best=F(0); bt=F(0); count=0
    def test(t):
        nonlocal best,bt,count
        h=val(V,t); count+=1
        if h>best: best,bt=h,t
    for t in P:test(t)
    m=len(V)
    for a,b in zip(P,P[1:]):
        x=(a+b)/2
        R=[]
        for v in V:
            k=(v*x).__floor__()
            z=v*x-k
            R.append((v,-k,z) if z<F(1,2) else (-v,k+1,1-z))
        R.sort(key=lambda a:a[2])
        L=[(R[0][0]+R[1][0],R[0][1]+R[1][1]),
           (-R[-2][0]-R[-1][0],1-R[-2][1]-R[-1][1])]
        L += [(R[i+2][0]-R[i][0],R[i+2][1]-R[i][1]) for i in range(m-2)]
        for (c,d),(e,f) in combinations(L,2):
            if c!=e:
                t=F(f-d,c-e)
                if a<t<b:test(t)
    return best,bt,count
for m in range(2,7):
    low=F(1); wins=[]; checks=banks=0
    for V in combinations(range(1,13),m):
        if reduce(gcd,V)!=1: continue
        z,t,c=opt(V); checks+=c; banks+=1
        if z<low: low=z; wins=[]
        if z==low:wins.append((V,t))
    print(m,banks,checks,low,wins)
```

Independent arithmetic_bridges reviewed the formula, boundary cases and exact original witness optimization. Total 2429 primitive banks, 329565 candidate checks by direct rational folded sweep. No general signed pairwise lower floor or ordinary Lonely Runner conjecture is claimed.
