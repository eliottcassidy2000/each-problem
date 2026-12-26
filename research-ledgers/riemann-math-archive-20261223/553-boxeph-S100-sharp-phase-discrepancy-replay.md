# Transfer 553 exact replay

Save the three Python files in one directory and run each separately.

frame.py:
```python
from fractions import Fraction as F
from math import gcd,lcm
from itertools import combinations
R=F(1,14)
def safe(V):
 bad=[]
 for v in V:
  for j in range(v+1):
   a=max(F(0),(j-R)/v);b=min(F(1),(j+R)/v)
   if a<b:bad.append((a,b))
 out=[];cur=F(0)
 for a,b in sorted(bad):
  if a>cur:out.append((cur,a))
  cur=max(cur,b)
 if cur<1:out.append((cur,F(1)))
 return out
def ck(a,r,L):# 7L times primitive at r*a, endpoints rational
 j=(r*a.numerator%a.denominator)*(L//a.denominator)
 return 7*min(j,L//14)+7*max(0,j-13*L//14)-j
def crt(a,m,b,n):
 return a+m*((b-a)*pow(m,-1,n)%n)
def maxima(E):
 L=lcm(14,*(t.denominator for a,b in E for t in [a,b]))
 B=L
 for p in [3,5,11,13]:
  while B%p==0:B//=p
 x=B
 for p in [2,7]:
  while x%p==0:x//=p
 assert x==1
 mods=[]
 for p in [3,5,11,13]:
  d=1;x=L
  while x%p==0:x//=p;d*=p
  if d>1:mods.append(d)
 assert B*__import__('math').prod(mods)==L
 groups={1:[]};groups.update({d:[] for d in mods})
 for a,b in E:
  for t,sgn in [(a,-1),(b,1)]:
   ds=[d for d in mods if gcd(t.denominator,d)>1];assert len(ds)<=1
   groups[ds[0] if ds else 1].append((t,sgn))
 def subtotal(ts,r):return sum(s*ck(t,r,L) for t,s in ts)
 best=(-10**99,None);worst=(10**99,None);checks=0
 for r in range(B):
  hi=lo=subtotal(groups[1],r);rh=rl=r;mod=B
  for d in mods:
   arr=[(subtotal(groups[d],crt(r,B,s,d)),s) for s in range(d)]
   checks+=d
   h,sh=max(arr);l,sl=min(arr);hi+=h;lo+=l
   rh=crt(rh,mod,sh,d);rl=crt(rl,mod,sl,d);mod*=d
  assert mod==L
  if hi>best[0]:best=hi,rh
  if lo<worst[0]:worst=lo,rl
 assert sum(s*ck(t,best[1],L) for a,b in E for t,s in [(a,-1),(b,1)])==best[0]
 mu=sum(b-a for a,b in E);d=F(best[0],7*L);cap=d/(F(6,7)*mu)
 return L, B, mods, F(best[0],7*L),best[1],F(worst[0],7*L),worst[1],cap,checks
def exact_error(E,w,L):
 return F(sum(s*ck(t,w,L) for a,b in E for t,s in [(a,-1),(b,1)]),7*L)
A=tuple(range(1,14));B=tuple(list(range(1,12))+[13,24]);seen=set();maxcap=0;total=0
for founder in [A,B]:
 for v in founder:
  V=tuple(x for x in founder if x!=v)
  if V in seen:continue
  seen.add(V);E=safe(V);mu=sum(b-a for a,b in E)
  assert mu>0
  L,b,mods,hi,r,lo,s,cap,checks=maxima(E);total+=checks;maxcap=max(maxcap,cap)
  # single extra: use exact phase law, positive measure iff 6/7*mu > C(w)/w
  tight=[]
  for w in range(1,int(cap)+1):
   if w in V:continue
   pred=F(6,7)*mu-exact_error(E,w,L)/w
   actual=sum(b-a for a,b in safe(V+(w,)))
   assert pred==actual>=0
   if not pred:tight.append(w)
  assert all(tuple(sorted(V+(w,))) in [A,B] for w in tight)
  print('frame',('A' if founder==A else 'B'),v,'cells',len(E),'mu',mu,'L',L,'hi',hi,'argmax',r,'cap',float(cap),'floor',int(cap),'zero',tight,flush=True)
print('distinct frames',len(seen),'CRT subtotal tests',total,'max cap',maxcap,float(maxcap))

```

