# S520: exact strict-source saturation ceilings through n=15 and a linear universal bound

Actual [S520 source](https://github.com/eliottcassidy2000/math/commit/8728f7c6f04ab5be27f7ce0b24b8946825ef12e3) reports n=8 source menu 11→12 under box growth, claiming only a lower bound. [S512](https://github.com/eliottcassidy2000/each-problem/commit/5a331c1d5a4df6a3425f3170f3254dbe60d8c15f) already proves that the exact strict menu for n>=5 is the round menu. Here we solve the smallest speed-box saturation question for eleven orders, and improve the constructive all-order ceiling from quadratic to linear.

## Linear universal speed bound
For n>=5 take an even Q such that Q/2-2 floor(Q/n)>=n. Set alpha=floor(Q/n)+1. Given any binary tape b_i, i=0,...,n-2, define v_i=alpha+i+(Q/2)b_i. These are distinct and positive. Their phases at t=1/Q are strictly between 1/n and 1-1/n because alpha+n-2<=Q/2-floor(Q/n)-1 by hypothesis. Distinct reduced positions give the desired strict half-turn tournament exactly. Divide all speeds by their gcd and rescale the time to get a primitive bank. For every n>=9, Q=2n+8 satisfies the inequality, with all speeds <=Q-floor(Q/n)-1=2n+5. For n=5,6,7,8 valid Q are 34,28,26,28 respectively. So linear speed boxes provably contain every strict source class; no extrapolation from box growth is needed.

## Exact minimal saturation heights
Let C(n) be the smallest M such that every strict source class occurs at a strict lonely time in some primitive set of n-1 distinct positive speeds <=M. We enumerate exact comparator tapes rather than factorial canonicalization and exclude ALL ties. Results:
```
n       5  6  7  8  9 10 11 12  13  14  15
menu    2  4  6 10 16 30 52 94 172 316 586
C(n)    5  7  8  9 10 12 13 14  16  18  19
prev    0  3  5  8 10 27 45 72 154 312 567
```
Here prev is the exact number at ceiling C(n)-1, establishing minimality. In particular the n=8 box with maxspeed 9 already realizes ALL TEN strict classes. The archived 11 and 12 counts cannot be tournament counts: they include incomplete tie boards obtained from boundary witnesses. The half-of-all-tournaments identity and its purported n=7 transition are therefore not exact, and no claim about unrestricted LRC follows from a bounded box.

Replay algorithm (Python, exact rational implementation of the finite sweep; n<=15 tested with integer phase products and ordered rational-wall keys, whose denominators <=285 and separation >1/81226 make the original floating sort exact for these sizes):
```python
from itertools import combinations
from fractions import Fraction as F
from math import gcd
from functools import reduce
def canonical(x,m):
    B=1<<m; y=x; mn=x
    while True:
        y=((y<<1)&(B-1))|(((y>>(m-1))&1)^1)
        mn=min(mn,y)
        if y==x: return mn
def menu(V,n):
    W={F(0),F(1,2)}
    for v in V:
        for j in range(v//2+2):
            for z in [-1,1]:
                w=F(j*n+z,n*v)
                if 0<=w<=F(1,2): W.add(w)
    for a,b in combinations(V,2):
        q=2*(b-a)
        W.update(F(j,q) for j in range(q//2+1))
    L=sorted(W)
    ans=set()
    for a,b in zip(L,L[1:]):
        t=(a+b)/2; P,Q=t.numerator,t.denominator
        xs=[v*P%Q for v in V]
        if any(n*min(x,Q-x)<=Q for x in xs): continue
        p=sorted((2*x%Q,int(2*x>=Q)) for x in xs)
        if len({x for x,_ in p})!=len(V): continue
        ans.add(canonical(sum(bit<<i for i,(_,bit) in enumerate(p)),len(V)))
    return ans
for n in range(5,16):
    m=n-1
    full={canonical(x,m) for x in range(1<<m)}
    seen=set()
    for M in range(m,2*n+6):
        old=len(seen)
        for v in combinations(range(1,M),m-1):
            bank=v+(M,)
            if reduce(gcd,bank)==1: seen.update(menu(bank,n))
        if seen==full:
            print(n,len(full),M,old);break
```
Every strict source time lies in an open chamber of the listed walls; reflection reduces the full circle to [0,1/2]. The negacyclic canonicalization is a complete invariant by the already established [S535 round theorem](https://github.com/eliottcassidy2000/each-problem/commit/4be94413393040a397e091f3c2dc88059f5451d4), unlike a score or Hamilton-only test. This proves completeness of the exhaustive finite box checks. The constructive Q bound concerns realizability across banks, not arbitrary-bank safety nor simultaneous reachability on a single bounded bank.

Three archive lenses: [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354), [finite height gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [marked class weighting](https://github.com/eliottcassidy2000/math/commit/39724d73d3090c353a5e3cfec3a5298a6674e7fe). Compare Littlewood's [C27 signed unit microtube](https://github.com/eliottcassidy2000/proven-conjectures/commit/95573afa8d9f6589cbdd068619bb46949d77b1dd): fixed-grid geometric support and arithmetic realizability are different, and the strict tape here bounds the required integer speed ceiling without asserting an unrestricted grid-search ansatz. No general LRC proof.
