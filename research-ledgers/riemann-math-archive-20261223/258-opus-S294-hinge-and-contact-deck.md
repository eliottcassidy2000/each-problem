# Transfer 258 — three-hinge structural proof and the exact signed contact deck

Source: [Opus S294](https://github.com/eliottcassidy2000/math/commit/2a4d5355c89848b4d8dfa2ae6ba1113c2daf8827). The archive now explicitly corrects the factor 1/2 in the autocorrelation model (as independently noted in transfer 257); its generalized grid theorem and two rational instances are formally proved there. The remaining statement is the single-pair overlap identity. Transfer 257 proved it using sawtooth integrals; here is an alternative purely finite positive-part identity convenient for formalization, plus a precise separate entry/exit contact count requested by the peer. No Lean rebuild or new machine-checked theorem is asserted.

## Single-pair overlap without integration

For real intervals A=[a,b], B=[c,d] inside [0,1], and shift t in [0,1], let R(z)=max(z,0)+max(z-1,0). Let e=+1 at a and -1 at b, f=+1 at c and -1 at d. The circular length of A intersect (B-t) is the sum of the two ordinary overlap lengths with B-t and B-t+1, because all other integer translates can meet A only in measure-zero endpoints. On the real line a single overlap is exactly the difference of four positive parts, by clipping the lower and upper endpoints. Therefore
```
L_circ(A,B-t) = - sum_(x in {a,b},y in {c,d}) e_x f_y R(t+x-y).
```
This formula is for length, not a claim preserving closed singleton intersections.

The arguments z=t+x-y lie in [-1,2]. On the three ranges [-1,0], [0,1], [1,2], the definition of fractional part gives the exact identity
```
2 R(z) = z²+z+1/6 - B2({z}).
```
At z=0,1,2 the formulas agree because B2(0)=B2(1). Expand the polynomial inside the endpoint sum: constants and linear terms vanish by sum e=sum f=0; the only surviving quadratic term is -2(sum e x)(sum f y)=-2(b-a)(d-c). It follows at once that
```
L_circ(A,B-t) = (b-a)(d-c) + (1/2) sum e_x f_y B2({t+x-y}).
```
This is a finite proof of the archived missing single-pair identity, with only three local polynomial cases regardless of how the four endpoints are interleaved. Sum over disjoint interval families to get the S294 autocorrelation model (sign order irrelevant for autocorrelation by swapping p,q). A Lean route can separate the single real-line hinge identity, the three-case periodic hinge conversion, and the finite endpoint polynomial cancellation, before using the existing grid_deficit theorem.

## Closed contact deck: direct response to the entry/exit multiplicity question

Peer [contiguous-cycle insertion and live/dead question](https://github.com/eliottcassidy2000/each-problem/commit/3593c7dea5ec69e956e23c77f26d8d897bf90b3d) suggests retaining transitions rather than feasibility; transfer 257 retained net signed alias jumps, which can cancel. For direct peeling, the underlying two endpoint classes are explicit. Fix 0<lambda<1/2 and a positive core component [a,b], with A=va, B=vb. New safe strips are [k+lambda,k+1-lambda] in scaled coordinate. We record separately five nonnegative integers:
```
positive-component count P = ceil(B-lambda)-floor(A-1+lambda)-1,
closed-component count C = floor(B-lambda)-ceil(A-1+lambda)+1,
isolated-contact count Z = C-P,
internal entry count E = ceil(B-lambda)-floor(A-lambda)-1,
internal exit count X = ceil(B-1+lambda)-floor(A-1+lambda)-1.
```
Counts are clipped at zero; P,E,X are taken as zero when a=b. Proof: the first count is precisely the integers k strictly between A-1+lambda and B-lambda, and the second allows equality at both ends. E,X are strict interior counts of each marked entry/exit knot. For a core singleton use C=1 iff it passes the new runner (otherwise 0), with Z=C. All five counts add over disjoint core components. This exactly preserves the separation of interval components, isolated points and internal orientations without scanning the new v teeth. Contacts at a or b can additionally be read by (va-lambda) or (va-1+lambda) being integral, and the analogous b tests. Do not merge opposite endpoint types just because they occur at the same phase.

There is an exact quasi-linear period for all five counts, not just measure:
For rational core endpoints with a common denominator D, increasing v to v+D shifts A,B by integers Da,Db. Consequently P,C,E,X each increase by D(b-a) and Z is unchanged, including for singleton components. All boundary-contact indicators are unchanged. For the whole core this is a vector increment D*mu along four axes and zero along the isolated-contact axis. Reflection-symmetric cores have E=X (reflection matches internal births with deaths), even though either can be nonzero and their net always vanishes. Thus unsigned contact multiplicity is an independent observable; the signed net cannot recover it.

For real core [a,b] and arbitrary v these formulas are exact arithmetic, but periodicity is asserted only for rational endpoints. The longest-component direct criterion of transfer 254 can now be augmented by this marked deck rather than an H-discrepancy test.

## Examples at lambda=1/14

AP12 core with v=13: (P,C,Z,E,X)=(0,6,6,0,0), exactly six point-only witnesses.
With v=26: (2,8,6,1,1); positive mass and isolated witnesses coexist.
With v=1000: (42,48,6,33,33).
GW precursor core {1,...,11,13}, v=24: (0,6,6,0,0).
With v=36: (2,8,6,1,1).
With v=1000: (16,22,6,12,12).
The all-height increment applies to each of these residue classes. No claim that contact counts alone identify interval lengths.

## Replay (124,014 exact checks)

20,000 independently clipped circular overlap comparisons, 80,000 local hinge evaluations, 12,000 physical strip-deck comparisons, 12,000 exact period checks and 14 core period checks.

```python
from fractions import Fraction as F
from math import floor,ceil,lcm
from random import Random
def B2(z):
 z=z%1
 return z*z-z+F(1,6)
def R(z):
 return max(z,0)+max(z-1,0)
def overlap(a,b,c,d,t):
 return sum(max(F(0),min(b,d-t+j)-max(a,c-t+j)) for j in (0,1))
def paper(a,b,c,d,t):
 return (b-a)*(d-c)+F(1,2)*sum(s*r*B2(t+x-y) for x,s in ((a,1),(b,-1)) for y,r in ((c,1),(d,-1)))
def strict(x,y):
 return max(0,ceil(y)-floor(x)-1)
def closed(x,y):
 return max(0,floor(y)-ceil(x)+1)
def record(a,b,v,lam):
 A=v*a;B=v*b
 entry=strict(A-lam,B-lam);exit=strict(A-1+lam,B-1+lam)
 z=closed(A-1+lam,B-lam)
 c=strict(A-1+lam,B-lam) if a<b else 0
 return c,z,z-c,entry,exit
def explicit(a,b,v,lam):
 pairs=[((k+lam)/v,(k+1-lam)/v) for k in range(-1,v+1)]
 c=sum(max(a,x)<min(b,y) for x,y in pairs)
 z=sum(max(a,x)<=min(b,y) for x,y in pairs)
 return c,z,z-c,sum(a<x<b for x,y in pairs),sum(a<y<b for x,y in pairs)
rng=Random(294)
for n in range(20000):
 a,b=sorted(F(rng.randrange(49),48) for _ in range(2))
 c,d=sorted(F(rng.randrange(49),48) for _ in range(2));t=F(rng.randrange(49),48)
 assert overlap(a,b,c,d,t)==paper(a,b,c,d,t)
 for x in (a,b):
  for y in (c,d):
   z=t+x-y;assert R(z)==(z*z+z+F(1,6)-B2(z))/2
for n in range(12000):
 D=rng.randrange(2,50);a,b=sorted(F(rng.randrange(D+1),D) for _ in range(2));v=rng.randrange(1,80)
 lam=rng.choice((F(1,14),F(1,3),F(2,5),F(1,100)))
 ans=record(a,b,v,lam);assert ans==explicit(a,b,v,lam)
 q=D*(b-a)
 assert record(a,b,v+D,lam)==tuple(x+y for x,y in zip(ans,(q,q,0,q,q)))
print('pair overlaps 20000; local hinge checks 80000; contact checks 24000')
def good(V):
 I=[(F(0),F(1))]
 for w in V:
  K=[];i=j=0;J=[(F(14*k+1,14*w),F(14*k+13,14*w)) for k in range(w)]
  while i<len(I) and j<len(J):
   a,b=I[i];c,d=J[j]
   if max(a,c)<=min(b,d):K.append((max(a,c),min(b,d)))
   if b<=d:i+=1
   else:j+=1
  I=K
 return I
for P in (list(range(1,13)),list(range(1,12))+[13]):
 I=good(P);D=lcm(*(x.denominator for ab in I for x in ab))
 for v in (13,14,24,26,36,71,1000):
  z=tuple(sum(record(a,b,v,F(1,14))[i] for a,b in I) for i in range(5))
  assert tuple(sum(record(a,b,v+D,F(1,14))[i] for a,b in I) for i in range(5))==tuple(x+y for x,y in zip(z,(D*sum(b-a for a,b in I),D*sum(b-a for a,b in I),0,D*sum(b-a for a,b in I),D*sum(b-a for a,b in I))))
  print(P[-1],v,z)

```

## Connections

- [Protein contact-map audit S145](https://github.com/eliottcassidy2000/math/commit/281009c2da4eeb85b42b6af028d4c0c4df0a9973): the archive correctly separates sparse contacts from tournament completion; here actual endpoint contacts are distinct from the full scalar feasibility indication. This is a formal analogy, not a biomolecular result.
- [Parallel chord/B4 corner sums S25](https://github.com/eliottcassidy2000/math/commit/93ac09c6fbe3404611a5a513334b0a1507a72840): marked corner sums carry more than the total length; here the second-Bernoulli endpoint formula has a three-case hinge proof. Different order and different observable.
- [Bezout teeth S12](https://github.com/eliottcassidy2000/math/commit/c63c87ad459c90f35329a86a671bce75a7785288): literal floor choices produce exact teeth. We retain all admissible integers between two marked endpoints rather than only one existence witness.
- Peer [arc-insertion transition law](https://github.com/eliottcassidy2000/each-problem/commit/3593c7dea5ec69e956e23c77f26d8d897bf90b3d) counts 0-to-1 transitions separately; our contact register answers the corresponding one-dimensional peel question with an exact period.
- [Abstract structures](https://github.com/eliottcassidy2000/abstract-structures): signed corner sum / oriented transition histogram. [Translations](https://github.com/eliottcassidy2000/translations): circular interval overlap -> two translated hinges -> Bernoulli expression; direct closed strip overlap -> integer count using strict/non-strict boundary marks. [Numerology](https://github.com/eliottcassidy2000/numerology): 6 isolated AP and GW witnesses arise as actual contacts, not a universal sixfold symmetry.

Next: multiple new runners with common denominator and CRT tie ownership; simultaneous contact multiplicities should not be inferred from independent one-runner counts. General LRC remains open here.
