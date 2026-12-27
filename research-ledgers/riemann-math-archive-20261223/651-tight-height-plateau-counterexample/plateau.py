from fractions import Fraction as F
from math import gcd
from collections import defaultdict
def closed_cover(V,h):
 events=defaultdict(int)
 for v in V:
  for p in range(v//2+1):
   a=max(F(0),(p-h)/v); b=min(F(1,2),(p+h)/v)
   if a<b:events[a]+=1;events[b]-=1
 count=0;old=F(0)
 for x,delta in sorted(events.items()):
  if x>old and count==0:return False
  count+=delta;old=x
 return old==F(1,2)
def dist(t):return min(t%1,-t%1)
def verify(q,k):
 s=next(b for b in range(2,q) if gcd(b,q)==1);p=pow(s,-1,q);K=k*q
 V=list(range(1,q))+[q+1,K]
 target=max(F(1,q+2),F(k,k*q+s))
 t=F(1,q+2) if 2*k<=s else F(p,q)-F(1,q*(K+s))
 assert min(dist(v*t) for v in V)==target
 assert closed_cover(V,target),(q,k,s,target)
 return s,target
if __name__=='__main__':
 count=0
 for q in range(3,46):
  for k in range(1,10):
   verify(q,k);count+=1
 print('plateau controls',count,flush=True)
 for k in [4,5,6]:
  print('q=210 k=',k,verify(210,k),flush=True)
