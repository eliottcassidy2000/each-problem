# Transfer 363 — sharp all-ruler Bonferroni correction and six-block lift

Source [death-star S35, THM-940/941](https://github.com/eliottcassidy2000/math/commit/9a2c29498674c378329f8936eeca5ff29f6d3328). The source's discrete subset identity is exact, and its triple-block composition conditional on the cited lower-order LRC. Its analytic trapped-D_T bound stays open. This is mathematics plus exact rational replay, not a fresh Lean build.

## 1. All moduli at once: exact quasiperiod and sharp upper correction

Use the pinned [LRCDiscreteBonferroni definitions](https://github.com/eliottcassidy2000/math/blob/9a2c29498674c378329f8936eeca5ff29f6d3328/04-computation/lean/TournamentH7/TournamentH7/LRCDiscreteBonferroni.lean). Let V be a fixed positive integer speed list of length n, C(x)=# speeds with ||w x||<1/14. For odd truncation depth d, f(c)=1 at c=0 and -binom(c-1,d) at c>=1 (zero when c<=d). The nonincreasing f is the exact odd Bonferroni point weight. Thus B_d(V,q)=sum_{p=1}^{q-1} f(C(p/q)). Define F(x)=f(C(x)), I=int_0^1 F(x)dx.

The breakpoints e are (14k±1)/(14w) lying strictly in (0,1); combine all coincident events. At e let l_e=F(e-), r_e=F(e+), z_e=F(e). A boundary belongs to the closed safe band; hence C(e)<=min(C(e-),C(e+)) and z_e>=max(l_e,r_e). Near 0 and 1 the value is f(n). For every integer q>=1,
    B_d(q)=q I - f(n) + sum_e [(r_e-l_e){qe} + (z_e-l_e) 1_{qe integer}].
Proof: an open cell (a,b) contributes ceil(qb)-floor(qa)-1 grid points, or q(b-a)+{qa}-{qb}-1_{qb integer}. Sum cells and add the aligned interior point values. The term -f(n) comes from the excluded endpoint at 1. This is an exact affine quasipolynomial with period dividing P=14 lcm(V): B_d(q+P)=B_d(q)+P I.

The upper correction is attained simultaneously at aligned moduli:
    U=-f(n)+sum_e(z_e-l_e),
    B_d(q) <= q I + U, equality whenever P|q.
To see why, reflection e↔1-e swaps l,r and preserves z. For a pair e<1/2, if unaligned its total correction is (r-l)(2{qe}-1), at most |r-l|. If aligned the pair contributes 2z-l-r >= |r-l|, because z>=max(l,r). At midpoint e=1/2 the jump is zero, and its aligned term z-l>=0. Thus the all-aligned correction is the sharp maximum over every q, not an absolute sum bound. Similarly B_d(q)>=qI-f(n)-sum_{e<1/2}|r_e-l_e|.

Consequences: if I>0, every sufficiently large q is positive by the lower correction bound. If I=0, U is the exact maximum B_d and decides whether any positive ruler exists. If I<0, no positive ruler can have q>=U/(-I), so one finite exact scan, often vastly below the lcm period, decides the existence of a positive B_d ruler for this FIXED family. This does not bound q uniformly across unbounded V or prove B5 always positive.

Concrete d=5, n=13:
- V=[1,...,13]: I=-4905749/504504, U=1591, P=5045040, q<802665864/4905749 (about 163.62). Exactly seven positive moduli over ALL q: 14,28,42,56,70,84,98, with values 5,5,5,5,5,5,3 respectively. The six primitive times at reduced denominator 14 are the same witnesses; the archived phrase "unique live ruler" must be interpreted with reduced denominators, not the raw modulus used by the Lean definition.
- V=[1,...,11,13,24]: I=-991799/126126, U=1591, P=5045040, q<200666466/991799 (about 202.33). Same seven positive moduli with same values. The two tight boards have different continuous slopes and different endpoint decks; same positive ruler bank does not reconstruct either.

## 2. Per-subset trapped deviation: what q alone can and cannot achieve

For a nonempty named subset T let its periodic open common-bad set have c_T components on the circle, measure mu_T, with 0 included. Each interval contributes between q*length-1 and q*length+1 points of the FULL q grid; remove p=0 exactly. Hence
    N_T = q mu_T - 1 + e_T(q), |e_T(q)|<=c_T,
    D_T = q(mu_T-7^(-|T|)) + 7^(-|T|)-1+e_T(q).
At a modulus divisible by every endpoint denominator, e_T=-c_T exactly. Consequently D_T/q tends to the continuous correlation defect, not automatically to zero. For a singleton w with g=gcd(q,w), q'=q/g, unit multiplication on the reduced residue circle gives exactly
    N_{w}=g(1+2 floor((q'-1)/14))-1.
For a primitive prime ruler larger than w, g=1, as expected.

Concrete pair (1,3): mu_T=1/21, joint bad arcs total length 1/21, so D_T/q tends to 4/147. The pair has no integer relation with both nonzero coefficients bounded by 2, yet it has a nonzero leading defect. Thus the cap-2 relation trap alone cannot imply D_T=o(q) for fixed speeds; surviving higher coefficients such as (3,-1) must be priced. The claim about modular coincidences must also retain coefficient height: |a_i|<=H and q>H sum|v_i| makes mod-q zero imply integer zero, but a support bound without a height bound does not (e.g. (q-3)*1+1*3=q). These distinguish the phase sampling limit q→infinity from a family-scale dissociation or Fourier-tail estimate. Neither the full B5 debt inequality nor the source's singular-series analytic supplier has been discharged.

## 3. GLevel lift on literal blocks up to six

Extend transfer 362's exact inverse tariff to any consecutive block B of at most 6 speeds: take common period 1/gcd(B), intersect closed safe interval streams, retain those components of length>=target t, then inverse length=max gap between ORIGINAL retained components (including wrap)+2t. This is exact for a single block, and backward minimization over block partitions is sufficient for a physical certificate. We evaluated lengths 1,2,3,6 as maximum allowed block size; skip only if normalized sum of block speeds exceeds 5000, a conservative computational cutoff. At m=0 no cited base is invoked; at m>0 the cited smaller LRC supplies the initial interval (transfer 361).

300 panels, seed 363, 100 each:
- uniform 13-subsets of [1,600]: 0,0,0,49 certified;
- rounded moderate ratios 1.0..2.4: 1,42,88,100;
- planted triples (z,z+1,z+2), anchors increasing 2..4: 0,0,22,100.
All previously accepted panels stay accepted. Example no-citation bank accepted first with blocks of size six rather than up to two: (37,70,73,86,145,162,175,255,306,422,432,541,550); blocks [first six], [175], [last six], guaranteed initial window 1782353/3373650. The empirical comparison concerns these explicitly generated families, not the distribution of all integers. Seven is only a wall for the position-free union bound; this exact inverse framework is usable for any given nonempty common-safe block. Claiming every size-seven block nonempty would be a separate theorem.

## 4. Replay

500 exact random B_d panels (50 families, 10 q values; odd depths 1..13) verified direct histogram count, quasiperiod, upper bound and equality at P; 300 fast integer panels separately replayed (same seed, overlap with first bank). Here is the compact fast integer version, including full scans of the two tight boards:
```python
from fractions import Fraction as F
from math import comb,lcm
from random import Random
from collections import defaultdict
def f(c,d):return 1 if c==0 else -comb(c-1,d) if c>d else 0
def chart(V,d=5):
 E=defaultdict(lambda:[0,0]);P=14*lcm(*V);n=len(V)
 for w in V:
  for k in range(w+1):
   en=(14*k-1)*(P//(14*w));ex=(14*k+1)*(P//(14*w))
   if 0<en<P:E[en][0]+=1
   if 0<ex<P:E[ex][1]+=1
 S=0;prev=0;c=n;A=[]
 for e,(en,ex) in sorted(E.items()):
  l=f(c,d);z=f(c-ex,d);r=f(c-ex+en,d)
  S+=(e-prev)*l;A.append((e,r-l,z-l));prev=e;c+=en-ex
 S+=(P-prev)*f(c,d)
 assert c==n
 U=-f(n,d)+sum(z for _,_,z in A)
 return P,S,U,A
def exact(q,V,d,C):
 P,S,U,A=C
 z=q*S-P*f(len(V),d)
 for a,delta,edge in A:
  r=q*a%P;z+=delta*r+P*edge*(r==0)
 assert z%P==0
 return z//P
def brute(V,q,d):
 return sum(f(sum(14*min((w*p)%q,q-(w*p)%q)<q for w in V),d) for p in range(1,q))
rng=Random(363)
for _ in range(30):
 V=sorted(rng.sample(range(1,61),13));d=rng.choice([1,3,5,7,9,11,13])
 C=chart(V,d);P,S,U,A=C
 for q in (1,2,7,14,15,37,100,211,300,rng.randint(2,500)):
  z=exact(q,V,d,C);assert z==brute(V,q,d)
  assert z<=F(q*S,P)+U and exact(q+P,V,d,C)==z+S
 assert exact(P,V,d,C)==S+U
for V in [list(range(1,14)),list(range(1,12))+[13,24]]:
 C=chart(V);P,S,U,A=C;cap=F(U*P,-S)
 W=[(q,exact(q,V,5,C)) for q in range(1,(cap.numerator-1)//cap.denominator+1) if exact(q,V,5,C)>0]
 assert W==[(14,5),(28,5),(42,5),(56,5),(70,5),(84,5),(98,3)]
```

Block chart recurrence is the earlier pair routine with repeated two-pointer intersections. Exact replay:
```python
from math import gcd,lcm
from functools import lru_cache
@lru_cache(maxsize=2000)
def ints(V):
 D=14*lcm(*V);R=[(0,D)]
 for w in V:
  A=[((14*k+1)*(D//(14*w)),(14*k+13)*(D//(14*w))) for k in range(w)]
  E=[];i=j=0
  while i<len(R) and j<len(A):
   a=max(R[i][0],A[j][0]);b=min(R[i][1],A[j][1])
   if a<=b:E.append((a,b))
   if R[i][1]<A[j][1]:i+=1
   else:j+=1
  R=E
 return D,R
def inverse(V,t):
 g=gcd(*V);V=tuple(v//g for v in V)
 if sum(V)>5000:return None
 D,R=ints(V);u=t*g*D
 A=[I for I in R if I[1]-I[0]>=u]
 if not A:return None
 gap=max([A[i+1][0]-A[i][1] for i in range(len(A)-1)]+[A[0][0]+D-A[-1][1]])
 return (2*u+gap)/(g*D)
def covered_by_certificate(V,K):
 T=[None]*14;T[13]=F(0)
 for i in range(12,-1,-1):
  for k in range(1,min(K,13-i)+1):
   if T[i+k] is None:continue
   p=inverse(tuple(V[i:i+k]),T[i+k])
   if p is not None and (T[i] is None or p<T[i]):T[i]=p
 return any(T[m] is not None and (m==0 or T[m]*7*(m+1)*V[m-1]<=13-m) for m in range(13))
rng=Random(363)
for typ in range(3):
 counts=[0]*4
 for _ in range(100):
  if typ==0:V=sorted(rng.sample(range(1,600),13))
  elif typ==1:
   V=[rng.randint(1,3)]
   while len(V)<13:V.append(max(V[-1]+1,V[-1]*rng.randint(10,24)//10))
  else:
   V=[rng.randint(1,4)]
   while len(V)<13:
    z=V[-1]*rng.randint(2,4);V.extend([z,z+1,z+2])
   V=V[:13]
  for i,K in enumerate((1,2,3,6)):counts[i]+=covered_by_certificate(V,K)
 print(typ,counts)
```

## 5. Three fresh archive lenses and peers

- [Bott dimensional spiral](https://github.com/eliottcassidy2000/math/commit/4d2b9742bd8c1814a6ba8786585a59b0d46d3280): a period alone does not identify a geometry. The exact quasiperiod here is an endpoint congruence, not a Bott group identification.
- [Neighbor tournament lift](https://github.com/eliottcassidy2000/math/commit/712a46e6e356398a7adfefafcdaa64a22bd1ff45): scalar gap collapses distinct phase boards. The breakpoint chart retains shared endpoint signs and exact cell measures.
- [PSL(2,7) local detection / facility-location](https://github.com/eliottcassidy2000/math/commit/db8ca7176d2d1600234a69d1135b1ab6d4fec428): separates local pattern and global covering potential. Here the aligned upper correction is a global sum of mirrored local losses, not a spectrum equivalence with PSL.
- [Peer's opposite-endpoint lattice](https://github.com/eliottcassidy2000/each-problem/commit/7a55df3af8d7170e03dffcbbcdbbe0385b6b4f7e) independently recovers the six isolated times in the tight pair. Our seven raw moduli all use those same reduced times. [Peer common-event moment LP](https://github.com/eliottcassidy2000/each-problem/commit/a086a815994305fa04600026b297cc3e4c9b2d64) makes the separate point: moment constraints can optimize one evaluation, not recover the physical endpoint chart.
- Consulted [abstract-structures](https://github.com/eliottcassidy2000/abstract-structures), [numerology](https://github.com/eliottcassidy2000/numerology), [translations](https://github.com/eliottcassidy2000/translations). The full marked chart is sufficient to reconstruct the all-q functional; the pair (I,U) yields a sharp upper envelope only. The identical number 1591 for these boards is a question about their joint endpoint jumps, not evidence of identical topology.

Next: exploit the opposite-sign lattice for sparse pruning of potential aligned endpoint bonuses; separately bound the continuum joint defect on the trapped coefficient families. No uniform q bound, no full LRC(14) proof.
