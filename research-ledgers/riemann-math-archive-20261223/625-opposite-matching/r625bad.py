from fractions import Fraction as F
from math import gcd,floor,ceil
E=F(1,100);T=F(1,7)+1/(7*(1+E))+6*E/7;alpha=4*T-1
def halfpair(p,q):
 I=[(F(0),F(1))]
 for v in (p,q):
  I=[(max(l,(F(i)+F(1,2)-alpha/2)/v),min(r,(F(i)+F(1,2)+alpha/2)/v)) for l,r in I for i in range(int(l*v)-1,int(r*v)+1) if max(l,(F(i)+F(1,2)-alpha/2)/v)<=min(r,(F(i)+F(1,2)+alpha/2)/v)]
 I.sort();Z=[]
 for l,r in I:
  if Z and l<=Z[-1][1]:Z[-1][1]=max(Z[-1][1],r)
  else:Z.append([l,r])
 return sum(r-l for l,r in Z),len(Z)
W=[]
for p in range(1,256):
 for q in range(p+1,256//p+1):
  if gcd(p,q)>1 or p*q>=256 or (p,q)==(1,3):continue
  m,c=halfpair(p,q);W.append((m+E*c/(p+q),m+2*E*c/(p+q),p,q,m,c))
a=max(W,key=lambda x:x[0]);b=max(W,key=lambda x:x[1])
print('T alpha',T,alpha,'non3',len(W),a,b)
# high product: overlap alpha^2+1/(4pq); comp ratio <=alpha+2/(p+q)<=alpha+1/16.
assert alpha**2+F(1,3*256)+2*E*(alpha+F(1,16))<b[1]
assert alpha**2+F(1,3*256)+E*(alpha+F(1,16))<a[0]
M1,M2=a[0],b[1]
m3,c3=halfpair(1,3)
print('ratio3',m3,c3,'ordinary bound',max(m3+E/4+2*M2,M1+m3+E/2+M2),float(max(m3+E/4+2*M2,M1+m3+E/2+M2)))
def halfset(p,q):
 I=[(F(0),F(1))]
 for v in (p,q):
  I=[(max(l,(F(i)+F(1,2)-alpha/2)/v),min(r,(F(i)+F(1,2)+alpha/2)/v)) for l,r in I for i in range(int(l*v)-1,int(r*v)+1) if max(l,(F(i)+F(1,2)-alpha/2)/v)<=min(r,(F(i)+F(1,2)+alpha/2)/v)]
 return I
def merge(I):
 I.sort();Z=[]
 for l,r in I:
  if Z and l<=Z[-1][1]:Z[-1][1]=max(Z[-1][1],r)
  else:Z.append([l,r])
 return Z
for a,b,c in [(1,3,6),(3,5,6)]:
 Z=merge(halfset(a,c-b)+halfset(b,c-a)+halfset(c,b-a))
 z=sum(r-l for l,r in Z)+E*len(Z)/c
 print((a,b,c),Z,z,float(z))
 assert z==F(7231,60600)<F(31,200)
assert M1==F(4099,90900) and M2==F(4301,90900)
assert m3==F(433,7575) and c3==1
assert max(m3+E/4+2*M2,M1+m3+E/2+M2,M1+2*M2)<F(31,200)
from itertools import combinations
def core(P):
 G=[(F(0),F(1))]
 for v in P:
  G=[(max(l,F(14*k+1,14*v)),min(r,F(14*k+13,14*v))) for l,r in G for k in range(int(l*v),int(r*v)+1) if max(l,F(14*k+1,14*v))<min(r,F(14*k+13,14*v))]
 return G
mx=max((F(13*len(G),7)/(sum(r-l for l,r in G)-F(31,200)),P) for P in combinations(range(1,13),8) for G in [core(P)])
print('core cutoff',mx,float(mx[0]),ceil(mx[0]))
