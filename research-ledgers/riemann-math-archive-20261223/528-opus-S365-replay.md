# Exact replay
Save the three code blocks under their shown filenames in one directory; run python core.py, python five.py, python lift.py from that directory.
## core.py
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
for A in [list(range(8,15)),[1,2,3,4],[1,2,3,4,5],[1,2,3,4,5,6],[1,2,3,4,5,6,7]]:
 H=lim(A);print(A,'H0',H[0],float(H[0]),'B5',B(H),float(B(H)),'odd',[(k,round(float(B(H,k)),8)) for k in range(1,14,2)],flush=True)
for k in range(3,7):
 best=(F(1),None);counter=0
 for A in combinations(range(1,15),k):
  if gcd(*A)>1:continue
  v=B(lim(A));best=min(best,(v,A));counter+=v<=0
 print('k',k,'min',best,float(best[0]),'fail',counter,flush=True)
```
## five.py
```python
exec(open('core.py').read().split('for A in [')[0])
from itertools import combinations
from time import monotonic
t=monotonic();lo=(F(1),None);count=0;fail=0
# evaluate direct weights rather than convolving each time
weights=[sum(F(comb(8,j)*6**(8-j),7**8)*sum((-1)**k*comb(i+j,k) for k in range(min(i+j,5)+1)) for j in range(9)) for i in range(6)]
for A in combinations(range(1,26),5):
 if gcd(*A)>1:continue
 x=sum(v*h for v,h in zip(weights,hist(A)));lo=min(lo,(x,A));count+=1;fail+=x<=0
print('five core',count,'min',lo,'fail',fail,'seconds',monotonic()-t,flush=True)
R=Random(528)
lo=(F(1),None)
for j in range(5000):
 A=tuple(sorted(R.sample(range(1,201),5)))
 if gcd(*A)>1:continue
 x=sum(v*h for v,h in zip(weights,hist(A)));lo=min(lo,(x,A))
 if x<=0:print('negative random',x,A,flush=True);break
print('random min',lo,flush=True)
```
## lift.py
```python
exec(open('core.py').read().split('for A in [')[0])
from math import gcd
def w(k,c):return sum((-1)**j*comb(c,j) for j in range(min(c,k)+1))
for A in [list(range(8,15)),list(range(1,7))]:
 H=lim(A);r=13-len(A);a=min(A);D=sum(A)+a+1+(r-1)*(a+2)
 N=2
 for k in [3,5,7]:
  x=B(H,k);d=max(abs(w(k,c+1)-w(k,c)) for c in range(13))
  C=4*d*D;M=int(F(C,1)/abs(x))+1;N=max(N,M)
  print(A,k,x,d,C,M)
 if a==1:N=lcm(*range(8,15))*((N+lcm(*range(8,15))-1)//lcm(*range(8,15)))
 L=N**r;V=[q*L for q in A]+[a*L+1]+[a*L+N**j+1 for j in range(1,r)]
 assert gcd(*V)==1 and len(set(V))==13 and blockers(V) and max(V)<13*min(V)
 print('first certified M',N,'min speed',min(V),'safe exact Haar',H[0],flush=True)
# replay digit coupling for finite small parameters: exact sweep grows M^r, use a small core/extras model instead
for M in range(2,11):
 core=[2,3];r=2;L=M**r;V=[2*L,3*L,2*L+1,2*L+M+1]
 H=convolve(hist(core),binom(2));P=hist(V);D=sum(core)+3+4
 for k in range(1,5):
  d=max(abs(w(k,c+1)-w(k,c)) for c in range(4))
  assert abs(B(P,k)-B(H,k))<=F(4*d*D,M)
print('36 exact reduced lift checks')
# uniform positivity of four-core model using elementary pair bound
p=F(1,7)
# S3<=2*S2/3, S4<=S2/6, S2<=6*p/2
floor=F(598,2401)-F(88,343)*4*p+(F(10,49)-F(22,49)*F(2,3)-F(2,7)*F(1,6))*3*p
print('four-core universal floor',floor,float(floor));assert floor>0
for a,b in [(1,j) for j in range(2,7)]+[(2,3)]:
 assert hist([a,b])[2]<=F(1,14)
print('six small coprime pair checks')
```
## Output
```text
[8, 9, 10, 11, 12, 13, 14] H0 473543496/4121832715 0.11488663629571876 B5 -2562272/15450435 -0.165838178666167 odd [(1, -0.85714286), (3, -0.41802919), (5, -0.16583818), (7, 0.07645828), (9, 0.11384595), (11, 0.11488247), (13, 0.11488664)]
[1, 2, 3, 4] H0 43670016/282475249 0.1545976723787223 B5 619/7203 0.08593641538247952 odd [(1, -0.85714286), (3, -0.29567541), (5, 0.08593642), (7, 0.15167737), (9, 0.15456666), (11, 0.15459761), (13, 0.15459767)]
[1, 2, 3, 4, 5] H0 29673216/201768035 0.14706599090386147 B5 124/36015 0.0034430098570040263 odd [(1, -0.85714286), (3, -0.42755102), (5, 0.00344301), (7, 0.13812179), (9, 0.14693987), (11, 0.14706569), (13, 0.14706599)]
[1, 2, 3, 4, 5, 6] H0 4478976/28824005 0.15539048095502342 B5 -20719/144060 -0.14382201860335972 odd [(1, -0.85714286), (3, -0.62891156), (5, -0.14382202), (7, 0.12827626), (9, 0.15487259), (11, 0.15538891), (13, 0.15539048)]
[1, 2, 3, 4, 5, 6, 7] H0 3825792/28824005 0.1327293691490825 B5 -4271/9604 -0.44471053727613497 odd [(1, -0.85714286), (3, -0.84387755), (5, -0.44471054), (7, 0.05451108), (9, 0.13063212), (11, 0.13272101), (13, 0.13272937)]
k 3 min (Fraction(1368, 12005), (1, 4, 5)) 0.11395251978342358 fail 0
k 4 min (Fraction(1175, 14406), (1, 3, 4, 5)) 0.08156323753991393 fail 0
k 5 min (Fraction(124, 36015), (1, 2, 3, 4, 5)) 0.0034430098570040263 fail 0
k 6 min (Fraction(-20719, 144060), (1, 2, 3, 4, 5, 6)) -0.14382201860335972 fail 2437
five core 52281 min (Fraction(124, 36015), (1, 2, 3, 4, 5)) fail 0 seconds 3.2124998090000645
random min (Fraction(13471, 158466), (1, 6, 8, 21, 22))
[8, 9, 10, 11, 12, 13, 14] 3 -150641/360360 55 29920 71574
[8, 9, 10, 11, 12, 13, 14] 5 -2562272/15450435 330 179520 1082502
[8, 9, 10, 11, 12, 13, 14] 7 3241524599/42395993640 462 251328 3287127
first certified M 3287127 min speed 10092270649506773777532999519562022149512 safe exact Haar 473543496/4121832715
[1, 2, 3, 4, 5, 6] 3 -1849/2940 55 9020 14343
[1, 2, 3, 4, 5, 6] 5 -20719/144060 330 54120 376299
[1, 2, 3, 4, 5, 6] 7 6338461/49412580 462 75768 590663
first certified M 720720 min speed 101010382896138433663274916910202880000000 safe exact Haar 4478976/28824005
36 exact reduced lift checks
four-core universal floor 99/2401 0.04123281965847563
six small coprime pair checks
```
