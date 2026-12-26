# Standalone replay
Save named code blocks in one directory. Run python ap.py, general.py, q2.py, check.py.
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
## general.py
```python
from ap import *
for q in range(2,11):
 n=2*q-1;w=[1]+[0]*n
 H,Q,D,K=bank(n,w,q)
 target=F(q-1,2*q*q);gap=H[0]-target
 print('q',q,'limit',H[0],'target',target,'slabs',K,'events',sum(map(len,Q)),flush=True)
 if gap<=0:
  print('no gap',flush=True);continue
 s=sum((j-i)**2 for i,j in combinations(range(n),2));t=sum(F((j-i)**2,i*j) for i,j in combinations(range(1,n),2))
 amax=isqrt(int(F(s,4)/gap))+1;dmax=1
 while F(sum(range(n)),4*dmax)+t/(4*dmax*dmax)>=gap:dmax+=1
 best=(F(1),None);ties=[];count=0
 for a in range(1,amax):
  for d in range(1,dmax):
   if gcd(a,d)!=1 or (a,d)==(1,1):continue
   B=sum(F((j-i)**2,4*(a+i*d)*(a+j*d)) for i,j in combinations(range(n),2))
   if B<gap:continue
   u=integral(a,d,Q,D,H,w);count+=1
   if u<best[0]:best=(u,(a,d));ties=[]
   if u==best[0]:ties.append((a,d))
 print('bounds',amax,dmax,'cards',count,'best',best,'ties',ties,flush=True)
```
## q2.py
```python
from ap import *
for q in range(2,3):
 n=2*q-1;w=[1]+[0]*n
 H,Q,D,K=bank(n,w,q)
 target=F(1,11);gap=H[0]-target
 print('q',q,'limit',H[0],'target',target,'slabs',K,'events',sum(map(len,Q)),flush=True)
 if gap<=0:
  print('no gap',flush=True);continue
 s=sum((j-i)**2 for i,j in combinations(range(n),2));t=sum(F((j-i)**2,i*j) for i,j in combinations(range(1,n),2))
 amax=isqrt(int(F(s,4)/gap))+1;dmax=1
 while F(sum(range(n)),4*dmax)+t/(4*dmax*dmax)>=gap:dmax+=1
 best=(F(1),None);ties=[];count=0
 for a in range(1,amax):
  for d in range(1,dmax):
   if gcd(a,d)!=1 or (a,d)==(1,1):continue
   B=sum(F((j-i)**2,4*(a+i*d)*(a+j*d)) for i,j in combinations(range(n),2))
   if B<gap:continue
   u=integral(a,d,Q,D,H,w);count+=1
   if u<best[0]:best=(u,(a,d));ties=[]
   if u==best[0]:ties.append((a,d))
 print('bounds',amax,dmax,'cards',count,'best',best,'ties',ties,flush=True)
```
## check.py
```python
from ap import *
R=Random(532);ncheck=0
for q in range(2,11):
 n=2*q-1
 w=[R.randrange(-10,11) for i in range(n+1)]
 H,Q,D,K=bank(n,w,q)
 D2=max(abs(w[i+2]-2*w[i+1]+w[i]) for i in range(n-1))
 for _ in range(20):
  while True:
   a,d=R.randrange(1,32),R.randrange(1,32)
   if gcd(a,d)==1:break
  x=integral(a,d,Q,D,H,w);true=sum(h*z for h,z in zip(hist([a+i*d for i in range(n)],q),w))
  assert x==true
  tail=F(D2,4)*sum(F((j-i)**2,(a+i*d)*(a+j*d)) for i,j in combinations(range(n),2))
  assert abs(x-sum(h*z for h,z in zip(H,w)))<=tail
  ncheck+=1
print('mixed duty arbitrary weight direct checks',ncheck)
for q in range(2,61):
 assert hist(list(range(2,2*q+1)),q)[0]==F(q-1,2*q*q)
print('59 second-rung exact sweeps')
```
## exact output
```text
safe 8599/67914 events 392 D 97020 slabs 276
small AP direct sweep verified
tail cutoffs 96 300 s 2366 t 452993/4620 gap 4441/67914
exact remaining cards 1211 best (Fraction(3, 49), (2, 1)) ties [(2, 1)]
q 2 limit 1/8 target 1/8 slabs 8 events 8
no gap
q 3 limit 7/54 target 1/9 slabs 32 events 24
bounds 26 136 cards 333 best (Fraction(1, 9), (2, 1)) ties [(2, 1)]
q 4 limit 25/192 target 3/32 slabs 68 events 72
bounds 37 145 cards 409 best (Fraction(3, 32), (2, 1)) ties [(2, 1)]
q 5 limit 677/5250 target 2/25 slabs 122 events 136
bounds 53 185 cards 598 best (Fraction(2, 25), (2, 1)) ties [(2, 1)]
q 6 limit 967/7560 target 5/72 slabs 206 events 296
bounds 72 237 cards 859 best (Fraction(5, 72), (2, 1)) ties [(2, 1)]
q 7 limit 8599/67914 target 3/49 slabs 276 events 392
bounds 96 300 cards 1211 best (Fraction(3, 49), (2, 1)) ties [(2, 1)]
q 8 limit 728647/5765760 target 7/128 slabs 392 events 728
bounds 122 368 cards 1634 best (Fraction(7, 128), (2, 1)) ties [(2, 1)]
q 9 limit 914519/7297290 target 4/81 slabs 506 events 984
bounds 152 450 cards 2167 best (Fraction(4, 81), (2, 1)) ties [(2, 1)]
q 10 limit 38231569/306306000 target 9/200 slabs 660 events 1416
bounds 185 538 cards 2783 best (Fraction(9, 200), (2, 1)) ties [(2, 1)]
mixed duty arbitrary weight direct checks 180
59 second-rung exact sweeps
q 2 limit 1/8 target 1/11 slabs 8 events 8
bounds 7 23 cards 32 best (Fraction(1, 11), (1, 5)) ties [(1, 5)]
```
