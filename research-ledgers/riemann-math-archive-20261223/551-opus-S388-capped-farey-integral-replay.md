# Transfer 551 replays

Python valid:
```python
from fractions import Fraction as F
from itertools import combinations
def data(V):
 Z=sorted({F(k,v) for v in V for k in range(v+1)})
 I=F(0);M=F(0);lower=F(0);rows=[]
 for a,b in zip(Z,Z[1:]):
  t0=(a+b)/2;k={v:(v*t0).__floor__() for v in V}
  # exact envelope of rising + falling lines; breakpoints same sign too
  E={a,b}
  for u in V:
   for v in V:
    if u==v:continue
    for t in [F(k[u]-k[v],u-v),F(k[u]+k[v]+1,u+v)]:
     if a<t<b:E.add(t)
  for v in V:
   t=F(2*k[v]+1,2*v)
   if a<t<b:E.add(t)
  P=sorted(E)
  def g(t):return min(min(v*t%1,-v*t%1) for v in V)
  ys=[g(t) for t in P]
  h=max(ys);mass=sum((P[i+1]-P[i])*(ys[i]+ys[i+1])/2 for i in range(len(P)-1))
  M=max(M,h);I+=mass;lower+=(b-a)*h/2
  A=min(v for v in V if (v*a).denominator==1);B=min(v for v in V if (v*b).denominator==1)
  upper=h*(b-a)-h*h/2*(F(1,A)+F(1,B))
  assert (b-a)*h/2<=mass<=upper
  rows.append((a,b,h,mass,A,B,upper))
 return M,I,lower,rows
from random import Random
R=F(1,14)
def upperthreshold(rows,r):
 out=F(0)
 for a,b,h,m,A,B,U in rows:
  c=F(1,A)+F(1,B);L=b-a
  h0=min(r,L/c);out+=h0*L-h0*h0*c/2
 return out
for V in [[1,2],[1,2,3],[2,3,5], list(range(1,14)),list(range(1,12))+[13,24]]:
 M,I,lo,rs=data(V);U=upperthreshold(rs,R)
 print('family',V,'M,I,lower',M,I,lo,'ratio',float(I/M),'threshold U',U,float(U))
 for a,b,h,m,A,B,U in rs:
  if m>(b-a)*h/2:
   print('non-tent cell',a,b,h,m,'tent area',(b-a)*h/2,'upper',U);break
rng=Random(388);old=new=0
for _ in range(12):
 V=sorted(rng.sample(range(1,40),13));M,I,lo,rs=data(V);U=upperthreshold(rs,R)
 old+=I>=R/2;new+=I>U
 print('random',V,'M',M,'I',float(I),'U',float(U),'old',I>=R/2,'new',I>U)
 assert I<=U or M>R
print('criteria counts',old,new)

```

