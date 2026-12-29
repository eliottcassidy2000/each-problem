# Transfer 1062 — first physical seven-adic rung
Source: [S92p](https://github.com/eliottcassidy2000/math/commit/ba941db855de723cda5c57b5369263c8cb72e0b1).
The archive observes no H divisible by 7 through six sites. At seven sites the complete 456-class census gives:
H mod7       0       1       2       3       4       5       6
classes     47      54      72      70      71      76      66
labeled 227760  228704  328608  309120  347760  359520  295680
The zero-residue heights and numbers of classes are 35:2,49:7,77:10,91:15,105:4,133:6,147:1,175:1,189:1. Thus v₇=2 occurs on eight classes (49 and147), v₇=1 on 39, none higher. All 47 are strongly connected: if a nonstrong tournament had H divisible by7 its ordered SCC factorization would have some proper SCC with H divisible by7, impossible through six. This is a physical first rung, not a ban on multiples of7. The 35 and49 witness row masks are [102,8,2,5,15,30,62] and [114,8,3,5,14,30,62].

Exact replay (canonicalization via orbit marking instead of testing all permutations on every board):
```python
from itertools import combinations,permutations
from collections import Counter
for n in range(1,8):
 E=list(combinations(range(n),2)); P=list(permutations(range(n)))
 seen=bytearray(1<<len(E)); hist=Counter(); weighted=Counter(); zeros=Counter()
 for m in range(len(seen)):
  if seen[m]: continue
  A=[0]*n
  for t,(i,j) in enumerate(E):
   if m>>t&1: A[i]|=1<<j
   else: A[j]|=1<<i
  cnt=0
  for perm in P:
   b=sum(((A[perm[i]]>>perm[j])&1)<<t for t,(i,j) in enumerate(E))
   if not seen[b]: seen[b]=1;cnt+=1
  dp=[[0]*n for _ in range(1<<n)]
  for i in range(n): dp[1<<i][i]=1
  for s in range(1,1<<n):
   for i in range(n):
    if dp[s][i]:
     for j in range(n):
      if not s>>j&1 and A[i]>>j&1: dp[s|1<<j][j]+=dp[s][i]
  h=sum(dp[-1]);hist[h%7]+=1;weighted[h%7]+=cnt
  if h%7==0: zeros[h]+=1
 if n<7: assert not zeros
 else:
  assert sum(hist.values())==456 and sum(weighted.values())==2**21
  assert zeros=={35:2,49:7,77:10,91:15,105:4,133:6,147:1,175:1,189:1}
```
Independent exact JS evaluation marked all 2,097,152 seven-site labeled orientations and evaluated 456 DP tables, matching the displayed bank. In particular a strong first-rung realization of v₇=2 is already available for the subsequent valuation-retaining connector. The census does not claim 7 or21 are attainable at higher orders.
