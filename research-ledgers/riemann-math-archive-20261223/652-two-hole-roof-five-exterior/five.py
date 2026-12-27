from importlib.machinery import SourceFileLoader
from itertools import combinations
from fractions import Fraction as F
from math import floor
m=SourceFileLoader('roof','r652-roofs.py').load_module()
n=12;h=F(1,13);c=[0,0,0,0,0];M=[0,0,0,0,0];fail=[];minL=[None]*5
def rec(G,holes,tail):
 r=5-len(tail);d=len(tail)
 if not G:fail.append((holes,tail));return
 if r==0:return
 L=m.longest(G)
 minL[d]=L if minL[d] is None else min(minL[d],L)
 stop=floor((h*[0,2,4,6,16,30][r])/L) # r<=3: individual exact envelope threshold r*2h.
 M[d]=max(M[d],stop)
 for k in range((tail[-1] if tail else n)+1,stop+1):
  c[d]+=1;rec(m.intersect(G,k,h),holes,tail+[k])
for q,H in enumerate(combinations(range(1,n+1),5)):
 G=m.exactG([v for v in range(1,n+1) if v not in H],h);rec(G,H,[])
 if (q+1)%25==0:print(q+1,c,M,len(fail),flush=True)
print('five extras',c,M,minL,fail,flush=True)
