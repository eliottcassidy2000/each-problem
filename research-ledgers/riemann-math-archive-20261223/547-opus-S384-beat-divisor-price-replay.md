# Replay of transfer 547

Run Python 3.

```python
from math import gcd
from fractions import Fraction
from itertools import combinations
def units(q): return [p for p in range(1,q) if gcd(p,q)==1]
def mask(q,v,U=None):
 U=units(q) if U is None else U
 return frozenset(p for p in U if 14*min(v*p%q,-v*p%q)<q)
def k(q): return len(mask(q,1))
# Exact smallest modulus; exclude q|v as archive does.
for q in range(15,33):
 U=frozenset(units(q)); K=k(q)
 masks=set(mask(q,v) for v in range(1,q)); masks.discard(frozenset())
 # Only sizes strictly beyond unit charge can cause a false positive.
 cap=min(12,(len(U)-1)//K)
 states={frozenset()}
 found=None
 for j in range(1,cap+1):
  states={s|m for s in states for m in masks}
  if U in states: found=j;break
 assert (found is not None)==(q==32)
 print('q',q,'phi',len(U),'unit charge',K,'max charge',max(map(len,masks),default=0),'cap',cap,'false cover',found)
# Prime-power family, primitive: q=2^r, a=q/16.
for r in range(5,14):
 q=2**r; a=q//16; U=units(q)
 V=[1,a,3*a,5*a,7*a,15*a]+[a+j*q for j in range(1,8)]
 assert len(set(V))==13 and gcd(*V)==1 and a+15*a==q
 M={mask(q,v,U) for v in V}
 assert len(M)==5 and set.union(*map(set,M))==set(U)
 fake=len(U)-len(M)*k(q); real=len(U)-sum(map(len,M))
 assert fake>0 and real==-k(q)
 assert sum(map(len,[mask(q,v,U) for v in [a,3*a,5*a,7*a]]))==len(U)
 print('family',q,'fake',fake,'real',real)
# Exact fiber cardinality, all q≤300 and residues.
checks=0
for q in range(2,301):
 U=units(q); phi=len(U)
 for v in range(1,q+1):
  d=q//gcd(q,v)
  pred=phi if d==1 else phi*k(d)//len(units(d))
  assert len(mask(q,v,U))==pred
  checks+=1
print('fiber assertions',checks)
from math import lcm
from random import Random
rng=Random(547)
for _ in range(10000):
 q=rng.randrange(2,500);v=rng.randrange(1,q+1);w=rng.randrange(1,q+1)
 d=q//gcd(q,v);e=q//gcd(q,w);g=gcd(d,e);L=lcm(d,e)
 def reduced(d,v):
  if d==1:return [0]
  a=v//(q//d)
  return [p for p in units(d) if 14*min(a*p%d,-a*p%d)<d]
 D=reduced(d,v);E=reduced(e,w)
 pred=sum(x%g==y%g for x in D for y in E)*len(units(q))//(len(units(L)) if L>1 else 1)
 assert pred==len(mask(q,v)&mask(q,w))
print('CRT intersections 10000')
# Small-height optimum: q<32 cannot have false count; for q=32..2H inspect all masks.
for H in range(13,20):
 found=[]
 for q in range(32,2*H+1):
  U=frozenset(units(q)); K=k(q); cap=(len(U)-1)//K
  # At most 19 choose 13, 27132 subsets max.
  bank={v:mask(q,v) for v in range(1,H+1) if v%q}
  for V in combinations(bank,13):
   if q not in {a+b for a,b in combinations(V,2)} and not any(2*a==q for a in V):continue
   ms={bank[v] for v in V}
   if len(ms)<=cap and frozenset().union(*ms)==U:found.append((q,V))
 print('height',H,'false sum certificates',len(found),'first',found[:1])
 assert bool(found)==(H>=18)
V=(1,2,3,4,6,8,9,10,12,14,15,16,18)
q=36
from collections import defaultdict
G=defaultdict(list)
for v in V:G[mask(q,v)].append(v)
for M,vs in sorted(G.items(),key=lambda kv:kv[1]):print('q36 class',vs,sorted(M))
best=max((min(Fraction(min(v*p%s,-v*p%s),s) for v in V),Fraction(p,s)) for s in {a+b for a in V for b in V} for p in range(1,s))
print('actual peak for false local certificate',best)
assert best[0]>Fraction(1,14)

```

Output:
```text
q 15 phi 8 unit charge 2 max charge 2 cap 3 false cover None
q 16 phi 8 unit charge 2 max charge 2 cap 3 false cover None
q 17 phi 16 unit charge 2 max charge 2 cap 7 false cover None
q 18 phi 6 unit charge 2 max charge 2 cap 2 false cover None
q 19 phi 18 unit charge 2 max charge 2 cap 8 false cover None
q 20 phi 8 unit charge 2 max charge 2 cap 3 false cover None
q 21 phi 12 unit charge 2 max charge 2 cap 5 false cover None
q 22 phi 10 unit charge 2 max charge 2 cap 4 false cover None
q 23 phi 22 unit charge 2 max charge 2 cap 10 false cover None
q 24 phi 8 unit charge 2 max charge 2 cap 3 false cover None
q 25 phi 20 unit charge 2 max charge 2 cap 9 false cover None
q 26 phi 12 unit charge 2 max charge 2 cap 5 false cover None
q 27 phi 18 unit charge 2 max charge 2 cap 8 false cover None
q 28 phi 12 unit charge 2 max charge 2 cap 5 false cover None
q 29 phi 28 unit charge 4 max charge 4 cap 6 false cover None
q 30 phi 8 unit charge 2 max charge 2 cap 3 false cover None
q 31 phi 30 unit charge 4 max charge 4 cap 7 false cover None
q 32 phi 16 unit charge 2 max charge 4 cap 7 false cover 4
family 32 fake 6 real -2
family 64 fake 12 real -4
family 128 fake 14 real -10
family 256 fake 38 real -18
family 512 fake 76 real -36
family 1024 fake 142 real -74
family 2048 fake 294 real -146
family 4096 fake 588 real -292
family 8192 fake 1166 real -586
fiber assertions 45149
CRT intersections 10000
height 13 false sum certificates 0 first []
height 14 false sum certificates 0 first []
height 15 false sum certificates 0 first []
height 16 false sum certificates 0 first []
height 17 false sum certificates 0 first []
height 18 false sum certificates 9 first [(36, (1, 2, 3, 4, 6, 8, 9, 10, 12, 14, 15, 16, 18))]
height 19 false sum certificates 33 first [(32, (1, 3, 4, 8, 10, 12, 13, 14, 15, 16, 17, 18, 19))]
q36 class [1] [1, 35]
q36 class [2] [1, 17, 19, 35]
q36 class [3, 4, 6, 8, 9, 12, 15, 16, 18] []
q36 class [10] [7, 11, 25, 29]
q36 class [14] [5, 13, 23, 31]
actual peak for false local certificate (Fraction(1, 10), Fraction(17, 20))

```

H110 slots output (source code in Transfer 546):
```text
H 110 points 7363 unique 4714 minimal 1804 sizes 8:2,9:4,10:2,11:3,12:39,13:100,14:575,15:887,16:142,17:19,18:17,19:9,21:5,
H 110 nodes 59995818 dead 0 packdead 15159023 shrink 613642 slotprune 36004839 slotreduce 176345795 wildcard 0 hits 12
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
