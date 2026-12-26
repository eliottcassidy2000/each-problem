# Exact replay
Save each block under its shown filename and run in one directory. search.py, core_search.py, perturb2.py are independent finite searches; local.py optionally follows perturb2.py (redirect its output to perturb2.out).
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
## fold.py
```python
from base import *
from math import gcd
def jumps(V,q=7):
 E=defaultdict(int)
 for v in V:
  for j in range(v):
   E[F(2*q*j-1,2*q*v)%1]+=1
   E[F(2*q*j+1,2*q*v)%1]-=1
 c=len(V);G=[]
 for e,s in sorted(E.items()):
  if s:
   G.append((e,c,c+s));c+=s
 assert c==len(V)
 return G
def b2(x):
 x%=1;return x*x-x+F(1,6)
def fold(V,W,a,b,q=7):
 d=gcd(a,b);a//=d;b//=d
 H=convolve(hist(V,q),hist(W,q))
 for e,c,d in jumps(V,q):
  for f,k,l in jumps(W,q):
   delta=b2(b*e-a*f)/(2*a*b)
   H[d+l]+=delta;H[d+k]-=delta;H[c+l]-=delta;H[c+k]+=delta
 return H
def minor(H,R):
 from math import prod
 return sum(h*prod(F(r-c,r) for r in R) for c,h in enumerate(H))
A=[1,2,3,4,5,7,8,9,11,12,13,20];H=fold(A,[1],2,11);true=hist([2*a for a in A]+[11]);assert H==true
P=(1,2,3,6,7,11,12)
base=convolve(hist(A),binom(1));print('hard board B7 polynomial',minor(H,P),'independent product',minor(base,P),'fold correction',minor(H,P)-minor(base,P))
# same periodic endpoint rows along denominator progression for second scale
D=lcm(*[14*v for v in A])
# all B congruent 11 mod D; gcd with2=1
B0=11
gap=minor(H,P)-minor(base,P)
threshold=int(abs(gap)*B0/minor(base,P))+1
print('B7 root floor along B congruent11 mod',D, 'positive when B>=',threshold)
assert minor(base,P)>0
for b in [11,13,15,17,19,21,23,25,27,29,31]:
 G=fold(A,[1],2,b);assert G==hist([2*a for a in A]+[b]);print('odd b',b,'P7',minor(G,P))
R=Random(530)
checks=0
for i in range(90):
 q=R.randrange(2,8);V=R.sample(range(1,10),R.randrange(1,4));W=R.sample(range(1,10),R.randrange(1,4));a,b=R.randrange(1,10),R.randrange(1,10)
 assert fold(V,W,a,b,q)==hist([a*v for v in V]+[b*w for w in W],q)
 checks+=1
print('exact folded histograms',checks)
```
## all_b.py
```python
from base import *
from math import prod
from itertools import combinations
def bank(k):
 out=[]
 for Z in combinations(range(1,14),k):
  P=[prod(r-c for r in Z) for c in range(14)]
  if max(P[1:])<=0:out.append((P,Z,prod(Z)))
 return out
B7=bank(7);B8=bank(8);B9=bank(9)
A=[1,2,3,4,5,7,8,9,11,12,13,20];D=lcm(*A)*14
base=convolve(hist(A),binom(1));E=defaultdict(int)
for a in A:
 for j in range(a):
  E[(14*j-1)*(D//(14*a))%D]+=1;E[(14*j+1)*(D//(14*a))%D]-=1
c=len(A);events=[]
for e,s in sorted(E.items()):
 if s:events.append((e,c,c+s));c+=s
assert c==len(A)
P=(1,2,3,6,7,11,12);w=[prod(F(r-c,r) for r in P) for c in range(14)]
T=sum(abs(w[d+1]-w[d]-w[c+1]+w[c]) for e,c,d in events)
margin=sum(h*x for h,x in zip(base,w));assert T==F(760,33) and margin==F(2129,8964648)
cutoff=int(T/(16*margin))+1;assert cutoff==6061
P0=[prod(r-c for r in P) for c in range(14)]
def val(H,P):return sum(x*y for x,y in zip(H,P))
def physical(b):
 den=24*b*D*D
 out=[int(h*den) for h in base];assert all(F(v,den)==h for v,h in zip(out,base))
 for e,c,d in events:
  # spectator goes out at +1/14 and enters at -1/14
  x=(b*e-2*(D-D//14))%D;y=(b*e-2*(D//14))%D
  z=6*(x*x-x*D-y*y+y*D)
  out[d+1]+=z;out[d]-=z;out[c+1]-=z;out[c]+=z
 assert sum(out)==den and min(out)>=0
 return out,den
fails=[];maxdeg=0
for b in range(1,cutoff,2):
 H,den=physical(b)
 if b<100:assert [F(x,den) for x in H]==hist([2*a for a in A]+[b])
 if val(H,P0)>0 or any(val(H,P)>0 for P,Z,d in B7):continue
 degree=8 if any(val(H,P)>0 for P,Z,d in B8) else 9 if any(val(H,P)>0 for P,Z,d in B9) else 10
 maxdeg=max(maxdeg,degree);fails.append((b,degree))
print('same core all odd b needing >7:',fails)
print('total',len(fails),'max b',max(b for b,d in fails),'max degree',maxdeg,'cutoff',cutoff)
```
## cert.py
```python
from base import *
from math import prod
from itertools import combinations
def best(H,k):
 return max((sum(h*prod(F(r-c,r) for r in R) for c,h in enumerate(H)),R) for R in combinations(range(1,14),k) if all(prod(r-c for r in R)<=0 for c in range(1,14)))
def weights(H,S):return [sum(h*prod(F(c-j,r-j) for j in S if j!=r) for c,h in enumerate(H)) for r in S]
def cert(V,k):
 H=hist(V);print('V',V,'safe',H[0],'blockers',blockers(V),'gcd',gcd(*V))
 S=best(H,k-1);T=best(H,k)
 print('best prev',S,'best now',T)
 w=weights(H,(0,)+S[1]);assert w[0]<=0 and min(w[1:])>=0
 l=H[0]/(H[0]-w[0]);dic=dict(zip((0,)+S[1],w));G=[(1-l)*h+l*dic.get(c,0) for c,h in enumerate(H)]
 assert G[0]==0 and min(G)>=0 and sum(G)==1
 for j in range(k):assert sum(h*comb(c,j) for c,h in enumerate(H))==sum(h*comb(c,j) for c,h in enumerate(G))
 W=weights(H,(0,)+T[1]);assert min(W)>=0
 for j in range(k+1):assert sum(h*comb(c,j) for c,h in enumerate(H))==sum(h*comb(c,j) for c,h in zip((0,)+T[1],W))
 print('signed',w,'mixture',l,'fake',G,'optimal primal',W,flush=True)
cert([2,4,6,8,10,11,14,16,18,22,24,26,40],8)
cert([1,2,3,4,5,6,7,8,9,11,12,13,20],9)
```
## search.py
```python
from base import *
from itertools import combinations
from math import prod
def bank(k):
 B=[]
 for Z in combinations(range(1,14),k):
  P=[prod(r-c for r in Z) for c in range(14)]
  if max(P[1:])<=0:B.append((P,Z,prod(Z)))
 return B
def best(H,K):
 return max((sum(h*x for h,x in zip(H,P))/D,Z) for P,Z,D in K)
B7=bank(7);B8=bank(8);B9=bank(9);B10=bank(10);B11=bank(11);B12=bank(12);B13=bank(13)
for i in range(1,15):
 V=[j for j in range(1,15) if j!=i];H=hist(V);print(V,i,'safe',H[0],'B7 optimum',best(H,B7),'blockers',blockers(V),flush=True)
# small height bank, classify first positive adaptive degree if no degree7 works
n=0;out=[]
# integer histogram numerator for speed
def raw(V):
 L=lcm(*V)*14;E=defaultdict(int)
 for v in V:
  z=L//(14*v)
  for j in range(v):
   E[(14*j-1)*z%L]+=1;E[(14*j+1)*z%L]-=1
 C=len(V);last=0;H=[0]*(len(V)+1)
 for a in sorted(E):
  H[C]+=a-last;C+=E[a];last=a
 H[C]+=L-last
 return H,L
# choose a small set of common favorable degree7 duals first
Z0=(1,2,3,6,7,12,13);P0=[prod(r-c for r in Z0) for c in range(14)]
K=[B8,B9,B10,B11,B12,B13]
for V in combinations(range(1,21),13):
 if gcd(*V)!=1:continue
 H,L=raw(V)
 if not H[0]:continue
 n+=1
 if sum(x*y for x,y in zip(P0,H))>0:continue
 if any(sum(x*y for x,y in zip(P,H))>0 for P,Z,D in B7):continue
 first=next(j+8 for j,C in enumerate(K) if any(sum(x*y for x,y in zip(P,H))>0 for P,Z,D in C))
 out.append((V,first,blockers(V),F(H[0],L)))
 print('hard',out[-1],flush=True)
print('count',n,'hard',len(out),'max degree',max((i[1] for i in out),default=0),flush=True)
```
## core_search.py
```python
from base import *
from math import prod
from itertools import combinations
def bank(k):
 B=[]
 for Z in combinations(range(1,14),k):
  P=[prod(r-c for r in Z) for c in range(14)]
  if max(P[1:])<=0:B.append((P,Z,prod(Z)))
 return B
B7=bank(7);B8=bank(8);B9=bank(9);Z0=(1,2,3,6,7,12,13);P0=[prod(r-c for r in Z0) for c in range(14)]
def raw(V):
 L=lcm(*V)*14;E=defaultdict(int)
 for v in V:
  z=L//(14*v)
  for j in range(v):
   E[(14*j-1)*z%L]+=1;E[(14*j+1)*z%L]-=1
 C=len(V);last=0;H=[0]*(len(V)+1)
 for a in sorted(E):
  H[C]+=a-last;C+=E[a];last=a
 H[C]+=L-last
 return H,L
def val(H,P):return sum(x*y for x,y in zip(H,P))
n=0;minbest=None;hard=[]
for A in combinations(range(1,22),12):
 if gcd(*A)>1:continue
 H,L=raw(A);G=[(6*(H[i] if i<13 else 0)+(H[i-1] if i>0 else 0)) for i in range(14)]
 n+=1
 if val(G,P0)>0:continue
 b,Z=max((F(val(G,P),D*7*L),Z) for P,Z,D in B7)
 if minbest is None or b<minbest[0]:minbest=(b,A,Z)
 if b<=0:
  degree=8 if any(val(G,P)>0 for P,Z,D in B8) else 9 if any(val(G,P)>0 for P,Z,D in B9) else 10
  hard.append((A,degree,b,F(G[0],7*L)));print('HARD',hard[-1],flush=True)
print('cores',n,'hard',len(hard),'min',minbest,flush=True)
```
## perturb2.py
```python
from base import *
from math import prod
from itertools import combinations
def bank(k):
 B=[]
 for Z in combinations(range(1,14),k):
  P=[prod(r-c for r in Z) for c in range(14)]
  if max(P[1:])<=0:B.append((P,Z,prod(Z)))
 return B
B7=bank(7);B8=bank(8);B9=bank(9);B10=bank(10);B11=bank(11);B12=bank(12);B13=bank(13)
def raw(V):
 L=lcm(*V)*14;E=defaultdict(int)
 for v in V:
  z=L//(14*v)
  for j in range(v):
   E[(14*j-1)*z%L]+=1;E[(14*j+1)*z%L]-=1
 C=len(V);last=0;H=[0]*(len(V)+1)
 for a in sorted(E):
  H[C]+=a-last;C+=E[a];last=a
 H[C]+=L-last
 return H,L
def val(H,P):return sum(x*y for x,y in zip(H,P))
P0=[prod(r-c for r in (1,2,3,6,7,12,13)) for c in range(14)]
seeds=[tuple([i for i in range(1,14) if i!=10]+[20]),(1,2,3,4,5,7,8,9,10,11,12,13,17),(1,2,3,4,5,7,8,9,11,12,13,17,20),(1,2,3,4,5,7,8,9,11,12,13,19,20),tuple(range(1,14))]
out=set();n=0;worst={}
for A in seeds:
 for d in range(2,21):
  V=[d*a for a in A]
  for i in range(13):
   for delta in range(-2*d,2*d+1):
    W=V.copy();W[i]+=delta
    if min(W)<1 or len(set(W))!=13 or gcd(*W)!=1 or not blockers(W):continue
    H,L=raw(W);n+=1
    if not H[0] or val(H,P0)>0 or any(val(H,P)>0 for P,Z,D in B7):continue
    k=next(k for k,B in enumerate([B8,B9,B10,B11,B12,B13],8) if any(val(H,P)>0 for P,Z,D in B))
    W=tuple(sorted(W))
    if W in out:continue
    out.add(W);print('hard',k,W,F(H[0],L),'comparable',max(W)<13*min(W),flush=True)
    if k not in worst:worst[k]=W
print('count',n,'hard',len(out),'witness',worst)
```
## local.py
```python
from base import *
from math import prod
from itertools import combinations
def bank(k):
 B=[]
 for Z in combinations(range(1,14),k):
  P=[prod(r-c for r in Z) for c in range(14)]
  if max(P[1:])<=0:B.append((P,Z,prod(Z)))
 return B
B8=bank(8);B9=bank(9);P0=[prod(r-c for r in (1,2,3,6,7,11,12,13)) for c in range(14)]
def raw(V):
 L=lcm(*V)*14;E=defaultdict(int)
 for v in V:
  z=L//(14*v)
  for j in range(v):
   E[(14*j-1)*z%L]+=1;E[(14*j+1)*z%L]-=1
 C=len(V);last=0;H=[0]*(len(V)+1)
 for a in sorted(E):
  H[C]+=a-last;C+=E[a];last=a
 H[C]+=L-last
 return H,L
def val(H,P):return sum(x*y for x,y in zip(H,P))
from ast import literal_eval
seeds=[]
for line in open('perturb2.out'):
 if line.startswith('hard'):
  p=line.index('(');q=line.index(')');seeds.append(literal_eval(line[p:q+1]))
seen=set();count=0;best=(F(1),None)
for V in seeds:
 for i in range(13):
  for delta in range(-6,7):
   W=list(V);W[i]+=delta;W=tuple(sorted(W))
   if min(W)<1 or len(set(W))!=13 or gcd(*W)!=1 or not blockers(W) or W in seen:continue
   seen.add(W);count+=1
   H,L=raw(W)
   if H[0]==0 or val(H,P0)>0:continue
   x,Z=max((F(val(H,P),D*L),Z) for P,Z,D in B8)
   if x<best[0]:best=(x,W);print('min degree8',best,'safe',F(H[0],L),flush=True)
   if x<=0:
    print('HARD9',W,x,Z,'B9',max((F(val(H,P),D*L),Z) for P,Z,D in B9),flush=True);quit()
print('checked',count,'best',best)
```
## Main output
```text
hard board B7 polynomial -105373/11099088 independent product 2129/8964648 fold correction -2268187/233080848
B7 root floor along B congruent11 mod 5045040 positive when B>= 451
odd b 11 P7 -105373/11099088
odd b 13 P7 -93421/11099088
odd b 15 P7 -27437/3699696
odd b 17 P7 -1159321/117927810
odd b 19 P7 -2534057/316324008
odd b 21 P7 -59569/8324316
odd b 23 P7 -3454753/382918536
odd b 25 P7 -3246203/416215800
odd b 27 P7 -671261/83243160
odd b 29 P7 -4591255/482810328
odd b 31 P7 -681337/83243160
exact folded histograms 90
same core all odd b needing >7: [(5, 8), (11, 8), (17, 8), (29, 8), (35, 8), (41, 8), (45, 8), (47, 8), (51, 8), (57, 8), (63, 8), (69, 8), (75, 8), (81, 8), (87, 8), (91, 8), (93, 8), (97, 8), (103, 8), (109, 8), (113, 8), (115, 8), (119, 8), (121, 8), (125, 8), (127, 8), (131, 8), (133, 8), (137, 8), (143, 8), (145, 8), (149, 8), (155, 8), (213, 8), (263, 8), (269, 8), (275, 8), (277, 8), (281, 8), (287, 8), (293, 8), (295, 8), (299, 8), (301, 8), (305, 8), (307, 8), (311, 8), (313, 8), (317, 8), (319, 8), (321, 8), (323, 8), (325, 8), (327, 8), (331, 8), (337, 8), (339, 8), (341, 8), (343, 8), (345, 8), (349, 8), (351, 8), (355, 8), (357, 8), (361, 8), (363, 8), (369, 8), (375, 8), (381, 8), (387, 8), (393, 8), (395, 8), (399, 8), (401, 8), (405, 8), (407, 8), (419, 8), (425, 8), (439, 8), (449, 8), (463, 8), (469, 8), (537, 8), (561, 8), (567, 8), (571, 8), (577, 8), (583, 8), (589, 8), (591, 8), (595, 8), (601, 8), (605, 8), (607, 8), (611, 8), (613, 8), (617, 8), (619, 8), (623, 8), (625, 8), (629, 8), (631, 8), (635, 8), (641, 8), (645, 8), (651, 8), (655, 8), (665, 8), (669, 8), (675, 8), (699, 8), (851, 8), (861, 8), (871, 8), (879, 8), (881, 8), (885, 8), (891, 8), (895, 8), (897, 8), (903, 8), (909, 8), (915, 8), (919, 8), (921, 8), (925, 8), (935, 8), (949, 8), (953, 8), (955, 8), (959, 8), (965, 8), (983, 8), (1121, 8), (1135, 8), (1141, 8), (1145, 8), (1147, 8), (1151, 8), (1159, 8), (1161, 8), (1165, 8), (1171, 8), (1179, 8), (1185, 8), (1209, 8), (1215, 8), (1233, 8), (1239, 8), (1435, 8), (1439, 8), (1441, 8), (1719, 8), (1725, 8), (1731, 8), (1743, 8), (2571, 8)]
total 157 max b 2571 max degree 8 cutoff 6061
V [2, 4, 6, 8, 10, 11, 14, 16, 18, 22, 24, 26, 40] safe 5443/840840 blockers True gcd 1
best prev (Fraction(-15635, 52468416), (1, 2, 3, 7, 8, 12, 13)) best now (Fraction(3086287, 721440720), (1, 2, 3, 6, 7, 11, 12, 13))
signed [Fraction(-15635, 52468416), Fraction(9575, 17424), Fraction(103823947, 462462000), Fraction(8272307, 42042000), Fraction(142187, 9009000), Fraction(132493, 56056000), Fraction(24155347, 2774772000), Fraction(189759, 71571500)] mixture 1698216/1776391 fake [Fraction(0, 1), Fraction(10799864625425, 19716320031408), Fraction(31294582694967, 136918889107000), Fraction(43141753198561, 224049091266000), Fraction(734845, 547128428), Fraction(2110725, 3829898996), Fraction(390875, 2188513712), Fraction(16359891286, 1077159092625), Fraction(4532165769, 1914949498000), Fraction(78175, 895301064), Fraction(78175, 1778167391), Fraction(15635, 149216844), Fraction(1758868867123, 205378333660500), Fraction(52651427251, 19559841301000)] optimal primal [Fraction(3086287, 721440720), Fraction(66172283, 126126000), Fraction(21116827, 77077000), Fraction(22829, 143325), Fraction(1001053, 42042000), Fraction(371, 1287000), Fraction(458203, 66066000), Fraction(15203, 5733000), Fraction(827961, 200400200)]
V [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 20] safe 1/980 blockers False gcd 1
best prev (Fraction(-2777, 1524600), (1, 2, 3, 5, 6, 11, 12, 13)) best now (Fraction(10753, 28108080), (1, 2, 3, 5, 6, 8, 9, 12, 13))
signed [Fraction(-2777, 1524600), Fraction(3356709, 5929000), Fraction(26057261, 104053950), Fraction(10228397, 75675600), Fraction(9913, 1940400), Fraction(73589, 2425500), Fraction(3818719, 594594000), Fraction(163771, 416215800), Fraction(55669, 7114800)] mixture 10890/30329 fake [Fraction(0, 1), Fraction(2713600663, 4904199300), Fraction(845052389, 2942519580), Fraction(243504907, 2942519580), Fraction(119411, 3639480), Fraction(108901, 13718040), Fraction(7869919, 445836300), Fraction(2777, 1698424), Fraction(2777, 2183688), Fraction(5554, 3002571), Fraction(2777, 4003428), Fraction(368513, 127381800), Fraction(58102, 22291815), Fraction(33781, 4572680)] optimal primal [Fraction(10753, 28108080), Fraction(13606091, 24664640), Fraction(3985571, 13873860), Fraction(164663, 1719900), Fraction(290351, 6726720), Fraction(146, 45045), Fraction(43, 514800), Fraction(421961, 60540480), Fraction(37243, 8324316), Fraction(33809311, 4809604800)]
count 77519 hard 4 max degree 9
cores 293930 hard 0 min (Fraction(2129, 8964648), (1, 2, 3, 4, 5, 7, 8, 9, 11, 12, 13, 20), (1, 2, 3, 6, 7, 11, 12))
count 10161 hard 66 witness {8: (2, 4, 6, 8, 10, 11, 14, 16, 18, 22, 24, 26, 40)}
checked 6300 best (Fraction(1, 1), None)
```