Output:
```text
family [1, 2] M,I,lower 1/3 1/6 1/6 ratio 0.5 threshold U 25/392 0.06377551020408163
family [1, 2, 3] M,I,lower 1/4 7/60 7/60 ratio 0.4666666666666667 threshold U 71/1176 0.06037414965986394
family [2, 3, 5] M,I,lower 2/7 19/168 19/168 ratio 0.3958333333333333 threshold U 173/2940 0.058843537414965986
family [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13] M,I,lower 1/14 62836087/2059318800 62836087/2059318800 ratio 0.4271826285468768 threshold U 62836087/2059318800 0.030513044896205484
family [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 24] M,I,lower 1/14 2086918199459/68499121244400 1996414565909/68499121244400 ratio 0.42652889937350197 threshold U 7497117061369/239746924355400 0.03127096241808425
non-tent cell 1/24 1/13 1/14 185/100464 tent area 11/8736 upper 271/122304
random [6, 7, 8, 12, 13, 14, 16, 23, 24, 25, 29, 36, 39] M 7/41 I 0.03843927937241751 U 0.034436900059703714 old True new True
random [5, 6, 9, 10, 11, 12, 13, 19, 20, 25, 27, 33, 39] M 1/5 I 0.03934869017383441 U 0.03381400543550329 old True new True
random [1, 2, 4, 5, 8, 9, 12, 16, 17, 22, 25, 27, 38] M 2/13 I 0.036142286838581644 U 0.034093385973259595 old True new True
random [1, 2, 4, 7, 10, 14, 18, 19, 24, 25, 30, 31, 35] M 2/11 I 0.03762286865319962 U 0.033690064203058576 old True new True
random [5, 7, 13, 14, 17, 19, 20, 22, 23, 26, 30, 31, 34] M 5/28 I 0.03612756057313979 U 0.03192965107797673 old True new True
random [1, 2, 6, 7, 14, 16, 22, 25, 27, 29, 30, 32, 35] M 2/9 I 0.03591703228105726 U 0.03267604435333687 old True new True
random [3, 5, 7, 8, 9, 10, 19, 23, 28, 32, 35, 36, 37] M 2/13 I 0.03311467999628133 U 0.03208781936459246 old False new True
random [3, 7, 11, 14, 18, 19, 21, 22, 23, 26, 29, 34, 35] M 1/4 I 0.035821957911126044 U 0.03116579122201088 old True new True
random [1, 6, 9, 13, 14, 15, 16, 17, 21, 24, 26, 31, 35] M 4/29 I 0.03288071102654461 U 0.03138703626197672 old False new True
random [6, 9, 12, 15, 16, 18, 20, 25, 26, 29, 35, 37, 39] M 2/11 I 0.03720060254729545 U 0.03356606317865365 old True new True
random [2, 4, 6, 8, 10, 12, 19, 21, 25, 30, 31, 34, 37] M 1/7 I 0.03591757799437084 U 0.033009458871017146 old True new True
random [4, 5, 7, 17, 18, 23, 26, 27, 32, 34, 36, 37, 38] M 1/5 I 0.034785188902249575 U 0.03130704798459325 old False new True
criteria counts 9 12

```

Python local:
```python
from fractions import Fraction as F
from itertools import combinations
def data(V):
 Z=sorted({F(k,v) for v in V for k in range(v+1)})
 I=F(0);M=F(0);lower=F(0);rows=[]
 for a,b in zip(Z,Z[1:]):
  t0=(a+b)/2;k={v:(v*t0).__floor__() for v in V}
  # exact envelope of rising + falling lines; breakpoints same sign too
  E={a,b}
  for u in V:
   for v in V:
    if u==v:continue
    for t in [F(k[u]-k[v],u-v),F(k[u]+k[v]+1,u+v)]:
     if a<t<b:E.add(t)
  for v in V:
   t=F(2*k[v]+1,2*v)
   if a<t<b:E.add(t)
  P=sorted(E)
  def g(t):return min(min(v*t%1,-v*t%1) for v in V)
  ys=[g(t) for t in P]
  h=max(ys);mass=sum((P[i+1]-P[i])*(ys[i]+ys[i+1])/2 for i in range(len(P)-1))
  M=max(M,h);I+=mass;lower+=(b-a)*h/2
  A=min(v for v in V if (v*a).denominator==1);B=min(v for v in V if (v*b).denominator==1)
  upper=h*(b-a)-h*h/2*(F(1,A)+F(1,B))
  assert (b-a)*h/2<=mass<=upper
  rows.append((a,b,h,mass,A,B,upper))
 return M,I,lower,rows
for H in range(2,12):
 flag=False
 for n in range(2,H+1):
  for V in combinations(range(1,H+1),n):
   if V[-1]!=H:continue
   M,I,lo,rs=data(V)
   for a,b,h,m,A,B,U in rs:
    if m>(b-a)*h/2:
     print('first local',V,a,b,h,m,'tent',(b-a)*h/2,'ratio',m/((b-a)*h/2));flag=True;break
   if flag:break
  if flag:break
 if flag:break

```

Output:
```text
first local (1, 4) 1/4 1/2 2/5 7/120 tent 1/20 ratio 7/6

```

