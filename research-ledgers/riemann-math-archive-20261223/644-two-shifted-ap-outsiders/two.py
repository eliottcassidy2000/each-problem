from fractions import Fraction as F
from math import gcd,lcm
from itertools import combinations

def farey(m):
 X=sorted({F(a,b) for b in range(1,m+1) for a in range(b+1) if gcd(a,b)==1})
 return zip(X,X[1:])
def apgood(m,n):
 D=F(1,n);I=[]
 for a,b in farey(m):
  l=a+D/a.denominator;r=b-D/b.denominator
  if l<r:I.append((l,r))
 return I
def primitive(s,D):
 q=s.numerator//s.denominator;x=s-q
 return q*(1-2*D)+max(F(0),min(x,1-D)-D)
def good(I,w,t,D):
 return sum((primitive(w*r+t,D)-primitive(w*l+t,D))/w for l,r in I)
def minimum(I,w,D):
 T={F(0)}|{(s*D-w*x)%1 for a,b in I for x in (a,b) for s in (-1,1)}
 return min((good(I,w,t,D),t) for t in T)
D=F(1,14);I=apgood(11,14)
# 14 components, select literal rational interior points
T=sorted({a+(b-a)*F(j,8) for a,b in I for j in range(1,8)})
ALL=(1<<len(T))-1
# closed danger incidence in phase space: only cells plus boundaries necessary
def masks(w,T):
 L=2*lcm(14,*(x.denominator for x in T));A=L//14
 X=[int(-w*t*L)%L for t in T]
 E=sorted({0,L}|{(x+s*A)%L for x in X for s in (-1,1)})
 E=sorted(set(E)|{(a+b)//2 for a,b in zip(E,E[1:])})
 M={}
 for p in E:
  mask=sum(1<<i for i,x in enumerate(X) if min((p-x)%L,(x-p)%L)<=A)
  M.setdefault(mask,p)
 B=[]
 for mask in sorted(M,key=lambda x:(-x.bit_count(),x)):
  if not any(mask&b==mask for b in B):B.append(mask)
 return [(mask,F(M[mask],L)) for mask in B]
def find(M,N):
 for a,p in M:
  b=ALL^a
  for c,q in N:
   if c&b==b:return p,q
 return None
caps={}
for w in range(12,27):
 mu,p=minimum(I,w,D)
 caps[w]=int(F(len(I)+w,7)/mu)
print('caps',caps,'T',len(T),flush=True)
M={v:masks(v,T) for v in range(12,max(caps.values())+1)}
bad=[];n=0
for w,cap in caps.items():
 for z in range(w+1,cap+1):
  n+=1
  pq=find(M[w],M[z])
  if pq is not None:bad.append((w,z,pq));print('RESIDUAL',w,z,pq,flush=True)
print('checks',n,'residual',len(bad),flush=True)
assert n==1768
assert [(w,z) for w,z,pq in bad]==[(12,13),(13,18),(13,24),(13,30),(13,36)]
T=sorted({a+(b-a)*F(j,16) for a,b in I for j in range(1,16)})
ALL=(1<<len(T))-1
M={v:masks(v,T) for v in {13,36}}
assert find(M[13],M[36]) is None
def cut(I,w,t):
 out=[]
 for l,r in I:
  for j in range((w*l+t).__floor__()-1,(w*r+t).__floor__()+2):
   L=max(l,(j+D-t)/w);R=min(r,(j+1-D-t)/w)
   if L<R:out.append((L,R))
 return out
for w,z,th,ph in [(12,13,F(0),F(0)),(13,18,F(0),F(33,70)),(13,24,F(0),F(0)),(13,30,F(0),F(1,2))]:
 assert not cut(cut(I,w,th),z,ph)
 print('actual zero strict survival',w,z,th,ph)
def roof(V):
 Z=sorted({F(i,v) for v in V for i in range(v//2+1)}|{F(1,2)})
 ans=F(0)
 for l,r in zip(Z,Z[1:]):
  A=[int(v*(l+r)/2) for v in V]
  z,i,j=min((F(v*(b+1)-u*a,v+u),i,j) for i,(v,a) in enumerate(zip(V,A)) for j,(u,b) in enumerate(zip(V,A)))
  t=max(l,min(r,F(A[i]+A[j]+1,V[i]+V[j])))
  ans=max(ans,min(min(v*t%1,1-v*t%1) for v in V))
 return ans
for w,z,expected in [(12,13,F(1,14)),(13,18,F(1,12)),(13,24,F(1,14)),(13,30,F(1,12))]:
 assert roof(tuple(range(1,12))+(w,z))==expected
