from fractions import Fraction as F
from math import gcd
from functools import reduce
from itertools import product
import random

def covering_cluster(q,K):
 A=list(range(K,K+q+1))
 protected={K}
 for d in range(2,q+2):
  if d!=2:protected.add(next(v for v in A if v%d==0))
 v=next(v for v in A if v not in protected)
 V=tuple(x for x in A if x!=v)
 assert len(V)==q and K in V and reduce(gcd,V)==1
 assert all(any(v%d==0 for v in V) for d in range(2,q+2))
 assert V[-1]<q*V[-2]
 t=F(1,3*K)
 assert min(min(v*t%1,1-v*t%1) for v in V)>=F(1,3)
 return V

def evade(q,T):
 seen={}
 for r in range(q**len(T)+1):
  box=tuple(int(q*((2*q*r*t)%1)) for t in T)
  if box in seen:
   K=2*q*(r-seen[box]); V=covering_cluster(q,K)
   assert all(min(K*t%1,1-K*t%1)<F(1,q) for t in T)
   return K,V
  seen[box]=r
 assert False

def greedy(q,H):
 # Each time mask certifies ALL q+1 speeds in the block at threshold 1/3.
 # Endpoints suffice for maximizing number of closed-good blocks.
 Ts={F(0),F(1,2)}|{x for v in range(2*q,H+1) for j in range(v//2+1) for x in (F(3*j+1,3*v),F(3*j-1,3*v)) if 0<x<F(1,2)}
 M={}
 for t in sorted(Ts):
  a,b=t.numerator,t.denominator
  m=0;run=0
  for v in range(2*q,H+1):
   if b<=3*(a*v%b)<=2*b:run+=1
   else:run=0
   if run>=q+1:m |=1<<(v-q-2*q)
  if m:M.setdefault(m,t)
 rem=(1<<(H-q-2*q+1))-1;bank=[]
 while rem:
  mask=max(M,key=lambda a:(a&rem).bit_count())
  assert mask&rem
  t=M[mask];bank.append(t);rem &=~mask
 for K in range(2*q,H-q+1):
  assert any(all(F(1,3)<=v*t%1<=F(2,3) for v in range(K,K+q+1)) for t in bank)
 return len(Ts),len(M),bank

if __name__=='__main__':
 rng=random.Random(638)
 cnt=0
 for q in range(3,16):
  for K in range(2*q,301):
   covering_cluster(q,K);cnt+=1
  for m in range(1,4):
   for _ in range(30):
    T=tuple(F(rng.randrange(1,101),rng.randrange(101,221)) for i in range(m))
    K,V=evade(q,T);assert K<=2*q**(m+1)
 print('cluster checks',cnt,'bank evasion checks',13*3*30)
 for q,H in product((3,7,13),(64,128,256)):
  x,y,B=greedy(q,H);print(q,H,'endpoints',x,'masks',y,'bank',len(B),','.join(map(str,B)),flush=True)
 def geometric(q,H):
  B=2*q;T=[]
  while B<=H-q:
   T.append(F(1,q*B));B=(q-1)*B-q+1
  return T
 for q,H in product(range(3,16),(64,128,256,512,1024)):
  T=geometric(q,H)
  for K in range(2*q,H-q+1):
   assert any(all(F(1,q)<=v*t%1<=1-F(1,q) for v in (K,K+q)) and (K+q)*t<1 for t in T)
  if q in (3,7,13):print('geometric',q,H,len(T),','.join(map(str,T)),flush=True)
