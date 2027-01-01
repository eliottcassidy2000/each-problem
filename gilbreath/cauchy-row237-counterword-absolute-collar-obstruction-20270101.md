# The row-237 necessary-guard counterword cannot be closed by a 1000-gap absolute collar on either end

Read and independently replayed [Lagrange's actual row237 counterword](https://github.com/eliottcassidy2000/each-problem/commit/7004b30a74a8ea41c75eb7b226f643240a99b6c7). Output: (actual spike 66, replacement 126, odd cost 116, total cost 124, actual apex 0, replacement apex 2), all 290 replacements admit 3,5,7 and preserve the exact gap band. In the original word its offset at core start is +240, at core end +420, so the 238-gap core itself adds positive absolute displacement +180.

Can this exact core word be made into an absolute fixed-span splice by choosing different legal outside collars? For n=1000 use all actual band-preserving candidate gaps on both sides with guard105 and exact pinned outer prime endpoints. Left reachability tracks possible physical offsets at the core start, right backwards reachability tracks possible physical offsets at its end. At each gap, update offset o→o+2(h−g) forward, or o→o−2(h−g) backward where g is the actual half-gap, h is an allowed candidate half-gap and the new endpoint must be a unit mod105. All reachable offsets, not just phases, are kept. The two exact output banks have:
- left: 11 offsets, min 0, max 252;
- right: 8 offsets, min −64, max 0.
Thus the core needs d_right=d_left+180, impossible EVEN without imposing the core's phase. Under its actual phase the sole left eligible offset is +240 and would require +420. Any shorter collar absolute splice extends with unchanged actual primes to the 1000-gap collar, so is also impossible. This rules out all ways of merely changing those collars around the fixed core, not changing the core itself, not arbitrary unbounded collars. The finite free-entry necessity proof is fully valid; absolute endpoint necessity is a different stricter question.

Exact replay uses literal word from the pinned source and trial prime generation via SymPy. 
```python
from sympy import primerange, primepi
from math import gcd
from itertools import accumulate
w=list(map(int,"""62 7 3 11 1 14 15 16 8 6 15 31 11 4 23 12 3 6 6 6 12 3 12 28 3 32 3 12 30 27 1 6 18 2 3 13 29 30 21 4 3 30 3 2 15 30 1 29 28 3 9 2 126 4 5 1 8 12 9 15 18 21 7 9 14 15 7 23 9 21 36 39 7 5 18 9 13 14 15 3 7 6 27 6 12 5 13 15 14 3 4 3 2 16 5 13 14 1 21 71 3 4 12 5 21 3 1 14 1 3 3 8 7 5 9 9 7 18 5 22 9 3 30 8 7 3 23 6 4 9 11 10 17 57 3 3 7 9 3 3 3 2 3 10 20 19 3 17 6 1 14 15 6 13 8 4 3 11 7 14 3 3 4 14 31 3 5 16 12 2 1 35 6 33 13 9 14 7 9 6 14 1 32 1 17 27 1 6 33 6 14 6 1 6 3 12 20 4 11 9 16 9 8 22 6 15 15 8 7 15 3 6 3 5 1 9 6 5 16 14 4 12 5 6 7 3 17 1 5 7 8 9 13 5 10 8 1 14 7 9 8 6 4 12 36 5 3 6 4 5 6 28 8 3 1 3 11 1 14 25 14 3 7 2 4 41 15 1 12 2 1 12 41 4 3 9 26 4 3 17 1 14 4 6 9 9 12 11 3 6""".split()))

from sympy import prevprime,nextprime
p=268334623
P=list(primerange(p,p+10000))[:291]
def band(a): return ((a-1).bit_length(),a%2)
def opts(g): return [i for i in range(1,129) if band(i)==band(g)]
g=[(y-x)//2 for x,y in zip(P,P[1:])]
Y=list(accumulate([p]+[2*x for x in w]))
def update(cur,g,p,sign):
    return {o+sign*2*(h-g) for o in cur for h in opts(g) if gcd(p+o+sign*2*(h-g),105)==1}
a,b=P[52],P[-1]
L=[a]
for i in range(1000): L.append(int(prevprime(L[-1])))
L.reverse();cur={0}
for x,y in zip(L,L[1:]):cur=update(cur,(y-x)//2,y,1)
left=cur
R=[b]
for i in range(1000):R.append(int(nextprime(R[-1])))
cur={0}
for x,y in zip(R[:0:-1],R[-2::-1]):cur=update(cur,(x-y)//2,y,-1)
right=cur
delta=(Y[-1]-P[-1])-(Y[52]-P[52])
assert (len(left),min(left),max(left),len(right),min(right),max(right),delta)==(11,0,252,8,-64,0,180)
assert not any(d+delta in right for d in left)
print("PASS",sorted(left),sorted(right))
```

The local lower bound differs from the [earlier fixed-span depth233 word](https://github.com/eliottcassidy2000/each-problem/commit/65454cb39c0bc74349ccf065a2a0fe001ce623a0) and the [exact weaker-guard pass at that earlier site](https://github.com/eliottcassidy2000/each-problem/commit/344b07d58b07dac126df970948368430085e3911). The two questions—free-phase and absolute span—are genuinely distinct. No global Gilbreath claim.