Python farey:
```python
from fractions import Fraction as F
from math import gcd,log,pi
def farey_sum(n):
 return sum(F(1,2*a*b*(a+b)) for a in range(1,n+1) for b in range(max(1,n-a+1),n+1) if gcd(a,b)==1)
for n in [1,2,3,4,6,13,20,50,100]:
 I=farey_sum(n)
 print('Farey',n,'I',str(I) if n<=20 else float(I),'scaled',float((n+1)*I))
print('limit',6*log(2)/pi**2)

```

Output:
```text
Farey 1 I 1/4 scaled 0.5
Farey 2 I 1/6 scaled 0.5
Farey 3 I 7/60 scaled 0.4666666666666667
Farey 4 I 2/21 scaled 0.47619047619047616
Farey 6 I 53/792 scaled 0.4684343434343434
Farey 13 I 62836087/2059318800 scaled 0.4271826285468768
Farey 20 I 576997238399/28120691879280 scaled 0.4308906074713991
Farey 50 I 0.008349086542930335 scaled 0.425803413689447
Farey 100 I 0.004211103282910666 scaled 0.4253214315739773
limit 0.42138295663609726

```

Python digits:
```python
from math import gcd,ceil
from fractions import Fraction as F
from random import Random
def bad(v,u,q):return 14*min(v*u%q,-v*u%q)<q
def stage(p,Q,E,speeds,u0):
 q=p**E*Q;assert gcd(p,Q)==1 and gcd(u0,Q)==1
 groups={i:[] for i in range(E+1)}
 for v in speeds:
  d=q//gcd(q,v);e=0
  while d%p==0:d//=p;e+=1
  groups[e].append(v)
 assert all(not bad(v,u0,q) for v in groups[0])
 u=u0;mod=Q;digits=[]
 for e in range(1,E+1):
  G=groups[e];assert len(G)<=6
  opts=[u+j*mod for j in range(p) if gcd(u+j*mod,p)==1 and all(not bad(v,u+j*mod,q) for v in G)]
  assert len(opts)>=p-(e==1)-len(G)*ceil(F(p,7))>0
  digits.append(len(opts));u=opts[0];mod*=p
 assert gcd(u,q)==1 and all(not bad(v,u,q) for v in speeds)
 return digits
rng=Random(551);checks=0
for _ in range(1000):
 p=rng.choice([53,59,61,67]);Q=rng.randrange(1,20);E=rng.randrange(1,5)
 q=p**E*Q;u0=next(x for x in range(1,Q+1) if gcd(x,Q)==1)
 spe=[]
 for e in range(1,E+1):
  for j in range(rng.randrange(7)):
   a=rng.randrange(1,p)
   v=p**(E-e)*a
   if v not in spe:spe.append(v)
 ds=stage(p,Q,E,spe,u0);checks+=len(ds)
print('constructive stages',checks)
p=59;q=p*p;V=[(1-p*c)%q for c in range(0,55,9)]
assert len(V)==7 and all(gcd(v,q)==1 for v in V)
assert all(any(bad(v,1+p*j,q) for v in V) for j in range(p))
print('seven mask sharp fiber',q,V,'all',p,'lifts covered')

```

Output:
```text
constructive stages 2502
seven mask sharp fiber 3481 [1, 2951, 2420, 1889, 1358, 827, 296] all 59 lifts covered

```

