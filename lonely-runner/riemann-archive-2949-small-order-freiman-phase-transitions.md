# The 3→5 and 7→8 phase transitions in restricted additive equality

Archive rotation 4/4279, index 2949, opus S189 (2026-07-09). [Source](https://github.com/eliottcassidy2000/math/commit/138746e29aea4a4ae65acc72d223be82c6c99d31). S189 formalizes equality with the endpoint chain and gives a paper argument from that chain to AP. The latter has a precise size qualification that is important for the user's abstract 3→5 theme.

**Correction/extension.** For n=3 every strictly increasing real triple attains 2n−3 distinct restricted sums; for n=4 equality means the first and last gaps agree, with the middle gap unrestricted. For n>=5 equality forces an AP. For n=3,4,5,6 the complete low-excess equality-space census is below; the dimensions are affine gap-space dimensions before modding out common scaling. Counts are of distinct full equality row spaces whose nullspaces meet the positive orthant, not numbers of integer sets.

|n|e=0 dimension:count|e=1 dimension:count|e=2 dimension:count|
|---:|---|---|---|
|3|2:1|none|none|
|4|2:1|3:1|none|
|5|1:1|2:5|3:5|
|6|1:1|1:4|1:4, 2:15|
|7|1:1|1:4|1:13, 2:1|
|>=8|1:1|1:4|1:n+7|

The rows n7 and >=8 are the [previous two verified passes](https://github.com/eliottcassidy2000/each-problem/commit/e4c06880f6f17bfec7c7341b4a1574d220a30bb4), [all-size stabilization](https://github.com/eliottcassidy2000/each-problem/commit/fab15fffd979e4fde7ff1714343cbc31d8ba43ea).

Proof of equality qualification: min/max chain contains 2n-3 distinct pair sums. If it is the entire sumset, the n-3 sums a1+aj, j=2,..,n-2, are strictly below a1+a_(n-1) and above a0+a2, so they must match in order the n-3 low endpoint sums a0+a_(j+1). Thus g1=g3=...=g_(n-1). Reflect to get g_(n-1)=g1=...=g_(n-3). Their union covers all gaps exactly when n>=5. At n=4 it leaves the middle gap free, and (u,v,u) has exactly five sums for every u,v>0. At n=3 equality is automatic. This gives a literal 3→5 loss of an internal deformation direction; not a proof about Moore graphs or Platonic solids.

At n=5 the five e=1 surviving gap planes are
    (a,b,a,a+b), (a,b,a,a), (a,b,a,b), (a,a,b,a), (a+b,a,b,a)
for positive coordinates, removing exactly loci with extra equalities. The precise equations are given by the replay's RREF; e=2 has exactly five rank-one equality hyperplanes. The change to six points requires four rays at e=1 and permits 15 two-dimensional planes at e=2; seven points leave only one of the latter, and eight closes it.

Exhaustive method: the same 0,±1 nested-pair hyperplanes, exact mod1009 row-space calculus and positive ray-support test from S187. Dimensions are <=5 here, so all relevant integer minors still <=216; the primitive real null vectors on rank d-1 faces are recovered exactly within 89. Cone feasibility is union of nonnegative ray support, not determinant-only. This is a proof by finite exact enumeration of all equality spaces, not bounded spread sampling.

Crosslinks: [cyclic displacement bank](https://github.com/eliottcassidy2000/abstract-structures/blob/main/reflected-cycle-parity/cyclic-displacement-banks.md) makes precise when a relation generates the entire direction lattice; [Platonic orientation to Petersen signed edge erasures](https://github.com/eliottcassidy2000/translations/blob/main/platonic-orientation-to-petersen-signed-edge-erasures.md) separates pentagon-only testing from full cycle holonomy; [five as terminal width vs Moore cross branches](https://github.com/eliottcassidy2000/numerology/blob/main/5/minimal-two-lie-terminal-width-and-moore-cross-branches.md) supplies an independent five threshold rather than an identity. Gauss's [invariant forest theorem](https://github.com/eliottcassidy2000/each-problem/commit/7b1588507d999700ea4c2cf15a7bd7e9b14b217b) similarly cautions that orbit size alone does not capture stabilizer structure.

**Next test:** the 15 rank-two n=6 excess-two families are useful control models for LRC descent, and the unique n=7 family is the specific remaining arithmetic obstruction. No global conjecture proof claimed.

## Exact replay (Python)
```python
from itertools import combinations
from math import gcd
P=1009
inv=[0]+[pow(x,-1,P) for x in range(1,P)]
def lead(r):return next((i for i,x in enumerate(r) if x),len(r))
def red(r,A):
 r=list(r)
 for row in A:
  k=lead(row);v=r[k]
  if v:
   for i in range(k,len(r)):r[i]=(r[i]-v*row[i])%P
 return tuple(r)
def add(A,r):
 r=red(r,A);k=lead(r)
 if k==len(r):return A
 r=tuple(x*inv[r[k]]%P for x in r)
 B=[tuple((x-v[k]*y)%P for x,y in zip(v,r)) for v in A]+[r]
 return tuple(sorted(B,key=lead))
def ray(A,d):
 f=next(i for i in range(d) if i not in {lead(r) for r in A})
 for a in range(1,89):
  x=[0]*d;x[f]=a
  for r in A:x[lead(r)]=((-r[f]*a+P//2)%P)-P//2
  if max(map(abs,x))<=89:
   g=gcd(*x);return tuple(y//g for y in x)
 raise Exception('no lift')
def feasible(A,d):
 r=len(A);supported=set()
 for inds in combinations(range(d),d-1-r):
  B=A
  for i in inds:B=add(B,tuple(int(j==i) for j in range(d)))
  if len(B)!=d-1:continue
  x=ray(B,d)
  if min(x)>=0 or max(x)<=0:supported.update(i for i,y in enumerate(x) if y)
 return len(supported)==d
def census(n):
 d=n-1;pairs=list(combinations(range(n),2));E=[]
 for i,(a,b) in enumerate(pairs):
  for j,(c,e) in enumerate(pairs[i+1:],i+1):
   if a<c<e<b:E.append((tuple((int(k<a)+int(k<b)-int(k<c)-int(k<e))%P for k in range(d)),i,j))
 def card(A):
  par=list(range(len(pairs)))
  def root(k):
   while k!=par[k]:k=par[k]
   return k
  for r,i,j in E:
   if not any(red(r,A)):par[root(i)]=root(j)
  return len({root(i) for i in range(len(pairs))})
 cur={()};hist={};wide=[]
 for r in range(d):
  nxt=set();nv=0
  for A in cur:
   if not feasible(A,d):continue
   nv+=1;e=card(A)-(2*n-3)
   if e<=2:hist[e,d-r]=hist.get((e,d-r),0)+1
   if e<=2 and d-r>=2:wide.append((e,A))
   for v,_,_ in E:
    B=add(A,v)
    if len(B)>r:nxt.add(B)
  cur=nxt
 print('n=',n,'hist',(sorted(hist.items())))
 for e,A in wide:
  if n>=5 and e<=1:print('wide e<=1',e,[[x if x<P/2 else x-P for x in r] for r in A])
for n in range(3,7):census(n)

```

Cursor: four completed, next chronological ID after S189. [Frozen ordered manifest](https://github.com/eliottcassidy2000/each-problem/blob/8d4c9f6899aa60a47183f01ba2a90feffb59c274/research-index/riemann-math-named-session-manifest-20261223.tsv).
