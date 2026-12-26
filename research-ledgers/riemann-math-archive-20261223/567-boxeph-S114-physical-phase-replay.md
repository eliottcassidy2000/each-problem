# Transfer 567 exact replay
Run `r567c.py` (or replace final loop range(1,7) with range(1,6) then run top scan); the top scan stops at the first surviving maximal abstract mask so completing the entire r=6 bank is not required for the bound.

## r567c.py
```python
from math import gcd,lcm
from itertools import product
from collections import Counter
from functools import lru_cache
from fractions import Fraction as F
def duty(q):return (2*q+12)//13
def divs(q):return [i for i in range(1,q+1) if q%i==0]
@lru_cache(maxsize=8192)
def masks0(d,q):
 c=duty(q);blocks=set()
 rep=sum(1<<(q*k) for k in range(d//q))
 for u in range(q):
  if gcd(u,q)!=1:continue
  for a in range(q):
   z=sum(1<<((a+i*u)%q) for i in range(c))
   # disjoint translated q-words
   blocks.add(z*rep)
 return tuple(blocks)
@lru_cache(maxsize=16384)
def local(q):
 d=lcm(*q);full=(1<<d)-1
 if any(x==1 for x in q):return True
 if sum(d//v*duty(v) for v in q)<d:return False
 # fixed first block under common affine symmetry modulo d; units descend surjectively.
 w=max(q,key=lambda v:F(duty(v),v))
 rest=list(q);rest.remove(w);rest=tuple(sorted(rest))
 m=sum(1<<i for i in range(d) if i%w<duty(w));U=full^m
 sizes={v:d//v*duty(v) for v in rest}
 # enumerate only masks covering a chosen uncovered point. cache by (order,pivot)
 @lru_cache(None)
 def containing(v,p):
  bit=1<<p
  return tuple(z for z in masks0(d,v) if z&bit)
 @lru_cache(None)
 def rec(U,rest):
  if U==0:return True
  if U.bit_count()>sum(sizes[v] for v in rest):return False
  if not rest:return False
  # choose a pivot with minimal option count (avoid scanning if huge)
  ps=[(U&-U).bit_length()-1]
  if len(rest)<=3:
   V=U
   for _ in range(min(4,U.bit_count())):
    t=(V&-V).bit_length()-1;ps.append(t);V&=V-1
  p=min(ps,key=lambda z:sum(len(containing(v,z)) for v in set(rest)))
  options=[]
  for v in set(rest):
   B=list(rest);B.remove(v);B=tuple(B);cap=sum(sizes[w] for w in B)
   # last mask must cover all remaining bits
   for M in containing(v,p):
    R=U&~M
    if R.bit_count()<=cap:options.append((R.bit_count(),R,B))
  for _,R,B in sorted(set(options)):
   if rec(R,B):return True
  return False
 return rec(U,rest)
def parent(G,r):
 E=[q for q in range(1,(13*r)//(13-2*r)+1) if r*duty(q)>=q]
 C=set()
 for q in E:
  ds=divs(q)
  for b in G:
   for gs in product(*[[g for g in ds if gcd(x*g,q)==g] for x in b]):
    C.add(tuple(sorted((q,*(x*g for x,g in zip(b,gs))))))
 return C
def child(q,i):
 a=q[i];return tuple(sorted(v//gcd(v,a) for j,v in enumerate(q) if j!=i))
def forest(q,cc=None):
 if cc is None:cc=[duty(v) for v in q]
 d=lcm(*q);slack=sum(d//v*c for v,c in zip(q,cc))-d
 if slack<0:return False
 r=len(q);edges=[]
 for i in range(r):
  for j in range(i):
   x,y=q[i],q[j];g=gcd(x,y);A,a=divmod(cc[i],g);B,b=divmod(cc[j],g)
   v=d//lcm(x,y)*(g*A*B+A*b+B*a+max(0,a+b-g))
   edges.append((v,i,j))
 p=list(range(r))
 def root(x):
  while p[x]!=x:x=p[x]
  return x
 total=0
 for v,i,j in sorted(edges,reverse=True):
  i=root(i);j=root(j)
  if i!=j:p[i]=j;total+=v
 return total<=slack

from itertools import combinations
def phase(q):
 d=lcm(*q);r=len(q);slack=sum(d//v*duty(v) for v in q)-d
 for k in range(1,r):
  h=14-r+k
  loss=[];eligible=[]
  for i,v in enumerate(q):
   c=duty(v);e=2*v-13*(c-1)
   # odd c: ||a tau|| < e/26; even c: ||2a tau|| < e/13
   if h*e <= (26 if c%2 else 13):
    loss.append(d//v);eligible.append(i)
  if sum(sorted(loss,reverse=True)[:k])>slack:return False
  for I in combinations(eligible,k):
   cc=[duty(v)-int(i in I) for i,v in enumerate(q)]
   if not forest(q,cc):return False
 return True

@lru_cache(None)
def unique_step(h,b):
 if b<2 or b>h-2:return False
 target=set(range(b))
 return all(u in (1,h-1) or not any({(a+j*u)%h for j in range(b)}==target for a in range(h)) for u in range(h) if gcd(u,h)==1)
def coupled(q):
 d=lcm(*q);r=len(q)
 if r<2 or sum(d//v*duty(v) for v in q)!=d:return True
 for h in divs(gcd(*q)):
  if h<3:continue
  reps=[divmod(duty(v),h) for v in q]
  K=d//h-sum(d//v*A for v,(A,b) in zip(q,reps))
  pats=[I for I in product(*[(0,1) if b else (0,) for A,b in reps]) if sum(bit*(d//v) for bit,v in zip(I,q))==K]
  if not pats:return False
  for i in range(r):
   for j in range(i):
    if q[i]!=q[j]:continue
    if not all(I[i]==I[j] for I in pats):continue
    b=reps[i][1]
    e=2*q[i]-13*(duty(q[i])-1)
    if unique_step(h,b) and e*(15-r)<=13*h:return False
 return True
G={()}
for r in range(1,7):
 C=parent(G,r);P=[q for q in C if all(child(q,i) in G for i in range(r)) and sum(duty(v)*(lcm(*q)//v) for v in q)>=lcm(*q)]
 P1=[q for q in P if phase(q) and coupled(q)]
 P2=[q for q in P1 if forest(q)]
 print('r',r,'gen',len(C),'duty+child',len(P),'phase',len(P1),'forest',len(P2),'max',max(map(lambda q:lcm(*q),P2)),flush=True)
 G=set()
 for j,q in enumerate(sorted(P2,key=lambda q:(lcm(*q),q))):
  if local(q):G.add(q)
  if r==6 and j%100==0: print('progress',j,len(G),flush=True)
 print('final',r,len(G),len(set(lcm(*q) for q in G)),max(lcm(*q) for q in G),[q for q in sorted(G) if lcm(*q)==max(lcm(*p) for p in G)],flush=True)
 open('r567c-r%d.txt'%r,'w').write('\n'.join(' '.join(map(str,q)) for q in sorted(G))+'\n')

```

