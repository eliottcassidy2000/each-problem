# S327: exact cheapest full-unit clock in the four-switch palette

Source [EQUAL_CLOCK_ORBITS](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session327_clock_orbits_and_activation_20261114/EQUAL_CLOCK_ORBITS.md). Pass 236, actual index 5385. Dec 24, 2026.

The source proves full unit coverage modulo 2^e3^f11^g at one exact physical clock using successive quotient orders (for M=19008: 720,2,2,2). That clock is very expensive. Optimize over actual ordinal combinations of all eight *unpadded* cores and singleton padding, rather than requiring fixed numbers of pre-padded binary switches.

The source's four rows correspond to:
* (73,1088),(85,1088)
* (5,32),(19,256)
* (13,104),(41,416)
* (23,296),(79,1184).

The respective odd Q factors are 17,1,13,37. Write a,c,d for fixed total counts of the first, third, fourth rows. Every clock in this alphabet is uniquely
`Q=1088^a 104^c 296^d 2^b`
with a,c,d,b nonnegative integers, because the three odd primes determine their three row counts, and remaining dyadic exponent determines b. This is a UNIQUE parameterization of Q, not necessarily of H or of the tournament source. A common base H=73^a13^c23^d is a unit at all three moduli of interest.

Set g_0=85/73, g_2=41/13, g_3=79/23 in the unit group modulo M. At this clock the possible H residues, up to the common unit base, are EXACTLY
`g_0^i g_2^j g_3^k 5^e 19^f, 0≤i≤a,0≤j≤c,0≤k≤d, five e+8f+2j+2k≤b.`
Here 'five e' means 5e. Necessity follows by multiplying actual core pairs. Conversely any such word fills the unused exponent with singleton padding. No cost for switching g_0, because both clocks are equal.

## Exact optimal full-residue algorithm

1. On units modulo M, use only generators 5 and 19 with costs 5 and 8; D(r) is the shortest-path distance from 1, infinity for unreachable residues. Dijkstra or a finite integer-distance dynamic program finds all D exactly, with backpointers.
2. To allow one more copy of any bounded ratio g with cost w, update the *whole* array simultaneously by D_new(r)=min(D(r),D(g^(-1)r)+w). Repeat c times for g_2,cost2; d times for g_3,cost2; a times for g_0,cost0. This exact min-plus convolution yields the minimum excess binary budget for each residue at that tuple. The smallest b affording complete unit coverage is max_r D_new(r); impossible if any infinity. The fixed common base unit only permutes residues.
3. Compare Q=1088^a104^c296^d2^b using exact integer arithmetic across all triples below a known upper bound. There are finitely many since all three bases >1. Once a feasible candidate below the bound is located, this search certifies global minimality within this raw-core ordinal alphabet. It does not enumerate arbitrary SCC types.

## Results, three actual target phase moduli

| M | units | optimum (a,c,d,b) | minimum exact Q | log10 Q |
|---|---:|---|---|---:|
|396|120|(1,0,1,65)|11881474070900027357659136|25.0748703|
|8712|2640|(3,2,3,97)|57245068220470898485806137100621706043399428112384|49.7577381|
|19008|5760|(3,5,5,99)|22567399059781422688432254866499856094303375345270203365720064|61.3534815|

Literal exhaustive triple search under exact integer upper bounds specified below checked respectively 370,2688,4371 triples; 50,144,135 feasible within bounds. The costs use every permitted unpadded choice and arbitrary singleton padding. All residues are attained at the stated Q, not merely most of them.

For comparison, staying in the original fixed-copy padded switch rows, exact exhaustive box coverage gives minimum vectors (1,5,5,1),(7,5,11,5),(5,9,11,11), respectively (row order 0,1,2,3), costs log10 Q=31.2466471,77.4743872,99.4741995. Even the fixed-copy optimum is a dramatic improvement over quotient tower order 720 in the phase modulus. The unpadded grammar reduces all three further. Nevertheless the best full clock at M19008 still has 62 decimal digits, utterly beyond the 30000 neighborhood.

## Standalone exact replay for the larger raw-core grammar

```python
from math import gcd
from heapq import heappush,heappop
for M,B in [(396,(0,1,1,80)),(8712,(5,3,3,100)),(19008,(5,6,5,100))]:
 U=[x for x in range(M) if gcd(x,M)==1]; idx={x:i for i,x in enumerate(U)}
 n=len(U); inf=10**8
 G=[85*pow(73,-1,M)%M,41*pow(13,-1,M)%M,79*pow(23,-1,M)%M,5,19]
 T=[[idx[g*x%M] for x in U] for g in G]
 D=[inf]*n; D[idx[1]]=0; pq=[(0,idx[1])]
 while pq:
  v,i=heappop(pq)
  if v!=D[i]: continue
  for k,w in [(3,5),(4,8)]:
   j=T[k][i]
   if v+w<D[j]: D[j]=v+w; heappush(pq,(v+w,j))
 def step(D,k,w):
  E=D[:]
  for i,v in enumerate(D): E[T[k][i]]=min(E[T[k][i]],v+w)
  return E
 def value(a,c,d,b): return 1088**a*104**c*296**d*2**b
 bound=value(*B); best=bound; arg=None; count=hit=0
 c=0; V=D
 while 104**c<=bound:
  d=0; W=V
  while 104**c*296**d<=bound:
   a=0; E=W
   while value(a,c,d,0)<=bound:
    count+=1; b=max(E)
    if b<inf:
     P=value(a,c,d,b)
     if P<=bound: hit+=1
     if P<best: best=P; arg=(a,c,d,b)
    a+=1; E=step(E,0,0)
   d+=1; W=step(W,2,2)
  c+=1; V=step(V,1,2)
 assert arg is not None
 print(M,arg,best,count,hit)
```

To replay the fixed-padded rows, use candidate upper vectors (1,5,5,1),(7,5,11,5),(9,7,11,9), respectively. Enumerate nonnegative vectors with Q=1088^a256^b416^c1184^d not exceeding that candidate and raw volume product(t_i+1)≥phi(M). Compute the exact product of the four ratio power sets modulo M; retain precisely those of cardinality phi(M) and minimize integer Q. The three candidate counts after volume filtering are 108,993,4653, and feasible counts 1,1,2.

Three archive lenses: S327 equal-Q power ratios, S322 physical dyadic factor bank, S298 Apéry shortest weighted paths. The improved resource-cost representation treats actual unpadded sources as weighted prime exponent registers, much like S323's optimal valuation-chain budget. No claim of optimality over other strong cores or completeness for an arbitrary prescribed absolute target.
