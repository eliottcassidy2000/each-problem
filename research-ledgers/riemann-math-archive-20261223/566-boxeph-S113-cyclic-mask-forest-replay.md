# Transfer 566 exact replay
Run mask-replay.py; then independent-replay.py and forest-replay.py. Standard library only. No dependence on the ongoing full r6 local bank.

## mask-replay.py

```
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
G={()}
for r in range(1,6):
 C=parent(G,r);P=[q for q in C if all(child(q,i) in G for i in range(r)) and sum(F(duty(v),v) for v in q)>=1]
 G=set();fail=[]
 for j,q in enumerate(sorted(P,key=lambda q:(lcm(*q),q))):
  if local(q):G.add(q)
  else:fail.append(q)
  if r>=6 and j%500==0:print('progress',j,len(G),len(fail),flush=True)
 h=Counter(lcm(*q) for q in G);print('r',r,'gen',len(C),'duty+child',len(P),'mask',len(G),'scales',len(h),'max',max(h),flush=True)
 print('fail sample',fail[:30],'max tuples',[q for q in G if lcm(*q)==max(h)],flush=True)
 open(f'mask-r{r}.txt','w').write('\n'.join(' '.join(map(str,q)) for q in sorted(G))+'\n')

```

## mask-replay.out

```
r 1 gen 1 duty+child 1 mask 1 scales 1 max 1
fail sample [] max tuples [(1,)]
r 2 gen 3 duty+child 2 mask 2 scales 2 max 2
fail sample [] max tuples [(2, 2)]
r 3 gen 11 duty+child 5 mask 5 scales 4 max 4
fail sample [] max tuples [(2, 4, 4)]
r 4 gen 117 duty+child 21 mask 20 scales 9 max 14
fail sample [(4, 8, 8, 8)] max tuples [(7, 7, 14, 14)]
r 5 gen 4378 duty+child 199 mask 123 scales 22 max 42
fail sample [(3, 4, 4, 6, 12), (3, 4, 6, 6, 12), (3, 4, 6, 12, 12), (3, 4, 12, 12, 12), (3, 6, 12, 12, 12), (4, 4, 6, 6, 12), (4, 4, 6, 12, 12), (4, 8, 16, 16, 16), (3, 6, 9, 9, 18), (3, 6, 9, 18, 18), (3, 6, 18, 18, 18), (6, 9, 9, 9, 18), (5, 5, 10, 20, 20), (5, 10, 20, 20, 20), (10, 10, 20, 20, 20), (3, 7, 21, 21, 21), (3, 21, 21, 21, 21), (7, 21, 21, 21, 21), (3, 4, 6, 8, 24), (3, 4, 6, 24, 24), (3, 4, 8, 12, 24), (3, 4, 12, 24, 24), (3, 6, 8, 8, 12), (3, 6, 8, 12, 24), (3, 6, 12, 24, 24), (3, 8, 8, 24, 24), (3, 8, 12, 12, 24), (3, 8, 24, 24, 24), (3, 12, 12, 24, 24), (3, 24, 24, 24, 24)] max tuples [(14, 14, 21, 21, 21)]

```

## independent-replay.py

```
exec(open('mask-replay.py').read().split('G={()}')[0])
def indep(q):
 d=lcm(*q);full=frozenset(range(d))
 # literal sets, no affine normalization. Generate in descending duty order.
 Q=[]
 for v in sorted(q,key=lambda x:F(duty(x),x),reverse=True):
  f=set()
  for u in range(1,v+1):
   if gcd(u,v)!=1:continue
   for a in range(v):
    residues={(a+i*u)%v for i in range(duty(v))}
    f.add(frozenset(i for i in range(d) if i%v in residues))
  Q.append(tuple(f))
 @lru_cache(None)
 def go(j,U):
  if not U:return True
  if j==len(Q):return False
  if len(U)>sum(len(v[0]) for v in Q[j:]):return False
  return any(go(j+1,U-M) for M in Q[j])
 return go(0,full)
G={()};checks=0
for r in range(1,6):
 C=parent(G,r);P=[q for q in C if all(child(q,i) in G for i in range(r)) and sum(F(duty(v),v) for v in q)>=1]
 H={tuple(map(int,l.split())) for l in open(f'mask-r{r}.txt')}
 for q in P:
  if lcm(*q)<=14:
   assert indep(q)==(q in H),(q,indep(q),q in H);checks+=1
 G=H
print('independent literal-set checks',checks)
for h,groups in [(7,[(1,2),(2,1)]),(7,[(2,1),(3,1)]),(33,[(1,1),(2,1),(3,1)])]:
 d=h*lcm(*(m for m,j in groups));start=0;sets=[];q=[]
 for m,count in groups:
  for _ in range(count):
   c=duty(h*m)
   for shift in range(m):
    a=start+h*shift;R={(a+j)%(h*m) for j in range(c)}
    S={i for i in range(d) if i%(h*m) in R};sets.append(S);q.append(h*m)
   start+=c
 assert start==h and sum(map(len,sets))==d and len(set.union(*sets))==d
 print('explicit maximal abstract mask partition',d,sorted(q),groups)

```

## independent.out

```
independent literal-set checks 116
explicit maximal abstract mask partition 14 [7, 7, 14, 14] [(1, 2), (2, 1)]
explicit maximal abstract mask partition 42 [14, 14, 21, 21, 21] [(2, 1), (3, 1)]
explicit maximal abstract mask partition 198 [33, 66, 66, 99, 99, 99] [(1, 1), (2, 1), (3, 1)]

```

## forest-replay.py

```
exec(open('mask-replay.py').read().split('G={()}')[0])
def forest(q):
 d=lcm(*q);slack=sum(d//v*duty(v) for v in q)-d
 if slack<0:return False
 r=len(q);edges=[]
 for i in range(r):
  for j in range(i):
   x,y=q[i],q[j];g=gcd(x,y);A,a=divmod(duty(x),g);B,b=divmod(duty(y),g)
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
G={tuple(map(int,l.split())) for l in open('mask-r5.txt')}
C=parent(G,6);P=[q for q in C if all(child(q,i) in G for i in range(6)) and sum(F(duty(v),v) for v in q)>=1]
M=max(lcm(*q) for q in P)
print('pre',len(C),len(P),M,flush=True)
P=[q for q in P if forest(q)]
M=max(lcm(*q) for q in P)
print('forest',len(P),'scales',len(set(lcm(*q) for q in P)),'max',M,[q for q in P if lcm(*q)==M],flush=True)
open('forest-r6.txt','w').write('\n'.join(' '.join(map(str,q)) for q in sorted(P))+'\n')
# descend maximum scales first, find first surviving scale group
for q in sorted(P,key=lambda q:(lcm(*q),q),reverse=True):
 d=lcm(*q);ok=local(q);print('top',d,q,ok,flush=True)
 if ok:break

```

## forest.out

```
pre 631660 10367 840
forest 2156 scales 88 max 198 [(33, 66, 66, 99, 99, 99)]
top 198 (33, 66, 66, 99, 99, 99) True

```
