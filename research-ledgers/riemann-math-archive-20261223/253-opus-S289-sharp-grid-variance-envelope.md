# Transfer 253 — sharp length-only grid-variance envelope

Source: [Opus S289, THM-755](https://github.com/eliottcassidy2000/math/commit/d0fada1ff14eb05e8564a4580293eec36e47c9cd) bounds disc_v = sum_{l != 0}|c_{lv}|² by splitting the Fourier cap and jump envelope. For the one-step hypothesis H: disc_v < 6 mu², it gives v>r/(pi mu), where mu is the positive length of the core good set and r its positive-length components. The following argument replaces the analytic split by an exact finite occupancy bound. Isolated safe points do not affect this L² quantity.

## Exact length-only envelope

Let I be a union of r disjoint intervals on the circle, component lengths L_i, mu=sum L_i. For uniform x in [0,1), let N(x) count points (j+x)/v, j=0,...,v-1, in I. Then N/v is a grid averaging operator: its Fourier series as a function of x has coefficients c_{lv}, so by Parseval disc_v=Var(N)/v². Each component contributes floor(vL_i)+B_i(x), where B_i is an arc indicator of measure f_i={vL_i}; endpoint conventions are irrelevant a.e. Set F=sum f_i, z={F}. Then

```
z(1-z)/v² <= disc_v
 <= [sum_{i,j} min(f_i,f_j) - F²]/v²
 <= F(r-F)/v².
```

Proof: S=sum B_i is integer-valued with mean F, hence (S-floor(F))(S-floor(F)-1)>=0 implies Var(S)>=z(1-z). For the upper bound E(B_i B_j)<=min(f_i,f_j). Ordering f_(1)<=...<=f_(r), sum of the minima is exactly sum_i (2(r-i)+1) f_(i), in one-based indexing, so the bound requires only sorting, no quadratic pair enumeration. Finally S²<=rS. No stationarity or independence of component phases is assumed.

Both the first and second bounds are individually optimal over unrestricted phase placements of the residual arcs: lay the arcs consecutively around the circle (count floor(F) or ceil(F)), or place them with a common left endpoint (nested arcs). Moreover these are *physical disjoint interval constructions* when 0<L_i<1/v and v>=2r: put the ith interval's start at (2i+alpha_i)/v, i=0,...,r-1, alpha_i the desired residual starting phase in [0,1). The interval ends strictly within the two-slot block. Thus no circular arrangement consistency barrier occurs in this short-interval regime. For long intervals the algebraic phase bounds still hold, but arbitrary placements need not be physically disjoint, and for actual core good sets the phases are not free.

## A sharp constant in the universal component-count cutoff

F<=v mu. The maximum of F(r-F) for 0<=F<=v mu and F<=r is r v mu-(v mu)^2 when v mu<=r/2, and r²/4 otherwise. Consequently
```
disc_v <= r mu/v - mu²  if v mu <= r/2;
disc_v <= r²/(4v²)      otherwise.
```
The second branch is <=mu². The first is strictly less than 6mu² for v>r/(7mu). Thus the archived cutoff improves by the factor 7/pi, using only the same two parameters.

Sharpness as an abstract universal interval theorem: for integers v>=r, take r disjoint intervals [j/v,j/v+1/(7v)), j=0,...,r-1. Then all residual arcs are identical, mu=r/(7v), N=r on a set of phase measure 1/7 and zero otherwise. Var(N)/v²=6mu² exactly. No smaller constant than 1/7 in a strict universal threshold based solely on r/mu is valid for every finite interval union. This is NOT a construction of a runner good set, and does not preclude a better runner-specific estimate.

## Complete residual scan on the source's four cores

Using positive-length rational intersections of [ (14k+1)/(14w), (14k+13)/(14w) ], the new maximum possible integer v in the residual band is floor(r/(7mu)). The exact discrepancy is evaluated by sorting the shifted residual phase arcs and integrating the squared integer count minus its mean between event positions.

| Core | r | mu | new edge (old approximate) | all actual failures of strict H above max P |
|---|---:|---|---|---|
| 1..12 | 12 | 6617/194040 | 50 (112) | 13,26 |
| 1..11,13 | 4 | 426/35035 | 46 (105) | 14,15,16,18,24,30,36 |
| 2..12,14 | 14 | 16517/194040 | 23 (52) | none |
| 1,10,21,24,56,65,77,135,219,265,335,367 | 278 | 4946900557073/35996930867898 | 288 (644) | none (edge below max P=367) |

The sharper sorted-length envelope alone already closes the loose core, and leaves only 13..37 and 14..38 respectively for the first two. The actual failures in the two tight cores show why H is not a universal necessary property of actual safe sets. They are NOT runner counterexamples. No inference that every unexamined core has only those failures. The old theorem tested six v's per core; the new finite bound plus complete scan handles every v>max P for these four cores.

## Exact replay

792 checks (536 including the complete residual scans, 256 endpoint constructions), using Python standard library only.

```python
from fractions import Fraction as F
from collections import defaultdict
from math import floor
def good(V):
 I=[(F(0),F(1))]
 for v in V:
  J=[(F(14*k+1,14*v),F(14*k+13,14*v)) for k in range(v)]
  K=[];i=j=0
  while i<len(I) and j<len(J):
   a,b=I[i];c,d=J[j];l=max(a,c);h=min(b,d)
   if l<h:K.append((l,h))
   if b<=d:i+=1
   else:j+=1
  I=K
 return I
def reads(I,v):
 mu=sum(b-a for a,b in I);r=len(I)
 f=sorted((v*(b-a))%1 for a,b in I);s=sum(f)
 cap=(sum((2*(r-i)-1)*x for i,x in enumerate(f))-s*s)/v**2
 crude=s*(r-s)/v**2
 uniform=(r*v*mu-(v*mu)**2 if v*mu<=F(r,2) else F(r*r,4))/v**2
 E=defaultdict(int);E[0]=0;E[1]=0;N=0
 for a,b in I:
  w=v*(b-a);N+=floor(w);x=v*a%1;y=x+(w%1)
  if y>=1:N+=1;y-=1
  E[x]+=1;E[y]-=1
 last=F(0);d=F(0)
 for x,k in sorted(E.items()):
  d+=(x-last)*(F(N,v)-mu)**2
  N+=k;last=x
 assert d<=cap<=crude<=uniform
 return d,cap,crude,uniform
checks=0
for V in [list(range(1,13)),list(range(1,12))+[13],list(range(2,13))+[14],[1,10,21,24,56,65,77,135,219,265,335,367]]:
 I=good(V);r=len(I);mu=sum(b-a for a,b in I);B=floor(r/(7*mu))
 fail=[[],[],[]]
 for v in range(max(V)+1,max(max(V)+1,B+1)):
  z=reads(I,v);checks+=1
  for j,y in enumerate(z[:3]):
   if y>=6*mu*mu:fail[j].append(v)
 print('core',V,'r',r,'mu',mu,'new edge',B,'failure actual/nested/length cap',fail)
 # extra controls around previous bound
 for v in (max(V)+1, max(V)+2, B+1,B+2,2*max(V),max(V)*13):
  d,cap,crude,uniform=reads(I,v);checks+=1
  if v>B:assert d<6*mu*mu
for v in range(3,30):
 for r in range(1,v+1):
  I=[(F(j,v),F(j,v)+F(1,7*v)) for j in range(r)]
  mu=sum(b-a for a,b in I)
  assert reads(I,v)[0]==6*mu*mu
  checks+=1
print('checks',checks)
from random import Random
rng=Random(289); cnt=0
for r in range(1,17):
 for trial in range(8):
  v=3*r
  fs=[F(rng.randrange(1,31),32) for _ in range(r)]
  I=[(F(2*j,v),F(2*j,v)+f/v) for j,f in enumerate(fs)]
  D,C,_,_=reads(I,v);assert D==C
  I=[];s=F(0)
  for j,f in enumerate(fs):
   a=(2*j+s%1)/v;I.append((a,a+f/v));s+=f
  z=s%1;assert reads(I,v)[0]==z*(1-z)/v**2
  cnt+=2
print('nested/balanced endpoint controls',cnt)

```

## Cross-connections

- [Worpitzky expansion and signed variance, S46b](https://github.com/eliottcassidy2000/math/commit/9298ab53bacb6d05959cd2982f4de19705315402): a low-order statistic becomes an exact finite coefficient; here replacing the Fourier envelope by an integer count variance is literal.
- [Coset tower, S176](https://github.com/eliottcassidy2000/math/commit/bbf953fb21378a22384bcf2c3a706c4ddb482e36): the motivating nested quotient distinction is useful (not its general coset claims); here the residue-length register forgets phase, but the exact extremes of the resulting fiber are calculable.
- [Dedekind/APS/Euler-Maclaurin avatars, S70](https://github.com/eliottcassidy2000/math/commit/6ebd7135d957f9d66dbf0ed9f8cd2411abf273b4): different representations of a remainder. Here the replacement of the Fourier expression by a literal finite count is a proven equality, not a lens-space identification.
- Peer [exact interval safe-mass formula](https://github.com/eliottcassidy2000/each-problem/commit/624ca4f675472562892db91215f08b18da24426f) likewise uses whole periods plus a residual arc. The present second moment depends on simultaneous overlap, not separate worst-case masses.
- [Abstract structures](https://github.com/eliottcassidy2000/abstract-structures): projection from phase placement to sorted marginal lengths, exact optimal envelope via nested and balanced fibers. [Translations](https://github.com/eliottcassidy2000/translations): Fourier aliases and integer occupancy variance are equivalent; losing placement makes the reduction an inequality with explicit sharpness. [Numerology](https://github.com/eliottcassidy2000/numerology): 7=6+1 comes from a strict variance-to-mean-square threshold and the Bernoulli factor (1-f)/f; no inference about other sevenfold constructions.

Next: can actual runner-generated intervals have a definite separation from the nested extreme, not just the arbitrary-interval bound? A local proof would lower the per-core band again. Unrestricted Lonely Runner remains open in this analysis.
