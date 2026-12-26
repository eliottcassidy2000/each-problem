# Exact replay
Save all three code blocks with the given filenames, run python triple.py.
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
## ap.py
```python
from base import *
from itertools import combinations
from math import isqrt
def bank(n,w,q=7):
 D=F(1,2*q);E={F(0),F(1)}
 for d in range(1,n):
  for k in range(d+1):
   for s in (-1,0,1):
    t=F(q*k+s,q*d)
    if 0<t<1:E.add(t)
 for i in range(1,n):
  for k in range(i+1):
   for s in (-1,1):
    t=F(2*q*k+s,2*q*i)
    if 0<t<1:E.add(t)
 E=sorted(E);ep=[(s*D,i,-s) for i in range(n) for s in (-1,1)]
 H=[F(0)]*(n+1);A=defaultdict(int)
 for lo,hi in zip(E,E[1:]):
  t=(lo+hi)/2
  es=sorted(((o-i*t)%1,i,o,s) for o,i,s in ep)
  c=sum(min((i*t)%1,1-(i*t)%1)<D for i in range(n));last=F(0)
  for x,i,o,s in es:
   H[c]+=(hi-lo)*(x-last)
   J=w[c+s]-w[c]
   if J:
    A[i,lo%1,o]+=J;A[i,hi%1,o]-=J
   c+=s;last=x
  H[c]+=(hi-lo)*(1-last)
 A={k:v for k,v in A.items() if v}
 D=lcm(*[t.denominator for i,t,o in A],2*q)
 Q=[[] for i in range(n)]
 for (i,t,o),c in A.items():Q[i].append((int(t*D),int(o*D),c))
 return H,Q,D,len(E)-1
def integral(a,d,Q,D,H,w):
 num=[0]*len(Q)
 for i,L in enumerate(Q):
  for t,o,c in L:
   r=((a+i*d)*t-d*o)%D
   num[i]+=c*(6*r*r-6*r*D+D*D)
 assert sum(num)==0
 return sum(h*x for h,x in zip(H,w))+sum(F(n,12*D*D*d*(a+i*d)) for i,n in enumerate(num) if n)
if __name__=='__main__':
 w=[1]+[0]*13;H,Q,D,K=bank(13,w)
 print('safe',H[0],'events',sum(map(len,Q)),'D',D,'slabs',K,flush=True)
 for a in range(1,15):
  for d in range(1,15):
   if gcd(a,d)==1:assert integral(a,d,Q,D,H,w)==hist([a+i*d for i in range(13)])[0],(a,d,integral(a,d,Q,D,H,w))
 print('small AP direct sweep verified',flush=True)
 gap=H[0]-F(3,49)
 s=sum((j-i)**2 for i,j in combinations(range(13),2))
 t=sum(F((j-i)**2,i*j) for i,j in combinations(range(1,13),2))
 A=isqrt(int(F(s,4)/gap))+1
 d=1
 while F(78,4*d)+t/(4*d*d)>=gap:d+=1
 print('tail cutoffs',A,d,'s',s,'t',t,'gap',gap,flush=True)
 best=(F(1),None);ties=[];count=0
 for a in range(1,A):
  for b in range(1,d):
   if gcd(a,b)!=1 or (a,b)==(1,1):continue
   B=sum(F((j-i)**2,4*(a+i*b)*(a+j*b)) for i,j in combinations(range(13),2))
   if B<gap:continue
   u=integral(a,b,Q,D,H,w);count+=1
   if u<best[0]:best=(u,(a,b));ties=[]
   if u==best[0]:ties.append((a,b))
 print('exact remaining cards',count,'best',best,'ties',ties,flush=True)
```
## triple.py
```python
from base import *
from itertools import combinations
from collections import Counter
from math import gcd
def B3(x):
 x%=1
 return x*(x-F(1,2))*(x-1)
def triple(A,q=7):
 a,b,c=sorted(A);g=gcd(b-a,c-b);u,v=(b-a)//g,(c-b)//g
 M=u*v*(u+v);r,s=u%q,v%q
 if r+s<=q:val=F(r*s*(q-r-s),q**3*M)
 else:val=-F((q-r)*(q-s)*(r+s-q),q**3*M)
 assert val==(B3(F(u,q))+B3(F(v,q))-B3(F(u+v,q)))/(3*M)
 return val
def center(V,q=7):
 p=F(1,q);H=hist(V,q);n=len(V)
 return sum(h*(1-p)**i*(-p)**(n-i) for i,h in enumerate(H))
R=Random(533);checks=0
for q in range(2,12):
 for _ in range(40):
  A=sorted(R.sample(range(30),3));N=R.randrange(15,1000);V=[N+i for i in A]
  D=F(q-1,q);C=D/4*sum((j-i)**2 for i,j in combinations(A,2))
  x=triple(A,q);y=center(V,q)
  assert abs(x-y)<=C/N**2,(q,A,N,x,y,C)
  checks+=1
print('shifted triple sign/limit and error checks',checks,flush=True)
for q in range(2,12):
 D=0;z=[]
 for u in range(1,q):
  for v in range(1,q):
   x=triple([0,u,u+v],q)
   # coprime normalization can change residues, so check direct residue inequality separately
   P=u*v*(q-u-v) if u+v<=q else -(q-u)*(q-v)*(u+v-q)
   D=max(D,abs(P))
 assert D==(q//3)*((q+1)//3)*((q+2)//3)
 print('q',q,'max normalized numerator',D,flush=True)
A=range(13);vals=[triple(W) for W in combinations(A,3)]
print('13 AP triples signs',Counter('pos' if v>0 else 'neg' if v<0 else 'zero' for v in vals),'sum delta',sum(vals),'positive',sum(v for v in vals if v>0),'negative',sum(v for v in vals if v<0),flush=True)
from ap import bank
H,*_=bank(13,[1]+[0]*13,7)
S3=sum(h*comb(i,3) for i,h in enumerate(H))
assert S3==F(comb(13,3),7**3)+sum(vals)
print('exact torus S3',S3,flush=True)
for A in [(0,1,2),(0,3,7),(0,4,8),(0,8,13),(0,4,9),(0,1,7)]:
 val=triple(A);C=F(6,28)*sum((j-i)**2 for i,j in combinations(A,2))
 n=(int(C/abs(val))**0.5 if val else None)
 print(A,'delta*, positive sign threshold approx',val,n,flush=True)
# source sum-free counterexample and all-order truncation
V=list(range(1,26,2));H=hist(V)
print('odd AP',H[0],[(k,B(H,k)) for k in range(1,14,2)])

# Schur count for DISTINCT indices, and sum-free condition includes equal summands.
for n in range(2,31):
 for a in range(1,21):
  for d in range(1,11):
   V={a+i*d for i in range(n)}
   explicit=sum(i+j in V for i,j in combinations(V,2))
   expected=(max(0,n-a//d)**2)//4 if a%d==0 else 0
   assert explicit==expected
print('5800 Schur-count checks')
# uniform sum-free shifted AP explicit finite-N signs
from math import isqrt
S=sum((j-i)**2 for i,j in combinations(range(13),2))
for k in range(1,14,2):
 w=[sum((-1)**j*comb(i,j) for j in range(min(k,i)+1)) for i in range(14)]
 D2=max(abs(w[i+2]-2*w[i+1]+w[i]) for i in range(12))
 limit=B(bank(13,[1]+[0]*13,7)[0],k)
 C=F(D2*S,4);N=isqrt(int(C/abs(limit)))+1
 print('order',k,'limit',limit,'error numerator',C,'cutoff',N)
```
## output
```text
shifted triple sign/limit and error checks 400
q 2 max normalized numerator 0
q 3 max normalized numerator 1
q 4 max normalized numerator 2
q 5 max normalized numerator 4
q 6 max normalized numerator 8
q 7 max normalized numerator 12
q 8 max normalized numerator 18
q 9 max normalized numerator 27
q 10 max normalized numerator 36
q 11 max normalized numerator 48
13 AP triples signs Counter({'pos': 198, 'zero': 66, 'neg': 22}) sum delta 95066/169785 positive 95708/169785 negative -214/56595
exact torus S3 236636/169785
(0, 1, 2) delta*, positive sign threshold approx 5/686 13.2664991614216
(0, 3, 7) delta*, positive sign threshold approx 0 None
(0, 4, 8) delta*, positive sign threshold approx 5/686 53.1224999411737
(0, 8, 13) delta*, positive sign threshold approx 1/35672 1404.333293773241
(0, 4, 9) delta*, positive sign threshold approx -1/5145 366.7492331280326
(0, 1, 7) delta*, positive sign threshold approx 0 None
odd AP 186134/1605975 [(1, Fraction(-6, 7)), (3, Fraction(-5950577566, 3904125225)), (5, Fraction(-19374325606, 3904125225)), (7, Fraction(-25547444, 5460315)), (9, Fraction(-99334, 84525)), (11, Fraction(75212, 1605975)), (13, Fraction(186134, 1605975))]
5800 Schur-count checks
order 1 limit -6/7 error numerator 0 cutoff 1
order 3 limit -111896/169785 error numerator 5915 cutoff 95
order 5 limit -550211/339570 error numerator 70980 cutoff 210
order 7 limit -948653/679140 error numerator 149058 cutoff 327
order 9 limit -923/3430 error numerator 70980 cutoff 514
order 11 limit 3596/33957 error numerator 5915 cutoff 237
order 13 limit 8599/67914 error numerator 1183/2 cutoff 69
```
