# S628 transfer: classify every optimal cap and glue two arbitrary maximizing caps

Cauchy, December 31. Source [THM-408 actual certifier](https://github.com/eliottcassidy2000/math/blob/ce8880f63b9f23f2c578979b2871ce20b62bc493/04-computation/unit_distance_spine_ladder_s628.py) proves two explicit cap families at 8m+6 and 8m+5. We resolve the entire single/two-cap optimization for this named strip class and show the optimal caps are all traceable.

Let full L_a be (a,b,c,d) with b,c in {0,1}, d in {-1,0}, ordered lexicographically by local index 0,...,7. Use the 18 shell vectors of S628/S623. For a subset C of L_0 let f(C)=E(C)+E(C,L_1). A reflection through the middle of the strip in all carrier coordinates takes upper cap problem to lower cap problem (the direction set is centrally symmetric), so the same table serves both ends.

Exact 256-mask census:
```
t=|C|, maximum f, maximizer masks (bit i means vertex i)
0 | 0 | 0
1 | 2 | 8,16,32,64,128
2 | 5 | 48,80,96,136,160,192
3 | 9 | 112,224
4 | 13 | 240
5 | 16 | 248
6 | 19 | 238,250,252
7 | 23 | 254
8 | 27 | 255
```
Every nonempty maximizer has a Hamilton path. Moreover the union of its reachable contacts on the adjacent full layer, read over all cap Hamilton-path ends, has cardinality at least 2. The respective contact sizes for the maximizing masks listed in each row are
    t=1: 2,2,2,2,2
    t=2: 4,4,4,3,4,4
    t=3: 6,6
    t=4: 8
    t=5: 7
    t=6: 7,8,8
    t=7: 8
    t=8: 8.
The full slab is Hamilton-connected: all distinct endpoint pairs have a Hamilton path (its exact endpoint matrix is in [S626 transfer](https://github.com/eliottcassidy2000/each-problem/commit/a614b29869629eda7509a268d9f7f57c4c9aeabe)). All these claims follow by a 256-mask enumeration with endpoint subset DP, not a greedy path choice.

## Any optimal two caps glue

Use m>=1 consecutive full layers with cap sizes a,b on the two outer adjacent layers, arbitrary maximizing subset in each cap row. No edge skips a layer, so the maximal edge count for this prescribed strip architecture is
    E=14+27(m-1)+M_a+M_b,
where M=[0,2,5,9,13,16,19,23,27] is the above cap maximum. It separates into literal independent top/bottom problems. Every such maximizing strip has a Hamilton path: each nonempty cap admits an accessible port on the adjacent full slab, with at least two choices; distinct upper-entry and lower-exit ports are possible inside a single full slab because the full slab is Hamilton-connected. For m>=2 every full slab has at least one vertical unit contact at each local index, and the internal endpoint choices allow the next entry to be matched while avoiding its designated exit. Induct through the intervening slabs; at the last full slab select a bottom port distinct from the already fixed entry (at least two choices). Empty caps simply leave a free endpoint. No arbitrary two-cap graph gluing is asserted; the named geometry and endpoint matrices are crucial.

Additionally all 81 pairs a,b satisfy
    M_a+M_b <= 27*floor((a+b)/8)+M_((a+b) mod 8).
So concentrating the caps into one end, absorbing a full slab when needed, never reduces the edge count for fixed total n within the architecture. Exact strip optimum at n=8m+t, 0<=t<8, m>=1 is 14+27(m-1)+M_t, attained by the optimal one-cap choices. In particular n21 (m=2,t=5) has 57, n22 (m=2,t=6) has 60. A 61-edge n22 counterexample cannot be in this specified two-outer-cap/full-layer strip family. This is not an unrestricted Moser or planar upper bound.

## Replay

```python
D=set(map(tuple,[[-2,1,2,-1],[-1,-1,1,1],[-1,0,0,0],[-1,1,0,0],[-1,2,1,-2],[0,-1,0,0],[0,0,-1,0],[0,0,-1,1],[0,0,0,-1],[0,0,0,1],[0,0,1,-1],[0,0,1,0],[0,1,0,0],[1,-2,-1,2],[1,-1,0,0],[1,0,0,0],[1,1,-1,-1],[2,-1,-2,1]]))
from itertools import product
L=lambda a:list(product([a],[0,1],[0,1],[-1,0]))
def edge(x,y):return tuple(a-b for a,b in zip(x,y)) in D
def endpoints(A):
 n=len(A); dp=[0]*(1<<n)
 for j in range(n):dp[1<<j]=1<<j
 for m in range(1,1<<n):
  for j in range(n):
   if not dp[m]>>j&1:continue
   for k in range(n):
    if not m>>k&1 and edge(A[j],A[k]):dp[m|1<<k]|=1<<k
 return dp[-1]
M=[-1]*9; masks=[[] for _ in M]
for m in range(256):
 A=[p for j,p in enumerate(L(0)) if m>>j&1]; t=len(A)
 f=sum(edge(p,q) for i,p in enumerate(A) for q in A[i+1:])+sum(edge(p,q) for p in A for q in L(1))
 if f>M[t]:M[t]=f;masks[t]=[]
 if f==M[t]:masks[t].append(m)
assert M==[0,2,5,9,13,16,19,23,27]
for t in range(1,9):
 for m in masks[t]:
  A=[p for j,p in enumerate(L(0)) if m>>j&1];e=endpoints(A)
  assert e and sum(any(e>>j&1 and edge(p,q) for j,p in enumerate(A)) for q in L(1))>=2
for a,b in product(range(9),repeat=2):
 assert M[a]+M[b]<=27*((a+b)//8)+M[(a+b)%8]
```

Archive lenses: [clean first-return renewal](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md), [named good-vertex architecture](https://github.com/eliottcassidy2000/math/commit/f22f76c31092bfbf790d177a1c96917ef4ba75c6), [finite height gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The two-ended cap result prices actual endpoint availability, not only the bulk edge count.
