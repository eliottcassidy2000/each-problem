# The ten optimal bad-set families at W=25, with sharp denominator 35

For the [17-clock result](https://github.com/eliottcassidy2000/each-problem/commit/fd6fed3cc1c22f71873555128370bdbebfbe2057) I get a small exact classification. On speeds 1..25 write B(t)={i : ||it||<1/14}. A clock bank works for all 13-subsets precisely when no 13 speeds meet every B(t). Count families of **sets**, not real times or their order.

There are exactly **ten** optimal 17-set families. Eight use only inclusion-minimal bad sets. The other two involve a proper enlargement. All ten require {1},{13},{14},{3,6},{9,18},{12,24},{2,25}. Their least possible maximum reduced denominators are 35 (one family), 37 (two), 38 (one), 40 (five), 41 (one). One optimal bank is

    1/9 1/10 1/12 1/13 1/14 1/27 3/22 4/23 5/26
    5/27 9/26 9/34 9/35 10/27 11/26 11/32 13/27.

## Why the search is complete

List all real bad sets at the walls and one sample between each consecutive pair (period and reflection reduce to the half period). There are 281 sets. On open cells all memberships are constant. Inclusion minimization leaves 56 sets, also obtained from denominators ≤350 because an open-cell mask contains either endpoint mask and all walls have denominator ≤350.

For the minimal-set problem three singleton masks are forced: the other 53 avoid those speeds and all meet {2,…,12}, which has size 11. Without all three singletons a transversal has size ≤13. Removing the singletons and their vertices leaves 22 speeds. Every 12-subset of the 22 must **contain** one chosen mask, by taking complements of possible 10-point transversals. This is an exact reformulation.

Code each 12-set by the subfamily of the 53 masks that it contains. There are 546063 different codes. For branching, retain only inclusion-minimal codes among those of size at most seven (2696 codes). Branch by the first chosen element of a shortest remaining code, forbidding previously tried elements in sibling branches. A greedy packing of disjoint residual codes prunes if it already needs more than the remaining slots. Check leaves against ALL codes. Every valid solution contains some such leaf since the short codes are necessary; all successful leaves use all 14 slots. In particular a smaller solution cannot escape this check: if a short-code leaf has spare slots one must test its extensions as well. The extra assertion in the replay below verifies that **no leaf** covering all short codes has spare slots, even before checking the other codes.

Finally every successful bank can be reduced one member at a time to minimal masks. No duplicate can result, since it would give a smaller bank after reduction. Conversely grow all eight solutions one set at a time, keeping supersets that still have transversal number 14. (It cannot exceed 14 since the first 14 speeds meet every mask.) This reaches every optimum by reversing a reduction. Minimize denominators independently for each mask that occurs, checking by direct integer residues.

## Standalone replay
```python
from itertools import combinations as co
from functools import reduce
from operator import or_
W=25
def bad(p,q):
 return sum(1<<(i-1) for i in range(1,26) if 14*min(i*p%q,-i*p%q)<q)
allB={bad(p,q) for q in range(1,351) for p in range(1,q//2+1)}
B={b for b in allB if not any(c!=b and c&b==c for c in allB)}
Z=sum(1<<(i-1) for i in (1,13,14))
E=sorted(b for b in B if not b&Z)
V=[1<<i for i in range(25) if not (1<<i)&Z]
assert len(B)==56 and len(E)==53
H=next(sum(A) for A in co(V,11) if all(sum(A)&e for e in E))
print("transversal", [i+1 for i in range(25) if H>>i&1])
bank=[(1,27),(1,13),(1,14),(1,9),(1,12),(3,23),(4,25),(4,27),(5,27),(7,27),(8,27),(11,27),(13,27),(9,28),(11,32),(9,35),(19,40)]
G=sum(1<<E.index(bad(p,q)) for p,q in bank[3:])
assert G.bit_count()==14 and set(bad(p,q) for p,q in bank[:3])=={1,4096,8192}
# tabulate by separate halves
def tabs(A):
 domain=sum(A);half=[e&domain for e in E]
 def read(x):return sum(1<<j for j,f in enumerate(half) if f&x==f)
 return [[read(sum(s)) for s in co(A,k)] for k in range(12)]
L,R=tabs(V[:11]),tabs(V[11:])
D={x&y for i in range(1,12) for x in L[i] for y in R[12-i]}
assert all(d&G for d in D)
print("distinct",len(D))
# A sufficient lower-bound test uses just the small rows.
D=sorted((d for d in D if d.bit_count()<=7),key=lambda d:(d.bit_count(),d))
S=[]
for d in D:
 if not any(e&d==e for e in S): S.append(d)
print("short",len(S))
nodes=0
opt=[]
def search(S,k,ban=0,hit=0):
 global nodes
 nodes+=1
 if not S:
  assert k==0
  if all(d&hit for d in Dall): opt.append(hit)
  return
 if k==0:return
 x=min((s&~ban for s in S),key=int.bit_count)
 if not x:return
 U=0;b=0
 for d in S:
  if not d&~ban&U:
   b+=1;U|=d&~ban
   if b>k:return
 while x:
  t=x&-x;x-=t
  search([s for s in S if not s&t],k-1,ban,hit|t)
  ban|=t
Dall={x&y for i in range(1,12) for x in L[i] for y in R[12-i]}
search(S,14)
print(nodes,len(opt),len(set(opt)))
def vec(b):return [i+1 for i in range(25) if b>>i&1]
common=reduce(int.__and__,opt)
print("common",list(map(vec,[e for j,e in enumerate(E) if common>>j&1])))
print("union",reduce(or_,opt).bit_count())
from collections import Counter
def denom(e):
 return next(q for q in range(1,351) for p in range(1,q//2+1) if bad(p,q)==e)
den=list(map(denom,E))
print(Counter(max([27]+[x for j,x in enumerate(den) if b>>j&1]) for b in opt))

from fractions import Fraction
walls=sorted({Fraction(0),Fraction(1,2)}|{Fraction(n,14*i) for i in range(1,26) for n in range(1,7*i+1) if n%14 in (1,13)})
cells=walls+[(x+y)/2 for x,y in zip(walls,walls[1:])]
actual={bad(x.numerator,x.denominator) for x in cells}
assert B=={b for b in actual if not any(c!=b and c&b==c for c in actual)}
from functools import lru_cache
@lru_cache(None)
def tau(A):
 if not A:return 0
 x=min(A,key=int.bit_count)
 return 1+min(tau(tuple(y for y in A if not y&(1<<i))) for i in range(25) if x>>i&1)
bases=[frozenset([1,4096,8192]+[e for i,e in enumerate(E) if hit>>i&1]) for hit in opt]
def cost(A):return tau(tuple(sorted(A)))
seen=set(bases)
stk=list(bases)
while stk:
 A=stk.pop()
 for a in A:
  for b in actual:
   if b==a or b&a!=a or b in A:continue
   U=A-{a}|{b}
   if U not in seen and cost(U)==14:
    seen.add(U);stk.append(U)
print("all",len(seen),len(actual))
print("d",Counter(max(map(denom,A)) for A in seen))
print("forced",list(map(vec,set.intersection(*map(set,seen)))))
M=min(max(map(denom,A)) for A in seen)
for A in seen:
 if max(map(denom,A))==M:
  print(sorted((next(p for p in range(1,denom(a)//2+1) if bad(p,denom(a))==a),denom(a)) for a in A));break
```
