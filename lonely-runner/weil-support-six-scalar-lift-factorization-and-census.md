# Scalar-lift rows: a literal seven-cycle cut factorization

Direct extension of [integer coimage recurrence](https://github.com/eliottcassidy2000/each-problem/commit/9964b9163c402672cda9802ec990904d5dfa2e4c) and [quadratic projective refinement](https://github.com/eliottcassidy2000/each-problem/commit/21482c8502c6e1bb0f645e5511d4533c8646140d). Their summed scalar coimage is unchanged under every nonzero scalar. Keeping the individual t rows recovers a strictly finer observable, but does not recover every quadratic orientation split.

For a six-coordinate multiset a in F7 and t in F7, define
 B_a(t;y)=Σ_{T⊂F7*} (-y)^|T| ∏_{j=1}^6 (1_T(ta_j−1)−1_T(ta_j)).
The coefficient [y^m] is precisely the individualized summand in the peer b_m(a). Let edge from r−1 to r of the named 7-cycle have multiplicity m_r=#{j:ta_j=r}. The product is nonzero iff every occupied edge has differently colored endpoints. Delete unoccupied edges and include isolated vertices; because there are at most six occupied edges, every component is a path or singleton. On each component choose one alternating 0/1 coloring, with N1 ones, N0 zeros, M=sum edge multiplicities in it, and sign ε=∏_{edges}(x_{r-1}−x_r)^m_r. Complementing the coloring replaces sign by ε(-1)^M and exchanges N1,N0. Thus its exact factor is
 ε[(-y)^N1 + (-1)^M(-y)^N0],
except in the component containing vertex0 where only the coloring with x_0=0 is retained (one monomial with its sign). Singleton unpinned factors are 1-y. The product of these factors equals B_a(t;y), independently of the initial arbitrary alternating choices. This derives the whole scalar row without enumerating 64 subset masks. It keeps physical marked edge location (the pinned component) and parity of each multiplicity, not merely the support size.

Under a->u a, B_{ua}(t;y)=B_a(ut;y). Hence a square-scalar phase split is detected by the entire marked row table iff its scalar stabilizer contains no nonsquare. A still cheaper quadratic mark C_a(y)=Σ_{t≠0} Legendre(t) B_a(t;y) changes by Legendre(u). It may vanish even when the row table distinguishes orientations.

Exact census over the 159 nonzero projective multiset classes: full-row stabilizer sizes 1,2,6 occur in 90,57,12 classes respectively; none have size3. Thus the row table distinguishes 90 of the 152 genuine square-vs-nonsquare splits; the remaining 62 still collide. The aggregated quadratic mark is nonzero on exactly 61 classes, all genuine splits, missing another 29 detected by the full row table. Among the seven unsplit shapes none has nonzero quadratic mark (as forced). These are detection counts on the original projective classes, not a claim that all different shapes with equal marks have been separated.

Integer replay:
```python
from itertools import combinations_with_replacement
from collections import Counter
def canon(a, H=range(1,7)):
 return min(tuple(sorted(u*v%7 for v in a)) for u in H)
A={canon(a) for a in combinations_with_replacement(range(7),6) if any(a)}
qr={1,2,4}
def B(a,t):
 b=[0]*7
 for mask in range(1,64):
  def f(i):
   i%=7
   return (mask>>(i-1))&1 if i else 0
  m=mask.bit_count()
  w=(-1)**m
  for v in a:w*=f(t*v-1)-f(t*v)
  b[m]+=w
 return tuple(b)
hist=Counter(); split=full=quad=0
for a in A:
 T=[B(a,t) for t in range(7)]
 H=[u for u in range(1,7) if all(T[t]==T[u*t%7] for t in range(7))]
 hist[len(H)]+=1
 hit=canon(a,qr)!=canon(tuple(3*v%7 for v in a),qr)
 split+=hit
 full+=hit and all(u in qr for u in H)
 C=[sum((1 if t in qr else -1)*T[t][m] for t in range(1,7)) for m in range(7)]
 quad+=any(C)
 assert hit or not any(C)
assert (len(A),split,full,quad)==(159,152,90,61)
assert hist=={1:90,2:57,6:12}
```

Like the Smith grid image, this identifies the exact named read before quotienting. A remaining split invisible even to every t/m coefficient requires finer data (e.g. distinguishing subset order or adding a new physical mark). No assertion about the infinite signed reciprocal or LRC tail.

## Further exact named-bank refinement
Independent component-product replay matched every subset-summed row in all 159*7=1113 checks. Now retain each individual Boolean subset product before summing (all 64 masks and all seven t). Its scalar stabilizer size histogram is {1:144,2:11,3:3,6:1}. It detects **147 of the 152** genuine quadratic splits. The only five missed projective canonical classes are 111116, 111166, 111256, 111346, 001116; each has raw Boolean-table stabilizer {1,6}. These five already have equal support and edge-multiplicity parity under negation, so every Boolean product is identical. This gives a literal explanation for the final lost marks: on {−1,0,1}, any positive powers of equal parity agree.

A single nonboolean integer marking recovers all multiplicities exactly. Assign the seven named edge differences Δ_r=x_(r−1)−x_r in order r=0,...,6 as (17,7,5,−2,−3,−11,−13). They sum zero, so define consistent vertex values x=(0,−7,−12,−10,−7,4,17). The seven absolute differences are distinct primes. At t=1 the single product prod_r Δ_r^{m_r} has prime valuations exactly m_r. It therefore recovers the entire projective multiset WITH its scalar mark. Its absolute magnitude is at most 17^6. This is an explicit weighted observation, not a claim that the original Fourier problem supplies these artificial nonboolean values. It is the precise substitute needed if one wishes to distinguish the five Boolean-invisible splits.
