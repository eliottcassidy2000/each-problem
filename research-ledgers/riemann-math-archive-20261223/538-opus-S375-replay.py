from math import gcd
from fractions import Fraction as F
from itertools import combinations
def primes(n):
 p=2;out=[]
 while p*p<=n:
  if n%p==0:
   a=0
   while n%p==0:a+=1;n//=p
   out.append((p,a))
  p+=1
 if n>1:out.append((n,1))
 return out
def phi(q):
 for p,a in primes(q):q=q//p*(p-1)
 return q
def window(q):
 return 2*sum(gcd(a,q)==1 for a in range(1,(q-1)//14+1))
def frac(q):return F(window(q),phi(q))
def divs(q):
 D=[1]
 for p,e in primes(q):D=[d*p**i for d in D for i in range(e+1)]
 return sorted(D)
def worst(q):return max((frac(d),d) for d in divs(q) if d>=15)
def bound_bank(T):
 # phi(q)/2^omega(q) < T. p=2 contributes at least 1/2;
 # enumerate odd products <=2T, then restore 2-adic exponent.
 P=[p for p in range(3,int(4*T+3)) if primes(p)==[(p,1)]]
 O=[]
 def rec(j,n,w):
  O.append((n,w))
  for i in range(j,len(P)):
   p=P[i];v=w*F(p-1,2);m=n*p
   while v <2*T:
    rec(i+1,m,v)
    v*=p;m*=p
 rec(0,1,F(1))
 A=set()
 for n,w in O:
  if w<T:A.add(n)
  p2=2;v=w/2
  while v<T:
   A.add(p2*n);p2*=2;v*=2
 return sorted(q for q in A if q>=15)
A=bound_bank(F(42))
print('bank',len(A),max(A))
for q in A:
 assert F(phi(q),2**len(primes(q)))<F(42)
small=[(q,frac(q),worst(q)) for q in A if frac(q)<=F(1,11)]
print('unit coverage <=1/11',small)
print('minimum unit coverage',min((frac(q),q) for q in A))
print('maximum unit coverage',max((frac(q),q) for q in A))
print('min unrestricted',min((worst(q)[0],q) for q in A))
print('max unrestricted',max((worst(q)[0],q) for q in A))
print('global extrema candidates min/max',[(q,frac(q)) for q in A if frac(q) in (F(1,12),F(1,3))])
from functools import lru_cache
def cover(q,maxk=7):
 U=[p for p in range(1,(q+1)//2) if gcd(p,q)==1]
 n=len(U);full=(1<<n)-1;M={}
 for v in range(1,(q+1)//2):
  z=sum(1<<i for i,p in enumerate(U) if 14*min(v*p%q,q-v*p%q)<q)
  if z:M[z]=v
 # discard subsets of other masks
 Z=sorted(M,key=int.bit_count,reverse=True);K=[]
 for z in Z:
  if not any(z&y==z for y in K):K.append(z)
 per=[[z for z in K if z>>i&1] for i in range(n)]
 @lru_cache(None)
 def dfs(left,k):
  if not left:return ()
  if k==0 or left.bit_count()>k*max((left&z).bit_count() for z in K):return None
  i=min((i for i in range(n) if left>>i&1),key=lambda i:len(per[i]))
  for z in sorted(per[i],key=lambda z:(left&z).bit_count(),reverse=True):
   r=dfs(left&~z,k-1)
   if r is not None:return (M[z],)+r
  return None
 for k in range((n+max(map(int.bit_count,K))-1)//max(map(int.bit_count,K)),maxk+1):
  r=dfs(full,k)
  if r is not None:return k,r
 return None
D=[18,15,16,20,24,30,22,50]
candidates=[q for q in A if frac(q)>=F(1,6) and not any(q%d==0 for d in D)]
minimal=[q for q in candidates if not any(q%d==0 for d in candidates if d<q)]
for q in minimal:print('min six menu',q,cover(q,6),flush=True)
from math import lcm
good6=[q for q in minimal if cover(q,6) is not None]
# six-high divisors outside the smaller-cost and six-cost menus
res=[q for q in candidates if not any(q%d==0 for d in good6)]
print('good six divisors',good6,'residual',res)
assert res==[65,74,76,143,186,190]
for q in res:
 assert frac(q)==F(1,6) and cover(q,6) is None
for a,b in combinations(res,2):
 g=gcd(a,b)
 if any(lcm(a,b)%d==0 for d in D+good6):continue
 U={u%g for u in range(g) if gcd(u,g)==1}
 def proj(r):return {w%g for w in range(-(r-1)//14,(r-1)//14+1) if 14*abs(w)<r and gcd(w,r)==1}
 assert proj(a)==U or proj(b)==U,(a,b,g)
# verify actual masks and coverage formula for every q through 250
C=0
for q in range(2,251):
 for v in range(1,q):
  r=q//gcd(v,q)
  bad=sum(1 for p in range(1,q) if gcd(p,q)==1 and 14*min(v*p%q,q-v*p%q)<q)
  assert F(bad,phi(q))==frac(r)
  C+=1
print('all gcd-strata checks',C)
def prim_equal(q,k,menu):
 U=[p for p in range(1,(q+1)//2) if gcd(p,q)==1]
 full=(1<<len(U))-1
 S=set()
 for r in menu:
  if q%r:continue
  for u in range(1,(r+1)//2):
   if gcd(u,r)>1:continue
   v=q//r*u
   z=sum(1<<i for i,p in enumerate(U) if 14*min(v*p%q,q-v*p%q)<q)
   assert k*z.bit_count()==len(U)
   S.add((z,q//r,v))
 per=[[x for x in S if x[0]>>i&1] for i in range(len(U))]
 @lru_cache(None)
 def dfs(left,g):
  if not left:return () if g==1 else None
  i=min((i for i in range(len(U)) if left>>i&1),key=lambda i:len(per[i]))
  for z,d,v in per[i]:
   if z&left!=z:continue
   r=dfs(left^z,gcd(g,d))
   if r is not None:return (v,)+r
  return None
 return dfs(full,q)
for k,M in [(4,[15,16,20,24,30]),(5,[22,33,44,50])]:
 E=[];N=[]
 for q in divs(lcm(*M)):
  if q<15:continue
  if q%18==0:continue
  if k==5 and any(q%d==0 for d in [15,16,20,24,30]):continue
  if k==5 and not any(q%d==0 for d in (22,50)):continue
  if k==4 and not any(q%d==0 for d in M):continue
  r=prim_equal(q,k,M)
  if r:E.append((q,r))
  else:N.append(q)
 print('primitive equality',k,E,'no',N)
V=[11,70,77,137,144,156,175,213,226,232,246,262,281]
assert all(v%15 for v in V)
assert all(any(14*min(v*p%15,15-v*p%15)<15 for v in V) for p in range(1,15) if gcd(p,15)==1)
V=[1,5,25,35]
assert all(v%90 for v in V)
assert all(any(14*min(v*p%90,90-v*p%90)<90 for v in V) for p in range(1,90) if gcd(p,90)==1)
print('archive and corrected q90 witnesses verified')
