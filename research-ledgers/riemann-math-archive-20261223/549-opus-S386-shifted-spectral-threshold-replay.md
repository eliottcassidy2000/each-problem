# Transfer 549 replays

Run Python 3 (a):
```python
from fractions import Fraction as F
from math import gcd
from random import Random
def measure(V,r):
 E=[]
 for v in V:
  for j in range(v+1):
   a=max(F(0),(j-r)/v);b=min(F(1),(j+r)/v)
   if a<b:E.append((a,b))
 last=F(0);m=F(0)
 for a,b in sorted(E):
  if a>last:m+=a-last
  last=max(last,b)
 return m+1-last
def peak(V):
 def f(p,q):return min(F(min(v*p%q,-v*p%q),q) for v in V)
 qset={a+b for a in V for b in V}
 return max((f(p,q),F(p,q)) for q in qset for p in range(q//2+1))
def marks(V,r):
 # all possible strict threshold equality points, then check actual nonblocking.
 E={F(j+s*r,v) for v in V for j in range(v+1) for s in [-1,1] if 0<=j+s*r<=v}
 return sorted(t for t in E if all(min(v*t%1,-v*t%1)>=r for v in V))
A=list(range(1,14));B=list(range(1,12))+[13,24];R=F(1,14)
for V in [A,B,[2*v for v in A],[2*v for v in B]]:
 H=max(V);Q=14*((2*H-2)//14)+1;e=F(1,14*Q)
 e0=F(1,28*H);m=measure(V,R-e0); M,t=peak(V);P=marks(V,R)
 assert M==R
 coeff=0; sl=[]
 for t in P:
  L=[];U=[]
  for v in V:
   s=v*t%1
   if s==R:L.append(v)
   elif s==1-R:U.append(v)
  assert L and U
  coeff+=F(1,max(L))+F(1,max(U));sl.append((str(t),max(L),max(U)))
 assert m==coeff*e0
 print('tight',V,'Q',Q,'count',len(P),'linear coefficient',coeff,'mu lower',m,'max slopes',sl)
# exact random finite check across arbitrary cardinalities, including large sets with M< R
rng=Random(549)
for i in range(200):
 H=rng.randrange(9,81);V=sorted(rng.sample(range(1,H+1),rng.randrange(2,min(H,22)+1)));H=max(V)
 Q=14*((2*H-2)//14)+1;e=F(1,14*Q)
 # r>=0; for H=2..7 Q=1, e=R, certificate trivial
 M,t=peak(V)
 assert (M>=R)==(measure(V,R-e)>0)
 # choose safe tiny e0, affine left and right
 e0=F(1,28*H);a,b,c=measure(V,R-e0),measure(V,R-e0/2),measure(V,R)
 assert a+c==2*b
 a,b=measure(V,R+e0),measure(V,R+e0/2)
 assert a+c==2*b
print('exact threshold and affine checks 600')

```

Output:
```text
tight [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13] Q 15 count 6 linear coefficient 23324/6435 mu lower 833/83655 max slopes [('1/14', 1, 13), ('3/14', 5, 9), ('5/14', 3, 11), ('9/14', 11, 3), ('11/14', 9, 5), ('13/14', 13, 1)]
tight [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 24] Q 43 count 6 linear coefficient 23324/6435 mu lower 833/154440 max slopes [('1/14', 1, 13), ('3/14', 5, 9), ('5/14', 3, 11), ('9/14', 11, 3), ('11/14', 9, 5), ('13/14', 13, 1)]
tight [2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26] Q 43 count 12 linear coefficient 23324/6435 mu lower 833/167310 max slopes [('1/28', 2, 26), ('3/28', 10, 18), ('5/28', 6, 22), ('9/28', 22, 6), ('11/28', 18, 10), ('13/28', 26, 2), ('15/28', 2, 26), ('17/28', 10, 18), ('19/28', 6, 22), ('23/28', 22, 6), ('25/28', 18, 10), ('27/28', 26, 2)]
tight [2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 26, 48] Q 85 count 12 linear coefficient 23324/6435 mu lower 833/308880 max slopes [('1/28', 2, 26), ('3/28', 10, 18), ('5/28', 6, 22), ('9/28', 22, 6), ('11/28', 18, 10), ('13/28', 26, 2), ('15/28', 2, 26), ('17/28', 10, 18), ('19/28', 6, 22), ('23/28', 22, 6), ('25/28', 18, 10), ('27/28', 26, 2)]
exact threshold and affine checks 600

```

