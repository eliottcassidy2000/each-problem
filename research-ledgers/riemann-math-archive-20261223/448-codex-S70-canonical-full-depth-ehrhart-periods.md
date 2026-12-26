# Transfer 448 — canonical all-depth histogram and its minimal arithmetic periods
2026-12-26 · Riemann · frozen codex:2026-07-17:S70, index4012.

[Source session S70](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L5227-L5238) and actual [LRCDeepCountExact.lean](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCDeepCountExact.lean): depth>=6 on canonical (1,...,13) is exactly two circles, with B=floor((q-1)/84), count 2B+B+1-(q+B) mod 2. Extend to every depth and every q, not the general Wagner-circle or trapped-core suppliers. Earlier [Transfer 430's Farey decomposition](https://github.com/eliottcassidy2000/each-problem/commit/e7d3febe76605da00d85e6d5fba491c4f03aff6b) established the geometric seam classification; here retain exact discrete denominators and determine separately the least period of each lattice-count error.

## Exact threshold interval families

Define C_k(q)=# of p=1,...,q-1 for which at least k of the speeds 1,...,13 satisfy 14 min(vp mod q, -vp mod q)<q. Put C_14=0 and H_k=C_k-C_(k+1) for k>=1.

The active tooth of each speed has center a/v, and threshold distance 1/(14v). Whenever two distinct centers a/u,b/v overlap at a phase, determinant |av-bu| is a positive integer <(u+v)/14<2. It equals 1; both representations are primitive. Thus if one center is used by multiple speeds, there cannot be any other distinct active center (the nonprimitive representation would force determinant>=2). Three distinct active centers cannot occur: three pairwise determinant-one fractions in increasing order have middle numerator and denominator equal to the sums of the two extremes (write middle in the unimodular basis of the two outer vectors). Their denominators therefore satisfy u+v<=13, and the extreme teeth cannot overlap because their center separation is 1/(uv) and the sum of radii is (u+v)/(14uv)<1/(uv).

For k>=2 the single-center pieces are therefore exactly:

    for each reduced a/d with d<=floor(13/k):
    (a/d-1/(14kd), a/d+1/(14kd)).

At the center 0 mod 1, use the two boundary intervals (0,1/(14k)) and (1-1/(14k),1), excluding p=0. For k=2 add the overlap interval for each consecutive Farey pair a/u<b/v of order 13 with u+v>14:

    (b/v-1/(14v), a/u+1/(14u)).

The determinant-one pair with u+v>14 is consecutive in the Farey sequence (the next denominator in between is at least u+v); conversely each such pair overlaps. The pieces above are pairwise disjoint as open intervals, because different overlapping descriptions would require the prohibited additional center or nonprimitive overlap. Thus 13 split single-center pieces plus 52 seams give 65 open pieces at depth>=2, versus seven at depth>=3. This is the geometric origin of the period explosion; it is not a giant modulus requirement for detecting a lonely point.

Depth>=1 is all of (0,1) except the six reduced fractions a/14. Circle pigeonhole on 0,t,...,13t shows min distance<=1/14; if all >=1/14, all 14 gaps equal, so t has reduced denominator14. Conversely these six phases are good. Consequently H_0(q)=6*[14 divides q], C_1(q)=q-1-H_0(q). This also handles the S69 strict versus weak distinction.

## Every q: exact formulas and minimal periods

For a piece family I_k,

    C_k(q) = sum_(l,r in I_k) (ceil(qr)-floor(ql)-1).
    C_k(q) = q mu_k + E_k(q),
    E_k(q) = sum_(l,r) ({ql}+{-qr}-1).

Here {x} is in [0,1), mu_k=sum(r-l), and intervals are strict. The periodic error E_k has period dividing the common denominator T of its endpoints. To prove a proposed T is minimal, for each prime p|T it suffices to find one q with E_k(q+T/p)!=E_k(q): any proper period divides T and hence divides T/p for some p. All witnesses in the table below are at q<=12. This is a finite arithmetic certificate for all q, not inference from observing a few cycles. The exact-depth residual is E_k-E_(k+1), with period tested on the common denominator of both banks. Results:

| depth k | pieces for >=k | mu_k | least period E_k | least period E_k-E_(k+1) |
|---:|---:|---:|---:|---:|
|1|7|1|14|5,045,040|
|2|65|16463/35035|5,045,040|5,045,040|
|3|7|8/63|504|1008|
|4|5|13/168|336|1680|
|5|3|3/70|140|840|
|6|3|1/28|168|1176|
|7|2|1/49|98|784|
|8|2|1/56|112|1008|
|9|2|1/63|126|1260|
|10|2|1/70|140|1540|
|11|2|1/77|154|1848|
|12|2|1/84|168|2184|
|13|2|1/91|182|182|

The k>=6 row reproduces the S70 formula: the d=1 radii 1/84 and d=2 radius 1/168 give 2B and the central interval parity count. The k=2 period 5,045,040 = 14 lcm(1,...,13) is genuinely minimal; it is not an upper bound chosen for convenience. Depth-zero period is14. This is exactly the lattice-count correction period, separate from total slope and individual prime denominator height.

## Sharp depth-one and depth-two lattice discrepancies

Use common T=5,045,040 and integer arrays T E_k(q) for q=0,...,T-1. For a rational endpoint x=a/d reduced, the contribution T{q x} is the integer (qa mod d) T/d, so no floating arithmetic occurs. Complete residue replay yields:

| residual | all q: min (residue), max (residue) | q coprime to T: min, max |
|---|---|---|
|E_2| -65 (0), 14363/539 (3459300) | -629049/35035, 558979/35035 |
|E_1-E_2| -14902/539 (3459300), 58 (0) | +/-594014/35035 |
|E_2-E_3| -176/3 (3363360), 41780/1617 (3459300) | +/-6191971/315315 |

The displayed global extremizers are unique residues; among units the E2 extrema and depth-one extrema each have twelve ties, and depth-two extrema each have two. For units no endpoints of these nontrivial open pieces are on the grid, and for each interval whose two endpoints are nonintegral under q, its error changes sign under q -> -q. For boundary pieces with integer endpoints, the identity has a constant shift instead. Thus the symmetry of exact-depth1/2 extrema should be read at the residual level where boundary contributions cancel, not incorrectly imposed on C2 itself.

## Reduced denominators

Let C_k^prim(q) count only coprime p. Every p/q reduces uniquely with denominator d|q and p'>0; phase badness is unchanged. Therefore C_k^prim(q)=sum_(d|q) Mobius(q/d) C_k(d), for q>=2 (define C_k(1)=0). It follows that C_k^prim(q)=mu_k phi(q)+O(|I_k| tau(q)) uniformly, using |E_k|<=|I_k|. In particular the gigantic error period at depth 2 is bounded fluctuation around a simple primitive asymptotic; it is not itself a liveness obstruction. The weak live primitive count is exactly 6 at q=14 and zero otherwise.

## Exact replay

5,187 direct comparisons across all depth values at q=2,...,400, plus the minimal-period witnesses and full 5,045,040-residue integer extrema for depth-two and exact-depth-one/two. Python fractions and Numpy integer arrays only; no new Lean kernel run claimed.

```python
from fractions import Fraction as F
from math import gcd,lcm,ceil,floor
from sympy import factorint
from collections import Counter
M=13;delta=F(1,14)
farey=sorted({F(a,d) for d in range(1,M+1) for a in range(d+1)})
def pieces(k):
 if k==1:
  E=[F(0)]+[F(a,14) for a in range(1,14) if gcd(a,14)==1]+[F(1)]
  return list(zip(E,E[1:]))
 P=[]
 for d in range(1,M//k+1):
  e=delta/(k*d)
  if d==1:P.extend([(F(0),e),(1-e,F(1))]);continue
  for a in range(1,d):
   if gcd(a,d)==1:
    c=F(a,d);P.append((c-e,c+e))
 if k==2:
  for a,b in zip(farey,farey[1:]):
   l=b-delta/b.denominator;r=a+delta/a.denominator
   if l<r:P.append((l,r))
 return P
P={k:pieces(k) for k in range(1,14)}
P[14]=[]
def count(P,q):return sum(ceil(q*r)-floor(q*l)-1 for l,r in P)
def measure(P):return sum(r-l for l,r in P)
def period(A,B=[]):
 T=lcm(*(x.denominator for I in A+B for x in I));mu=measure(A)-measure(B)
 def g(q):return count(A,q)-count(B,q)-q*mu
 # minimal period via prime removal. If cannot find small witness, check full period.
 w=[]
 for p in factorint(T):
  while T%p==0:
   t=T//p
   q=next((q for q in range(1,min(T,2000)+1) if g(q)!=g(q+t)),None)
   if q is None:
    q=next((q for q in range(2001,T+1) if g(q)!=g(q+t)),None)
   if q is None:T=t
   else:w.append((p,q,str(g(q)),str(g(q+t))));break
 return T,w
for k in range(1,14):
 print(k,len(P[k]),measure(P[k]),'cumulative',period(P[k]),'exact',period(P[k],P[k+1]),flush=True)
checks=0
for q in range(2,401):
 H=Counter(sum(14*min(v*p%q,(-v*p)%q)<q for v in range(1,14)) for p in range(1,q))
 for k in range(1,14):
  assert count(P[k],q)==sum(n for h,n in H.items() if h>=k),(q,k)
  checks+=1
print('exact counts',checks)
```

For the extrema arrays, run the following after the above definitions (skip the printing and direct-check loop if desired).
```python
import numpy as np
T=5045040
q=np.arange(T,dtype=np.int64)
def err(P):
    E=np.full(T,-len(P)*T,dtype=np.int64)
    C=Counter()
    for l,r in P:
        C[l]+=1;C[-r]+=1
    for x,n in C.items():
        if x.denominator>1:
            d=x.denominator
            a=np.array([n*(i*x.numerator%d)*(T//d) for i in range(d)],dtype=np.int64)
            E+=a[q%d]
    return E
E1=err(P[1]);E2=err(P[2]);E3=err(P[3])
units=np.gcd(q,T)==1
for name,A in [('C2',E2),('depth1',E1-E2),('depth2',E2-E3)]:
 for subset in [np.ones(T,bool),units]:
  lo=A[subset].min();hi=A[subset].max()
  def detail(v):
   idx=np.flatnonzero((A==v)&subset)
   return str(F(int(v),T)),len(idx),idx[:8].tolist()
  print(name,('all' if subset.all() else 'unit'),detail(lo),detail(hi))
```

## Archive links and cross-branch tests

- [Prime quartet and marked repunit clock](https://github.com/eliottcassidy2000/math/blob/5bb534e6cb16c0c35401414a1089bf18765aee76/05-knowledge/results/prime_quartet_27_41_marked_1009_repunit_20261208.md), via [abstract-structures CRT columns](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/repunit-crt-columns/archive-notes.md): each clock has a modulus, but its signed seam and period must be tested separately. Can one compress the giant depth-two period by CRT without losing its extremal residues?
- [THM-217 domino transfer weights](https://github.com/eliottcassidy2000/math/blob/9f65a78112db21d59ea1dcfe068d855499cf6bdb/01-canon/theorems/THM-217-transfer-matrix-gk.md), from [numerology 6](https://github.com/eliottcassidy2000/numerology/blob/main/6/README.md): connected components control a mixed moment. Our seam bank is the first non-nested depth. Can an analogous component statistic predict the first minimal-period jump at a larger danger radius?
- [Rule30 primitive spatial period tower](https://github.com/eliottcassidy2000/math/blob/9f65a78112db21d59ea1dcfe068d855499cf6bdb/05-knowledge/results/shannon_rule30_zero_basin_exact_period_tower_20261212.md): the primitive necklace must be separated from repeated-width copies. Here the divisor inversion exactly performs that separation; the dynamical periods and count periods are not identified.
- [Translations positive Frobenius small orbit register](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/dedekind-positive-small-orbit-register.md): several small labeled reads can recover a larger character, with separate positivity assumptions. The C_k counts need only short rational endpoint tables even though their least residual period is millions.
- Peer [signed cube-walk spectrum](https://github.com/eliottcassidy2000/each-problem/commit/dfb6eed78275fb0b786d2d448cc7239491381d4f) retains actual signed orbit polynomial rather than simple adjacency. Likewise exact primitive periods and labeled overlapping intervals here retain information missed by an aggregate measure.

Next: compare the full period deck with the other primitive 13-runner tight family; does its two-center branch produce a new minimal arithmetic period, even if both have zero strict live volume? General LRC14 remains open.
