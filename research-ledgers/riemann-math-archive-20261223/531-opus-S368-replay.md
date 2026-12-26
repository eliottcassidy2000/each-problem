# Exact replay
Save files with these names, then run check.py, zero.py and mixed.py.
## base.py
```python
from fractions import Fraction as F
from math import comb,lcm,gcd
from collections import defaultdict
from random import Random

def hist(V,q=7):
 L=lcm(*V)*2*q;E=defaultdict(int)
 for v in V:
  z=L//(2*q*v)
  for j in range(v):
   E[(2*q*j-1)*z%L]+=1; E[(2*q*j+1)*z%L]-=1
 C=len(V);last=0;H=[0]*(len(V)+1)
 for a in sorted(E):
  H[C]+=a-last; C+=E[a];last=a
 H[C]+=L-last
 return [F(x,L) for x in H]
def B(H,k=5):return sum(h*sum((-1)**j*comb(i,j) for j in range(min(k,i)+1)) for i,h in enumerate(H))
def blockers(V):return all(any(x%q==0 for x in V) for q in range(8,15))
from itertools import combinations
def convolve(A,B):return [sum(A[j]*B[k-j] for j in range(max(0,k-len(B)+1),min(k,len(A)-1)+1)) for k in range(len(A)+len(B)-1)]
def binom(n):return [F(comb(n,i)*6**(n-i),7**n) for i in range(n+1)]
def lim(A):return convolve(hist(A),binom(13-len(A)))
```
## check.py
```python
from base import *
from itertools import combinations,product
from math import prod
from collections import Counter
def valp(x,p):
 k=0
 while x%p==0:k+=1;x//=p
 return k
def delta(V,q=7):
 H=hist(V,q);p=F(1,q);k=len(V);return sum(h*(1-p)**c*(-p)**(k-c) for c,h in enumerate(H))
R=Random(531);checks=0
def normalized(V):g=gcd(*V);return [v//g for v in V]
def allowed(V,q):
 v=normalized(V);n=len(v)
 return sum((-1)**(n-k)*(q**(k-1)*gcd(q,*A) if k else 1) for k in range(n+1) for A in combinations(v,k))
for q in range(2,13):
 for j in range(30):
  V=[R.randrange(1,70) for _ in range(R.randint(2,4))];v=normalized(V)
  m=sum(sum(a*b for a,b in zip(v,r))%q==0 for r in product(range(1,q),repeat=len(v)))
  assert m==allowed(V,q)
  if q in [2,3,5,7,11]:
   t=sum(x%q!=0 for x in v)
   pred=(q-1)**(len(v)-t)*(((q-1)**t+(q-1)*(-1)**t)//q)
   assert pred==m
  checks+=1
print('residue filters',checks,flush=True)
# Centered full-support contributions and zeros, all primitive triples and quadruples through modest range.
for k,M in [(3,60),(4,20)]:
 C=Counter();zeros=[]; mins={}
 for A in combinations(range(1,M+1),k):
  if gcd(*A)>1:continue
  vals=[valp(a,7) for a in A];t=vals.count(min(vals));x=delta(A)
  if t==1: assert x==0
  if x==0 and t>=2:
   if len(zeros)<10:zeros.append(A)
  C[(t,'zero' if x==0 else 'positive' if x>0 else 'negative')]+=1
  if t>=2 and x and (t not in mins or abs(x)<mins[t][0]):mins[t]=(abs(x),A,x)
 print(k,M,C,'nonforced zeros',zeros,'min nonzero',mins,flush=True)
# exact pairwise/full independence and conditional mixed valuations counterexample
for A in [(1,2,7),(1,8,49),(7,14,49),(1,7,49,343)]:
 H=hist(A);print(A,'hist',H,'delta',delta(A),flush=True)
# dyadic rational tail after cube |n|<2^h
T=[2]
for k in range(1,13):T.append(sum(comb(k,j)*T[j] for j in range(k)))
def bound(k,h):
 return F(k,3*2**h)*F(2,3)**(k-1)*sum(comb(k-1,j)*(h+2)**(k-1-j)*T[j] for j in range(k))
for k in (2,3,4,7,13):
 print('tail',k,[(h,float(bound(k,h))) for h in (10,20,40,60)])
```
## zero.py
```python
from base import *
from itertools import combinations
from collections import Counter
def vp(x):
 e=0
 while x%7==0:e+=1;x//=7
 return e
def delta(A):
 H=hist(A);p=F(1,7);return sum(h*(1-p)**i*(-p)**(3-i) for i,h in enumerate(H))
N=0;Z=Counter();fails=[];other=[]
for W in combinations(range(1,61),3):
 if gcd(*W)>1:continue
 A=sorted(W,key=vp)
 a,b,c=A
 if vp(a)!=vp(b) or vp(b)>=vp(c):continue
 g=gcd(a,b);x,y=a//g,b//g;h=gcd(g,c);d=delta(A)
 if x+y<=14:
  N+=1;pred=(c//h)%(7*max(x,y))==0
  if (d==0)!=pred:fails.append((A,d,pred))
 elif d==0:
  other.append(A);Z[(x,y)]+=1
print('central-only cards',N,'mismatches',fails[:10],len(fails),'other zeros',len(other),other[:15],Z)
```
## mixed.py
```python
from base import *
from itertools import combinations,product
R=Random(5311)
def count(V,Q):
 g=gcd(*V);A=[v//g for v in V];n=len(A);L=lcm(*Q);ans=0
 for k in range(n+1):
  for T in combinations(range(n),k):
   S=set(T);d=gcd(L,*[a*(Q[i] if i in S else 1) for i,a in enumerate(A)])
   den=1
   for i in S:den*=Q[i]
   ans+=(-1)**k*(L**(n-1)*d//den)
 return ans
N=0
for _ in range(180):
 n=R.randrange(2,4);V=[R.randrange(1,40) for j in range(n)];Q=[R.randrange(2,7) for j in range(n)];L=lcm(*Q);g=gcd(*V);A=[v//g for v in V]
 C=count(V,Q);brute=sum(sum(a*b for a,b in zip(A,r))%L==0 for r in product(*[[i for i in range(L) if i%q] for q in Q]))
 assert C==brute
 N+=1
print('mixed duty residue counts',N)
# exact centered pair unequal widths full identity against sweeping rational arcs
def unequal(a,b,q,r):
 E=defaultdict(int);L=lcm(2*q*a,2*r*b);z=L//(2*q*a)
 for j in range(a):E[(2*q*j-1)*z%L]+=1;E[(2*q*j+1)*z%L]-=1
 z=L//(2*r*b)
 for j in range(b):E[(2*r*j-1)*z%L]+=1;E[(2*r*j+1)*z%L]-=1
 c=2;last=0;tot=0
 for y,s in sorted(E.items()):
  if c==2:tot+=y-last
  c+=s;last=y
 if c==2:tot+=L-last
 return F(tot,L)
def B2(x):x%=1;return x*x-x+F(1,6)
for _ in range(500):
 a,b,q,r=R.randint(1,40),R.randint(1,40),R.randint(2,15),R.randint(2,15);g=gcd(a,b);A,B=a//g,b//g
 x=F(B,2*q);y=F(A,2*r)
 d=(B2(x-y)-B2(x+y))/(A*B)
 assert unequal(a,b,q,r)==F(1,q*r)+d
 assert (d==0)==(B%q==0 or A%r==0)
print('unequal duty exact covariance 500')
```
## output
```text
residue filters 330
3 60 Counter({(3, 'positive'): 14032, (2, 'positive'): 7121, (3, 'negative'): 4579, (2, 'negative'): 1574, (1, 'zero'): 1282, (2, 'zero'): 288}) nonforced zeros [(1, 2, 14), (1, 2, 28), (1, 2, 42), (1, 2, 56), (1, 3, 21), (1, 3, 42), (1, 4, 28), (1, 4, 56), (1, 5, 35), (1, 6, 42)] min nonzero {3: (Fraction(1, 3790150), (13, 17, 50), Fraction(1, 3790150)), 2: (Fraction(1, 530964), (36, 43, 49), Fraction(1, 530964))}
4 20 Counter({(4, 'positive'): 2918, (3, 'positive'): 1548, (2, 'positive'): 153}) nonforced zeros [] min nonzero {4: (Fraction(23, 43218), (1, 6, 12, 18), Fraction(23, 43218)), 3: (Fraction(1, 1764), (6, 7, 12, 18), Fraction(1, 1764)), 2: (Fraction(977, 312130), (7, 13, 14, 20), Fraction(977, 312130))}
(1, 2, 7) hist [Fraction(65, 98), Fraction(13, 49), Fraction(5, 98), Fraction(1, 49)] delta 1/98
(1, 8, 49) hist [Fraction(1721, 2744), Fraction(439, 1372), Fraction(137, 2744), Fraction(1, 343)] delta 1/2744
(7, 14, 49) hist [Fraction(65, 98), Fraction(13, 49), Fraction(5, 98), Fraction(1, 49)] delta 1/98
(1, 7, 49, 343) hist [Fraction(1296, 2401), Fraction(864, 2401), Fraction(216, 2401), Fraction(24, 2401), Fraction(1, 2401)] delta 0
tail 2 [(10, 0.011284722222222222), (20, 1.949734157986111e-05), (40, 3.476290860109859e-11), (60, 4.85722573273506e-17)]
tail 3 [(10, 0.1484375), (20, 0.00045013427734375), (40, 1.4964219493170579e-09), (60, 3.0615941880461783e-15)]
tail 4 [(10, 1.7600308641975309), (20, 0.009276590229552469), (40, 5.7324485416397635e-08), (60, 1.7162608782710036e-13)]
tail 7 [(10, 2427.3592249657063), (20, 61.823619784968706), (40, 0.0023976210324318545), (60, 2.2397327800615228e-08)]
tail 13 [(10, 7040830213.374264), (20, 2067261357.8949637), (40, 2659137.378568899), (60, 235.54366882083866)]
mixed duty residue counts 180
unequal duty exact covariance 500
central-only cards 1205 mismatches [] 0 other zeros 127 [[1, 43, 7], [1, 44, 7], [1, 45, 7], [1, 46, 7], [1, 47, 7], [1, 48, 7], [1, 50, 7], [1, 51, 7], [1, 52, 7], [1, 53, 7], [1, 54, 7], [1, 55, 7], [1, 47, 14], [1, 48, 14], [1, 50, 14]] Counter({(2, 51): 6, (5, 51): 6, (1, 47): 5, (1, 48): 5, (1, 50): 5, (2, 53): 5, (3, 46): 5, (3, 52): 5, (1, 51): 4, (1, 52): 4, (1, 53): 4, (1, 54): 4, (1, 55): 4, (1, 15): 4, (2, 47): 4, (3, 50): 4, (3, 53): 4, (4, 47): 4, (1, 45): 3, (1, 46): 3, (2, 45): 3, (3, 47): 3, (4, 51): 3, (1, 43): 2, (1, 44): 2, (2, 27): 2, (5, 47): 2, (5, 48): 2, (4, 13): 2, (6, 25): 2, (16, 25): 2, (1, 18): 1, (1, 24): 1, (1, 30): 1, (1, 40): 1, (2, 15): 1, (4, 19): 1, (18, 59): 1, (5, 11): 1, (9, 17): 1, (17, 18): 1, (17, 55): 1, (19, 52): 1, (47, 60): 1, (16, 17): 1})
```
