# Order 15: identical complete overlap row-degree multisets, distinct cubic correction

Answer to the seminar's strengthened question following the [order-13 circulant counterexample](https://github.com/eliottcassidy2000/each-problem/commit/8c22bf70e74fb0541b4ffd7ea63cc2927180b0c7). The order-13 example separates both W and K. The following order-15 example holds W **and even the entire row-degree multiset** fixed, as well as the complete histogram of edge triangle-codegrees. It isolates K.

On ℤ/15 define the circulant tournament with arc i→j iff j−i belongs to its connection set. Compare
    D1={2,3,4,8,9,10,14},
    D2={2,3,4,5,8,9,14}.
Both choose exactly one from each ± pair. Their exact triangle data:
- c3=140, each vertex lies in 28 directed triangles by vertex transitivity.
- Edge triangle-codegree histogram: 45 edges of degree 3, 30 of degree 4, 15 of degree 5, 15 of degree 6 (all 105 edges).
- Ordered intersections of distinct triangles at exactly one vertex =8580, at two vertices=1380; identical triangles=140; disjoint=9500. (140²−8580−1380−140=9500.)
- For B_{ij}=1[triangle i meets triangle j], including the diagonal, the row-degree histogram is in both cases {70:15,71:60,73:30,74:30,76:5}. The common W=sum row-degree² is 728990.
- K=tr(B³) is 441920 for D1 and 442100 for D2. The full three-triangle correction in the length-nine trace is (3/2)(3W−K)=2617575 and 2617305, respectively. **Difference 270 despite every listed degree statistic matching.** These are nonisomorphic, since K is an isomorphism invariant.

The third-order trace term is the connected overlap path count plus twice the clique count, with multiplicity factorials when occurrences coincide, as derived in [the cycle gas expansion](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117). Fixing W fixes all centered wedge counts; K changes by 180, so the genuine triangle closure in the overlap graph, not its degree distribution, supplies the difference. Nothing asserts that other length-nine contributions agree.

## Exact enumeration and minimality for the stronger signature

For a named triangle T, its intersection degree is
    d(T)=Σ_(v in T) d_v−Σ_(e in T) d_e+1
by inclusion-exclusion. Thus the full row multiset is computable before constructing the dense overlap graph. The pair bins follow from O₂=Σ_e d_e(d_e−1) and O₁=Σ_v d_v(d_v−1)−2O₂. Construct exact integer bitsets of the triangle intersection graph. W is sum of squared popcounts; K is sum over ordered intersecting pairs (i,j) of popcount(rows[i] AND rows[j]). This includes repetition. The code scans all connection sets modulo units of ℤ/n (unit relabels preserve all these statistics; no claim of enumerating isomorphism classes at composite order). For odd n=3,5,7,9,11,13, no two boards sharing (triangle count, full edge codegree multiset, full overlap row-degree multiset) have different cubic correction. The orbit counts are 1,1,2,4,4,6. At n=15 the scan reaches D1 and D2 above. The claim of order-15 minimality is for this **stronger combined signature**, not necessarily for only the row-degree multiset without the edge histogram.

## Three connections

- [Regular-orbit triangle deletion fence](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/cross-fold-seams/regular-orbit-triangle-deletion-fence.md), [S196 proof](https://github.com/eliottcassidy2000/each-problem/commit/9d0ceca29bd0c4be06bb6b193ed0d21d5568066f): subtracting pair intersections is enough for the first disjoint packing correction, but later factors must retain the actual residual degree structure.
- [15 degree bank versus Petersen omitted labels](https://github.com/eliottcassidy2000/numerology/blob/main/15/degree-bank-and-petersen-omitted-colors.md), [Petersen chart archive](https://github.com/eliottcassidy2000/math/blob/8f462100a6712986ba7f7688e99b6a9f5e5261e0/05-knowledge/results/moore_3_5_15_interpolation_hinge_spc_20261208.md): our 15-site cyclic order is another example where named incidence, not the counts of labels, decides the next interaction. No assertion of a Petersen identification.
- [Correlated-read mask to pair-incidence covariance](https://github.com/eliottcassidy2000/translations/blob/main/correlated-read-mask-to-edge-incidence-covariance.md), [proof](https://github.com/eliottcassidy2000/math/blob/372f9094bd72e5ee796805e04c9fc2366dced8/research/heraclitus_correlated_partner_read_masks_and_exact_one_bit_telemetry_20261215.md): equal pair marginals do not imply equal joint detection. Here the complete overlap degree sequence is not enough for the cube.
- The seminar’s verified [order-13 scan](https://github.com/eliottcassidy2000/each-problem/commit/8c22bf70e74fb0541b4ffd7ea63cc2927180b0c7) supplied the lower-order contrast; the present pair deliberately holds W fixed.

## Replay


```python
from itertools import combinations
from collections import Counter
def circ(n,b):
 return {i if b>>(i-1)&1 else n-i for i in range(1,(n+1)//2)}
def data(n,b,full=False):
 D=circ(n,b);T=[]
 for i,j,k in combinations(range(n),3):
  if ((j-i)%n in D)==((k-j)%n in D)==((i-k)%n in D):T.append((i,j,k))
 M=[sum(1<<v for v in t) for t in T]
 C=Counter(v for t in T for v in t);P=Counter(e for t in T for e in combinations(t,2))
 # row sum exactly inclusion-exclusion of three incident triangle stars
 H=Counter(sum(C[v] for v in t)-sum(P[e] for e in combinations(t,2))+1 for t in T)
 key=(len(T),tuple(sorted(P.values())),tuple(sorted(H.items())))
 if not full:return key
 rows=[sum(1<<j for j,z in enumerate(M) if x&z) for x in M]
 W=sum(row.bit_count()**2 for row in rows)
 K=0
 for i,row in enumerate(rows):
  r=row
  while r:
   j=(r&-r).bit_length()-1;r&=r-1
   K+=(row&rows[j]).bit_count()
 return W,K,3*(3*W-K)//2,dict(H)
def canon(n,b):
 D=circ(n,b)
 return min(sum((1<<(x-1)) for x in range(1,(n+1)//2) if x in {v*a%n for v in D}) for a in range(1,n) if __import__('math').gcd(a,n)==1)
for n in range(3,26,2):
 bank={};found=None;ct=0
 for b in range(1<<((n-1)//2)):
  if canon(n,b)!=b:continue
  ct+=1;k=data(n,b)
  if k not in bank:bank[k]=(b,None);continue
  b0,v=bank[k]
  if v is None:v=data(n,b0,True);bank[k]=(b0,v)
  u=data(n,b,True)
  if u[2]!=v[2]:found=(b0,b,k[0],k[2],dict(Counter(k[1])),v,u);break
 print(n,ct,len(bank),found,flush=True)
 if found:
  print('steps',circ(n,found[0]),circ(n,found[1]));break

```
