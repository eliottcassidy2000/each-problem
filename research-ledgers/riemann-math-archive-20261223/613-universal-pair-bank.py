from fractions import Fraction as F
from math import lcm,gcd,ceil
G=[(F(0),F(1))]
for v in range(1,13):
 H=[]
 for l,r in G:
  for k in range(int(v*l),int(v*r)+1):
   a=max(l,F(14*k+1,14*v));b=min(r,F(14*k+13,14*v))
   if a<b:H.append((a,b))
 G=H
D=lcm(14,*(x.denominator for I in G for x in I))
I=[(int(l*D),int(r*D)) for l,r in G[:6]]
mu=sum(r-l for l,r in G)
def b3(n):
 n%=D
 return n*(2*n*n-3*D*n+D*D)
def b2(x):
 x=x%1;return x*x-x+F(1,6)
def pair(A,b,c):
 d=(b-c)*(D//14);s=(b+c)*(D//14)
 if not A:
  return mu*(F(1,49)+(b2(F(d,D))+b2(-F(d,D))-b2(F(s,D))-b2(-F(s,D)))/(2*b*c))
 z=0
 for l,r in I:
  for shift,sg in ((d,1),(-d,1),(s,-1),(-s,-1)):
   z+=sg*(b3(A*r+shift)-b3(A*l+shift))
 # reflection symmetry doubles half
 return mu/49+F(z,6*A*b*c*D**3)
# Direct primitive relations, C=min(b,c)
N=zero=0;mn=None;mx=None;hist={}
for b in range(1,25):
 for c in range(1,b+1):
  if b*c>24:continue
  for A in range(4095//(b*c)+1):
   if gcd(gcd(A,b),c)!=1:continue
   m=pair(A,b,c);assert m>=0
   N+=1
   if not m:zero+=1;hist[(A,b,c)]=0;continue
   X= (24*c+8*A+50)/m
   if mn is None or m<mn[0]:mn=m,A,b,c
   if mx is None or X>mx[0]:mx=X,A,b,c,m
print('D',D,'mu',mu,'N',N,'zero',zero,'min',mn,'max ratio',mx,'ceil',ceil(mx[0]),'zero rows',list(hist)[:30])
Kbank=[];coremin=None
for P in __import__('itertools').combinations(range(1,13),6):
 g=gcd(*P);Q=[p//g for p in P];H=[(F(0),F(1))]
 for v in Q:
  J=[]
  for l,r in H:
   for k in range(int(v*l),int(v*r)+1):
    a=max(l,F(14*k+1,14*v));b=min(r,F(14*k+13,14*v))
    if a<b:J.append((a,b))
  H=J
 m=sum(r-l for l,r in H)
 if coremin is None or m<coremin[0]:coremin=m,P
 # lower floor from high normalized product or high core interaction
 f=min(m*(F(1,49)-F(1,100)),m/49-F(5*len(H),2*27*4096))
 assert f>0
 K=2*ceil(F(12)/f)
 while F(24,K+2)+F(49,2*sum(Q)*K*K)>=f:K+=2
 B=2*sum(Q)*K*K
 Kbank.append((B,P,K,m,len(H),f))
print('core min',coremin,'max core cap',max(Kbank),'max K',max(z[2] for z in Kbank))
asym=[]
for B0,P,K,m,C,f in Kbank:
 S=sum(p//gcd(*P) for p in P)
 Kp=2*ceil(F(6)/f)
 while F(18,3*Kp+2)+F(6,Kp+2)+F(49,6*S*Kp*Kp)>=f:Kp+=2
 asym.append((6*S*Kp*Kp,P,3*Kp,Kp,m,C,f))
print('anisotropic max',max(asym))
