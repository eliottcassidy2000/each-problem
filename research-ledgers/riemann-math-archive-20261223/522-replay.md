# Transfer 522 exact replay
Extract scripts in this directory; run python killer522.py; python counting522.py; python joint522.py. Exact integer set-cover and inclusion-exclusion; no randomized certificate.

## killer522.py

```
from math import gcd
from functools import lru_cache
def phi(q):return sum(gcd(a,q)==1 for a in range(1,q))
def primes(q):return [p for p in range(2,q+1) if q%p==0 and all(p%d for d in range(2,int(p**.5)+1))]
def signed(a,q):return min(a%q,-a%q)
def order2(q):
 r=2%q;k=1
 while r not in (1,q-1):r=2*r%q;k+=1
 return k
def prediction(q):
 if q<=14:return None
 P=primes(q)
 if q<=28:return phi(q)//2+(len(P) if len(P)>1 or q!=P[0] else 0)
 if q%2:
  l=order2(q)
  return (phi(q)//2//l)*((l+1)//2)+(len(P) if len(P)>1 or q!=P[0] else 0)
 h=q//2
 if h%2:
  return phi(h)//2+(len(primes(h)) if len(primes(h))>1 else 0)
 return phi(h)//2+1+sum(p!=2 for p in P)
def exact(q):
 n=q//2;full=(1<<n)-1
 cards=[sum(1<<(p-1) for p in range(1,n+1) if 14*signed(a*p,q)<q) for a in range(1,n+1)]
 # eliminate redundant singleton dominated cards; keep names
 if __import__('functools').reduce(int.__or__,cards,0)!=full:return None,None,0
 E=[i for i,x in enumerate(cards) if not any(x!=y and x&y==x for y in cards)]
 # identical masks can use first
 E=list({cards[i]:i for i in E}.values());D=[[(cards[i],i) for i in E if cards[i]>>p&1] for p in range(n)]
 @lru_cache(None)
 def solve(m):
  if not m:return ()
  p=min((i for i in range(n) if m>>i&1),key=lambda p:len(D[p]))
  best=None
  for mask,i in D[p]:
   z=(i+1,)+solve(m&~mask)
   if best is None or len(z)<len(best):best=z
  return best
 V=solve(full)
 assert __import__('functools').reduce(int.__or__,[cards[i-1] for i in V],0)==full
 return len(V),V,solve.cache_info().currsize
if __name__=='__main__':
 for q in range(2,43):
  e,V,c=exact(q);p=prediction(q)
  print(q,p,e,V,c)
  assert e==p
```

## counting522.py

```
from killer522 import *
from itertools import combinations,product
from math import prod,comb
from fractions import Fraction as F
def groups(q):
 P=primes(q)
 U=[{a} for a in range(1,q//2+1) if gcd(a,q)==1]
 if q not in P:
  U += [{a for a in range(1,q//2+1) if a%(q//p)==0} for p in P]
 return U
def count_bad(q,n):
 G=groups(q);assert len(set.union(*G))==sum(map(len,G))
 a=q//2;S=0
 for mask in range(1<<len(G)):
  S+=(-1)**mask.bit_count()*(a-sum(len(g) for i,g in enumerate(G) if mask>>i&1))**n
 return S
def check_q(q):
 m,_,_=exact(q);P=primes(q)
 if q<=28:
  Z=groups(q);expected=prod(map(len,Z));n=q//2
 elif q%2:
  l=order2(q);h=phi(q)//2//l
  expected=(2 if l%2==0 else l)**h*(prod(p//2 for p in P) if q not in P else 1);n=q//2
 else:return
 E=0;N=0
 masks=[sum(1<<(p-1) for p in range(1,n+1) if 14*signed(a*p,q)<q) for a in range(1,n+1)]
 for V in combinations(masks,m):
  N+=1
  if __import__('functools').reduce(int.__or__,V,0)==(1<<n)-1:E+=1
 assert E==expected,(q,E,expected)
 print(q,'minimum',m,'min blockers',E,'checks',N,'bad13 probability',F(count_bad(q,13),n**13) if q<=28 else '-')
if __name__=='__main__':
 for q in range(15,43):check_q(q)
```

## joint522.py

```
from counting522 import *
def mask(a,q):
 return sum(1<<(p-1) for p in range(1,q//2+1) if 14*signed(a*p,q)<q)
def full(q):return (1<<(q//2))-1
def check(h):
 q=2*h;m=prediction(h);P=primes(h);g=phi(h)//2//order2(h)
 A=[a for a in range(1,q//2+1) if a%h]
 M={a:(mask(a,h),mask(a,q)) for a in A}
 got=[];checks=0
 for V in combinations(A,m):
  checks+=1
  X=Y=0
  for a in V:
   x,y=M[a];X|=x;Y|=y
  if X==full(h) and Y==full(q):got.append(V)
 ans=((2**g-1) if h in P else 2**g*prod(p//2 for p in P))
 assert len(got)==ans,(h,len(got),ans)
 print(h,m,'order',order2(h),'cycles',g,'joint minimal',len(got),'checks',checks,got[:6])
if __name__=='__main__':
 for h in [15,17,19,21]:check(h)
```

## killer.out

