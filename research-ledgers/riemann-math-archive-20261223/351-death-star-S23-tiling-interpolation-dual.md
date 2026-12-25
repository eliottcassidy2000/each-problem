# Transfer 351 / 5047 — interpolation degree of Hamiltonian-path tiling fibers

Source: [death-star S23](https://github.com/eliottcassidy2000/math/commit/8c34c1dcaffc2b2c4e73b2121d4be5de83c4b70c).
The dilation law was transferred in the preceding two sessions; merging parallel edges counts *event* copies, not necessarily different endpoint classes, and the converse doublet detector is not valid in general (transfer 349). Here we close the named n=6 diagonal-degree census and extend it to n=7 and arbitrary ordinal joins.

## Exact marked obstruction, not a scalar degree estimate

For nonempty W⊂F₂^m let r_j(W) be the rank of squarefree monomial evaluations of degrees ≤j. Write d(W)=min{j:r_j=|W|}. Extend any relation on W by zero outside W. The orthogonal complement of RM(j,m) is RM(m−j−1,m): on the whole cube the product of monomials of total degree less than m sums to zero in F₂, and the dimensions sum to 2^m. Thus the relation space on W at degree j is precisely the low-degree functions of degree ≤m−j−1 supported in W. In particular d(W)=m−min{deg f:0≠f, supp f⊂W}. This is an exact reversible *support* translation, not an inference from the number of points. The minimum weight bound for nonzero degree-r Boolean polynomials is 2^(m−r), by induction splitting on the last bit: if the two restrictions differ, their sum has degree ≤r−1 and every nonzero sum position contributes at least one; if equal, double the induction bound. Hence d(W)≤floor(log₂|W|). The dimension lower bound from S23 remains valid but is often nonsharp.

## All tiling classes through order 7

Fix a directed Hamilton path 0→1→…→n−1. Coordinates are pairs (i,j) with j≥i+2 in lexicographic order; bit 1 reverses i→j. The class W of any mask x is exactly the distinct masks obtained from all directed Hamilton paths of x by relabeling along that path. Successively take the least remaining mask and remove its whole W; this enumerates all classes without canonical-labeling heuristics. The converse operation reverses the path and permutes coordinate indices; it is not the bitwise complement (which keeps the original path).

n | classes | d=0,1,2,3,4 | above dimension lower bound | nonsingleton with zero silent edges
---|---:|---|---:|---:
5 | 12 | 4,2,6 | 2 | 4
6 | 56 | 6,6,37,7 | 18 | 25
7 | 456 | 9,14,254,175,4 | 141 | 260

In all 33,856 masks (64+1024+32768), the classes partition and the bound e(W)≤d(W)|W| holds. Equality only on singletons at these orders (4,6,9 respectively). Four order-7 degree-four classes are self-converse; this is a census fact, not a universal self-converse criterion. At order six, least masks 45 and 90 have the same size 29, same path count 29, same score multiset (1,2,2,3,3,4), both self-converse, yet degree 3 vs 2. At order seven, least masks 77 and 133 are a stronger collision: both have 29 masks, 29 Hamilton paths, scores (0,2,3,3,4,4,5), six cyclic triples, non-self-converse, and *zero* silent edges. Their rank profiles are (1,11,28,29) and (1,11,29).

For mask 77 the unique quadratic relation has support
77,166,621,705,1067,1199,1607,1668,4196,4296,4611,4840,5153,5346,5642,5774.
The 16 marked points have zero sum of every monomial through degree two mod 2, but no cubic relation survives. This gives an explicit deficient-rank witness even though the silent-edge graph is empty. The replay below enumerates the fibers; the displayed relation can also be checked by directly summing each of 121 monomials.

## Arbitrary amplification (proved)

For tournaments T,U, direct every cross arc T→U. Every Hamilton path is a path of T followed by a path of U, as one cannot return from U. Hence W(T→U) is a Cartesian product W(T)×W(U) in independent coordinates, with all cross coordinates fixed. The filtration of functions of degree ≤j on a product is the sum of tensor products of the two filtrations whose degree bounds add to ≤j. Choose bases adapted to each nested filtration; the tensor basis is adapted to the product filtration. Consequently d(T→U)=d(T)+d(U). In particular the k-fold ordinal joins of 77 and of 133 share scores (the block shifts are identical), have exactly 29^k Hamilton paths and 29^k masks, and zero silent edges, but diagonal degrees 3k vs 2k. Their converse status remains non-self-converse: ordered strongly connected component factors must match their reversed converses, and each repeated original has a different converse type. This last status is not needed for the obstruction. No claimed strong-tournament amplification or Chan–Pak extremal result.

## Cross-archive lenses and bridges

- [Matching-complex spectral/Reed–Muller codes](https://github.com/eliottcassidy2000/math/blob/f1f9857949aa473ff41cbebb84cf47501201f9f3/05-knowledge/results/matching_complex_spectral.out): can the dual *supported* code reveal the missing orientation relation rather than just ambient RM dimension?
- [Vandermonde-tail polygonal/polyhedral ladder](https://github.com/eliottcassidy2000/math/blob/f1f9857949aa473ff41cbebb84cf47501201f9f3/03-artifacts/drafts/vandermonde-tail-polygonal-polyhedral-2026-07-15-S313.md): can an adapted filtered basis separate the tensor degree from its scalar count, as it does here?
- [Hereditary module shattering](https://github.com/eliottcassidy2000/math/blob/f1f9857949aa473ff41cbebb84cf47501201f9f3/05-knowledge/results/module_shattering_lines_carousel_finite_field_20261026.md): a named module boundary survives the ordinal join chart but not necessarily the complement-line operation; can a strongly connected replacement preserve the tensor filtration?
- Peer [Clifford marked lift threshold](https://github.com/eliottcassidy2000/each-problem/commit/05237ec082a5789a1e28f7b63236442b2322464c): quadratic sign feasibility depends on the actual fiber directions, whereas here the dual relation supported on an actual tiling fiber witnesses quadratic rank failure. Not the same quadratic form.
- [Abstract structures](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/structural-backfill.md): marked row-deck and edit-cube perspectives; add a dual support witness instead of an unmarked dimension.
- [Numerology 16](https://github.com/eliottcassidy2000/numerology/tree/main/16): the 16-point support echoes the dodecahedral h-vector entry 16, but no equality of mechanisms.
- [Translations](https://github.com/eliottcassidy2000/translations): the reversible rank/dual-support translation retains the missing information in the same spirit as the marked quadratic registers, not a reduction to GRH.

## Exact replay

```python
from itertools import permutations,combinations
from collections import Counter,defaultdict
from math import comb
def rank(rs):
 b={}
 for x in rs:
  while x:
   h=x.bit_length()-1
   if h in b:x^=b[h]
   else:b[h]=x;break
 return len(b)
def diag(W,m):
 rows=[];R=[]
 for d in range(m+1):
  for c in combinations(range(m),d):
   s=sum(1<<i for i in c)
   rows.append(sum(1<<j for j,x in enumerate(W) if x&s==s))
  R.append(rank(rows))
  if R[-1]==len(W):return d,R
def census(n):
 tiles=[(i,j) for i in range(n) for j in range(i+2,n)]
 m=len(tiles);todo=set(range(1<<m));P=list(permutations(range(n)));hist=Counter();exceptions=[];groups=defaultdict(list);rows=[]
 while todo:
  x=min(todo); T=[[False]*n for _ in range(n)]
  for i in range(n-1):T[i][i+1]=True
  for k,(i,j) in enumerate(tiles):T[i][j]=not bool(x>>k&1)
  for i in range(n):
   for j in range(i+1,n):T[j][i]=not T[i][j]
  W=sorted({sum((not T[p[i]][p[j]])<<k for k,(i,j) in enumerate(tiles)) for p in P if all(T[p[i]][p[i+1]] for i in range(n-1))})
  assert x in W and set(W)<=todo
  todo.difference_update(W)
  h=sum(1 for p in P if all(T[p[i]][p[i+1]] for i in range(n-1)))
  d,R=diag(W,m); size=len(W)
  score=tuple(sorted(map(sum,T)));c=comb(n,3)-sum(comb(a,2) for a in score)
  U=set(W);e=sum((w^(1<<k)) in U for w in W for k in range(m))//2
  sc=sorted((w^((1<<m)-1)) for w in W)==W # not actual converse: reversed path transform
  rev=[tiles.index((n-1-j,n-1-i)) for i,j in tiles]
  conv=lambda w:sum(((w>>i)&1)<<rev[i] for i in range(m))
  sc=sorted(map(conv,W))==W
  # converse is affine coordinate permutation, not bitwise complement
  assert d<=size.bit_length()-1 and e<=d*size
  lower=next(i for i in range(m+1) if sum(comb(m,j) for j in range(i+1))>=size)
  hist[d]+=1
  if d>lower: exceptions.append((x,size,h,c,d,lower,R,score,sc,e))
  groups[(size,c,score,sc)].append((x,d,e,R))
  rows.append((x,size,h,c,score,sc,d,e,R))
 print(n,'classes',len(rows),'hist',sorted(hist.items()),'noncounting',len(exceptions),'silent0 nonsingle',sum(e==0 and s>1 for x,s,h,c,scor,sc,d,e,R in rows), 'tight',sum(e==d*s for x,s,h,c,scor,sc,d,e,R in rows))
 print('exceptions',exceptions[:15])
 print('same marks different d', [(k,v) for k,v in groups.items() if len(set(x[1] for x in v))>1][:8])
 print('max d', [r for r in rows if r[6]==max(hist)][:8])
 print('SC table',Counter((a[5],a[6]) for a in rows))
 return rows
if __name__=='__main__':
 for n in (5,6,7):census(n)

```
