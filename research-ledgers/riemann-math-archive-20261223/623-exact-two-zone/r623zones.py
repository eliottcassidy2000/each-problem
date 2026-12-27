from fractions import Fraction as F
from math import gcd,ceil,floor
from itertools import combinations
def zones(k,d):
 e=F(d,k)
 lo=(10-3*e)/42
 hi=(4-5*e-39*e*e)/(14*(1+3*e))
 return [(lo,hi),(1-e-hi,1-e-lo)]
def predicted(k,d,j):
 z=F(d*j%k,k)
 return any(l<=z<=r for l,r in zones(k,d))
def literal(k,d,j):
 G=[(F(14*j+1,14*k),F(14*j+13,14*k))]
 for v in (k+d,k+2*d,k+3*d):
  G=[(max(l,F(14*i+1,14*v)),min(r,F(14*i+13,14*v))) for l,r in G for i in range(int(l*v),int(r*v)+1) if max(l,F(14*i+1,14*v))<min(r,F(14*i+13,14*v))]
 return max((r-l for l,r in G),default=0)
N=0
for k,d in [(100,1),(101,1),(157,1),(197,1),(200,2),(201,2),(317,1),(394,1),(395,3),(400,4),(495,4),(503,5),(1000,10),(999,1),(1009,7),(2401,23)]:
 assert k>=100*d
 L=[predicted(k,d,j) for j in range(k)];A0=[literal(k,d,j) for j in range(k)];A=[x<=F(1,7*(k+3*d)) for x in A0]
 assert L==A,(k,d,[j for j in range(k) if L[j]!=A[j]])
 g=gcd(k,d);a,b=zones(k,d)[0]
 assert sum(L)==2*g*max(0,floor((k//g)*b)-ceil((k//g)*a)+1) # float issue replaced next
 e=F(d,k);h=F(g,k)
 zstar=(7+e-21*e*e)/(14*(3*e+2))
 def v(z):
  return max((F(13,14)-3*z)/(1+3*e)-F(1,14),F(13,14)-(F(15,14)-z)/(1+e))
 low=floor(zstar/h)*h;high=ceil(zstar/h)*h
 assert min(A0)*k==min(v(low),v(high))
 N+=k
 print(k,d, sum(L),zones(k,d)[0])
print('literal checks',N)
# All-core atlas exact:
def core(P):
 G=[(F(0),F(1))]
 for v in P:
  G=[(max(l,F(14*i+1,14*v)),min(r,F(14*i+13,14*v))) for l,r in G for i in range(int(l*v),int(r*v)+1) if max(l,F(14*i+1,14*v))<min(r,F(14*i+13,14*v))]
 return G
atlas=[(P,core(P)) for P in combinations(range(1,13),8)]
mx=max((F(13*len(G),7)/(sum(r-l for l,r in G)-F(2,21)),P) for P,G in atlas)
assert mx[0]==F(7207200,14587)<495
print('atlas cutoff',mx)
# Finite bank: no need to clip all fast speeds, only check exact j support against the named zones.
N=failures=0
for k in range(100,495):
 for d in range(1,k//100+1):
  safe=[not predicted(k,d,j) for j in range(k)]
  for P,G in atlas:
   if k<=13*max(P):continue
   N+=1
   ok=False
   for l,r in G:
    j0=max(0,ceil(k*l-F(1,14)));j1=min(k-1,floor(k*r-F(13,14)))
    if any(safe[j0:j1+1]) and j0<=j1:ok=True;break
   if not ok:failures+=1;print('no full witness',k,d,P)
print('finite legal',N,'failures',failures)
assert failures==0