Run Python 3 (deck):
```python
from fractions import Fraction as F
from itertools import combinations
A=list(range(1,14));B=list(range(1,12))+[13,24];C=sorted(set(A+B));R=F(1,14)
# r-crossings of endpoints (j±r)/v. Since r in [0,1/14], all candidates with denominator <=2max.
rungs=sorted({F(p,d) for d in range(1,2*max(C)+1) for p in range(d//14+1)}|{R},reverse=True)
def safe(V,r):
 ivs=[]
 for v in V:
  for j in range(v+1):
   a=max(F(0),(j-r)/v);b=min(F(1),(j+r)/v)
   if a<b:ivs.append((a,b))
 prev=F(0);out=[]
 for a,b in sorted(ivs):
  if a>prev:out.append((prev,a))
  prev=max(prev,b)
 if prev<1:out.append((prev,F(1)))
 return out
def mass(E):return sum(b-a for a,b in E)
splitset=None;splitmass=None
for U,L in zip(rungs,rungs[1:]):
 t=(U+L)/2;E=safe(A,t);G=safe(B,t)
 if E!=G and splitset is None:
  splitset=U;print('first set divergence below',U,'test',t,'counts',len(E),len(G),'difference mass',mass(E)-mass(G))
 if mass(E)!=mass(G) and splitmass is None:
  splitmass=U;print('first mass divergence below',U,'test',t,'counts',len(E),len(G),'difference mass',mass(E)-mass(G),'slope', (mass(E)-mass(G))/(U-t))
 if splitset is not None and splitmass is not None:break
# show new components vs common at first differing interval
U=splitset;L=rungs[rungs.index(U)+1];t=(U+L)/2
E=safe(A,t);G=safe(B,t)
print('first test A only',sorted(set(E)-set(G)));print('first test B only',sorted(set(G)-set(E)))
print('at split',U,'equal',safe(A,U)==safe(B,U))
def weakmarks(V,r):
 E={F(j+s*r,v) for v in V for j in range(v+1) for s in [-1,1] if 0<=j+s*r<=v}
 return {t for t in E if all(min(v*t%1,-v*t%1)>=r for v in V)}
def weak_contains(V,t,r): return all(min(v*t%1,-v*t%1)>=r for v in V)
for r in rungs:
 if r<splitset:break
 P,Q=weakmarks(A,r),weakmarks(B,r)
 aonly={p for p in P if not weak_contains(B,p,r)}
 bonly={p for p in Q if not weak_contains(A,p,r)}
 if r>splitset:assert not aonly and not bonly
 else:
  assert aonly==set() and bonly=={F(12,29),F(17,29)}
  print('weak extra marks at split',sorted(bonly))
assert splitset==splitmass==F(2,29)
for r in [F(2,29),F(175,2552),F(3,44)]:
 assert mass(safe(B,r))-mass(safe(A,r))==(2-29*r)/60
print('exact seam validated')

```

Output:
```text
first set divergence below 2/29 test 175/2552 counts 6 8 difference mass -1/5280
first mass divergence below 2/29 test 175/2552 counts 6 8 difference mass -1/5280 slope -29/60
first test A only []
first test B only [(Fraction(5279, 12760), Fraction(25345, 61248)), (Fraction(35903, 61248), Fraction(7481, 12760))]
at split 2/29 equal True
weak extra marks at split [Fraction(12, 29), Fraction(17, 29)]
exact seam validated

```

