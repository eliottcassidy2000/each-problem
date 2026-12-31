# Seventeen shared times, unique even before deleting redundant bad speeds

For **all** thirteen-element subsets of {1,…,26}, a menu is a list of times such that each subset has a time with every distance ≥1/14. The menu is fixed before seeing the subset. The optimal size with maximum allowed reduced denominator D is:

|D|minimum size|
|---|---:|
|≤31|impossible|
|32–33|20|
|34–39|19|
|≥40, including arbitrary real times|17|

There is no 18 plateau. Even allowing real times, every optimum has the same seventeen literal bad-speed sets, up to reordering, not just the same count. The times themselves are not asserted unique.

    1/28,1/14,13/27,11/34,9/28,9/35,7/27,11/27,4/27,
    1/9,8/27,5/27,1/12,1/13,19/40,4/25,3/23.

This answers the [shared-menu test](https://github.com/eliottcassidy2000/each-problem/commit/3401b178249d1cc071695c51beb80656892fe237) on the [full 26-window](https://github.com/eliottcassidy2000/each-problem/commit/67a8898f8c0d0c76b51df99da800687a318916f3), not just the sieve survivors. The latter source gives the ≤31 obstruction: for {1,2,5,7,9,10,11,13,14,19,23,24,25} loop through all reduced a/q with 2≤q≤31: at least one speed v has 14 min(av mod q,−av mod q)<q. See also [the smaller dispatch branch](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L18237).

## Proof by two opposite hitting problems

1. Column compression. Write B(t) for speeds strictly below the threshold. Adding bad speeds cannot help, so first restrict to inclusion-minimal B in the available time domain. In the real case the cells between walls (14i±1)/(14v) have constant masks, and at an endpoint the mask can only shrink, since bad is open. After reflection the end 1/2 is already rational and 0 has the full mask. Thus D=364 suffices for all minimal masks. Test all walls and intervening midpoints separately later for nonminimal versions.
2. Lower bounds. For each thirteen-set S form the mask of available columns disjoint from S. A universal menu must hit every such row. Even just rows of size at most seven suffice for the exclusions. Generate them via two halves of 13 speeds each, retaining the number chosen and intersecting safe-column sets. Delete redundant supersets. Branch on every bit of the first uncovered row. Prune if greedily found pairwise disjoint rows exceed the remaining budget. The chosen bits determine the residual rows and remaining budget, so memoization by chosen bits is exact.
3. Upper bounds. On any candidate menu compute the smallest number of speeds meeting **every** bad set by picking a speed in the first bad set and deleting every set it hits. This number must exceed 13, since a transversal of size ≤13 can always be extended to a thirteen-set. This second test covers all rows, not just the restricted ones.
4. Rigidity. The real restricted-row search at budget 17 has a single terminal choice of 17 bits. Every solution must contain a terminal choice by following its bits at the branches, hence no smaller solution exists. It passes the unrestricted test. For each of its seventeen bad sets replace just that set by each strictly larger realizable mask among all 308. None passes. If simultaneous enlargements worked, each single enlargement would work by monotonicity. Every uncompressed real optimum shrinks to the unique optimum with no duplications, so this checks all cases.

|D|budget|minimal columns|retained rows|distinct search nodes|terminal sets|passing|
|---|---:|---:|---:|---:|---:|---:|
|364|17|68|4054|12894|1|1|
|33|19|54|453|73|0|0|
|32|20|53|418|187|6|6|
|34|19|56|2194|1565|5|5|
|39|18|60|5605|36642|0|0|

For the real optimum, the largest smallest denominator among its columns is 40. The endpoint budgets and monotonicity give the table. The finite proof is specific to this window.

## Python 3 replay

```python
from math import gcd
def cuts(B,D):
 bank={}
 for q in range(2,D+1):
  for a in range(1,q//2+1):
   if gcd(a,q)==1:bank.setdefault(frozenset(v for v in range(1,B+1) if 14*min(v*a%q,-v*a%q)<q),(a,q))
 return [(sorted(b),bank[b]) for b in sorted(bank,key=lambda b:(len(b),sorted(b))) if not any(z<b for z in bank)]

from functools import lru_cache
def test(D,K):
 F=cuts(26,D)
 N=len(F)
 sv=[sum(1<<i for i,(z,_) in enumerate(F) if x not in z) for x in range(1,27)]
 def halves(speeds):
  a=[[] for i in range(14)]
  a[0]=[(1<<N)-1]
  for v in speeds:
   for j in range(12,-1,-1):
    a[j+1].extend(x&v for x in a[j])
  return a
 X=halves(sv[:13])
 Y=halves(sv[13:])
 rows={x&y for j in range(14) for x in X[j] for y in Y[13-j] if (x&y).bit_count()<=7}
 rows=sorted(rows,key=lambda m:(m.bit_count(),m))
 small=set()
 for x in rows:
  y=(x-1)&x
  while y and y not in small:y=(y-1)&x
  if not y:small.add(x)
 rows=[x for x in rows if x in small]
 def bits(x):
  while x:
   v=x&-x;x-=v
   yield v.bit_length()-1
 hit=[0]*N
 for i,x in enumerate(rows):
  for j in bits(x):hit[j]|=1<<i
 share=[0]*len(rows)
 for i,x in enumerate(rows):
  for j in bits(x):share[i]|=hit[j]
 @lru_cache(None)
 def tau(L):
  if not L:return 0
  return 1+min(tau(tuple(i for i in L if v not in F[i][0])) for v in F[L[0]][0])
 sol=set();seen=set();nodes=0
 def rec(M,Q,k):
  nonlocal nodes
  if Q in seen:return
  seen.add(Q);nodes+=1
  if not M:
   sol.add(Q);return
  A=M
  for _ in range(k):
   A&=~share[(A&-A).bit_length()-1]
   if not A:break
  if A:return
  for j in bits(rows[(M&-M).bit_length()-1]):
   rec(M&~hit[j],Q|1<<j,k-1)
 rec((1<<len(rows))-1,0,K)
 print(D,nodes,len(sol),flush=True)
 ok=[m for m in sol if tau(tuple(bits(m)))>=14]
 print('actual',len(ok),sorted(m.bit_count() for m in sol),flush=True)
 print('masks, rows:',len(F),len(rows))
 if ok:
  u=tuple(bits(min(ok)))
  print('sample:',[F[i][1] for i in u])
  if D==364:
   from fractions import Fraction as Q
   walls=sorted({Q(0),Q(1,2)}|{Q(14*i+d,14*v) for v in range(1,27) for i in range(v+1) for d in [-1,1] if 0<=14*i+d<=7*v})
   L=walls+[(a+b)/2 for a,b in zip(walls,walls[1:])]
   M={tuple(v for v in range(1,27) if min(v*x%1,-v*x%1)<Q(1,14)) for x in L}
   print('all',len(M))
   for i in u:
    good=[]
    for m in M:
     if set(F[i][0]) < set(m):
      F.append((m,None))
      if tau(tuple(j for j in u if j!=i)+(N,))>=14:good.append(m)
      F.pop();tau.cache_clear()
    assert not good
for d,K in [(364,17),(33,19),(32,20),(34,19),(39,18)]:test(d,K)
```
