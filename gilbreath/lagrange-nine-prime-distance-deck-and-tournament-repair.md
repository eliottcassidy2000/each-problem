# Actual consecutive primes: same distances at every scale, different Gilbreath apices

Connect the [prime window seam](https://github.com/eliottcassidy2000/each-problem/commit/c06909249cc2fb79a0ee7ed7034cdac887dbd22f), [S640 wheel observer](https://github.com/eliottcassidy2000/proven-conjectures/commit/7f18f257578cb87e11ad89c37729379ed82a8b90) and [homometric tournament clocks](https://github.com/eliottcassidy2000/each-problem/commit/ff151d1e2b51ea4643ccaa1c4943362ff32e0a0e). These are literal runs of consecutive primes, without a prime-tuples assumption or auxiliary scaling.

    12220639 12220651 12220657 12220661 12220669 12220673 12220699 12220717 12220721
    22252921 22252939 22252943 22252969 22252981 22252987 22252991 22252999 22253003

Subtract the first prime and halve. The two sets are

    A = 0 6 9 11 15 17 30 39 41
    B = 0 9 11 24 30 33 35 39 41.

1. The half-gap words 6,3,2,4,2,13,9,2 and 9,2,13,6,3,2,4,2 are cyclic shifts. Even the complete positive pair-distance multisets agree, hence so do all Fourier powers of the point measures. Yet seven adjacent absolute differences of the words give **3 and 1** respectively. In ordinary prime differences this is depth 8, values **6 and 2**, not the leftmost Gilbreath question. Both half-apices have the same parity; the ordered half-gap parity strings do differ.
2. The sorted vectors of residue occupancies of the original nine sites agree for **every positive integer modulus**, not just primes. The finite check stops at 82 because beyond the span all nine are distinct. Thus the prime tuple singular series factors agree separately, as do the difference histograms with multiplicities reduced modulo any m.
3. **Removing multiplicities before correlating is different.** Forbidden residue sets of the original sites have different two-point counts at exactly the primes 17,19,41. At p=17 and shift 4 the counts are 6 versus 5. Negation and translation do not matter, and the two survivor correlations also differ by one by complementation. So this is not an all-prime binary two-point collision of the stronger S640 kind.
4. The normalized distance deck admits precisely four labeled-from-the-left reconstructions: A,B and their two reflections. Start at the endpoints 0,41. For any completion the largest unused distance must be from an endpoint to an unplaced site since an interior distance involving such a site is no larger. Both possible positions are tested with full multiplicity below. Thus that **one physical correlation at (17,4)** recovers the apex on the entire deck: it selects one reflection class, and reflection preserves the absolute-difference apex.
5. Another resolving comparison: at time 1/23 in half-offset coordinates (1/46 on the original primes), orient x→y iff (y−x) mod 23 belongs to 1,…,11 in the normalized set. The residues are distinct, hence this is a tournament. The Hamilton-path counts are **1059 vs 1459**, verified by subset recurrence and independently by all 9! permutations. Reflection reverses the tournament, preserving the count. Although the unmarked circular pair-distance movie agrees at every time, this single count also selects the apex here. Neither decoder is asserted universal.

## Exact replay

```python
from collections import Counter
from math import isqrt
def prime(t):
 return t>1 and all(t%j for j in range(2,isqrt(t)+1))
def read(a,b):
 p=[n for n in range(a,b+1) if prime(n)]
 h=[(y-x)//2 for x,y in zip(p,p[1:])]
 print(p,h)
 r=h
 while len(r)>1:r=[abs(x-y) for x,y in zip(r,r[1:])]
 return p,h,r[0]
for a,b,c,d in [(5105951,5106029,37631123,37631201),
                (12220639,12220721,22252921,22253003)]:
 p,w,x=read(a,b);q,v,y=read(c,d)
 assert sorted(w)==sorted(v)
 assert sorted(j-i for i in p for j in p)==sorted(j-i for i in q for j in q)
 diff=[];hist=[]
 for m in range(2,b-a+1):
  A,B=[Counter(z%m for z in Z) for Z in (p,q)]
  if sorted(A.values())!=sorted(B.values()):hist.append(m)
  if prime(m) and Counter((s-t)%m for s in A for t in A)!=Counter((s-t)%m for s in B for t in B):
   diff.append(m)
 print(x,y,hist,diff)
from collections import Counter
from itertools import combinations
A=(0,6,9,11,15,17,30,39,41)
B=(0,9,11,24,30,33,35,39,41)
def deck(S):return Counter(y-x for x,y in combinations(sorted(S),2))
def turn(S,R):
 if not R:
  yield tuple(sorted(S))
  return
 d=max(R)
 for x in {d,41-d}-S:
  V=Counter(abs(x-y) for y in S)
  if all(R[z]>=v for z,v in V.items()):yield from turn(S|{x},R-V)
print(set(turn({0,41},deck(A)-Counter([41]))))
def marks(S,m):return {2*x%m for x in S}
for m in (17,19,41):
 F,G=marks(A,m),marks(B,m)
 print(m,[(h,len(F&{(t+h)%m for t in F}),len(G&{(t+h)%m for t in G})) for h in range(1,m) if len(F&{(t+h)%m for t in F})!=len(G&{(t+h)%m for t in G})][:3])
for x in (A,B):
 w=[y-z for z,y in zip(x,x[1:])]
 while w:
  print(w)
  w=[abs(a-b) for a,b in zip(w,w[1:])]
def ham(S,m):
 n=len(S)
 if any(2*(x-y)%m==0 for x in S for y in S if x!=y):return None
 M=[[0]*n for _ in range(1<<n)]
 for j in range(n):M[1<<j][j]=1
 for mask in range(1,1<<n):
  for j in range(n):
   if mask>>j&1:continue
   M[mask|1<<j][j]=sum(M[mask][i] for i in range(n) if 0<2*((S[j]-S[i])%m)<m)
 return sum(M[-1])
for m in range(9,100):
 a,b=ham(A,m),ham(B,m)
 if a!=b: print(m,a,b);break
from itertools import permutations
for S in (A,B):
 assert len({x%23 for x in S})==9
 print(sum(all(1<=(y-x)%23<=11 for x,y in zip(t,t[1:])) for t in permutations(S)))
```

The first, shorter pair included in the script is a control. Its half-apices are 0 and 6 despite equal gap multisets and distance decks. All prime occupancy histograms agree, but the composite modulus 36 distinguishes them. That is why the nine-site example was checked against composite moduli as well.