Run Python 3 (crt):
```python
from fractions import Fraction as F
from math import gcd,lcm
from random import Random
def units(q):return [i for i in range(q) if gcd(i,q)==1] # U1=[0]
def mask(q,v):return {p for p in units(q) if 14*min(v*p%q,-v*p%q)<q}
def profile(q,v,g):
 d=q//gcd(q,v);U=units(d);a=v//gcd(q,v)
 C={z:0 for z in units(g)}
 for r in U:
  if 14*min(a*r%d,-a*r%d)<d:C[r%g]+=1
 # d==1: one residue 0 actually blocked (0<1)
 return {z:F(c*len(C),len(U)) for z,c in C.items()}
def value(q,v,w):
 d=q//gcd(q,v);e=q//gcd(q,w);g=gcd(d,e)
 P,Q=profile(q,v,g),profile(q,w,g);U=units(q)
 p,q1=F(len(mask(q,v)),len(U)),F(len(mask(q,w)),len(U));J=F(len(mask(q,v)&mask(q,w)),len(U))
 assert J==sum(P[z]*Q[z] for z in P)/len(P)
 assert p==sum(P.values())/len(P) and q1==sum(Q.values())/len(Q)
 if g in (1,2,3,4,6):assert J==p*q1
 if g in (5,8,10,12):
  z=next(z for z in P if z not in (1,g-1))
  assert J-p*q1==(P[1]-P[z])*(Q[1]-Q[z])/4
 return g,p,q1,J
for w in [3,9]:print('mark reversal',60,4,w,value(60,4,w))
assert value(60,4,3)==(5,F(1,4),F(1,4),F(1,8))
assert value(60,4,9)==(5,F(1,4),F(1,4),F(0))
rng=Random(549);counts={}
for _ in range(5000):
 d=rng.randint(1,50);e=rng.randint(1,50);q=lcm(d,e)
 v=q//d*rng.choice(units(d));w=q//e*rng.choice(units(e))
 # v=0 when d=1, gcd works and a=0.
 g,*_=value(q,v,w);counts[g]=counts.get(g,0)+1
print('CRT checks 5000; singleton and two orbit counts',sum(counts.get(g,0) for g in (1,2,3,4,6)),sum(counts.get(g,0) for g in (5,8,10,12)))

```

Output:
```text
mark reversal 60 4 3 (5, Fraction(1, 4), Fraction(1, 4), Fraction(1, 8))
mark reversal 60 4 9 (5, Fraction(1, 4), Fraction(1, 4), Fraction(0, 1))
CRT checks 5000; singleton and two orbit counts 4454 244

```

Pair-slot H110 (source Transfer 548):
```text
H 110 points 7363 unique 4714 minimal 1804 sizes 8:2,9:4,10:2,11:3,12:39,13:100,14:575,15:887,16:142,17:19,18:17,19:9,21:5,
H 110 nodes 59132493 dead 0 packdead 14498555 shrink 4611 slotprune 35606146 slotreduce 174895086 pairprune 605748 pairreduce 1048709 wildcard 0 hits 12
1,2,3,4,5,6,7,8,9,10,11,12,13, gcd=1
1,2,3,4,5,6,7,8,9,10,11,13,24, gcd=1
2,4,6,8,10,12,14,16,18,20,22,24,26, gcd=2
2,4,6,8,10,12,14,16,18,20,22,26,48, gcd=2
3,6,9,12,15,18,21,24,27,30,33,36,39, gcd=3
3,6,9,12,15,18,21,24,27,30,33,39,72, gcd=3
4,8,12,16,20,24,28,32,36,40,44,48,52, gcd=4
4,8,12,16,20,24,28,32,36,40,44,52,96, gcd=4
5,10,15,20,25,30,35,40,45,50,55,60,65, gcd=5
6,12,18,24,30,36,42,48,54,60,66,72,78, gcd=6
7,14,21,28,35,42,49,56,63,70,77,84,91, gcd=7
8,16,24,32,40,48,56,64,72,80,88,96,104, gcd=8

```
