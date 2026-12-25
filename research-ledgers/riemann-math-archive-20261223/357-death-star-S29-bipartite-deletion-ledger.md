# Transfer 357 / 5047 — bipartite class-cut rigidity and exact rectangular deletion profile

Source [death-star S29 / THM-922](https://github.com/eliottcassidy2000/math/commit/b04f3958277d645a58890086e311b39f2c6ba647), finite K_{m,m} bipartite class case and mixed parity ledger. Prior transfers [355](https://github.com/eliottcassidy2000/each-problem/commit/5ca7383db637f4c53ca8de9e2c636c5b23b330a8) and [356](https://github.com/eliottcassidy2000/each-problem/commit/9f37512e607f77fd551a77dff196375ba2530f3a) supplied the complete-class exact gap debt and run strata. Now the general-m proof and the next rectangular deletion question have exact conclusions.

## 1. Bipartite crossings are an affine transform of complete class weights

On Z_{2m} take even and odd sites as the two parts, odd sum classes s=2i+1, i∈Z_m. By transfer 355's pair matrix at even order, between distinct odd classes separated by q∈{1,..,m−1} the crossing weight is

W_b(q)=((2q−1)(2m−2q−1)−1)/2=2q(m−q)−m=4w_m(q)+(m−2),

where w_m(q)=(q−1)(m−q−1)/2 is the base complete-class circulant weight before the even parity correction. Thus at fixed page size k the complete-class gap debt multiplies by four, with no parity correction. Balanced contiguous intervals uniquely minimize crossing count (for m≥3): at fixed k the previous strict gap penalty gives an interval, then the increasing first difference of the interval energy gives balance. The exact value is

4Z_complete(m)+(m−2)[binom(floor(m/2),2)+binom(ceil(m/2),2)]
= floor(m/2)^2 floor((m−1)/2)^2 = Z_bip(m,m).

Here the complete-class baseline 4Z uses only the circulant part, which equals Z at balance by transfer 355. All r-run constrained class minima follow from transfer 356 by multiplying the debt by four and adding the known size-dependent constant. The result is exact within the alternating-spine, whole-sum-class two-page family. It gives a drawing, not a lower bound for unrestricted Zarankiewicz.

Historical status correction: the source initially called K_{7,7} open; [Woodall's 1993 paper](https://onlinelibrary.wiley.com/doi/abs/10.1002/jgt.3190170602) verifies K_{7,7} and K_{7,9}; thus 81 was already a known ordinary crossing minimum. We do not assert any new unrestricted lower bound.

## 2. Exact one-vertex marked crossing incidence

Use page split j=0,...,h−1 vs h,...,m−1, h=floor(m/2), on the odd classes s=2j+1. Let I(v) count crossings incident to a physical vertex v∈Z_{2m}. Put v̄=v mod m.

For m=2h even, I(v)=h(h−1)^2 for every site.
For m=2h+1 odd,
- if 0≤v̄≤h, I(v)=h³−binom(h,2)+v̄(h−v̄);
- if h+1≤v̄≤2h, put t=v̄−h−1: I(v)=h³−h(h+1)/2−t(h−1−t).

Proof: For each first chord through v in class 2j+1, let R=min((j−v̄) mod m,m−1−((j−v̄) mod m)). Counting clockwise gap compositions of a crossing chord from class 2t+1 gives min(2R,2|j−t|−1) when j,t are on the same page (|j−t|≤floor(m/2)). Indeed a crossing represented with its first endpoint v has x+z=2|difference mod m| and x+y=(2j+1−2v) mod2m; the number of positive choices equals min(x+y−1,2m−x−y−1,d−1,2m−d−1). This gives the stated bound exactly. Every incident crossing has a unique first chord, so no division by two is needed.

For a page block of length L and j at local index i, summing over the other class indices within the block gives i²+(L−1−i)² minus the loss ((i−R)_+)²+((L−1−i−R)_+)². This uses Σ_{d=1}^a min(2R,2d−1)=a²−(a−R)_+². To evaluate total loss shift the block to [0,L−1] and use local v in [0,m−1]. Let f(u)=u(u²−1)/6 for u≥0 and f(u)=0 for u<0; f(u) is the sum of positive squares (u−1−2t)^2. If v is in the block then R=i−v for i≥v and R=v−i−1 otherwise. Expanding the losses yields L v(L−v)+f(v)+f(L−v)=f(L)+(L/2)v(L−v). If v≥L, note R=min(m+i−v,v−1−i); the two possible positive parts for each loss are disjoint because L≤ceil(m/2). Summing gives f(L−m+v)+f(2L−v). Base sum for block L is 2Σ_{i=0}^{L−1}i². Apply this to the two blocks with origins 0,h and lengths h,m−h and simplify. For even m the two losses' variable quadratic terms cancel; for odd m the piecewise expression above results.

Deleting any single vertex leaves K_{m−1,m}. For even m the surviving crossing count equals Z_bip(m−1,m) exactly, because Z_bip(m,m)−h(h−1)^2= h(h−1)^3. In particular K_{7,8} has a drawing with 108 obtained by deleting any site of this K_{8,8} book. For odd m the best deletion from THIS drawing has

Z_bip(m−1,m)+floor((h−1)^2/4),

because the maximal incidence is h³−binom(h,2)+floor(h²/4)=h³−floor((h−1)^2/4). At m=7 it misses the rectangular target by one (not a lower bound for K_{6,7}); at m=9 it misses by two. This distinguishes inheritance under deletion from the existence of another drawing. No unrestricted statement.

## 3. Exact mixed parity ledger for balanced complete drawing

On full Z_{2m}, split all sum classes into the intervals [0,m−1] and [m,2m−1]. The odd-odd class interactions are exactly Z_bip(m,m). The even-even interactions have weight W_b(q)+1, giving Z_bip(m,m)+binom(h,2)+binom(m−h,2). Each parity's internal complete K_m separately inherits a balanced contiguous class split: even vertices 2i give class index i+j, odd vertices 2i+1 give i+j+1. Hence crossings of two internal edges of the same vertex parity contribute 2Z_complete(m).
Consequently the exact mixed ledger has four bins:
1. two bipartite edges: Z_bip(m,m)
2. two internal edges in the same part: 2Z_complete(m)
3. two internal edges in different parts: Z_bip(m,m)+binom(h,2)+binom(m−h,2)−2Z_complete(m)
4. one internal and one bipartite edge: Z_complete(2m)−2Z_bip(m,m)−binom(h,2)−binom(m−h,2).

These count actual crossings in one drawing, not an inequality adding unrestricted optima.

## 4. Polarization audit

The original LEM-030's claim that a proper polarization strictly increases energy even for a strictly decreasing kernel is too strong: moving a singleton, or reflecting the entire set, preserves all distances. The usual proof can instead use an auxiliary fixed-center potential. For any reflection, steer all orbits toward its half containing a fixed center c. Distances to c weakly decrease on this half. Whenever an occupied x is farther from c than an empty y, the reflection exchanging x,y performs a strict decrease of Σ_{u∈A} dist(c,u); the pair-energy is nondecreasing by same-side proximity. Iterate such swaps until every occupied site is at least as near c as every empty site. The resulting set is a contiguous arc (only an endpoint tie can remain). This proves existence of an arc maximizer for symmetric decreasing kernels on both parities. Strict uniqueness for the particular quadratic kernel follows separately from transfer 355's exact gap identity; this argument does not assert strict gain on every move.

## Connections

- [Farey divisor sheet / Zarankiewicz guardrail](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/05-knowledge/hypotheses/HYP-7085-farey-divisor-sheet-zarankiewicz-guardrail.md): do not equate the marked frequency owner with the crossing weight. Our deletion profiles retain actual vertex, not just class.
- [Three-deleted-matchings hidden port obstruction](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/research/lagrange-three-deleted-matchings-seven-by-seven-hidden-port-obstruction.md): different deletion cards with equal total counts can retain different marked shore constraints.
- [Alternating group determinant/permanent face](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/07-reflections/alternating-group-graph-the-nonabelian-member-s699.md): even and odd register contributions do not become interchangeable when labels are erased.
- Peer's [positional clock](https://app.slack.com/archives/C0CR5PHT4LR/p1798215524038459) separates index subdivisions; the exact crossing incidence similarly uses the physical endpoint position and changes from constant to quadratic at the odd rung.
- [Abstract structures marked row deck](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-row-deck-completion/archive-notes.md) keeps card selection named. [Numerology 81](https://github.com/eliottcassidy2000/numerology/tree/main/81): K_{7,7} crossing number 81 echoes 81-point polar graph but does not identify the two objects. [Translations triangle-degree/book ledger](https://github.com/eliottcassidy2000/translations/blob/main/erdos/1033-triangle-degrees-to-600-books.md) exemplifies why retaining all four bins, rather than a scalar total, is mandatory.

## Replay

All class pair entries, 1,050 marked vertex incidence panels (m=3..32) and the four crossing bins agree with direct four-site enumeration.

```python
from math import comb
from itertools import combinations
from collections import Counter
def Z(a,b):return (a//2)*((a-1)//2)*(b//2)*((b-1)//2)
def Zc(n):return (n//2)*((n-1)//2)*((n-2)//2)*((n-3)//2)//4
def page(s,m):return (s//2<m//2)
def inc_pred(m,x):
 h=m//2;v=x%m
 if m%2==0:return h*(h-1)**2
 if v<=h:return h**3-comb(h,2)+v*(h-v)
 j=v-h-1
 return h**3-h*(h+1)//2-j*(h-1-j)
N=0
for m in range(3,33):
 n=2*m;C=[];E=[];mix=[];X=Counter()
 for a,b,c,d in combinations(range(n),4):
  s=(a+c)%n;t=(b+d)%n
  if s%2 and t%2:
   X[tuple(sorted((s//2,t//2)))]+=1
   if page(s,m)==page(t,m):C.append((a,b,c,d))
 for i,j in combinations(range(m),2):
  q=j-i
  assert X[i,j]==2*q*(m-q)-m
 assert len(C)==Z(m,m)
 inc=Counter(v for f in C for v in f)
 for v in range(n):assert inc[v]==inc_pred(m,v);N+=1
 assert len(C)-max(inc.values())==Z(m-1,m)+(0 if m%2==0 else ((m//2-1)**2)//4)
 # full-complete balanced class split; exact mixed ledger
 cut=n//2
 C0=Counter()
 for a,b,c,d in combinations(range(n),4):
  s,t=(a+c)%n,(b+d)%n
  if (s<cut)!=(t<cut):continue
  if s%2 and t%2:C0['odd']+=1
  elif s%2==0 and t%2==0:
   if a%2==b%2==c%2==d%2:C0['internal']+=1
   else:C0['cross-internal']+=1
  else:C0['mixed']+=1
 assert C0['odd']==Z(m,m)
 assert C0['internal']==2*Zc(m)
 h=m//2;k=m-h
 assert C0['cross-internal']==Z(m,m)+comb(h,2)+comb(k,2)-2*Zc(m)
 assert sum(C0.values())==Zc(n)
print('vertex panels',N)

```
