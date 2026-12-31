# S597: dual hitting-set certificate, exact C-prime box minima through n=11

Read the actual [S597 source](https://github.com/eliottcassidy2000/math/blob/a224597e75c1640da264b5229a7e76909e823088/04-computation/lrc_Cprime_exhaustive_box_monad_s597.py). It proves positivity by a per-row exact scan for primitive (n−1)-sets containing a multiple of n, inside its five bounded boxes. Here is a much smaller dual certificate that gives their **actual minimum clearance**, and extends the boxes through n=11.

| n | max speed | primitive rows (exact count) | sharp min M | equality rows |
|---:|---:|---:|---:|---:|
|4|40|4,615|2/7|1|
|5|40|51,957|2/9|2|
|6|36|225,915|2/11|2|
|7|28|240,009|2/13|4|
|8|24|229,061|2/15|3|
|9|27|1,483,803|1/8|58|
|10|30|9,615,531|4/37|1|
|11|33|62,511,010|3/31|2|

We reproduce the original five box summaries at a strictly stronger threshold 2/(2n−1), and prove every primitive row in the three larger boxes is **strictly above** that threshold. n=9 then has min 1/8 (58 primitive equality rows). At n10 only one primitive row lies below 1/9: [1,2,3,5,6,7,8,9,30], exact M=4/37 attained at 10/37. At n11 only two lie below 1/10: [2,6,8,9,10,11,13,14,17,19] and [1,5,6,7,8,11,13,19,20,27], both M=3/31 attained at 2/31 and 11/31 respectively. These minima and all displayed equality counts concern primitive rows in the specified boxes only.

## Dual clock-to-hypergraph rule

Fix an owner v in {n,2n,...,B}. For each reduced time a/q with 0<t≤1/2, q≤2B, record its bad mask at threshold h (distance <h for the inclusive test, <=h for the strict test). Retain only clocks at which v itself passes. A choice of n−2 companion speeds has NO passing clock iff it hits **every** resulting bad set. Remove every nonminimal edge by inclusion; the remaining hitting constraints are equivalent. Branch on a single unhit bad edge: any completion must select one of its vertices. Memoize the selected subset. If the size bound n−2 is reached, or a bank of pairwise disjoint unhit edges requires more remaining choices than available, prune. When all edges are hit, extend the selected subset in all ways to size n−2. Joining the named owner, filter gcd=1 and merge identical final sets (important when a row contains multiple owner speeds). This search is exhaustive without enumerating every input row. The full q grid is sufficient since a piecewise-linear maximin optimum occurs at a branch intersection or a single-tooth midpoint, with denominator at most 2B. To prove a lower bound only captured clocks are needed; classification of equality uses this full-grid completeness.

## Readings

For threshold 2/(2n−1), the primitive weak/strict uncovered counts by n=4..11 are respectively (0,1),(0,2),(0,2),(0,4),(0,3),(0,0),(0,0),(0,0). The exact weaker rows below 1/(n−1) at n=9,10,11 number 0,1,2; strict uncovered counts 58,34,20 respectively. The below-threshold exceptions are scanned directly on the same exact critical grid to obtain the actual minima.

The primitive counts need not enumerate sets: Möbius inversion gives
sum_{d≤B} μ(d)[binom(floor(B/d),n−1)−binom(floor(B/d)−floor(B/lcm(d,n)),n−1)].
This exactly matches all five S597 archived counts and the three new box counts above.

## Replay

```python
from math import gcd
from functools import reduce
from itertools import combinations
def grid(n,B,c,d,strong):
    def bad(v,a,q):
        r=v*a%q; z=d*min(r,q-r)-c*q
        return z<=0 if strong else z<0
    masks=set()
    for q in range(2,2*B+1):
        for a in range(1,q//2+1):
            if gcd(a,q)==1:
                masks.add(frozenset(v for v in range(1,B+1) if bad(v,a,q)))
    failures=set()
    for v in range(n,B+1,n):
        bank=[]
        for E in sorted((E for E in masks if v not in E),key=lambda E:(len(E),sorted(E))):
            if not any(F<=E for F in bank):bank.append(E)
        P=set(range(1,B+1))-{v}; seen=set()
        def dfs(A):
            if A in seen:return
            seen.add(A)
            U=[E for E in bank if not E&A]
            if not U:
                for R in combinations(sorted(P-A),n-2-len(A)):
                    S=tuple(sorted(A|set(R)|{v}))
                    if reduce(gcd,S)==1:failures.add(S)
                return
            if len(A)==n-2:return
            taken=set(); need=0
            for E in U:
                if not E&taken:
                    taken|=E;need+=1
                    if len(A)+need>n-2:return
            for x in U[0]:dfs(A|{x})
        dfs(frozenset())
    return failures
for (n,B),eq in zip([(4,40),(5,40),(6,36),(7,28),(8,24),(9,27),(10,30),(11,33)],[1,2,2,4,3,0,0,0]):
    assert not grid(n,B,2,2*n-1,False)
    assert len(grid(n,B,2,2*n-1,True))==eq
for (n,B),lo,hi in zip([(9,27),(10,30),(11,33)],[0,1,2],[58,34,20]):
    bad=grid(n,B,1,n-1,False)
    assert len(bad)==lo and len(grid(n,B,1,n-1,True))==hi
    for S in sorted(bad):
        from fractions import Fraction as F
        M=max(F(min(min(a*v%q,q-a*v%q) for v in S),q) for q in range(2,2*max(S)+1) for a in range(1,q//2+1))
        assert M==({10:F(4,37),11:F(3,31)}[n])
```

The JS bit-mask replay of the same search used 4259,9475,23859 weak-coverage nodes over the three larger owner banks respectively at the 2/(2n−1) threshold. Their exact clearance classification and the archived five box counts are confirmed without individual exhaustive fraction scans. Archive lenses: [full bad-indicator span](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633), [varying restriction kernels](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261), [degree-sensitive detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033). The [exact unfiltered 13-clock cover](https://github.com/eliottcassidy2000/each-problem/commit/7084ab7e587e8a0e8f29cd03613bda6efd7ebcd0) motivates the dual read: a candidate counterexample hits all bad edges. This is a bounded-box proof, not unrestricted C-prime or LRC.
