# Transfer 552 exact replay

Python clock:
```python
from fractions import Fraction as F
from math import gcd
from itertools import combinations
def scan(m,a,b,extra=()):
 V=sorted([a*i for i in range(1,m)]+[b*i for i in range(1,m)]+list(extra))
 assert gcd(*V)==1 and gcd(a,b)==1 and gcd(a,m)==1 and gcd(b,m)==1
 assert all(v%m for v in V)
 beats={x+y for x in V for y in V}|{abs(x-y) for x,y in combinations(V,2)}
 assert all(q>m for q in beats)
 def md(p,q):return min(F(min(v*p%q,-v*p%q),q) for v in V)
 best=max((md(p,q),F(p,q),q) for q in beats for p in range(1,q//2+1) if gcd(p,q)==1)
 # All rational sum clocks suffice including nonunits; the construction proves exact M.
 assert best[0]<F(1,m)
 assert all(md(p,m)==F(1,m) for p in range(1,m) if gcd(p,m)==1)
 print('m',m,'speeds',V,'raw unit maximum, time, clock',best,'deficit',F(1,m)-best[0])
 for p in range(1,m):assert (md(p,m)==F(1,m))==(gcd(p,m)==1)
 return V
for m in range(3,8):
 a=2*m+1;b=m*a+1
 scan(m,a,b,[1002] if m==7 else [])

```
Output:
```text
m 3 speeds [7, 14, 22, 44] raw unit maximum, time, clock (Fraction(9, 29), Fraction(11, 29), 29) deficit 2/87
m 4 speeds [9, 18, 27, 37, 74, 111] raw unit maximum, time, clock (Fraction(11, 46), Fraction(9, 46), 46) deficit 1/92
m 5 speeds [11, 22, 33, 44, 56, 112, 168, 224] raw unit maximum, time, clock (Fraction(13, 67), Fraction(28, 67), 67) deficit 2/335
m 6 speeds [13, 26, 39, 52, 65, 79, 158, 237, 316, 395] raw unit maximum, time, clock (Fraction(15, 92), Fraction(13, 92), 92) deficit 1/276
m 7 speeds [15, 30, 45, 60, 75, 90, 106, 212, 318, 424, 530, 636, 1002] raw unit maximum, time, clock (Fraction(17, 121), Fraction(15, 121), 121) deficit 2/847

```

Python paley:
```python
from itertools import combinations
from math import comb
def paley(p):
 Q={i*i%p for i in range(1,p)}
 rows=[{(a+x)%p for x in Q} for a in range(p)]
 k=(p-1)//2;l=(p-3)//4
 assert all(len(x)==k for x in rows)
 assert all(len(rows[a]&rows[b])==l for a,b in combinations(range(p),2))
 assert all(sum(j in row for row in rows)==k for j in range(p))
 for t in range(1, min(8,p)+1):
  covers=[S for S in combinations(range(p),t) if len(set.union(*(rows[x] for x in S)))==p]
  if covers:
   print('Paley',p,'cover size',t,'count',len(covers),'first',covers[0])
   if p==7:
    C=[S for S in combinations(range(p),3) if sum(sum((y-x)%p in Q for y in S if y!=x)==1 for x in S)==3]
    assert len(C)==14 and len(covers)==7 and all(S in C for S in covers)
    assert set(covers)=={tuple(sorted(i for i in range(p) if j in rows[i])) for j in range(p)}
    print('p7 cyclic covers/noncovers',len(covers),len(C)-len(covers),'one named incoming class at each tile')
   break
for p in [3,7,11,19,23,31]:paley(p)
from functools import reduce
from operator import xor
for p in [3,7,11,19,23,31]:
 Q={i*i%p for i in range(1,p)}
 R=[sum(1<<((i+a)%p) for i in Q) for a in range(p)]
 full=(1<<p)-1
 if p%8==3:
  # A A^T=I over F2. Check literal row dot parity.
  assert all(((R[i]&R[j]).bit_count()%2)==(i==j) for i in range(p) for j in range(p))
  print('parity cover',p,'unique full set');continue
 for k in range(1,8,2):
  if k*(k-1)+1<p:continue
  hits=[S for S in combinations(range(p),k) if reduce(xor,(R[i] for i in S),0)==full]
  if hits:
   print('parity cover',p,'minimum',k,'count',len(hits),'first',hits[0])
   assert all(len({(x-y)%p for x in S for y in S})==p for S in hits)
   break

```
Output:
```text
Paley 3 cover size 3 count 1 first (0, 1, 2)
Paley 7 cover size 3 count 7 first (0, 1, 5)
p7 cyclic covers/noncovers 7 7 one named incoming class at each tile
Paley 11 cover size 4 count 165 first (0, 1, 2, 3)
Paley 19 cover size 4 count 741 first (0, 1, 2, 8)
Paley 23 cover size 4 count 1012 first (0, 1, 2, 19)
Paley 31 cover size 4 count 1395 first (0, 1, 3, 20)
parity cover 3 unique full set
parity cover 7 minimum 3 count 7 first (0, 1, 5)
parity cover 11 unique full set
parity cover 19 unique full set
parity cover 23 minimum 7 count 253 first (0, 1, 2, 3, 5, 14, 17)
parity cover 31 minimum 7 count 155 first (0, 1, 2, 18, 21, 26, 27)

```

Python orbits:
```python
from math import gcd
checks=0
for q in range(2,13):
 for a in range(1,q):
  for bits in range(1<<q):
   x=[(bits>>j)&1 for j in range(q)]
   cnt=[sum(x[(i-j)%q] for j in range(a)) for i in range(q)]
   assert (len(set(cnt))==1)==all(x[j]==x[(j+a)%q] for j in range(q))
   if len(set(cnt))==1:assert sum(x)%(q//gcd(q,a))==0
   checks+=1
print('complete shift masks checked',checks)

```
Output:
```text
complete shift masks checked 81924

```
