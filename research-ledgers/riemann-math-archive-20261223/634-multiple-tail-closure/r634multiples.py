from fractions import Fraction as F
from itertools import combinations
from math import floor
import sys
d=F(1,13);a=2*d
def add(I,v):
 return [(max(l,(k+d)/v),min(r,(k+1-d)/v)) for l,r in I for k in range(int(v*l),int(v*r)+1) if max(l,(k+d)/v)<min(r,(k+1-d)/v)]
def core(P):
 I=[(F(0),F(1,2))]
 for v in P:I=add(I,v)
 return I
def T(r):
 return r*a*(floor((r-1)*a/(1-r*a))+1)
def run(r):
 counts=[0]*r;maxcap=[0]*r;fails=[]
 def recur(I,prev,left,P,E):
  if not I:fails.append((P,E,left));return
  if not left:return
  L=max(y-x for x,y in I)
  cap=floor(T(left)/(13*L));j=r-left
  maxcap[j]=max(maxcap[j],cap)
  for m in range(prev+1,cap+1):
   counts[j]+=1;recur(add(I,13*m),m,left-1,P,E+(m,))
 for P in combinations(range(1,13),13-r):
  recur(core(P),0,r,P,())
 print(r,'counts',counts,'maxcaps',maxcap,'fails',len(fails),'first',fails[:5],flush=True)
 if r<=5:assert not fails
 if r in (2,3,4,5):assert counts=={2:[20,11],3:[91,32,0],4:[704,122,7,0],5:[2462,4149,10,0,0]}[r]
for r in map(int,sys.argv[1:] or ['2','3','4','5']):run(r)
