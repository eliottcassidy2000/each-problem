from fractions import Fraction as F
from itertools import combinations
from math import gcd,floor,lcm
def farey(n):
 a,b,c,d=0,1,1,n
 while c<=d:
  yield a,b,c,d
  k=(n+b)//d;a,b,c,d=c,d,k*c-a,k*d-b
def merge(I):
 G=[]
 for a,b in sorted(I):
  if a>=b:continue
  if G and a<=G[-1][1]:G[-1]=(G[-1][0],max(b,G[-1][1]))
  else:G.append((a,b))
 return G
def roof(n,holes,h):
 V=set(range(1,n+1))-set(holes);out=[]
 for a,b,c,d in farey(n):
  L,R=F(a,b),F(c,d)
  # possible retained multiple of left/right primitive denominator
  B=next((m*b for m in range(1,n//b+1) if m*b in V),None)
  D=next((m*d for m in range(1,n//d+1) if m*d in V),None)
  if b not in V and d not in V:
   assert abs(b-d) in V
   # x+y = (b-d)t+(c-a)
   if b>d:L=max(L,(h-c+a)/(b-d))
   elif b<d:R=min(R,(h-c+a)/(b-d))
   else:raise AssertionError
  if B:L=max(L,F(a,b)+h/B)
  if D:R=min(R,F(c,d)-h/D)
  if L<R:out.append((L,R))
 return merge(out)
def exactG(V,h):
 Z=sorted({F(0),F(1)}|{(F(k)+h)/v for v in V for k in range(v)}|{(F(k+1)-h)/v for v in V for k in range(v)})
 G=[]
 for a,b in zip(Z,Z[1:]):
  t=(a+b)/2
  if all(h<v*t%1<1-h for v in V):G.append((a,b))
 return merge(G)
def intersect(G,K,h):
 out=[]
 for l,r in G:
  for a in range(max(0,floor(K*l)-1),min(K-1,floor(K*r)+1)+1):
   x=max(l,(a+h)/K);y=min(r,(a+1-h)/K)
   if x<y:out.append((x,y))
 return merge(out)
def longest(G):return max((b-a for a,b in G),default=F(0))
def corebank(n,target):
 h=F(1,target);C=0;D=0;fails=[];max1=max2=0;minL=F(1);minL1=F(1)
 for holes in combinations(range(1,n+1),2):
  G=roof(n,holes,h);L=longest(G);assert L
  minL=min(minL,L)
  bound=floor(4*h/L);max1=max(max1,bound)
  for K in range(n+1,bound+1):
   C+=1;J=intersect(G,K,h);L1=longest(J)
   if not L1:fails.append((holes,K,None));continue
   minL1=min(minL1,L1)
   bound2=floor(2*h/L1);max2=max(max2,bound2)
   for K2 in range(K+1,bound2+1):
    D+=1
    if not intersect(J,K2,h):fails.append((holes,K,K2))
 return C,D,max1,max2,minL,minL1,fails
if __name__=='__main__':
 count=0
 for n in range(3,21):
  for H in combinations(range(1,n+1),2):
   V=[v for v in range(1,n+1) if v not in H]
   for h in [F(1,n+1),F(1,n+2),F(1,n)]:
    y=roof(n,H,h);z=exactG(V,h)
    assert y==z,(n,H,h,y,z)
    count+=1
 print('two-hole roof controls',count,flush=True)
 for n in range(4,21):
  print(n,corebank(n,n+1),flush=True)
