from itertools import combinations
from fractions import Fraction as F
from collections import Counter
def gaps(S,q):
 out=[]
 for j in range(1,(q+1)//2):
  T=sorted(j*s%q for s in S)
  out.append(max(b-a for a,b in zip(T,T[1:]+[q])))
 return out
def sign(x):return min(x%13,-x%13)
for r in range(1,13):
 vals=Counter();example={}
 for S in combinations(range(1,13),r-1):
  gs=gaps((0,)+S,13);a=max(gs)
  vals[a]+=1;example.setdefault(a,(0,)+S)
 a=min(vals);assert a==[13,12,9,7,6,5,4,4,3,3,3,2][r-1];print('unrestricted',r,a,vals[a],example[a])
 if r>=8:
  k=13-r;h=Counter();ex={}
  for C in combinations(range(1,7),k):
   inds=[j-1 for j in range(1,7) if all(sign(j*x)!=1 for x in C)]
   assert len(inds)==6-k
   for S in combinations(range(1,13),r-1):
    gs=gaps((0,)+S,13);a=max(gs[i] for i in inds)
    h[a]+=1;ex.setdefault(a,(C,(0,)+S))
  a=min(h);assert a==2
  print('core restricted',r,a,h[a],sum(h.values()),ex[a])
