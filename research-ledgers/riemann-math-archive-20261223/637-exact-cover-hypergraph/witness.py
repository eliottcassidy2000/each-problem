from fractions import Fraction as F
from math import gcd
from functools import reduce
def roof(V):
 cuts=sorted({F(i,v) for v in V for i in range(v//2+1)}|{F(1,2)})
 ans=F(0);w=[]
 for l,r in zip(cuts,cuts[1:]):
  A=[int(v*(l+r)/2) for v in V]
  z,i,j=min((F(v*(b+1)-u*a,v+u),i,j) for i,(v,a) in enumerate(zip(V,A)) for j,(u,b) in enumerate(zip(V,A)))
  t=max(l,min(r,F(A[i]+A[j]+1,V[i]+V[j])))
  val=min(min(v*t%1,1-v*t%1) for v in V)
  if val>ans:ans=val;w=[t]
  elif val==ans:w.append(t)
 return ans,w
for V,q,expected in [((1,3,4,5,7,11,18,32),8,F(4,33)),((1,2,3,5,6,7,8,9,30),9,F(4,37)),((1,5,6,7,8,11,13,19,20,27),10,F(3,31)),((2,6,8,9,10,11,13,14,17,19),10,F(3,31))]:
 assert len(V)==q and reduce(gcd,V)==1 and V[-1]<q*V[-2]
 assert all(any(v%d==0 for v in V) for d in range(2,q+2))
 m,w=roof(V);assert m==expected<F(1,q);print(V,m,w)
