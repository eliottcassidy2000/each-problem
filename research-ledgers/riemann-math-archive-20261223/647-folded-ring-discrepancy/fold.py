from fractions import Fraction as F
from math import gcd,floor,lcm
def good(C,h):
 Z=sorted({F(0),F(1)}|{F(j+h,k) for k in C for j in range(k)}|{F(j+1-h,k) for k in C for j in range(k)})
 G=[]
 for a,b in zip(Z,Z[1:]):
  t=(a+b)/2
  if all(h<=v*t%1<=1-h for v in C):
   if G and G[-1][1]==a:G[-1]=(G[-1][0],b)
   else:G.append((a,b))
 return G
def actual(v,G):
 P=sorted({F(0),F(1)}|{v*a%1 for I in G for a in I})
 H={}
 for a,b in zip(P,P[1:]):
  x=(a+b)/2
  j=sum(floor(v*r-x)-floor(v*l-x) for l,r in G)
  H[j]=H.get(j,0)+b-a
 return H
def formula(q,h,v):
 eta=F(1,q)-h
 B=[b for b in range(2,q) if gcd(b,q)==1]+[q+1]
 ws=sorted([v*eta/b for b in B],reverse=True)
 assert ws[0]<=F(1,2)
 H={0:1-2*ws[0]}
 for i,w in enumerate(ws):
  H[i+1]=2*(w-(ws[i+1] if i+1<len(ws) else 0))
 return {k:x for k,x in H.items() if x}
def phase_mass(v,G,h,theta):
 A=actual(v,G)
 P=sorted({F(0),F(1),(-theta+h)%1,(-theta-h)%1}|{v*a%1 for I in G for a in I})
 L=F(0)
 for a,b in zip(P,P[1:]):
  x=(a+b)/2
  if h<=(x+theta)%1<=1-h:
   L+=(b-a)*sum(floor(v*r-x)-floor(v*l-x) for l,r in G)
 return L/v
count=0;pc=0
for q in range(3,31):
 B=[b for b in range(2,q) if gcd(b,q)==1]+[q+1];s=min(B)
 C=list(range(1,q))+[q+1]
 for den in (q+1,q+2):
  # strictly inside threshold interval as well as q+1
  h=F(1,den) if den==q+1 else (F(1,q+1)+F(1,q+2))/2
  G=good(C,h);eta=F(1,q)-h
  assert len(G)==len(B)
  for v in range(q,min(15*q,int(s/(2*eta)))+1,q):
   H=formula(q,h,v)
   assert H==actual(v,G),(q,h,v,H,actual(v,G))
   mu=sum(b-a for a,b in G);assert mu==2*eta*sum(F(1,b) for b in B)
   L=2*sum(max(F(0),v*eta/b-h) for b in B)/v
   assert phase_mass(v,G,h,F(0))==L
   count+=1
   for theta in [F(1,7),F(1,2),F(2,5)]:
    assert phase_mass(v,G,h,theta)>=L
    pc+=1
print('full histogram controls',count,'phase controls',pc)
for h in [F(1,13),F(1,14)]:
 q=12;v=84;B=[5,7,11,13];eta=F(1,q)-h;G=good(list(range(1,q))+[q+1],h)
 H=formula(q,h,v);mu=sum(b-a for a,b in G)
 var=sum(m*(j-v*mu)**2 for j,m in H.items());L=phase_mass(v,G,h,F(0))
 print(h,'mu',mu,'hist',H,'var',var,'good',L,'Cauchy',var<(1-2*h)/(2*h)*(v*mu)**2)
