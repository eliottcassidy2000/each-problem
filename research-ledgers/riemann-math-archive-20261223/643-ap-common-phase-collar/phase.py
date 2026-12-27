from fractions import Fraction as F
from math import gcd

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
cnt=0
for Q in range(4,41):
 m=Q-1;n=Q+1;D=F(1,n)
 I=apgood(m,n)
 assert len(I)==sum(gcd(b,Q)==1 for b in range(1,Q))
 assert max(r-l for l,r in I)==F(1,m*n)
 # Validate AP Farey formula directly at all interval endpoints and cells.
 T=sorted({F(0),F(1)}|{x for a,b in I for x in(a,b)}|{(F(j,v)+s*D/v) for v in range(1,m+1) for j in range(v+1) for s in (-1,1) if 0<F(j,v)+s*D/v<1})
 for l,r in zip(T,T[1:]):
  t=(l+r)/2
  assert any(x<t<y for x,y in I)==all(D<=v*t%1<=1-D for v in range(1,m+1))
 for w in range(Q,2*Q+1):
  z,t=minimum(I,w,D)
  assert (z==0)==(w==Q),(Q,w,z,t)
  if w==Q:assert t==0
  elif Q>=6 and Q//gcd(w,Q)>=3:
   assert z>=F(2,w*Q*n)
  elif Q//gcd(w,Q)<=2:
   assert z>= (min(F(1),F(2*w,Q*n))-2*D)/w
  cnt+=1
 print(Q,'components',len(I),'mass',sum(b-a for a,b in I),'minimum at Q+1',minimum(I,Q+1,D)[0],flush=True)
print('exact arbitrary-phase checks',cnt)
# source S326 AP example at fixed threshold δ=1/14
for m in range(7,13):
 I=apgood(m,14);w=m+1
 phasefree=sum((F((w*(r-l)).numerator//(w*(r-l)).denominator)*F(6,7)+max(F(0),(w*(r-l))%1-F(1,7)))/w for l,r in I)
 print('n14',m,'length lower',phasefree,'common-phase min',minimum(I,w,F(1,14)), 'actual',good(I,w,0,F(1,14)))
assert minimum(apgood(12,14),14,F(1,14))==(F(4637,194040),F(0))
