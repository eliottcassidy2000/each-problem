from fractions import Fraction as F
from math import gcd,floor
import numpy as np

def cut(L,w,offset=F(0)):
 if w==0:return L if min(offset%1,1-offset%1)>F(1,13) else []
 out=[]
 for a,b in L:
  for j in range(floor(a*w+offset)-1,floor(b*w+offset)+2):
   c=max(a,(F(13*j+1,13)-offset)/w);d=min(b,(F(13*j+12,13)-offset)/w)
   if c<d:out.append((c,d))
 return out

def core(g):
 L=[(F(0),F(1,2))]
 for k in range(1,11):L=cut(L,g*k)
 return L
for g,Bs in [(1,[265,96,48]),(2,[530,192,96])]:
 L=core(g)
 for B in Bs:
  W,u=min((max(b-a for a,b in cut(L,u)),u) for u in range(1,B+1));print('width',g,B,W,u,'next',int(F(4,13)/W))

# Best margin from reduced fractions through denominator 2B, exact rational comparison via integer cross multiplication.
def paircheck(g,B):
 best=np.zeros((B+1,B+1),dtype=np.int64);den=np.ones((B+1,B+1),dtype=np.int64)
 X=np.arange(B+1,dtype=np.int64)
 for d in range(2,2*B+1):
  for r in range(1,d//2+1):
   if gcd(r,d)!=1:continue
   c=min(min(g*k*r%d,d-(g*k*r%d)) for k in range(1,11))
   if 13*c<=d:continue
   rr=X*r%d; val=np.minimum(c,np.minimum(rr,d-rr)); mat=np.minimum(val[:,None],val[None,:]); mask=mat*den>best*d;best[mask]=mat[mask];den[mask]=d
 mn=(F(1),0,0);bad=[];required=0
 for i in range(1,B+1):
  for j in range(i,B+1):
   m=F(int(best[i,j]),int(den[i,j]));
   if m<=F(1,13):bad.append((i,j));continue
   req=F(max(g*10,i,j),2)/(m-F(1,13));required=max(required,req)
   if m<mn[0]:mn=(m,i,j)
 print('pairs',g,B,'smallest margin',mn,'bad',bad,'round cutoff',required)
paircheck(1,48);paircheck(2,96)
# zero near-half alias, odd-grid parameter T. At base threshold 1/13, core 2[1..10].
B=40; best=(F(1),0);Q=F(0);X=np.arange(B+1,dtype=np.int64);vals=[F(0)]*(B+1)
for d in range(2,241):
 for r in range(1,d):
  if gcd(r,d)!=1:continue
  c=min(min(2*k*r%d,d-(2*k*r%d)) for k in range(1,11))
  if 13*c<=d:continue
  rr=(d-2*X*r)%(2*d);mat=np.minimum(2*c,np.minimum(rr,2*d-rr))
  for i in range(B+1):
   if int(mat[i])*vals[i].denominator>2*d*vals[i].numerator:vals[i]=F(int(mat[i]),2*d)
for i,m in enumerate(vals):
 if m<=F(1,13):print('ZERO BAD',i,m);continue
 if m<best[0]:best=(m,i)
 Q=max(Q,F(max(20,i),2)/(m-F(1,13)))
print('zero alias',best,'round cutoff',Q)