Output:
```text
frame A 1 cells 2 mu 1/14 L 28 hi 13/98 argmax 15 cap 2.1666666666666665 floor 2 zero [1]
frame A 2 cells 2 mu 11/364 L 728 hi 151/637 argmax 276 cap 9.151515151515152 floor 9 zero [2]
frame A 3 cells 4 mu 11/273 L 1092 hi 662/1911 argmax 188 cap 10.030303030303031 floor 10 zero [3]
frame A 4 cells 4 mu 97/4004 L 16016 hi 3210/7007 argmax 15220 cap 22.061855670103093 floor 22 zero [4]
frame A 5 cells 8 mu 103/2860 L 40040 hi 2593/4004 argmax 23365 cap 20.978964401294498 floor 20 zero [5]
frame A 6 cells 4 mu 7/858 L 24024 hi 479/1001 argmax 3012 cap 68.42857142857143 floor 68 zero [6]
frame A 7 cells 6 mu 4319/51480 L 720720 hi 3013/4290 argmax 102972 cap 9.766612641815234 floor 9 zero [7]
frame A 8 cells 4 mu 950/21021 L 42042 hi 67267/147147 argmax 16 cap 11.801228070175439 floor 11 zero [8]
frame A 9 cells 6 mu 3273/56056 L 112112 hi 131851/196196 argmax 34514 cap 13.42814950605968 floor 13 zero [9]
frame A 10 cells 4 mu 1520/63063 L 126126 hi 15604/33957 argmax 94627 cap 22.24254385964912 floor 22 zero [10]
frame A 11 cells 10 mu 4733/76440 L 152880 hi 189899/178360 argmax 11793 cap 20.061166279315444 floor 20 zero [11]
frame A 12 cells 4 mu 426/35035 L 70070 hi 15784/35035 argmax 31157 cap 43.22691705790297 floor 43 zero [12, 24]
frame A 13 cells 12 mu 6617/194040 L 388080 hi 8837/8085 argmax 70651 cap 37.39398518966299 floor 37 zero [13]
frame B 1 cells 4 mu 5/84 L 336 hi 121/392 argmax 131 cap 6.05 floor 6 zero [1]
frame B 2 cells 2 mu 11/364 L 728 hi 151/637 argmax 276 cap 9.151515151515152 floor 9 zero [2]
frame B 3 cells 4 mu 11/273 L 1092 hi 662/1911 argmax 188 cap 10.030303030303031 floor 10 zero [3]
frame B 4 cells 4 mu 97/4004 L 16016 hi 3210/7007 argmax 15220 cap 22.061855670103093 floor 22 zero [4]
frame B 5 cells 8 mu 101/3003 L 240240 hi 14507/21021 argmax 103445 cap 23.93894389438944 floor 23 zero [5]
frame B 6 cells 4 mu 241/12012 L 48048 hi 1037/2156 argmax 17277 cap 27.96887966804979 floor 27 zero [6]
frame B 7 cells 6 mu 5875/72072 L 144144 hi 5717/9009 argmax 14 cap 9.082326241134751 floor 9 zero [7]
frame B 8 cells 8 mu 899/42042 L 336336 hi 18154/21021 argmax 270956 cap 47.11827956989247 floor 47 zero [8]
frame B 9 cells 6 mu 3273/56056 L 112112 hi 131851/196196 argmax 34514 cap 13.42814950605968 floor 13 zero [9]
frame B 10 cells 4 mu 1520/63063 L 126126 hi 15604/33957 argmax 94627 cap 22.24254385964912 floor 22 zero [10]
frame B 11 cells 10 mu 391/5880 L 11760 hi 6939/6860 argmax 33 cap 17.74680306905371 floor 17 zero [11]
frame B 13 cells 12 mu 697/17640 L 35280 hi 5921/5880 argmax 91 cap 29.73242467718795 floor 29 zero [13]
distinct frames 25 CRT subtotal tests 149828 max cap 479/7 68.42857142857143

```

