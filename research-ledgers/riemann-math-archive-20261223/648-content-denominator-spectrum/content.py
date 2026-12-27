from fractions import Fraction as F
from math import gcd
from itertools import combinations
from collections import Counter
def data(V):
 Q={2*a for a in V}|{a+b for a,b in combinations(V,2)}|{b-a for a,b in combinations(V,2)}
 best=F(0);T=set();raw=set()
 for q in sorted(Q):
  for p in range(1,q):
   val=min(min(p*a%q,-p*a%q) for a in V);m=F(val,q)
   if m>best:best=m;T=set();raw=set()
   if m==best:T.add(F(p,q));raw.add(q)
 return best,T,raw
def divisors(g):return [d for d in range(1,g+1) if g%d==0]
def predicted(T,g):
 # simpler formula below: q-primary and coprime factor
 out=Counter()
 for t in T:
  q=t.denominator;gs=g
  while gcd(gs,q)>1:gs//=gcd(gs,q)
  ga=g//gs
  for d in divisors(gs):
   u=gs//d
   out[q*ga*u]+=ga*sum(gcd(j,u)==1 for j in range(u))
 return out
def verify(V,g):
 M,T,R=data(V);m,U,S=data([g*a for a in V])
 assert m==M
 assert Counter(t.denominator for t in U)==predicted(T,g)
 assert S=={g*q for q in R}
 assert max(t.denominator for t in U)==g*max(t.denominator for t in T)
 assert set(U)=={(t+j)/g for t in T for j in range(g)}
examples=[[1,2],[1,3,4,7],[1,3,4,5,9],[1,2,3,4,5,7,12],[1,4,5,6,7,11,13],list(range(1,12))+[13,24],list(range(1,13)),[1,4,8],[1,2,6,7],[1,2,3,9,12],[1,2,3,4,10,11]]
for V in examples:
 M,T,R=data(V)
 print(V,M,sorted({t.denominator for t in T}),sorted(R),flush=True)
 for g in range(1,13):verify(V,g)
print('dilation controls',len(examples)*12,flush=True)
for n in range(2,8):
 count=tight=rawbad=deep=0; first=None
 for V in combinations(range(1,16),n):
  if gcd(*V)!=1:continue
  M,T,R=data(V);count+=1
  if M!=F(1,n+1):continue
  tight+=1
  D={t.denominator for t in T}
  if max(D)>n+1:deep+=1
  if max(R)>n+1:rawbad+=1;first=first or V
  assert not deep,(V,M,D)
 print(n,count,tight,rawbad,deep,first,flush=True)
n=0
for q in range(3,13):
 for j in range(1,9):
  g=1+q*j;V=[1]+[g*i for i in range(1,q)]
  M,T,R=data(V)
  assert M==F(1,q)
  assert min(t.denominator for t in T)==q
  assert max(t.denominator for t in T)==g*q
  n+=1
print('unbounded-ratio family controls',n)
