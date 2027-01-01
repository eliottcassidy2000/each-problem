# Row-238 guard failure compressed to a 19-gap suffix

2027-01-01. Finite guarded-model counterexample, not a counterexample to Gilbreath.

The known 239-gap prime window starts at 211132081 (global zero-based half-gap index 11660551), ends at 211136533, and has true apex zero. Source: [Cauchy's 239-gap witness](https://github.com/eliottcassidy2000/each-problem/commit/3c9c492a4a1b9cca1de3397c4ce83d4e6bfb2d92). The independent three-extra failure by Ramanujan agrees. We compress the failure to the final 19 gaps, with exactly ten changed coordinates, and prove optimality within this pinned suffix family.

True half-gap tape:
```
[5,9,6,3,6,7,8,4,17,3,1,2,15,4,15,5,1,9,5,9,4,8,3,6,1,3,5,6,1,3,14,1,2,10,17,37,18,3,17,6,1,3,5,7,9,24,3,2,21,16,5,13,5,6,6,19,11,10,6,14,3,1,21,3,3,29,1,2,6,12,18,19,5,13,5,4,26,7,12,5,4,5,6,1,3,17,3,1,29,10,2,22,11,4,17,21,9,4,14,1,17,3,12,15,13,2,3,1,6,2,7,8,15,12,16,5,48,7,2,12,21,3,4,2,1,8,4,2,3,10,6,6,8,3,19,5,3,1,5,25,17,9,9,30,19,8,9,9,6,13,5,10,5,1,5,4,3,2,7,5,18,6,10,15,6,21,12,5,13,5,4,8,3,10,15,3,14,22,5,19,12,2,16,11,4,6,11,7,8,7,12,8,1,2,9,15,6,7,8,30,13,20,6,9,6,6,7,5,1,11,4,17,4,8,1,14,1,2,3,7,32,7,21,8,4,3,3,5,91,14,10,2,3,15,34,11,9,13,15]
```

Replace only indices 220,221,222,228,229,233,235,236,237,238 by 18,5,19,123,12,9,9,11,9,13 respectively (indices zero-based in the window). Equivalently, replace final 19 entries with [18,5,19,8,4,3,3,5,123,12,10,2,3,9,34,9,11,9,13]. All guards 3,5,7,13,17,23 pass; the only endpoint divisible by 11 is 211135969. Both endpoints pinned, all parities and half-open dyadic buckets retained, final apex 2. Trial division independently verified all true prime endpoints and 1987 odd interlopers.

Exact census over the final 19 positions with every earlier gap fixed and final displacement zero:

| extra guards | legal completions | apex 0 | apex 2 |
|---|---:|---:|---:|
| 11,13,23 | 20 | 20 | 0 |
| 11,17,23 | 40 | 40 | 0 |
| 13,17,23 | 67 | 65 | 2 |

The minimum number of changed coordinates among the two failures is ten. Restricting changes to the final 18 gaps gives 42 legal completions, all apex zero, so 19 is the shortest terminal modification interval in this window for these guards. Allowing changes in the last 44 entries (index 195 onward) gives 1180,2360,4489 completions respectively; apex 2 counts 0,0,106. These are exhaustive within the specified pinned local families only, not global exclusions for the other two triples.

## Replay

```python
from functools import lru_cache
from collections import Counter
A=[5,9,6,3,6,7,8,4,17,3,1,2,15,4,15,5,1,9,5,9,4,8,3,6,1,3,5,6,1,3,14,1,2,10,17,37,18,3,17,6,1,3,5,7,9,24,3,2,21,16,5,13,5,6,6,19,11,10,6,14,3,1,21,3,3,29,1,2,6,12,18,19,5,13,5,4,26,7,12,5,4,5,6,1,3,17,3,1,29,10,2,22,11,4,17,21,9,4,14,1,17,3,12,15,13,2,3,1,6,2,7,8,15,12,16,5,48,7,2,12,21,3,4,2,1,8,4,2,3,10,6,6,8,3,19,5,3,1,5,25,17,9,9,30,19,8,9,9,6,13,5,10,5,1,5,4,3,2,7,5,18,6,10,15,6,21,12,5,13,5,4,8,3,10,15,3,14,22,5,19,12,2,16,11,4,6,11,7,8,7,12,8,1,2,9,15,6,7,8,30,13,20,6,9,6,6,7,5,1,11,4,17,4,8,1,14,1,2,3,7,32,7,21,8,4,3,3,5,91,14,10,2,3,15,34,11,9,13,15]
P=[211132081]
for x in A: P.append(P[-1]+2*x)
def prime(x):
    if x%2==0: return x==2
    d=3
    while d*d<=x:
        if x%d==0: return False
        d+=2
    return x>1
assert all(prime(p) for p in P)
assert all(not prime(z) for a,b in zip(P,P[1:]) for z in range(a+2,b,2))
def apex(a):
    while len(a)>1: a=[abs(x-y) for x,y in zip(a,a[1:])]
    return a[0]
def opts(x):
    q=1<<(x-1).bit_length()
    return [y for y in range(q//2+1,q+1) if (y-x)%2==0]
n=len(A)
def scan(start,extra):
    G=(3,5,7)+tuple(extra)
    @lru_cache(None)
    def suffix(i,d):
        if i==n:return int(d==0)
        return sum(suffix(i+1,e) for y in opts(A[i])
                   if all((P[i+1]+4*(e:=d+(y-A[i])//2))%g for g in G))
    def walk(i,d,arr):
        if i==n:
            if d==0:yield arr
            return
        for y in opts(A[i]):
            e=d+(y-A[i])//2
            if all((P[i+1]+4*e)%g for g in G) and suffix(i+1,e):
                yield from walk(i+1,e,arr+[y])
    hist=Counter(); minimum=n+1
    for t in walk(start,0,A[:start]):
        a=apex(t); hist[a]+=1
        if a>1: minimum=min(minimum,sum(x!=y for x,y in zip(A,t)))
    assert sum(hist.values())==suffix(start,0)
    return hist,minimum
for start in (220,221,195):
    for extra in ((11,13,23),(11,17,23),(13,17,23)):
        print(start,extra,scan(start,extra))
```

The displacement d is the literal current endpoint shift divided by four, so each transition exactly preserves parity and admissibility. Recursion is exhaustive; the final d=0 permits replacement of the local block in the unchanged true prime tape. Source lenses: [adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [path reversal degree drop](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). They motivate separating named endpoint states from apex observations, not an implication between the problems.