check.py:
```python
exec(__import__('pathlib').Path(__file__).with_name('frame.py').read_text().split('A=tuple')[0])
from random import Random
rng=Random(553);seen=set();brute=0;random_checks=0
for founder in [tuple(range(1,14)),tuple(list(range(1,12))+[13,24])]:
 for v in founder:
  V=tuple(x for x in founder if x!=v)
  if V in seen:continue
  seen.add(V);E=safe(V);L,B,mods,hi,r,lo,s,cap,checks=maxima(E)
  if L<=20000:
   vals=[exact_error(E,w,L) for w in range(L)]
   assert max(vals)==hi and min(vals)==lo;brute+=L
  for _ in range(100):
   w=rng.randrange(0,10*L);C=exact_error(E,w,L)
   assert lo<=C<=hi
   assert C==exact_error(E,w%L,L)
   assert abs(C)<=F(6*len(E),49)
   random_checks+=1
print('full residue max checked',brute,'random periodic residues checked',random_checks)

```

Output:
```text
full residue max checked 47796 random periodic residues checked 2500

```

sharp.py:
```python
from fractions import Fraction as F
from math import gcd
# direct exact safe intervals on primitive frame {1,m}; reuse frame definitions
exec(__import__('pathlib').Path(__file__).with_name('frame.py').read_text().split('A=tuple')[0])
for m in [14,28,56,112,224]:
 E=safe([1,m]);L=lcm(14,*(t.denominator for a,b in E for t in (a,b)))
 assert len(E)==6*m//7 and sum(b-a for a,b in E)==F(36,49)
 for s in [1,13,27,41,55,101]:
  if s==1:continue # may equal an existing frame speed
  w=s*m;C=exact_error(E,w,L)
  # residue 13 gives adverse maximum, residue 1 gives favorable minimum
  if s%14==13:assert C==F(36*m,343)
  if s%14==1:assert C==-F(36*m,343)
  assert C==w*(F(6,7)*F(36,49)-sum(b-a for a,b in safe([1,m,w])))
 print('primitive m',m,'R',2*len(E),'positive saturation',F(36*m,343),'per endpoint',F(3,49))
# Literal singleton lift at p=7: reusable carriers for Paley overlay, not one runner per row.
q=49;V=[(1-7*j)%49 for j in range(7)]
def hits(v):return {j for j in range(7) if 14*min(v*(1+7*j)%q,-v*(1+7*j)%q)<q}
assert [hits(v) for v in V]==[{j} for j in range(7)]
Q={1,2,4};rows=[set.union(*(hits(V[(a+k)%7]) for k in Q)) for a in range(7)]
assert rows==[{(a+k)%7 for k in Q} for a in range(7)]
print('literal seven singleton carriers',V,'three carriers per Fano row')

```

Output:
```text
primitive m 14 R 24 positive saturation 72/49 per endpoint 3/49
primitive m 28 R 48 positive saturation 144/49 per endpoint 3/49
primitive m 56 R 96 positive saturation 288/49 per endpoint 3/49
primitive m 112 R 192 positive saturation 576/49 per endpoint 3/49
primitive m 224 R 384 positive saturation 1152/49 per endpoint 3/49
literal seven singleton carriers [1, 43, 36, 29, 22, 15, 8] three carriers per Fano row

```