```
2 None None None 0
3 None None None 0
4 None None None 0
5 None None None 0
6 None None None 0
7 None None None 0
8 None None None 0
9 None None None 0
10 None None None 0
11 None None None 0
12 None None None 0
13 None None None 0
14 None None None 0
15 6 6 (1, 7, 5, 4, 6, 2) 7
16 5 5 (1, 8, 5, 3, 7) 6
17 8 8 (1, 8, 6, 4, 7, 3, 5, 2) 9
18 5 5 (1, 9, 6, 7, 5) 6
19 9 9 (1, 9, 6, 5, 4, 3, 8, 7, 2) 10
20 6 6 (1, 10, 7, 8, 3, 9) 7
21 8 8 (1, 10, 7, 5, 4, 9, 8, 2) 9
22 7 7 (1, 11, 7, 9, 3, 5, 10) 8
23 11 11 (1, 11, 8, 6, 9, 4, 10, 3, 5, 7, 2) 12
24 6 6 (1, 12, 8, 5, 7, 11) 7
25 11 11 (1, 12, 8, 6, 10, 4, 7, 3, 11, 9, 2) 12
26 8 8 (1, 13, 9, 5, 11, 3, 7, 12) 9
27 10 10 (1, 13, 9, 7, 11, 4, 10, 8, 5, 2) 11
28 8 8 (1, 14, 9, 11, 12, 3, 5, 13) 9
29 7 7 (1, 9, 7, 6, 5, 4, 13) 91
30 6 6 (10, 12, 1, 13, 11, 7) 23
31 9 9 (1, 10, 8, 6, 9, 7, 3, 5, 2) 103
32 5 5 (16, 2, 10, 6, 14) 32
33 8 8 (11, 15, 1, 8, 7, 5, 10, 2) 36
34 8 8 (1, 12, 14, 10, 15, 6, 13, 9) 186
35 8 8 (14, 15, 1, 11, 9, 6, 4, 16) 46
36 5 5 (12, 18, 2, 14, 10) 17
37 9 9 (1, 12, 9, 7, 16, 4, 11, 10, 3) 218
38 9 9 (2, 12, 8, 16, 4, 14, 6, 10, 18) 322
39 8 8 (13, 18, 1, 10, 16, 17, 4, 14) 54
40 6 6 (20, 16, 2, 14, 6, 18) 33
41 10 10 (1, 13, 10, 16, 7, 12, 18, 4, 11, 3) 319
42 8 8 (14, 18, 1, 17, 19, 13, 5, 11) 66
```

## counting.out

```
15 minimum 6 min blockers 2 checks 7 bad13 probability 6032632320/13841287201
16 minimum 5 min blockers 1 checks 56 bad13 probability 23005577595/68719476736
17 minimum 8 min blockers 1 checks 1 bad13 probability 149594445/1073741824
18 minimum 5 min blockers 1 checks 126 bad13 probability 212468776520/847288609443
19 minimum 9 min blockers 1 checks 1 bad13 probability 536856320/10460353203
20 minimum 6 min blockers 2 checks 210 bad13 probability 165954789/976562500
21 minimum 8 min blockers 3 checks 45 bad13 probability 3729726/48828125
22 minimum 7 min blockers 5 checks 330 bad13 probability 275005785600/3138428376721
23 minimum 11 min blockers 1 checks 1 bad13 probability 801964800/285311670611
24 minimum 6 min blockers 1 checks 924 bad13 probability 322997675/5159780352
25 minimum 11 min blockers 2 checks 12 bad13 probability 5580575/2579890176
26 minimum 8 min blockers 6 checks 1287 bad13 probability 41162204160/1792160394037
27 minimum 10 min blockers 1 checks 286 bad13 probability 42471475200/23298085122481
28 minimum 8 min blockers 3 checks 3003 bad13 probability 749014695/55365148804
29 minimum 7 min blockers 2 checks 3432 bad13 probability -
31 minimum 9 min blockers 125 checks 5005 bad13 probability -
33 minimum 8 min blockers 125 checks 12870 bad13 probability -
35 minimum 8 min blockers 12 checks 24310 bad13 probability -
37 minimum 9 min blockers 2 checks 48620 bad13 probability -
39 minimum 8 min blockers 12 checks 75582 bad13 probability -
41 minimum 10 min blockers 4 checks 184756 bad13 probability -
```

## joint.out

```
15 6 order 4 cycles 1 joint minimal 4 checks 3003 [(1, 6, 7, 10, 11, 13), (1, 7, 10, 11, 12, 13), (2, 4, 6, 8, 10, 14), (2, 4, 8, 10, 12, 14)]
17 8 order 4 cycles 2 joint minimal 3 checks 12870 [(1, 6, 9, 10, 12, 13, 14, 15), (2, 3, 4, 5, 7, 8, 11, 16), (2, 4, 6, 8, 10, 12, 14, 16)]
19 9 order 9 cycles 1 joint minimal 1 checks 48620 [(2, 4, 6, 8, 10, 12, 14, 16, 18)]
21 8 order 6 cycles 1 joint minimal 6 checks 125970 [(1, 5, 6, 11, 13, 14, 17, 19), (1, 5, 11, 12, 13, 14, 17, 19), (1, 5, 11, 13, 14, 17, 18, 19), (2, 4, 6, 8, 10, 14, 16, 20), (2, 4, 8, 10, 12, 14, 16, 20), (2, 4, 8, 10, 14, 16, 18, 20)]
```
