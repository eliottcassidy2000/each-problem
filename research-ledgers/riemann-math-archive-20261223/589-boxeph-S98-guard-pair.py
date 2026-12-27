from fractions import Fraction as F
from itertools import combinations, product
from math import floor,ceil
h=F(1,14); b=2*h; s=1-b
A=[(1,0),(0,1),(1,1),(1,-1)]
def f(p,a):return a[0]*p[0]+a[1]*p[1]
def clip(P,a,c): # a*x <= c
 Q=[]
 for x,y in zip(P,P[1:]+P[:1]):
  d=f(x,a)-c;e=f(y,a)-c
  if d<=0:Q.append(x)
  if (d<0<e or e<0<d):
   t=d/(d-e);Q.append(tuple(x[i]+t*(y[i]-x[i]) for i in (0,1)))
 return Q
def area(P):
 return abs(sum(x[0]*y[1]-x[1]*y[0] for x,y in zip(P,P[1:]+P[:1])))/2 if P else F(0)
def restrict(P,a,good):
 ans=[]
 z=[f(p,a) for p in P]
 for k in range(floor(min(z))-1,ceil(max(z))+1):
  l,r=(F(k)+h,F(k+1)-h) if good else (F(k)-h,F(k)+h)
  Q=clip(P,a,r)
  if Q:
   Q=clip(Q,tuple(-v for v in a),-l)
   if Q and area(Q):ans.append(Q)
 return ans
def mass(status):
 ps=[[(F(0),F(0)),(F(1),F(0)),(F(1),F(1)),(F(0),F(1))]]
 for i,d in status.items():
  ps=[Q for P in ps for Q in restrict(P,A[i],d)]
 return sum(map(area,ps),F(0))
print('guard mass',mass(dict.fromkeys(range(4),True)))
assert mass(dict.fromkeys(range(4),True))==F(25,49)
for free in combinations(range(4),2):
 other=sorted(set(range(4))-set(free))
 G=dict.fromkeys(free,True); den=mass(G);assert den==s*s
 p=[mass(G|{i:False})/den for i in other]
 q=mass(G|dict.fromkeys(other,False))/den
 assert 1-sum(p)+q==F(25,36)
 print(free,p,q)
 # exact bases: guard pair, original pair, mixed
 expected=(sorted([F(11,72)]*2),F(0)) if free==(2,3) else ((sorted([F(23,144)]*2),F(1,72)) if free==(0,1) else (sorted([F(11,72),F(23,144)]),F(1,144)))
 assert sorted(p)==expected[0] and q==expected[1]
# explicit positive mass for all three singleton-group cases
M=F(25,49)
N=[(1,0,0),(0,1,0),(1,1,0),(1,-1,0),(0,0,1)]
def det(a,b,c):return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])
maxdet=max(abs(det(a,b,(i,j,k))) for a,b in combinations(N,2) for i,j,k in product([-11,11],[-11,11],[-13,13]))
assert maxdet==26
D=14*maxdet; mu=s*s/F(78*D**4)
assert M/2>=F(3,12)
assert mu < min((M-3*b)*s**3/6,M*s**3/144,M*s**3*F(5,36),s*s*M*b*b/2)
K=2*int(F(39,2)/mu)
assert F(39,K+2)<mu
print('D',D,'mu',mu,'K',K)