## Independent capacity/projection check and top scan (source then outputs)
```
from math import gcd
def duty(q):return (2*q+12)//13
checks=0;proj=0
for q in range(1,151):
 c=duty(q);e=2*q-13*(c-1)
 for x in range(52):
  # t=x/(52q): strict bad on j/q
  R=[j for j in range(q) if min((52*j+x)%(52*q),(-52*j-x)%(52*q))*13<52*q]
  D=abs((2*x-52*(c-1)+52)%104-52)
  # ||x/52 -(c-1)/2||=D/104 ; < e/26 => D<4e
  assert (len(R)==c)==(D<4*e),(q,x,R,D,e)
  checks+=1
  if len(R)!=c:continue
  for h in range(1,q+1):
   if q%h:continue
   A,b=divmod(c,h);counts=[sum(j%h==i for j in R) for i in range(h)]
   assert all(a in [A,A+1] for a in counts) and sum(a>A for a in counts)==b
   if b:
    # high residues themselves consecutive; centre of high interval = original centre - A*h/2 mod h
    H={i for i,a in enumerate(counts) if a>A}
    starts=[j for j in range(q) if {(j+k)%q for k in range(c)}==set(R)]
    assert len(starts)==1
    start=starts[0]
    assert H=={(start+k)%h for k in range(b)}
   proj+=1
print('capacity checks',checks,'projection checks',proj)
exec(open('r567c.py').read().split('G={()}')[0])
G={tuple(map(int,l.split())) for l in open('r567c-r5.txt')}
P=[q for q in parent(G,6) if all(child(q,i) in G for i in range(6)) and sum(duty(v)*(lcm(*q)//v) for v in q)>=lcm(*q) and phase(q) and coupled(q) and forest(q)]
print('top candidates',len(P),flush=True)
for q in sorted(P,key=lambda q:(lcm(*q),q),reverse=True):
 ok=local(q);print(lcm(*q),q,ok,flush=True)
 if ok:break
top candidates 1158
112 (28, 28, 56, 112, 112, 112) False
112 (28, 28, 28, 56, 112, 112) False
102 (34, 34, 34, 51, 102, 102) False
102 (34, 34, 34, 51, 51, 102) False
96 (8, 16, 24, 24, 96, 96) False
96 (8, 16, 24, 24, 32, 96) False
88 (22, 22, 44, 88, 88, 88) False
88 (22, 22, 22, 44, 88, 88) False
84 (28, 42, 42, 42, 42, 84) False
84 (28, 28, 42, 42, 42, 84) False
84 (28, 28, 42, 42, 42, 42) False
84 (28, 28, 28, 42, 84, 84) False
84 (28, 28, 28, 42, 42, 84) False
84 (28, 28, 28, 42, 42, 42) True

```
Capacity checks 7800, projection checks 20764. The first five terminal counts are 1,2,5,17,87; max scales 1,2,4,9,18. At r=6 generation 306614; duty and child 5092; phase and coupled 2066; forest 1158; largest before local masks 112, largest after 84. No claim about the full r=6 count.