Python cap:
```python
from fractions import Fraction as F
from itertools import combinations
R=F(1,14)
def localcap(V,C,a,b):
 A=min(v for v in V if (v*a).denominator==1);B=min(v for v in V if (v*b).denominator==1)
 lines=[(A,-A*a),(-B,B*b),(0,R)]
 t=(a+b)/2
 for v in C:
  k=(v*t).__floor__();lines.extend([(v,-F(k)),(-v,F(k+1))])
 E={a,b}
 for (s,c),(s1,c1) in combinations(lines,2):
  if s!=s1:
   t=(c1-c)/(s-s1)
   if a<t<b:E.add(t)
 E=sorted(E);y=[min(s*t+c for s,c in lines) for t in E]
 return sum((E[i+1]-E[i])*(y[i]+y[i+1])/2 for i in range(len(E)-1)),max(y)
for V in [list(range(1,14)),list(range(1,12))+[13,24]]:
 Z=sorted({F(k,v) for v in V for k in range(v+1)})
 target=sum(localcap(V,V,a,b)[0] for a,b in zip(Z,Z[1:]))
 for j in range(0,len(V)+1):
  U=sum(localcap(V,V[:j],a,b)[0] for a,b in zip(Z,Z[1:]))
  print('Vmax',V[-1],'core prefix',j,'U-I',U-target)
  if U==target:
   assert max(localcap(V,V[:j],a,b)[1] for a,b in zip(Z,Z[1:]))==R
   print('equality certificate',V[:j]);break
V=list(range(1,12))+[13,24]
Z=sorted({F(k,v) for v in V for k in range(v+1)})
target=sum(localcap(V,V,a,b)[0] for a,b in zip(Z,Z[1:]))
for k in range(3):
 hits=[]
 for C in combinations(V,k):
  if sum(localcap(V,C,a,b)[0] for a,b in zip(Z,Z[1:]))==target:hits.append(C)
 print('B auxiliary size',k,'hits',hits)
 if hits:break

```

Output:
```text
Vmax 13 core prefix 0 U-I 0
equality certificate []
Vmax 24 core prefix 0 U-I 827/1027824
Vmax 24 core prefix 1 U-I 5/89376
Vmax 24 core prefix 2 U-I 5/89376
Vmax 24 core prefix 3 U-I 5/89376
Vmax 24 core prefix 4 U-I 5/89376
Vmax 24 core prefix 5 U-I 0
equality certificate [1, 2, 3, 4, 5]
B auxiliary size 0 hits []
B auxiliary size 1 hits []
B auxiliary size 2 hits [(1, 5)]

```

For the small global-inequality census, run:
```python
from fractions import Fraction as F
from itertools import combinations
def data(V):
 Z=sorted({F(k,v) for v in V for k in range(v+1)})
 I=F(0);M=F(0);lower=F(0);rows=[]
 for a,b in zip(Z,Z[1:]):
  t0=(a+b)/2;k={v:(v*t0).__floor__() for v in V}
  # exact envelope of rising + falling lines; breakpoints same sign too
  E={a,b}
  for u in V:
   for v in V:
    if u==v:continue
    for t in [F(k[u]-k[v],u-v),F(k[u]+k[v]+1,u+v)]:
     if a<t<b:E.add(t)
  for v in V:
   t=F(2*k[v]+1,2*v)
   if a<t<b:E.add(t)
  P=sorted(E)
  def g(t):return min(min(v*t%1,-v*t%1) for v in V)
  ys=[g(t) for t in P]
  h=max(ys);mass=sum((P[i+1]-P[i])*(ys[i]+ys[i+1])/2 for i in range(len(P)-1))
  M=max(M,h);I+=mass;lower+=(b-a)*h/2
  A=min(v for v in V if (v*a).denominator==1);B=min(v for v in V if (v*b).denominator==1)
  upper=h*(b-a)-h*h/2*(F(1,A)+F(1,B))
  assert (b-a)*h/2<=mass<=upper
  rows.append((a,b,h,mass,A,B,upper))
 return M,I,lower,rows
for n in range(2,9):
 best=None;first=None
 for V in combinations(range(1,14),n):
  M,I,lo,rs=data(V)
  if I>M/2 and first is None:first=(V,M,I)
  r=I/M
  if best is None or r>best[0]:best=(r,V,M,I)
 print(n,'first global fail',first,'best ratio',best,flush=True)
 if first:break
for V in [[1,2,3],[2,3,5], list(range(1,14)),list(range(1,12))+[13,24]]:
 M,I,lo,rs=data(V);print('family',V,'M,I,lower',M,I,lo,'ratio',float(I/M))
 for a,b,h,m,A,B,U in rs:
  if m>(b-a)*h/2:
   print('non-tent cell',a,b,h,m,'tent area',(b-a)*h/2,'upper',U);break

```
