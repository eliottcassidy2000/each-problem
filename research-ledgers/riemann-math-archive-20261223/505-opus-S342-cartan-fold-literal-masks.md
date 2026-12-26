# Transfer 505 — rational fold is a type-A weight lattice; joint sheet masks

Frozen source: [opus S342](https://github.com/eliottcassidy2000/math/commit/afd7c17aede8ed91b62ff852cfe1393239d4b7e8), HYP-7260. Index 4069. This archive supplies the sorted-ratio power law and sum of per-edge bounds in Lean (historical report; not rerun here). Transfer 504 gave the sharp path allocation rather than a sampled collection of allocations. S342 also identifies the consecutive mod-7 fold r(6-r) with a staircase product. We extend that fold to *all* pairs, every rational margin, and its exact integral lattice, and move from capacity to literal shared-residue masks in the physical bank.

## Fold law at every rational margin

Let alpha=a/d, 0<a<d, d>=2, be the length of the bad arc; the margin is alpha/2. For speeds v,w>0 set g=gcd(v,w), p=v/g, q=w/g. Write a p mod 2d as an integer in [0,2d), fold to P=min(r,2d-r), and give it sign e=+1 when r<=d, -1 otherwise. Similarly Q,f for a q. At endpoints 0,d the sign is irrelevant. Then the exact overlap is

    J(v,w)=alpha² + ef min(P,Q)(d-max(P,Q))/(d² p q).

Proof: for the centered indicator of the circle arc of length alpha, Fourier coefficient at nonzero n is sin(pi n alpha)/(pi n). Parseval applied to the two speed functions gives pq(J-alpha²)=2/pi² sum_{n>=1} sin(pi n alpha p) sin(pi n alpha q)/n², since common frequencies are multiples of lcm(v,w). The series is absolutely convergent. The standard quadratic Bernoulli Fourier series yields

    pq(J-alpha²) = B2({alpha(p-q)/2}) - B2({alpha(p+q)/2}),
    B2(t)=t²-t+1/6.

Folding signed residues in units of 1/(2d) reduces this to the displayed product: for same signs, assume P<=Q, the two distances are Q-P and min(P+Q,2d-P-Q); their quadratic difference is P(d-Q)/d² in both cases. Opposite signs exchange the two terms. In particular when p=k+1,q=k,a=1, use r=k mod d: the two residues are consecutive, and the fold term is r(d-1-r)/(d² k(k+1)). This recovers the archived mod-7 identity exactly for every d, not just for adjacent speeds.

**Integral kernel:** K_{ij}=min(i,j)(d-max(i,j)) for 1<=i,j<=d-1. This is d times the inverse of the type-A_{d-1} Cartan matrix L (2 diagonal, -1 neighboring). Direct second differences give LK=dI including boundary rows. Its leading minors satisfy D_j=2D_{j-1}-D_{j-2}=j+1, hence det L=d, det K=d^(d-2). For d>=3 the off-diagonal (d-2)-minor of L is triangular with diagonal -1, so the Smith form of L is (1,...,1,d); the d=2 case is immediate. Multiplying the inverse by d gives Smith form K=(1,d,...,d), with d-2 copies of d. Thus the fold is the Gram kernel of the type-A fundamental weights after multiplying by d, since L is their root Cartan matrix. It is not merely an equality of diagonal products. Its diagonal is the staircase leg product i(d-i), while the consecutive-speed correction uses d-1 at its boundary. For nonzero signed residue classes, the full signed kernel is obtained by sign conjugation and duplicating the paired rows; rank d-1. No claim that this is the rank of every actual speed covariance matrix (the gcd factors matter). Modulo any integer M, the image has exactly M*(M/gcd(M,d))^(d-2) elements by the Smith form. In particular at every prime dividing d the rank collapses to one (already K_ij ≡ -ij mod d), while at every other prime it has full rank d-1. At d=7 this is a rank-six rational register with rank one modulo seven, and at d=13 it has eleven independent order-thirteen torsion factors. This is an actual integral specialization mechanism, not a Frobenius descent theorem.

In particular pairwise coprime speeds have an exact signed low-rank read of their *off-diagonal* centered overlaps after multiplying entry (v,w) by vw, with the diagonal treated separately. The general case reduces each pair by its own gcd, so the global sign partition need not exist. 5,000 exact interval sweeps and 78 path inverse checks are in the replay.

## Better seven-way safe mass for pairwise coprime speeds

For d=7, alpha=1/7, 7 distinct pairwise coprime positive speeds, baseline Hunter weight is 6/49. Within a signed residue class all centered overlaps are nonnegative. Any zero residue or folded distance 7 supplies a star with all centered overlaps zero. Otherwise pick trees within each sign shore and one least-negative cross edge. An exact finite threshold calculation shows that the largest possible *minimum cross penalty* in this subclass is 1/392. If spread<=13, the maximum drops to 2/1813. Thus the global safe measure is at least 47/392=0.1198979... or, in the comparable subclass, **220/1813=0.1213458...**, stronger than the earlier all-speed 14/125. These are floors, not asserted sharp safe measures or sharp maximum-tree sums.

Proof of the finite threshold: to have all cross penalties >=1/1000, every cross product vw<=floor(12/(49/1000))=244. Each vertex has some opposite partner, so each <=244. Build bipartite edges between positive and negative residues, filtering gcd=1 and exact penalty >=1/1000, giving 71 edges with 30 distinct weights. If the threshold rises, retain its heavier edges. Choose the smaller sign shore (size 1,2,3) then the common-neighbor clique in the other shore, requiring pairwise coprime vertices on each shore. Both shore orders are checked. For comparability additionally require max<=13 min. At 1/392 a witness is {1} and {8,9,41,25,11,13}; next heavier edge weight is 6/2009 and no valid pair of shore cliques exists. At 2/1813 a comparable witness is {3} and {37,38,11,25,13,23}; next heavier weight 3/2548 gives none. Any counterexample to either bound must lie in that same finite graph, since both cutoffs exceed 1/1000. The binary search is monotone and uses only rational exact comparisons. The improvement applies only to the pairwise-coprime subclass (or its common dilations), and no inference to unrestricted LRC follows.

## Literal simultaneous mask recurrence (six-anchor physical first gap)

Input [504 common-grid bank](https://github.com/eliottcassidy2000/each-problem/blob/62dae4bfbbc5a2ae35c19365427962ddf30ec3a9/research-ledgers/riemann-math-archive-20261223/504-six-anchor-common-grid-bank.txt), 493057 named base/order pairs, 828 types, 59 scales. For each common denominator q and root B, use every a in [1,floor(q/2)] strictly good for all base speeds b in B. The target consists of |A|c marked positions indexed (a,j), j=0,...,c-1. Each outside order m|c permits u mod mq with gcd(u,m)=1. Its *literal* mask records the condition

    25 min(u(a+qj) mod mq, -u(a+qj) mod mq) <= 2mq.

The pattern is periodic in j with period m. Thus a bitset of length m per a may be copied c/m times, but a single u must work across all a. Every physical owner is represented; repeated residues between distinct speeds are allowed (necessary relaxation). Deleting a mask contained in another of the same order keeps cover feasibility, since covers only require unions. Group equal orders and retain remaining multiplicities.

A state is (uncovered bitset U, remaining owner multiplicities C). Success iff U is empty; failure if no owners remain, the union of available banks misses U, or the sum of maximal restricted mask sizes is smaller than |U|. Otherwise choose one uncovered position with fewest covering choices. Any valid cover contains an available mask through that pivot; branch on its order and bitset, decrement multiplicity, subtract covered positions, and recurse. This exact branching avoids Cartesian-product enumeration and memoizes failed states. A bound of 700 expanded nodes per test returns UNKNOWN rather than failure; unknown tests retain the root. All tests are independent necessary conditions for a physical cover; across different q the chosen u may still be incompatible. Independent verification by complete OR propagation on 1309 small random instances exactly agrees.

## Archive lenses; relation and scope

- [Cartan determinant keys](https://github.com/eliottcassidy2000/math/commit/348f3a60164c4cec98c2bbe6fac4cff525b6ec05): the old tournament recurrence discusses determinants 2 and 3 at A_1,A_2. The entire A_{d-1} family occurs here as an *actual inverse kernel*, rather than matching two constants. Could the lower-rank tournament observer realize this Gram kernel, including its Smith factors?
- [PG(2,F_2) and PG(2,F_4) staircase](https://github.com/eliottcassidy2000/math/commit/459402ec016781c0bac519837f96486a3b26df28): the 7/21 finite-plane counts and the 13 of PG(2,F_3) are a numerical adjacency to d=7 and spread 13, not an explanation of Chan–Pak. The genuine new relation is that every entry of the fold kernel is a count of interval endpoint pairs spanning an ordered pair of sites. Can a larger incidence design replace those intervals without losing its modular sign?
- [Bass, Laplacian and the even-graph/sandpile lens](https://github.com/eliottcassidy2000/math/commit/f9d3b386daaa9aaa047ff06ab2f6e60a4521417b): the old graph-Laplacian interpretation motivates reading cokernels, not identifying the Bass factorization with an integral cut/cycle splitting. Here K is the explicit scaled Green kernel of a Dirichlet path, with cokernel (Z/d)^(d-2). A determinant-only observer would not distinguish individual invariant factors unless its inverse chart is retained.

Supporting layers consulted: [branching vs torsion](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/torsion-quotient-forks/archive-notes.md), [7 atlas](https://github.com/eliottcassidy2000/numerology/blob/main/7/README.md), [projective signed quadratic read](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/projective-signed-quadratic-register.md). Unlike the projective trace-class read, here the signed rational folding retains the full local covariance. Different physical ratios with the same signed residue and folded distances may still give different normalized overlaps because pq is retained separately. In the mask bank we retain a shared witness, not just its lifted cardinalities.

Peer result: [q-ary clock exceptional Smith line](https://github.com/eliottcassidy2000/each-problem/commit/8d1e187f244293c2545fe2eca21fb3a9a81f69fb) distinguishes a trace from the full integral Smith data; our type-A inverse has exactly d-2 torsion factors even though det K is one scalar. Another useful comparison is [strong anchor rank](https://github.com/eliottcassidy2000/each-problem/commit/5e35484ac976b9fab1268b6d38d4fffc058e1e58), where fusing neighbor rows can conceal which positions are distinct. The residue mask pivot keeps positions before replacing equivalent owners by their multiplicities. Neither comparison proves runner existence in the unresolved full class.

Independent peer response during this run: [exact uncovered-antichain mask method](https://github.com/eliottcassidy2000/each-problem/commit/676658d3f347ed96280157e8554bb8611d4a52db). It gives the c=3,q=7, all six orders 3 obstruction (capacity 18 for 9 marks, actual max 8). Our literal-mask implementation independently reproduces the seven maximal masks: one 3-bit mask and six singleton masks, pairwise disjoint. Complete OR propagation through 1..6 owners gives maximum sizes 3,4,5,6,7,8 and 7,28,63,98,119,126 union states respectively (allowing repeated choices). The pivot search rejects in 4 nodes. The peer's antichain is a useful complementary dynamic program for future cross-grid CRT compatibility; our sweep is specifically one denominator at a time with an explicit unknown budget.

**Next multi-grid exactness criterion.** For fixed outside order m, let a mask on denominator q retain the entire allowed residue set mod mq (not one arbitrarily selected residue). A choice of one mask from each of several denominator banks is realized by one physical integer u iff representatives can be chosen whose pairwise differences are divisible by m*gcd(q_i,q_j); this is precisely generalized CRT. The combined mask can be generated by iterated CRT over these residue sets, or equivalently from one period m*lcm(q_i). The latter may be huge, while the former can merge equal partial mask/state pairs. Even a common residue can be used by multiple owners of the same order without forcing equal physical speeds: arbitrary positive multiples of the common period separate their u values. This proves exact compatibility for the finite marked points, not sufficiency for full-circle covering.

The subsequent [folded doubling edge-cover result](https://github.com/eliottcassidy2000/each-problem/blob/7cca8adbf8ebb1ff95609cc75d6f4294d105441d/lonely-runner/two-band-masks-folded-doubling-edge-cover.md) gives the q=11 analogue with c=3: the six owners can cover only 14 of 15. Independently our OR propagation gives union-state counts 11,66,213,425,555,576 with maxima 5,7,9,11,13,14; pivot rejection uses 25 nodes. This is an instance where the folded modular doubling graph actually accounts for literal masks, not merely the same numeric constant.

## Replay

Save input 504 bank as final504.out. Each program below is standalone except verify505.py imports definitions from masks505.py and combine505.py combines range results. Run parallel505.py with ranges [0,461), [461,524), [524,586), [586,648), [648,710), [710,772), [772,828); rename part505-0.out to prefix505.out, then run combine505.py. The first range was checkpointed from the sequential masks505.py run; the other six ranges ran independently with identical search settings. This partition is purely computational and no type is omitted. No new Lean kernel claim is made.

### fold505.py

```python
from fractions import Fraction as F
from math import gcd
from random import Random
def fold(k,d):
 r=k%(2*d)
 return (r,1) if r<=d else (2*d-r,-1)
def J_num(p,q,a,d):
 g=gcd(p,q);p//=g;q//=g
 P,sg=fold(a*p,d);Q,sh=fold(a*q,d)
 return F(a*a,d*d)+F(sg*sh*min(P,Q)*(d-max(P,Q)),d*d*p*q)
def direct(p,q,a,d):
 # enumerate exact interval endpoints on denominator 2dpq
 M=2*d*p*q
 E={0,M}
 for v in [p,q]:
  step=M//v;h=a*step//(2*d)
  for j in range(v):
   E.add((j*step+h)%M);E.add((j*step-h)%M)
 E=sorted(E)
 z=0
 for l,r in zip(E,E[1:]):
  x=l+r
  if all(d*min(x*v%(2*M),(-x*v)%(2*M))<=a*M for v in [p,q]):z+=r-l
 return F(z,M)
rng=Random(505)
for i in range(5000):
 d=rng.randint(2,60);a=rng.randint(1,d-1);p=rng.randint(1,70);q=rng.randint(1,70)
 assert J_num(p,q,a,d)==direct(p,q,a,d),(p,q,a,d,J_num(p,q,a,d),direct(p,q,a,d))
for d in range(2,80):
 n=d-1
 K=[[min(i,j)*(d-max(i,j)) for j in range(1,d)] for i in range(1,d)]
 for i in range(n):
  for j in range(n):
   v=2*K[i][j]-(K[i-1][j] if i else 0)-(K[i+1][j] if i+1<n else 0)
   assert v==d*(i==j)
print('5000 exact arc checks; path inverse d=2..79')

```

### cross505.py

```python
from fractions import Fraction as F
from math import gcd
from itertools import combinations
d=7;floor=F(1,1000)
# all cross penalties >=floor imply pq <= floor(d²/4)/(d²*floor)
cap=int(F((d*d)//4,d*d)/floor)
P=[p for p in range(1,cap+1) if 1<=p%(2*d)<d]
Q=[q for q in range(1,cap+1) if d<q%(2*d)<2*d]
def pen(p,q):
 x=p%(2*d);y=2*d-q%(2*d)
 return F(min(x,y)*(d-max(x,y)),d*d*p*q)
edges={(p,q):pen(p,q) for p in P for q in Q if gcd(p,q)==1 and p*q<=cap and pen(p,q)>=floor}
levels=sorted(set(edges.values()))
def find(t,n=7):
 # smaller signed side chosen first, so at most 3 points in its list.
 for reverse in [False,True]:
  adj={}
  for (p,q),v in edges.items():
   if v<t:continue
   a,b=(q,p) if reverse else (p,q)
   adj.setdefault(a,set()).add(b)
  for k in range(1,n//2+1):
   vertices=[a for a,b in adj.items() if len(b)>=n-k]
   for S in combinations(vertices,k):
    if any(gcd(a,b)>1 for a,b in combinations(S,2)):continue
    N=set.intersection(*(adj[a] for a in S))
    if len(N)<n-k:continue
    def clique(N,V,r):
     if not r:return V
     while len(N)>=r:
      a=N.pop()
      z=clique({b for b in N if gcd(a,b)==1},V+[a],r-1)
      if z:return z
     return None
    T=clique(N,[],n-k)
    if T:return (T,S) if reverse else (S,T)
 return None
l=0;r=len(levels)
assert find(levels[0])
while r-l>1:
 m=(l+r)//2
 if find(levels[m]):l=m
 else:r=m
t=levels[l];print(cap,len(edges),len(levels),t,find(t),levels[r] if r<len(levels) else 'above max',F(6,49)-t)

```

### cross505c.py

```python
from fractions import Fraction as F
from math import gcd
from itertools import combinations
d=7;floor=F(1,1000)
# all cross penalties >=floor imply pq <= floor(d²/4)/(d²*floor)
cap=int(F((d*d)//4,d*d)/floor)
P=[p for p in range(1,cap+1) if 1<=p%(2*d)<d]
Q=[q for q in range(1,cap+1) if d<q%(2*d)<2*d]
def pen(p,q):
 x=p%(2*d);y=2*d-q%(2*d)
 return F(min(x,y)*(d-max(x,y)),d*d*p*q)
edges={(p,q):pen(p,q) for p in P for q in Q if gcd(p,q)==1 and p*q<=cap and pen(p,q)>=floor}
levels=sorted(set(edges.values()))
def find(t,n=7):
 # smaller signed side chosen first, so at most 3 points in its list.
 for reverse in [False,True]:
  adj={}
  for (p,q),v in edges.items():
   if v<t:continue
   a,b=(q,p) if reverse else (p,q)
   adj.setdefault(a,set()).add(b)
  for k in range(1,n//2+1):
   vertices=[a for a,b in adj.items() if len(b)>=n-k]
   for S in combinations(vertices,k):
    if any(gcd(a,b)>1 for a,b in combinations(S,2)):continue
    N=set.intersection(*(adj[a] for a in S))
    if len(N)<n-k:continue
    def clique(N,V,r):
     if not r:return V if max((*S,*V))<=13*min((*S,*V)) else None
     while len(N)>=r:
      a=N.pop()
      z=clique({b for b in N if gcd(a,b)==1},V+[a],r-1)
      if z:return z
     return None
    T=clique(N,[],n-k)
    if T:return (T,S) if reverse else (S,T)
 return None
l=0;r=len(levels)
assert find(levels[0])
while r-l>1:
 m=(l+r)//2
 if find(levels[m]):l=m
 else:r=m
t=levels[l];print(cap,len(edges),len(levels),t,find(t),levels[r] if r<len(levels) else 'above max',F(6,49)-t)

```

### masks505.py

```python
from itertools import combinations
from functools import lru_cache
from math import gcd
from collections import Counter
import time
B=list(combinations(range(1,13),6))
rows=[(int(z[0]),tuple(map(int,z[1:-1])),int(z[-1],16)) for line in open('final504.out') if(z:=line.split())]
@lru_cache(None)
def mark(q,b):
 return tuple(a for a in range(1,q//2+1) if all(25*min((a*v)%q,(-a*v)%q)>2*q for v in b))
@lru_cache(maxsize=30000)
def bank(c,m,q,A):
 # Build on m sheets then replicate c/m times, retaining actual u modulo mq.
 masks=set()
 for u in range(m*q):
  if gcd(u,m)!=1:continue
  v=0
  for i,a in enumerate(A):
   x=0
   for j in range(m):
    t=u*(a+q*j)%(m*q)
    if 25*min(t,m*q-t)<=2*m*q:x|=1<<j
   y=0
   for j in range(c//m):y|=x<<(j*m)
   v|=y<<(i*c)
  masks.add(v)
 # Remove dominated masks only if small.
 masks=sorted(masks,key=int.bit_count,reverse=True)
 if len(masks)<300:
  keep=[]
  for v in masks:
   if not any(v&w==v for w in keep):keep.append(v)
  masks=keep
 N=c*len(A)
 union=0
 for v in masks:union|=v
 lists=[[] for _ in range(N)]
 for v in masks:
  w=v
  while w:
   bit=w&-w;w-=bit;lists[bit.bit_length()-1].append(v)
 return tuple(masks),tuple(map(tuple,lists)),union
def solve(c,ms,q,A,limit=1000):
 n=c*len(A);full=(1<<n)-1
 banks=[bank(c,m,q,A) for m in ms]
 # compressed identical order groups, allow independently chosen u even repeated
 types=tuple(sorted(set(ms)));counts=tuple(ms.count(m) for m in types)
 banks=[bank(c,m,q,A) for m in types]
 calls=0;memo=set();unknown=False
 def rec(U,C):
  nonlocal calls,unknown
  if U==0:return True
  if not any(C):return False
  state=(U,C)
  if state in memo:return False
  if calls>=limit:unknown=True;return False
  calls+=1
  active=[i for i,x in enumerate(C) if x]
  union=0;cap=0
  for i in active:
   union|=banks[i][2]
   cap+=C[i]*max((U&v).bit_count() for v in banks[i][0])
  if U&union!=U or cap<U.bit_count():memo.add(state);return False
  # pivot bit fewest covering choices
  best=None;w=U
  while w:
   b=w&-w;w-=b;j=b.bit_length()-1
   size=sum(len(banks[i][1][j]) for i in active)
   if best is None or size<best[0]:best=(size,j)
   if size==1:break
  j=best[1]
  choices=[]
  for i in active:
   for v in banks[i][1][j]:choices.append(((U&v).bit_count(),i,v))
  choices.sort(reverse=True)
  for _,i,v in choices:
   C2=list(C);C2[i]-=1
   if rec(U&~v,tuple(C2)):return True
   if unknown:return False
  memo.add(state);return False
 ok=rec(full,counts)
 return (1 if ok else -1 if unknown else 0),calls
Q=[2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,18,20,21,24]
stat=Counter();out=[];start=time.monotonic()
for ir,(c,ms,mask) in enumerate(rows):
 # apply once per actual common-denominator mark group
 for q in Q:
  groups={};w=mask
  while w:
   bit=w&-w;w-=bit;i=bit.bit_length()-1
   A=mark(q,B[i])
   if A:groups[A]=groups.get(A,0)|bit
  for A,g in groups.items():
   stat['groups']+=1
   res,calls=solve(c,ms,q,A,limit=700)
   stat['nodes']+=calls;stat[res]+=1
   if res==0:mask&=~g;stat['removed']+=g.bit_count()
  if not mask:break
 if mask:out.append(f'{c} '+ ' '.join(map(str,ms))+f' {mask:x}')
 if ir%20==0:
  print(ir,stat,'time',round(time.monotonic()-start,2),'cache',bank.cache_info(),flush=True)
  open('masks505.partial','w').write('\n'.join(out)+'\n')
open('masks505.out','w').write('\n'.join(out)+'\n')
print('FINAL',len(out),len({s.split()[0] for s in out}),sum(int(s.split()[-1],16).bit_count() for s in out),stat,flush=True)

```

### parallel505.py

```python
from itertools import combinations
from functools import lru_cache
from math import gcd
from collections import Counter
import time,sys
LO,HI=map(int,sys.argv[1:3])
B=list(combinations(range(1,13),6))
rows=[(int(z[0]),tuple(map(int,z[1:-1])),int(z[-1],16)) for line in open('final504.out') if(z:=line.split())]
@lru_cache(None)
def mark(q,b):
 return tuple(a for a in range(1,q//2+1) if all(25*min((a*v)%q,(-a*v)%q)>2*q for v in b))
@lru_cache(maxsize=30000)
def bank(c,m,q,A):
 # Build on m sheets then replicate c/m times, retaining actual u modulo mq.
 masks=set()
 for u in range(m*q):
  if gcd(u,m)!=1:continue
  v=0
  for i,a in enumerate(A):
   x=0
   for j in range(m):
    t=u*(a+q*j)%(m*q)
    if 25*min(t,m*q-t)<=2*m*q:x|=1<<j
   y=0
   for j in range(c//m):y|=x<<(j*m)
   v|=y<<(i*c)
  masks.add(v)
 # Remove dominated masks only if small.
 masks=sorted(masks,key=int.bit_count,reverse=True)
 if len(masks)<300:
  keep=[]
  for v in masks:
   if not any(v&w==v for w in keep):keep.append(v)
  masks=keep
 N=c*len(A)
 union=0
 for v in masks:union|=v
 lists=[[] for _ in range(N)]
 for v in masks:
  w=v
  while w:
   bit=w&-w;w-=bit;lists[bit.bit_length()-1].append(v)
 return tuple(masks),tuple(map(tuple,lists)),union
def solve(c,ms,q,A,limit=1000):
 n=c*len(A);full=(1<<n)-1
 banks=[bank(c,m,q,A) for m in ms]
 # compressed identical order groups, allow independently chosen u even repeated
 types=tuple(sorted(set(ms)));counts=tuple(ms.count(m) for m in types)
 banks=[bank(c,m,q,A) for m in types]
 calls=0;memo=set();unknown=False
 def rec(U,C):
  nonlocal calls,unknown
  if U==0:return True
  if not any(C):return False
  state=(U,C)
  if state in memo:return False
  if calls>=limit:unknown=True;return False
  calls+=1
  active=[i for i,x in enumerate(C) if x]
  union=0;cap=0
  for i in active:
   union|=banks[i][2]
   cap+=C[i]*max((U&v).bit_count() for v in banks[i][0])
  if U&union!=U or cap<U.bit_count():memo.add(state);return False
  # pivot bit fewest covering choices
  best=None;w=U
  while w:
   b=w&-w;w-=b;j=b.bit_length()-1
   size=sum(len(banks[i][1][j]) for i in active)
   if best is None or size<best[0]:best=(size,j)
   if size==1:break
  j=best[1]
  choices=[]
  for i in active:
   for v in banks[i][1][j]:choices.append(((U&v).bit_count(),i,v))
  choices.sort(reverse=True)
  for _,i,v in choices:
   C2=list(C);C2[i]-=1
   if rec(U&~v,tuple(C2)):return True
   if unknown:return False
  memo.add(state);return False
 ok=rec(full,counts)
 return (1 if ok else -1 if unknown else 0),calls
Q=[2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,18,20,21,24]
stat=Counter();out=[];start=time.monotonic()
for ir,(c,ms,mask) in enumerate(rows[LO:HI],LO):
 # apply once per actual common-denominator mark group
 for q in Q:
  groups={};w=mask
  while w:
   bit=w&-w;w-=bit;i=bit.bit_length()-1
   A=mark(q,B[i])
   if A:groups[A]=groups.get(A,0)|bit
  for A,g in groups.items():
   stat['groups']+=1
   res,calls=solve(c,ms,q,A,limit=700)
   stat['nodes']+=calls;stat[res]+=1
   if res==0:mask&=~g;stat['removed']+=g.bit_count()
  if not mask:break
 if mask:out.append(f'{c} '+ ' '.join(map(str,ms))+f' {mask:x}')
 if ir%20==0:
  print(ir,stat,'time',round(time.monotonic()-start,2),'cache',bank.cache_info(),flush=True)
  open(f'part505-{LO}.partial','w').write('\n'.join(out)+'\n')
open(f'part505-{LO}.out','w').write('\n'.join(out)+'\n')
print('FINAL',len(out),len({s.split()[0] for s in out}),sum(int(s.split()[-1],16).bit_count() for s in out),stat,flush=True)

```

### verify505.py

```python
from itertools import product
from random import Random
exec(open('masks505.py').read().split('Q=[2,3,4,')[0])
rng=Random(1505)
N=0
for _ in range(1500):
 c=rng.randint(1,7);q=rng.randint(2,8)
 A=tuple(a for a in range(1,q//2+1) if rng.random()<.7)
 if not A:continue
 ms=tuple(sorted(rng.choice([m for m in range(1,c+1) if c%m==0]) for _ in range(rng.randint(1,4))))
 masks=[]
 for m in ms:
  S=set()
  for u in range(m*q):
   if gcd(u,m)!=1:continue
   z=sum(1<<(i*c+j) for i,a in enumerate(A) for j in range(c) if 25*min(u*(a+q*j)%(m*q),-u*(a+q*j)%(m*q))<=2*m*q)
   S.add(z)
  masks.append(S)
 full=(1<<(c*len(A)))-1;D={0}
 for S in masks:D={a|b for a in D for b in S}
 expected=full in D
 actual,calls=solve(c,ms,q,A,limit=100000)
 assert actual!=-1 and bool(actual)==expected,(c,ms,q,A,actual,expected)
 N+=1
print(N,'independent full OR replays')

```

### combine505.py

```python
from hashlib import sha256
from ast import literal_eval
from collections import Counter
from pathlib import Path
import re
def read(p):
 return {tuple(map(int,z[:-1])):int(z[-1],16) for l in open(p) if (z:=l.split())}
old=read('final504.out');keys=list(old);new={}
parts=[(0,461,'prefix505.out'),(461,524,'part505-461.out'),(524,586,'part505-524.out'),(586,648,'part505-586.out'),(648,710,'part505-648.out'),(710,772,'part505-710.out'),(772,828,'part505-772.out')]
for l,r,p in parts:
 x=read(p)
 assert set(x)<=set(keys[l:r]) and all(v&old[k]==v for k,v in x.items())
 new.update(x)
 print(l,r,len(x),sum(v.bit_count() for v in x.values()),sum(old[k].bit_count() for k in keys[l:r])-sum(v.bit_count() for v in x.values()))
s=''.join(' '.join(map(str,k))+f' {v:x}\n' for k,v in new.items())
open('final505.out','w').write(s)
print('FINAL',len(new),len({k[0] for k in new}),max(k[0] for k in new),sum(v.bit_count() for v in new.values()),len(s),sha256(s.encode()).hexdigest())

```

## Full mask sweep result

All 828 input types traversed, with q in {2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,18,20,21,24}. Grouped tests by the actual root numerator set. There were 115,890 nonempty tests: 81,194 affirmative covers in the relaxed finite model, 5,502 exact rejections, 29,194 node-budget unknowns (retained unless independently rejected). Total expanded nodes 21,792,711. The input 493,057 named base/order pairs falls to **159,652** (333,405 rejected), 641 types and 52 scales, largest 112. [Verified survivor bank](https://github.com/eliottcassidy2000/each-problem/blob/d48c8917ba674fe6efb68a71c69f9719d91a90df/research-ledgers/riemann-math-archive-20261223/505-six-anchor-literal-mask-bank.txt), SHA256 ebd8d7f81e909e0493eae0f48b19d7094f511e413a922166ce08f10fc774266a, same encoding as 504. The reductions by the seven half-open ranges are 219021,29493,26444,25476,10546,13655,8770. All budget-unknown tests were kept; an affirmative relaxed mask cover need not be compatible across denominators or cover the continuum. The 333,405 rejections do not rely on the capacity test being sufficient.

Next: resolve unknown masks with an antichain or stronger pivot, then apply the CRT-coupled multi-denominator test (keeping residue witnesses, not just union masks).
