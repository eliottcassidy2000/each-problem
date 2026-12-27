# Transfer 685 — Exact common-period beat-run cap, divisor barrier, and sharp all-multiples-of-14 ladder

Source [S81](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L2569-L2591), [THM-1216](https://github.com/eliottcassidy2000/math/blob/1ac13621d47aac3b5b0d5ee322f65bf096fbc26e/01-canon/theorems/THM-1216-common-period-beat-hole-law.md). Retain its common-gcd hypothesis q=b6−b5=dQ, gcd(b_i,q)=d, Q≥2. At each beat numerator p, six masks reduce to five, each M_u={p:14 min(up mod Q,−up mod Q)<Q} with u a unit. Each contains zero, giving the old upper bound 1+5(2ceil(Q/14)−2) on a dangerous consecutive run.

## 1. Exact all-mask support and divisor bound

For a residue p≠0, its gcd g=gcd(p,Q) is invariant under multiplication by units. Every residue in that gcd stratum is attainable by unit multiplication: reduce p/g modulo Q/g, invert it there, then lift the unit to Q by CRT at prime powers. The smallest positive centered residue in its orbit is g. Therefore p lies in some unit mask iff g<Q/14, equivalently the additive order Q/g exceeds 14. Zero is always in every mask.

Let D be the largest divisor of Q not exceeding 14. If D=1, all residues occur in the union of all unit masks. If D≥2, all **nonzero** multiples of Q/D are forbidden, and the least positive forbidden residue is exactly Q/D: no group element of order≤14 can have a smaller positive representative. Thus the longest run in the union of *all* unit masks is exactly 2Q/D−1, attained across zero; other holes only shorten the intervals between consecutive nonzero multiples. Combining with the common-zero mass bound gives, for any r≤5 masks,
```
L≤min(1+r(2ceil(Q/14)−2), 2Q/D−1)  (D≥2).
```
For D=1 use Q instead of the second expression. A block of L+1 beat numerators always escapes; a phase-uniform supplier remains q/a≥7(L+1)/6. This is a genuinely named small-order obstruction, not an assumption of independent residues.

## 2. Sharp infinite ladder Q divisible by 14

If 14|Q then D=14, and the single identity mask fills exactly the entire central allowed run: length Q/7−1. Thus the exact universal threshold is N=Q/7 beat numerators (not B(Q)=10ceil(Q/14)−8), and phase-uniform sufficient ratio is q/a≥Q/6 or a≤6d.

This ratio is sharp for every fixed Q divisible by14. Take d even tending to infinity, a=6d+1, b_i=d(1+iQ) for i=1,...,6. Then the defining beat is dQ, the gcd hypotheses hold, and all five masks coincide with the identity mask. The middle c-safe gap (with c=a) is centered at 1/2; its beat block is centered at dQ/2, which is congruent to zero mod Q. Its half-width in numerator units is (Q/14)·6d/(6d+1), strictly less than Q/14 but eventually greater than Q/14−1. Exactly Q/7−1 consecutive dangerous numerators remain. Meanwhile q/a approaches Q/6 from below. This demonstrates sharpness of the beat-point method, *not* continuous-cover existence or an LRC counterexample.

## 3. Exact longest-run census through Q=200

Define L5(Q) as the maximum over at most five unit masks. Use set-cover decisions on literal consecutive windows. For a target residue set T and remaining budget k, choose an uncovered residue with the fewest masks containing it; branch on precisely those masks and recurse after subtracting the selected mask. This is exhaustive since one chosen mask must cover that residue. Stop at an empty target; reject if the largest surviving mask cannot cover enough to meet the remaining budget. The common support and mass bounds cap window length. Every mask is symmetric under negation, so only one of starts s and −s−L+1 need be tested. Binary search on length is valid by truncation. All returned witnesses were independently checked against literal residues; a separate exhaustive enumeration of all maximum-cardinality mask subsets at Q=2..35 agrees.

The census covers 199 periods, 4,516,616 memoized states, and strictly improves the old common-zero bound on 183 periods. It also attains the combined elementary bound on 109 periods. Some exact rows (winner start and multipliers):
 
| Q | old run bound | L5 | starting p | multipliers |
|--:|--:|--:|--:|--|
|14|1|1|0|1|
|29|21|20|5|6,5,4,11,13|
|43|31|25|31|1,11,17,14,12|
|61|41|25|49|1,12,20,17,8|
|97|61|31|82|1,13,48,22,35|
|127|91|43|106|1,63,34,30,13|
|191|131|61|161|1,95,64,33,61|
|198|141|35|181|1,13,23|
|199|141|65|167|1,93,99,95,96|
|200|141|39|181|1,13,11|

Complete exact run vector, lines begin with first Q:
```
2 1,1,1,1,1,1,1,1,1,1,1,1,1,5,3,11,3,11,3,5
22 3,11,3,9,3,5,3,20,5,20,7,5,15,9,5,17,15,5,7,17
42 5,25,7,9,15,25,7,13,9,17,7,21,11,9,7,25,21,22,9,25
62 21,13,15,9,11,21,25,25,9,29,11,31,27,23,27,13,11,31,15,17
82 21,31,11,33,29,29,15,33,17,13,31,31,25,25,15,31,13,17,19,37
102 27,37,15,29,27,43,17,35,19,35,15,39,33,39,33,17,37,33,19,21
122 33,35,33,39,17,43,31,45,19,43,21,37,35,29,33,45,31,43,19,41
142 39,21,23,47,39,41,39,49,29,49,37,33,21,55,23,51,43,47,31,45
162 35,53,39,29,43,49,23,25,33,37,43,57,45,49,31,51,43,53,29,57
182 25,59,43,61,45,33,47,41,37,61,31,57,45,29,27,65,35,65,39
```
These maxima concern residue masks only. A winning mask family can be lifted to distinct increasing speeds by adding multiples of Q and making the last two differ by Q, but alignment with a particular carrier-gap block is a separate condition.

## Archive and peer connections

- [Miss-count fugacity PGF](https://github.com/eliottcassidy2000/math/commit/c94c0e38f82d1af44a234366395433076db854e2): coverage mass and phase placement are different. Here a low-order orbit supplies a literal gap rather than a scalar statistic.
- [Three-fold tessellation reflection](https://github.com/eliottcassidy2000/math/commit/6a3ef8b57ffbfeeb83187ad6cb46ec866d5957f0): the archive's cyclic-sector analogy motivates naming the rational boundary; the present small-order gap is a proved cyclic-group fact, not a hyperbolic theorem about tournaments.
- [Even/odd split audit](https://github.com/eliottcassidy2000/math/commit/07c506440b9c28811ba7d2f4b4dc690181c5220d): a scalar consequence does not imply its parent identity. The support cap does not determine the exact five-mask run, as Q=29 already shows.
- [Peer's cyclic conjugation/CRT obstruction](https://github.com/eliottcassidy2000/each-problem/commit/52413160a42fc2d595855db8ba8f3766930684e0) likewise requires actual cyclic orbits instead of abstract local symmetry. The next question is the asymptotic sharp five-mask ratio for prime Q, where small-order holes disappear.

## Code

```python
from itertools import *
from math import gcd
from functools import lru_cache
def masks(Q):
 h=(Q+13)//14
 return [(u,sum(1<<x for x in range(Q) if min((u*x)%Q,(-u*x)%Q)<h)) for u in range(1,(Q+1)//2) if gcd(u,Q)==1]
def solve(Q,r=5):
 ms=masks(Q)
 if Q==2:ms=[(1,1)]
 full=(1<<Q)-1
 U=0
 for u,b in ms: U|=b
 assert U==sum(1<<x for x in range(Q) if x==0 or Q//gcd(x,Q)>14)
 def rotate(m,i):return ((m<<i)|(m>>(Q-i)))&full
 # largest possible common support run
 lim=min(1+r*(2*((Q+13)//14)-2),max((i for i in range(Q) if any(rotate((1<<i)-1,s)&~U==0 for s in range(Q))),default=0))
 # a one-mask singleton if Q<=14
 mm=[b for _,b in ms]
 by=[tuple(i for i,b in enumerate(mm) if b>>j&1) for j in range(Q)]
 @lru_cache(None)
 def dfs(T,k):
  if T==0:return ()
  if k==0:return None
  if T.bit_count()>k*max((b&T).bit_count() for b in mm):return None
  points=[j for j in range(Q) if T>>j&1]
  j=min(points,key=lambda j:len(by[j]))
  choices=sorted(by[j],key=lambda i:-(mm[i]&T).bit_count())
  for i in choices:
   a=dfs(T&~mm[i],k-1)
   if a is not None:return (i,)+a
  return None
 def witness(L):
  for s in range(Q):
   if s>(-s-L+1)%Q:continue
   T=rotate((1<<L)-1,s)
   if T&~U:continue
   a=dfs(T,r)
   if a is not None:return s,[ms[i][0] for i in a]
  return None
 lo,hi=1,lim
 while lo<hi:
  mid=(lo+hi+1)//2
  if witness(mid) is None:hi=mid-1
  else:lo=mid
 w=witness(lo)
 assert w is not None
 return lo,w,lim,dfs.cache_info().currsize
if __name__=='__main__':
 for Q in range(2,201):
  a,w,lim,n=solve(Q)
  print(Q,a,w,lim,n,flush=True)
```
Independent check (save main script as r685.py):
```python
from r685 import masks,solve
from itertools import combinations
def longest(U,Q):
 return max((j for j in range(Q+1) if any(all(U>>((a+i)%Q)&1 for i in range(j)) for a in range(Q))),default=0)
for Q in range(2,36):
 ms=masks(Q) or [(1,1)]
 k=min(5,len(ms));mx=0
 # enlarging families cannot reduce the run; enumerate only maximum cardinality
 for cs in combinations(ms,k):
  U=0
  for _,v in cs:U|=v
  mx=max(mx,longest(U,Q))
 assert mx==solve(Q)[0],Q
print('independent all-mask census Q=2..35 agrees')
```
