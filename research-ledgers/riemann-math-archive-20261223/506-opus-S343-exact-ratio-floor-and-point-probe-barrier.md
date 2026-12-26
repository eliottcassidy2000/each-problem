# Transfer 506 — the exact ratio-floor staircase and the finite-probe blind spot

Frozen source: [opus S343 / THM-965](https://github.com/eliottcassidy2000/math/commit/37b0476dc86dfdee9b867386037374298e0beccd), index 4070. Its two-variable folded identity at margin 1/14 is correct (sum fold minus difference fold), and is a special case of the signed Cartan kernel at all rational margins in [505](https://github.com/eliottcassidy2000/each-problem/commit/689fe68eb7ff3c11c29da3c8ac4ce99e67079d71). The source's finite ratio table does not itself prove that a finite search suffices for *every* ratio cap. We now solve that minimization exactly, including the infinite staircase accumulating at ratio one.

## 1. Sharp ratio floor at every cap

Let d>=2 be an integer, margin 1/(2d), and let J(p,q) denote the overlap of two bad arcs for coprime p>q>0. Write P(p,q)=1/d²-J(p,q). This is the negative of the centered overlap. By 505, write the residues of p,q modulo 2d as folded distances x,y in [0,d] with sign in each half, then

    P(p,q) = -sgn(p)sgn(q) min(x,y)(d-max(x,y))/(d² p q).

For a ratio bound R=1+epsilon>1, choose q0 as the smallest positive integer >=2/epsilon with q0+1 divisible by lcm(2,d). Then p0=q0+2 is coprime to q0, the pair straddles a multiple of d, and its positive penalty is

    T0=(d-1)/(d² q0(q0+2)).

This is an actual integer pair at ratio<=R. If a pair has a penalty larger than T0, its difference delta=p-q satisfies

    pq >= delta²(1+epsilon)/epsilon²,
    P <= 1/(4pq),
    delta² <= epsilon²/(4(1+epsilon) T0).

For each integer delta from 2 through the integer square-root of the last bound, the sign/weight of the folded numerator is periodic in q with modulus L=lcm(2d,delta); coprimality is also periodic since gcd(q,p)=gcd(q,delta). In each unit residue class modulo delta appearing in that L-period, choose the smallest q>=ceil(delta/epsilon) with the class. It maximizes any positive penalty in the class because only 1/(q(q+delta)) varies monotonically. Compare these finitely many penalties with T0. This gives the exact floor rho_d(R)=1/d²-max P for **all** R>1, not just integer or tabulated cap values. The delta=1 case cannot have positive penalty: opposite signs require crossing a multiple of d with neither endpoint at it.

### Infinite near-one staircase

For epsilon<=1/(10d), the gap-two candidate above is always optimal. To see this, if delta<d and the pair has positive penalty, it straddles exactly one multiple of d with distances u,v>=1, u+v=delta. Its kernel numerator is min(u,v)(d-max(u,v)) <= (d-1)delta/2. If delta>=d, the generic bound d²/4 is also <=(d-1)delta/2. Thus for every delta>=3,
    
    d² P / epsilon² <= (d-1)/(6(1+epsilon)).

Meanwhile q0<2/epsilon+2d, so the gap-two penalty gives strictly

    d² T0 / epsilon² > (d-1)/((2+2d epsilon)(2+(2d+2)epsilon))
                    >= (d-1)/(2.2*2.3) > (d-1)/6.

Among gap-two negative folds, the center must be a multiple of d and q must be odd, exactly the arithmetic progression used in q0. Thus the infinitely many breakpoints accumulating at R=1 are explicit; independent pair overlaps tend to 1/d² but no fixed pair at ratio one models that limit.

At d=7 this extends to epsilon<=1/13: the largest K/delta² for delta>=3 is at most 5/8 (delta3: K<=5; delta4: K<=10; delta>=5: K<=12). Compare 6/((2+14epsilon)(2+16epsilon)) with 5/(8(1+epsilon)). The strict inequality is 28-252epsilon-1120epsilon²>0, valid throughout this interval. Here q0 is the least q≡13 (mod14) with q>=2/epsilon.

For 14/13<=R<=13, the gap-two witness 29/27 at R=14/13 gives penalty 6/(49*27*29). Any pair improving it must have pq<=1566; scanning the 198 pairs in that range with adequate penalty and gcd1 yields exactly these 13 record thresholds (use the last row with ratio<=R):

| ratio threshold | exact floor |
|---|---|
|29/27|37/1827|
|37/33|173/8547|
|23/20|13/644|
|15/13|9/455|
|17/12|1/51|
|16/11|3/154|
|17/11|25/1309|
|8/5|1/56|
|9/5|1/63|
|10/3|1/70|
|11/3|1/77|
|12|1/84|
|13|1/91|

The finite cutoff and the near-one exact formula jointly prove the entire staircase on (1,13]. In particular integer caps 2,3,5,8,13 give 1/63,1/63,1/77,1/77,1/91. 300 independent bounded full-pair replays, 69 general near-one and 100 near-seven tests are included. These pair minima are exact; adding them under the ratio product restriction still needs the Pareto allocation of 504 (not merely six independent minima) and a separate physical window-selection argument.

## 2. Finite-point probe barrier in the six-anchor bank

Input [505 bank](https://github.com/eliottcassidy2000/each-problem/blob/d48c8917ba674fe6efb68a71c69f9719d91a90df/research-ledgers/riemann-math-archive-20261223/505-six-anchor-literal-mask-bank.txt): 159,652 root/order pairs, 641 types. Exactly **118,789 pairs in 131 types contain an order-one outsider**; the remaining 40,863 pairs in 510 types have no order one.

**No finite point bank alone can ever exclude an unbounded order-one outsider**, even if the probed points are irrational and chosen in the actual strict base-good region. Given finitely many base coordinates x_i, at physical time (x_i+j)/c an order-one owner w=cu reads u*x_i modulo 1, independent of the sheet j. For any finite set of real x_i, any margin h>0, and any required lower bound U on u, there is an integer u>U with ||u x_i||<h for all i. Proof: take L>U integral, partition the unit tori of the finite set into boxes of side 1/K<h, and compare K^r+1 points kL(x_1,...,x_r) mod 1. Two share a box. Their positive difference u is a multiple of L at least L, yielding the inequalities. Thus one owner covers every point in the bank, all sheets, while satisfying any finite lower bound and avoiding any finite set of forbidden speeds. For rational grids, simply take u divisible by the common denominator.

The proof also applies to finite adaptively generated tests on the branch in which the order-one outsider covers every point: after finitely many queries one fixed arbitrarily large integer realizes that branch. It does **not** say any one integer covers a continuum, nor that a method using interval widths or bounded numerators cannot exclude the type. Indeed the order-one outsider has global bad mass precisely 4/25 at this margin. The point test throws that information away, and a continuum-width/mean or an independent physical numerator bound is necessary. This explains at least 74% of the remaining bank's resistance to purely finite rational probes.

## 3. Joint CRT cover and larger denominators

Two grids with denominators q,t and marked sets A,Z have a literal compatibility register modulo G=m*gcd(q,t) for each order m. Construct each local bitmask for u mod mq (respectively mt) with gcd(u,m)=1. Group masks by u mod G, keeping all distinct possibilities in each group. Concatenate one mask from each common residue group: generalized CRT guarantees joint realization, and every common u gives such a pair. Dominated union masks may then be discarded for that owner; the remaining multiset cover pivot is the exact test from 505. This builds the bank without scanning m*lcm(q,t) uniformly and explains why independently optimal phase masks are insufficient. If the bank has more than 3000 unique masks or the pivot visits 200 nodes, retain unknown. Nine q-pairs used: (7,9),(7,8),(8,9),(7,10),(9,10),(8,11),(9,11),(10,11),(13,14), the last only c<=28. The tested roots had nonempty marked sets at both q and t. The first six partition outputs together retain all input rows; affirmative covers are physical for the *finite combined points*, not the full circle. The unresolved order-one stratum explains much of this: a single u is simultaneously valid across **any** finite number of grids.

A separate stronger single-grid sweep uses denominators 25,26,27,28,30,32,33,35,36,40,42,48,60, only scales c<=28 and no order-one owner. To construct a mask faster, write ua=q h+r. The sheet condition tests the radius at r+q k, with k=h+uj mod m. Allowed k form two integer intervals; each one maps back to j=(k-h)u^{-1} mod m. Replicate the m-bit mask across c/m sheets. This stresses all numerator phases without a scan of every j per u,a. Banks over 2500 unique masks or 400 expanded pivot nodes are unresolved and retained. A separate direct comparison of 599 random small banks checks both the joint CRT concatenation and the modular-inverse enumeration against complete raw u enumeration (maximal masks exactly equal).

## 4. Archive lenses and peer bridges

- [Morgan–Voyce/Fibonacci interval spectrum](https://github.com/eliottcassidy2000/math/commit/8b73fd950c1442dc91cfdda4413718d46d084087): the archive's reciprocal-sum / coefficient read is distinct from the named eigenvalues. Here too, the explicit folded eigen-kernel alone is not the minimizing ratio; the extra periodic delta register determines the staircase. Could the ratio record denominators be organized by a continuant similar to the Morgan–Voyce recurrence?
- [Joukowski/De Moivre fold](https://github.com/eliottcassidy2000/math/commit/009e84522d0db7720cf91030e68f47f8fa2b9eb5): inverse pairs map to the same folded distance in the circle analogy, but signs in the present fold decide positive versus negative covariance. The archive's suggested Lee–Yang argument is not a proof; here sign and denominator are exact. Is there a corresponding signed fold for a ternary measure (three-way overlaps), with a finite ratio certificate?
- [Farey-grid reach and reciprocal fractions](https://github.com/eliottcassidy2000/math/commit/45b7ca3235c4320fa321153560e68db7e218ee95): distinct fractions rather than rectangle count control the finite grid. Its numerical capacity condition is necessary, not generally sufficient for modular coverage. Here every gcd condition and residue is kept before constructing the floor record; the finite probe barrier is the opposite direction of that count. Can Stern–Brocot children track exactly which consecutive ratio thresholds drop the floor?

Consulted [residue alias vs exact return](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-alias-vs-exact-return/archive-notes.md), [29 atlas](https://github.com/eliottcassidy2000/numerology/blob/main/29/README.md) (29/27 here is a literal ratio, not a transfer from the Gilbreath cone or elliptic fiber), and [repeated-sum frontier](https://github.com/eliottcassidy2000/translations/blob/main/additive-seam/a203069-odd-sum-frontier-and-empty-direction-closure.md). The last uses one consistent repeated-label gate; the two-grid masks similarly must retain one compatible residue for a common owner. This is a structural analogy, not a shared proof.

Peer [delayed local residue chart](https://github.com/eliottcassidy2000/absolute-shtuka/commit/e5dd07b04d773239d87516bc4b6c43d8af53) distinguishes independently readable pieces from a shared phase. Our local CRT mask uses exactly a common gcd residue, while the order-one point barrier proves that any finite read may still be realized by a huge unwanted parameter. [Period compression](https://github.com/eliottcassidy2000/each-problem/commit/e9853202e95a320004ba56beefaa11a32fdf77bb) gives nearby finite drift-side tests: here fixing delta likewise leaves a periodic numerator and a monotone denominator. Neither is a global shtuka or runner proof.

## 5. Completed numerical receipts and bounded continuation

Full two-grid sweep (six partitions [0,100), [100,200), [200,300), [300,400), [400,500), [500,641)): 32,825 tests, 27,219 affirmative joint covers, 5,606 budget unknowns, 1,169,720 expanded nodes, no exact rejections. In particular the two-grid conditions tested are not enough. This is compatible with the proved order-one barrier and does not establish that other tests cannot prune non-order-one rows.

Larger-grid sweep was checkpointed at input row ranges [0,100), [100,200), [200,211), [300,321), [400,401), [500,641). All remaining rows kept unchanged (not tested to completion in this receipt). Exact exclusions in these ranges: 490,91,37,22,0,0, total 640. The input 159,652 becomes **159,012 root/order pairs, 639 types, 52 scales, max112**. [Checkpoint bank](https://github.com/eliottcassidy2000/each-problem/blob/2bd0bdb2c87edd97c129493a20bbc8faa777ba30/research-ledgers/riemann-math-archive-20261223/506-six-anchor-partial-larger-grid-bank.txt), SHA256 547ad4c309524bdc30108ecf9d9dfa2c7bf7f19725233fd491d245f8e5e1f37d. There is no inference from timeouts. Continue the high-denominator filter for the non-order-one stratum, and use positive-length interval probes / physical bounds for order one rather than continuing increasingly expensive finite point scans.

## Replay

Save the 505 bank as final505.out. The envelope and verification scripts are independent. The q-pair tests use joint506.py and the six ranges indicated above. For the committed larger-grid checkpoint run large506b.py on precisely the six checkpoint ranges, renaming each resulting large506b-LO.out to snapshot506-LO.out, then snapshot506.py. The baseline larger-grid script large506.py is also included because verify506 imports its modular-inverse bank; it is not used to prune the published checkpoint. All branch bounds are expressly for the replay, not claims that a budget unknown represents a physical covering. No new Lean build.


### envelope506.py

```python
from fractions import Fraction as F
from math import gcd,lcm,isqrt
from random import Random
def P(d,p,q):
 assert gcd(p,q)==1 and p>q>0
 x=p%(2*d);y=q%(2*d)
 e=1 if x<=d else -1;f=1 if y<=d else -1
 x=min(x,2*d-x);y=min(y,2*d-y)
 return F(-e*f*min(x,y)*(d-max(x,y)),d*d*p*q)
def ceil(x):return -(-x.numerator//x.denominator)
def near(d,e):
 step=lcm(d,2)
 q=step*ceil((2/e+1)/step)-1
 return (q+2,q)
def optimum(d,e):
 p,q=near(d,e)
 best=(P(d,p,q),p,q)
 # any improvement has delta^2 <= e^2/(4(1+e)*P0)
 z=e**2/(4*(1+e)*best[0])
 D=isqrt(z.numerator//z.denominator)
 for delta in range(2,D+1):
  L=lcm(2*d,delta)
  qmin=ceil(F(delta)/e)
  for r in range(L):
   if gcd(r,delta)!=1:continue
   q=qmin+(r-qmin)%L;p=q+delta
   v=P(d,p,q)
   if v>best[0]:best=(v,p,q)
 return best,D
def brute(d,e):
 p,q=near(d,e);v=P(d,p,q);best=v
 cap=F(d*d//4,d*d)/v
 # if penalty > v, pq<=cap
 for q in range(1,isqrt(cap.numerator//cap.denominator)+1):
  for p in range(q+1,min(int(q*(1+e)),int(cap/q))+1):
   if gcd(p,q)==1:best=max(best,P(d,p,q))
 return best
rng=Random(506)
for _ in range(300):
 d=rng.randint(2,20);e=F(rng.randint(1,40),rng.randint(1,20))
 assert optimum(d,e)[0][0]==brute(d,e)
for d in range(2,25):
 for e in [F(1,10*d),F(1,20*d),F(1,100*d)]:
  assert optimum(d,e)[0][0]==P(d,*near(d,e))
for e in [F(i,1300) for i in range(1,101)]:
 assert optimum(7,e)[0][0]==P(7,*near(7,e))
# exact records for e>=1/13 through e<=12
d=7;e=F(1,13);p,q=near(d,e);v=P(d,p,q);cap=int(F(d*d//4,d*d)/v)
L=[]
for q in range(1,isqrt(cap)+1):
 for p in range(q+1,min(13*q,cap//q)+1):
  if gcd(p,q)==1 and P(d,p,q)>=v:
   L.append((F(p,q),P(d,p,q),p,q))
front=[];best=F(0)
for ratio,pen,p,q in sorted(L,key=lambda z:(z[0],-z[1])):
 if pen>best:best=pen;front.append((ratio,pen,p,q))
print('finite cap',cap,'pair count',len(L),'front size',len(front))
for ratio,pen,p,q in front:print(ratio,F(1,49)-pen,p,q)
print('300 exact bounded brute replays, 69 general near cases, 100 near-7 cases')
for R in [F(2),F(3),F(5),F(8),F(13)]:
 z,D=optimum(7,R-1)
 print('ratio cap',R,'floor',F(1,49)-z[0],'minimizer',z[1:],'delta cap',D)

```

### joint506.py

```python
from itertools import combinations
from functools import lru_cache
from math import gcd
from collections import Counter,defaultdict
import time,sys
B=list(combinations(range(1,13),6))
rows=[(int(z[0]),tuple(map(int,z[1:-1])),int(z[-1],16)) for line in open('final505.out') if(z:=line.split())]
LO,HI=map(int,sys.argv[1:3])
Q=[(7,9),(7,8),(8,9),(7,10),(9,10),(8,11),(9,11),(10,11),(13,14)]
@lru_cache(None)
def mark(q,b):
 return tuple(a for a in range(1,q//2+1) if all(25*min((a*v)%q,(-a*v)%q)>2*q for v in b))
@lru_cache(maxsize=4000)
def local(c,m,q,A,g):
 D=defaultdict(set)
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
  D[u%g].add(v)
 return D
@lru_cache(maxsize=5000)
def bank(c,m,q,A,t,Z):
 g=m*gcd(q,t)
 D,E=local(c,m,q,A,g),local(c,m,t,Z,g)
 n=c*len(A);N=n+c*len(Z)
 masks=set()
 for r,V in D.items():
  for v in V:
   for w in E.get(r,()): masks.add(v|(w<<n))
 masks=sorted(masks,key=int.bit_count,reverse=True)
 if len(masks)>3000:return None
 if len(masks)<300:
  keep=[]
  for v in masks:
   if not any(v&w==v for w in keep):keep.append(v)
  masks=keep
 union=0;lists=[[] for _ in range(N)]
 for v in masks:
  union|=v;w=v
  while w:
   bit=w&-w;w-=bit;lists[bit.bit_length()-1].append(v)
 return tuple(masks),tuple(map(tuple,lists)),union
def solve(c,ms,q,A,t,Z,limit=200):
 n=c*(len(A)+len(Z));full=(1<<n)-1
 types=tuple(sorted(set(ms)));counts=tuple(ms.count(m) for m in types)
 banks=[bank(c,m,q,A,t,Z) for m in types]
 if any(b is None for b in banks):return -2,0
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
stat=Counter();out=[];start=time.monotonic()
for ir,(c,ms,mask) in enumerate(rows[LO:HI],LO):
 for q,t in Q:
  if q==13 and c>28:continue
  groups={};w=mask
  while w:
   bit=w&-w;w-=bit;i=bit.bit_length()-1
   A=mark(q,B[i]);Z=mark(t,B[i])
   if A and Z:groups[A,Z]=groups.get((A,Z),0)|bit
  for (A,Z),g in groups.items():
   stat['groups']+=1
   res,calls=solve(c,ms,q,A,t,Z,limit=200)
   stat['nodes']+=calls;stat[res]+=1
   if res==0:mask&=~g;stat['removed']+=g.bit_count()
  if not mask:break
 if mask:out.append(f'{c} '+ ' '.join(map(str,ms))+f' {mask:x}')
 if ir%10==0:
  print(ir,stat,'time',round(time.monotonic()-start,2),'cache',bank.cache_info(),flush=True)
  open(f'part506-{LO}.partial','w').write('\n'.join(out)+'\n')
open(f'part506-{LO}.out','w').write('\n'.join(out)+'\n')
print('FINAL',len(out),len({s.split()[0] for s in out}),sum(int(s.split()[-1],16).bit_count() for s in out),stat,flush=True)

```

### large506.py

```python
from itertools import combinations
from functools import lru_cache
from math import gcd
from collections import Counter,defaultdict
import time,sys
B=list(combinations(range(1,13),6))
rows=[(int(z[0]),tuple(map(int,z[1:-1])),int(z[-1],16)) for line in open('final505.out') if(z:=line.split())]
LO,HI=map(int,sys.argv[1:3])
Q=[30,36,40,42,48,60,70,84]
@lru_cache(None)
def mark(q,b):
 return tuple(a for a in range(1,q//2+1) if all(25*min((a*v)%q,(-a*v)%q)>2*q for v in b))
@lru_cache(maxsize=2500)
def bank(c,m,q,A):
 n=c*len(A);M=m*q;H=2*M//25
 spread=sum(1<<(j*m) for j in range(c//m))
 masks=set()
 for u in range(M):
  if gcd(u,m)!=1:continue
  v=0;iv=pow(u,-1,m)
  for i,a in enumerate(A):
   h,r=divmod(u*a,q);x=0
   for k in range(max(0,(H-r)//q+1)):
    x|=1<<((k-h)*iv%m)
   for k in range(max(0,(M-H-r+q-1)//q),m):
    x|=1<<((k-h)*iv%m)
   v|=(x*spread)<<(i*c)
  masks.add(v)
 masks=sorted(masks,key=int.bit_count,reverse=True)
 if len(masks)>2500:return None
 if len(masks)<300:
  keep=[]
  for v in masks:
   if not any(v&w==v for w in keep):keep.append(v)
  masks=keep
 union=0;lists=[[] for _ in range(n)]
 for v in masks:
  union|=v;w=v
  while w:
   bit=w&-w;w-=bit;lists[bit.bit_length()-1].append(v)
 return tuple(masks),tuple(map(tuple,lists)),union
def solve(c,ms,q,A,limit=200):
 n=c*len(A);full=(1<<n)-1
 types=tuple(sorted(set(ms)));counts=tuple(ms.count(m) for m in types)
 banks=[bank(c,m,q,A) for m in types]
 if any(b is None for b in banks):return -2,0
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
stat=Counter();out=[];start=time.monotonic()
for ir,(c,ms,mask) in enumerate(rows[LO:HI],LO):
 for q in Q:
  if c>28:continue
  groups={};w=mask
  while w:
   bit=w&-w;w-=bit;i=bit.bit_length()-1
   A=mark(q,B[i])
   if A:groups[A]=groups.get(A,0)|bit
  for A,g in groups.items():
   stat['groups']+=1
   res,calls=solve(c,ms,q,A,limit=150)
   stat['nodes']+=calls;stat[res]+=1
   if res==0:mask&=~g;stat['removed']+=g.bit_count()
  if not mask:break
 if mask:out.append(f'{c} '+ ' '.join(map(str,ms))+f' {mask:x}')
 if ir%10==0:
  print(ir,stat,'time',round(time.monotonic()-start,2),'cache',bank.cache_info(),flush=True)
  open(f'large506-{LO}.partial','w').write('\n'.join(out)+'\n')
open(f'large506-{LO}.out','w').write('\n'.join(out)+'\n')
print('FINAL',len(out),len({s.split()[0] for s in out}),sum(int(s.split()[-1],16).bit_count() for s in out),stat,flush=True)

```

### large506b.py

```python
from itertools import combinations
from functools import lru_cache
from math import gcd
from collections import Counter,defaultdict
import time,sys
B=list(combinations(range(1,13),6))
rows=[(int(z[0]),tuple(map(int,z[1:-1])),int(z[-1],16)) for line in open('final505.out') if(z:=line.split())]
LO,HI=map(int,sys.argv[1:3])
Q=[25,26,27,28,30,32,33,35,36,40,42,48,60]
@lru_cache(None)
def mark(q,b):
 return tuple(a for a in range(1,q//2+1) if all(25*min((a*v)%q,(-a*v)%q)>2*q for v in b))
@lru_cache(maxsize=2500)
def bank(c,m,q,A):
 n=c*len(A);M=m*q;H=2*M//25
 spread=sum(1<<(j*m) for j in range(c//m))
 masks=set()
 for u in range(M):
  if gcd(u,m)!=1:continue
  v=0;iv=pow(u,-1,m)
  for i,a in enumerate(A):
   h,r=divmod(u*a,q);x=0
   for k in range(max(0,(H-r)//q+1)):
    x|=1<<((k-h)*iv%m)
   for k in range(max(0,(M-H-r+q-1)//q),m):
    x|=1<<((k-h)*iv%m)
   v|=(x*spread)<<(i*c)
  masks.add(v)
 masks=sorted(masks,key=int.bit_count,reverse=True)
 if len(masks)>2500:return None
 if len(masks)<300:
  keep=[]
  for v in masks:
   if not any(v&w==v for w in keep):keep.append(v)
  masks=keep
 union=0;lists=[[] for _ in range(n)]
 for v in masks:
  union|=v;w=v
  while w:
   bit=w&-w;w-=bit;lists[bit.bit_length()-1].append(v)
 return tuple(masks),tuple(map(tuple,lists)),union
def solve(c,ms,q,A,limit=200):
 n=c*len(A);full=(1<<n)-1
 types=tuple(sorted(set(ms)));counts=tuple(ms.count(m) for m in types)
 banks=[bank(c,m,q,A) for m in types]
 if any(b is None for b in banks):return -2,0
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
stat=Counter();out=[];start=time.monotonic()
for ir,(c,ms,mask) in enumerate(rows[LO:HI],LO):
 for q in Q:
  if c>28 or 1 in ms:break
  groups={};w=mask
  while w:
   bit=w&-w;w-=bit;i=bit.bit_length()-1
   A=mark(q,B[i])
   if A:groups[A]=groups.get(A,0)|bit
  for A,g in groups.items():
   stat['groups']+=1
   res,calls=solve(c,ms,q,A,limit=400)
   stat['nodes']+=calls;stat[res]+=1
   if res==0:mask&=~g;stat['removed']+=g.bit_count()
  if not mask:break
 if mask:out.append(f'{c} '+ ' '.join(map(str,ms))+f' {mask:x}')
 if ir%10==0:
  print(ir,stat,'time',round(time.monotonic()-start,2),'cache',bank.cache_info(),flush=True)
  open(f'large506b-{LO}.partial','w').write('\n'.join(out)+'\n')
open(f'large506b-{LO}.out','w').write('\n'.join(out)+'\n')
print('FINAL',len(out),len({s.split()[0] for s in out}),sum(int(s.split()[-1],16).bit_count() for s in out),stat,flush=True)

```

### verify506.py

```python
from random import Random
from math import gcd,lcm
from itertools import product
import sys
sys.argv=['verify','0','0']
d={};exec(open('joint506.py').read().split('stat=Counter();')[0],d)
e={};exec(open('large506.py').read().split('stat=Counter();')[0],e)
rng=Random(506);N=0
for _ in range(800):
 c=rng.randint(1,9);q=rng.randint(2,10);t=rng.randint(2,10)
 A=tuple(a for a in range(1,q//2+1) if rng.random()<.6)
 Z=tuple(a for a in range(1,t//2+1) if rng.random()<.6)
 if not A or not Z:continue
 m=rng.choice([i for i in range(1,c+1) if c%i==0])
 def limb(u,q,A):
  return sum(1<<(i*c+j) for i,a in enumerate(A) for j in range(c) if 25*min(u*(a+q*j)%(m*q),-u*(a+q*j)%(m*q))<=2*m*q)
 def maximal(S):
  return {v for v in S if not any(v!=w and v&w==v for w in S)}
 X={limb(u,q,A) for u in range(m*q) if gcd(u,m)==1}
 Y={limb(u,q,A)|(limb(u,t,Z)<<(c*len(A))) for u in range(m*lcm(q,t)) if gcd(u,m)==1}
 assert maximal(X)==maximal(set(e['bank'](c,m,q,A)[0]))
 assert maximal(Y)==maximal(set(d['bank'](c,m,q,A,t,Z)[0]))
 N+=1
print(N,'direct physical residue-bank comparisons')

```

### snapshot506.py

```python
from hashlib import sha256
def read(p):
 return {tuple(map(int,z[:-1])):int(z[-1],16) for l in open(p) if(z:=l.split())}
old=read('final505.out');keys=list(old);new=dict(old)
ranges=[(0,100),(100,200),(200,211),(300,321),(400,401),(500,641)]
for l,r in ranges:
 x=read(f'snapshot506-{l}.out')
 assert set(x)<=set(keys[l:r]) and all(v&old[k]==v for k,v in x.items())
 for k in keys[l:r]:new[k]=x.get(k,0)
 print(l,r,sum(old[k].bit_count() for k in keys[l:r])-sum(v.bit_count() for v in x.values()))
new={k:v for k,v in new.items() if v}
s=''.join(' '.join(map(str,k))+f' {v:x}\n' for k,v in new.items())
open('final506.out','w').write(s)
print('FINAL',len(new),len({k[0] for k in new}),max(k[0] for k in new),sum(v.bit_count() for v in new.values()),len(s),sha256(s.encode()).hexdigest())

```
