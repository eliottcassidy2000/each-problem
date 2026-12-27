from fractions import Fraction as F
from math import lcm,gcd,ceil
def safe(h):
 G=[(F(0),F(1))]
 for v in range(1,h+1):
  H=[]
  for l,r in G:
   for k in range(int(v*l),int(v*r)+1):
    a=max(l,F(14*k+1,14*v));b=min(r,F(14*k+13,14*v))
    if a<b:H.append((a,b))
  G=H
 return G
def bank(h):
 G=safe(h);D=lcm(14,*(x.denominator for I in G for x in I))
 assert all(r<=F(1,2) or l>=F(1,2) for l,r in G)
 I=[(int(l*D),int(r*D)) for l,r in G if r<=F(1,2)]
 mu=sum(r-l for l,r in G)
 def B3(n):
  n%=D;return n*(2*n*n-3*D*n+D*D)
 def B2(x):
  x=x%1;return x*x-x+F(1,6)
 mn=F(1);zero=0;N=0
 for b in range(1,25):
  for c in range(1,b+1):
   if b*c>24:continue
   d=(b-c)*(D//14);s=(b+c)*(D//14)
   for A in range(4095//(b*c)+1):
    if gcd(gcd(A,b),c)!=1:continue
    if not A:m=mu*(F(1,49)+(B2(F(d,D))+B2(-F(d,D))-B2(F(s,D))-B2(-F(s,D)))/(2*b*c))
    else:
     z=sum(sg*(B3(A*r+shift)-B3(A*l+shift)) for l,r in I for shift,sg in ((d,1),(-d,1),(s,-1),(-s,-1)))
     m=mu/49+F(z,6*A*b*c*D**3)
    assert m>=0
    N+=1
    if not m:zero+=1
    else:mn=min(mn,m)
 assert zero==0
 delta=min(mn,mu*(F(1,49)-F(1,100)),mu/49-F(5*len(G),54*4096))
 return mu,len(G),delta,N
ans=[]
for h in range(6,13):
 mu,c,delta,N=bank(h)
 g=12//h;L=F(13-h,14*h);U=ceil(F(6*(6*h-15),7))
 # require q>=29 => 29(1/28-2/(Q+1))>=1
 lo=max(1624,ceil(F(8*g)/delta));hi=10**7
 def lower(Q):return max(F(2*Q+6)/L,F(4*c)/mu,F(196*U)/mu,F(784*U)/L)
 def upper(Q):
  d=delta-F(8*g,Q+1)
  return F(56*g*c+1+U)/d if d>0 else F(10**30)
 while lo<hi:
  Q=(lo+hi)//2
  if lower(Q)>=upper(Q):hi=Q
  else:lo=Q+1
 Q=min((lo,lo-1),key=lambda q:max(lower(q),upper(q)))
 R=ceil(max(lower(Q),upper(Q)))+1
 assert F(29,28)>=1+F(58,Q+1)
 assert F(R)*L>2*Q+6
 assert F(56*g*c+1+U,R)+F(8*g,Q+1)<delta
 assert F(U,R)<L/784 and F(U,R)<mu/196 and F(R)*mu>4*c
 B=ceil(F(R,h))
 ans.append(B)
 print('h',h,'gmax',g,'mu',mu,'components',c,'delta',delta,'rows',N,'Q',Q,'R',R,'B',B)
print('uniform B',max(ans))
