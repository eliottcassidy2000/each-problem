# Transfer 764 — all-patch Farey slope budget, the exact ghost-ray law, and shared multiple-tail geometry

Source [opus S405, HYP-7985](https://github.com/eliottcassidy2000/math/commit/7d98de9885ef5a0e9dfce0fa35a72b23dcb72ec8) connects covering-min patching to the F-tower deletion by the congruence (N−1)a=−1, and identifies the mod-six gate in two different generations. We recover a general exact structure behind both mechanisms for a broad named class, not a proof that this class contains all near-floor rows.

Let q≥3. Start with the consecutive base A={1,...,q−1}. Add any finite set X of positive integer decorations greater than q−1, *none divisible by q*. Write B=A∪X, H=max B and L=max(q+1,H), and define for each unit residue r modq (represented by 1≤r<q)

    R_r = max{b∈B: b≡r modq},
    R = min_{r unit} R_r,
    delta = 1/(q L).

All R_r exist because A includes every unit. The vector (R_r) is a marked max-per-class slope selector. It is NOT just a support or a minimum of the decoration speeds.

## 1. Exact upper-layer chart for any number of decorations

For 1/q−delta<lambda≤1/q, set e=1/q−lambda. Then the complete closed lambda-safe set of B is the disjoint bank of intervals at every unit center u/q:

    [u/q−e/R_{u^(-1)}, u/q+e/R_{−u^(-1)}].

At lambda=1/q these are singleton centers. For all lower thresholds outside the indicated layer this simple chart need not be valid.

Proof. The zeros of the consecutive core A in [0,1] are exactly the Farey sequence of order q−1. In any neighboring gap a/b<c/d, core clearance is min(bt−a,c−dt): every other zero fraction lies weakly outside the gap, and its distance branch is bounded below by the appropriate endpoint branch by unimodularity. Its peak is 1/(b+d). Since lambda>1/(q+1), only gaps with b+d=q contribute. Their mediants are exactly the unit times u/q, with left slope r=u^(-1) modq and right slope q−r. The unadorned safe interval there is [u/q−e/r,u/q+e/(q−r)].

Every decorated speed v has nonzero residue at u/q. If its circular center distance is at least 2/q, then throughout the core interval its distance is at least 2/q−H e>1/q≥lambda. Indeed displacement is at most e, and H delta≤1/q. Thus this speed is harmless in the upper layer.

The only remaining names have residues ±1 modq at the center. On the side moving toward zero, their distance is exactly 1/q−v z at displacement z≥0 (no intervening wrap). On the side moving away from zero, their phase distance stays at least 1/q: the raw phase varies within [1/q,2/q], which is inside [1/q,1−1/q] for every q≥3. Hence moving left, precisely the speeds with residue r=u^(-1) bound the leg; the largest such speed gives the steepest descending line. Moving right, the class −r gives its own largest slope. This proves the exact chart. It also proves M(B)=1/q directly since every unit center is safe and A is a core upper bound. □

A useful observation: nonunit decorations consume physical names but do not change this entire sufficiently-high layer. Decorations in one unit class can only change that class's leg, and the most extreme name dominates all other decorations in that class. This is a local, exact loss of information, not a universal equivalence between the full speed sets.

## 2. A single added multiple qm: exact ghost ray and unique peak

Add w=qm. At each unit center the tail is integral. For displacement z on any leg of slope S=R_r, the full clearance in the upper chart is at most min(1/q−Sz,qmz), with maximum m/(qm+S). If

    m > R(L−1)/q,

then m/(qm+R)>1/q−delta, so this highest upper-layer peak determines the global maximum. Taking u=R^(-1) modq, on the left leg at

    Q=qm+R,
    a=(u Q−1)/q,
    t*=a/Q=u/q−1/(qQ),

the base realizes clearance 1/q−R/(qQ)=m/Q, and the tail phase is integer minus m/Q. Therefore

    M(B∪{qm})=m/(qm+R).

The only maximizing times are t* and its reflection: R occurs in exactly one residue class, every larger slope has a strictly smaller individual cap, and on a slope-R leg the two straight upper lines meet only at the displayed displacement. At that displacement the actual tail realizes its straight increasing line since m/Q<1/q≤1/3.

The maximizer is reduced, since q a−u Q=−1. In particular **the shared ghost congruence q a≡−1 mod Q is forced by the entire local family**, not an isolated numerical coincidence.

At this time every integer speed v with 0<v<Q and clearance strictly below m/Q is exactly on one of two marked arithmetic rays:

    {q,2q,...,(m−1)q}
    ∪ {Q−q,Q−2q,...,Q−(m−1)q}.

Proof: multiplication by a modulo Q is bijective, and its inverse is −q. The bad phases are ±1,...,±(m−1). Hence exactly 2m−2 distinct positive proper residue names are bad (all further copies repeat modulo Q). Equality phases ±m correspond exactly to the physical straddlers qm and R. This makes the distinction in S405 literal: patch at the far endpoint qm provided equality, but all the nearer q-multiples must be absent in this phase. The second complementary ray must also be checked if the physical height reaches it. It is not enough to delete the first q-multiple.

Example q=30, R=7,m=4 gives Q=127 and a=55, with bad residues 30,60,90 and97,67,37. Of these the original small base through31 contains only 30, which is deleted. For q=13, R=1,m=14 the phase is14/183 and the patch is182; the same two-ray arithmetic holds. The general theorem subsumes these ghost identities when its stated upper-layer condition applies (and the earlier exact special cases supply their full-height assertions).

## 3. Sharp resource law: how many patches raise the slope?

Let Hcap≥q−1 and require decorations >q−1, ≤Hcap, nonmultiples of q, all distinct. For an integer target slope T, there is any decoration bank giving R≥T iff

    every unit class r has U_r=r+q floor((Hcap−r)/q) ≥ T.

Assuming that condition, the **least number of decorations required is exactly**

    #{1≤r<q : gcd(r,q)=1 and r<T}.

Proof: each named unit class starting below T must get its own new speed at least T. One in each required class, for instance U_r, is sufficient. Neither nonunit placements nor extra placements in one class repair any other class.

Equivalently list the units increasingly u_1=1,u_2,...,u_phi. For exactly j available patches (assuming enough eligible distinct values to fill them), the largest possible R is

    min(min_r U_r, u_(j+1))  if j<phi(q),
    min_r U_r                 if j≥phi(q).

In the absence of a height cap the first expression becomes u_(j+1); once j≥phi(q) there is no finite upper bound on R. This is a literal information/resource cutoff: a patch spends one name per unit class, not one per residue count or per prime factor with multiplicity. At q=2^a, before all odd classes are patched, the optimal slopes are exactly 1,3,5,...,2j+1. This is an exact dyadic connection to the archive's mirror-stack theme, rather than a general statement about the dyadic covering problem.

For example q=12 has unit classes 1,5,7,11. One patch 13 raises R to5; two patches 13,17 raise it to7; three patches 13,17,19 raise it to11. For two patches, m≥10 suffices for the exact peak m/(12m+7) by the theorem. These families have different runner counts: adding another patch is not a free improvement of the original 13-speed task.

For the original B_q=A∪{q+1}, R is the least prime not dividing q. The stronger specialized [transfer 733](https://github.com/eliottcassidy2000/each-problem/commit/9445076abc1ac4513b0f1109b77df7d2f76303a0) proves every m has M=max(1/(q+2),m/(qm+R)). Hence the shared mod-six observation of S405 can be made exact: m=2 lies on the floor precisely when 6 divides q; m=3 is strictly above while m=2 is on the floor precisely when 6|q and 5 does not divide q. The third-rung gate is narrower than the common mod-six condition (q=30,R=7 is the already-known counterexample). The new multi-patch theorem does not silently extend that specialized floor plateau to arbitrary decorations.

## 4. Multiple simultaneous tails use the same marked chart

Add any number of distinct tail speeds q m_i. All are integral at every center. In the certified upper chart, the tail distance at displacement z on either side is ||q m_i z||, independent of which unit center is used. Consequently for a specified lambda>1/q−delta the full strict-safe measure is exactly

    2 Σ_{r unit} length{
        0≤z≤(1/q−lambda)/R_r :
        all ||q m_i z||>lambda and z<(1/q−lambda)/R_r
    }.

The endpoints do not affect measure. The factor two counts each class once for a left leg and once for its reflected right leg. All the intersections are actual named overlapping teeth in the same z register, not independent phase samples.

For the scalar maximum above the cutoff, the smallest marked slope R dominates the larger ones: every displacement available on a larger-slope leg is available on the R leg with no worse base margin and identical tail phases. Thus the entire high-layer maximization reduces to

    max_{0≤z≤delta/R} min(1/q−R z, min_i ||q m_i z||),

if its value exceeds 1/q−delta. The other slopes still matter for measure and component counts. This is a genuine simultaneous-tail reduction for arbitrary nonmultiple decorations; it is deliberately not a formula for maxima lying below the upper chart. It complements the peer's [actual private-grid phase split](https://github.com/eliottcassidy2000/each-problem/commit/8c5f67797ad6dddea9b571aa6531ccb0e12509ef), where the full phase bank, rather than successive scale separation, preserves the physical coupling.

## 5. Supporting archive lenses and replay

Three fresh archive roots:
- [Death-star's ghost-channel gate reduction THM-1258](https://github.com/eliottcassidy2000/math/commit/a26fc6391dbeb3b44f363b79698ea61773c25da0) focuses on the deleted ray; the exact two-ray read identifies also its complement and scales to arbitrary unit-class patches.
- [Fixed-content repunit variance and Farey jumps](https://github.com/eliottcassidy2000/math/commit/6e66f2257cafcb8f1df2ad19e328cfbc978a2a78) distinguishes the full marked disagreement spectrum from the extremal scalar; our slope vector and its minimum have exactly this separation.
- [Covering excess / Chebyshev equioscillation](https://github.com/eliottcassidy2000/math/commit/d9d355f84ba46ed041d94dbb0f580626497075dc) retains both active names; the general peak names are R and qm rather than a fixed 1 and qm.

Supporting [abstract-structures bounded unit-orbit norm](https://github.com/eliottcassidy2000/abstract-structures/commit/f98d06a94d971730ffa6a07ea84a91693e8d9fc0) keeps the actual marked orbit representative (a separate arithmetic setting); [numerology 182 divisor-complete detuning](https://github.com/eliottcassidy2000/numerology/commit/d96c8b0e577a641edefecaa4318b940d95d4c3c1) links the literal q m=182 patch to its own equation, not to the independent tournament coefficient; [translations named seam and residue phase](https://github.com/eliottcassidy2000/translations/commit/3251737c1bb2ccf0aef996b19370914c2489a965) separates the finite phase register from a scalar value. The new results are restricted exact ladder geometry; no general LRC or other conjecture closure is asserted.

Replay: 432 exact upper charts, 216 unique maximum checks, 216 complete ghost-ray checks, 216 simultaneous-tail checks and 295 exact patch-budget optima.

```python
from fractions import Fraction as F
from math import gcd,ceil,floor
from itertools import combinations
from random import Random
def safe(V,rho):
 L=[(F(0),F(1,2))]
 for v in V:
  Z=[]
  for l,r in L:
   for j in range(max(0,ceil(v*l-1+rho)),min(v-1,floor(v*r-rho))+1):
    a=max(l,(j+rho)/v);b=min(r,(j+1-rho)/v)
    if a<=b:Z.append((a,b))
  L=Z
 return L
def norms(q,B):
 return {r:max(v for v in B if v%q==r)
         for r in range(1,q) if gcd(q,r)==1}
def chart(q,B,rho):
 R=norms(q,B);e=F(1,q)-rho
 # include t=1/2 if q=2 only, excluded here
 return [(F(u,q)-e/R[pow(u,-1,q)],
          F(u,q)+e/R[(-pow(u,-1,q))%q])
         for u in range(1,(q+1)//2) if gcd(u,q)==1]

rng=Random(764);cc=0;pc=0;gc=0;mc=0
for q in range(3,30):
 for trial in range(8):
  X=rng.sample([x for x in range(q+1,4*q+1) if x%q],rng.randrange(0,min(7,3*q-3)))
  B=tuple(sorted(set(range(1,q))|set(X)))
  H=max(B);L=max(q+1,H);delta=F(1,q*L);rr=min(norms(q,B).values())
  for e in (delta/3,delta*2/3):
   rho=F(1,q)-e
   assert safe(B,rho)==chart(q,B,rho)
   cc+=1
  m=floor(F(rr*(L-1),q))+1+rng.randint(0,3)
  # m might duplicate an extra only if it is divisible by q, excluded.
  Q=q*m+rr;M=F(m,Q)
  assert M>F(1,q)-delta
  V=B+(q*m,)
  u=pow(rr,-1,q);t=F(u*Q-1,q*Q)
  assert t.denominator==Q and (q*t.numerator)%Q==Q-1
  tt=min(t,1-t)
  assert safe(V,M)==[(tt,tt)]
  pc+=1
  if Q<5000:
   actual={v for v in range(1,Q) if min(t.numerator*v%Q,-t.numerator*v%Q)<m}
   want={j*q for j in range(1,m)}|{Q-j*q for j in range(1,m)}
   assert actual==want
   assert {v for v in range(1,Q) if min(t.numerator*v%Q,-t.numerator*v%Q)==m}=={rr,q*m}
   gc+=1
  # multiple-tail collar data, test exact measure via single controlling slope.
  tails=(q*m,q*(m+1))
  rho=F(1,q)-delta*F(3,4)
  I=safe(B+tails,rho)
  # construct only from the marked core legs; intersect with the scaled tails.
  J=[]
  for u in range(1,(q+1)//2):
   if gcd(u,q)!=1:continue
   t0=F(u,q)
   for sign,r in [(-1,pow(u,-1,q)),(1,(-pow(u,-1,q))%q)]:
    zmax=(F(1,q)-rho)/norms(q,B)[r]
    Z=[(F(0),zmax)]
    for w in tails:
     Y=[]
     for a,b in Z:
      for k in range(max(0,ceil(w*a-1+rho)),floor(w*b-rho)+1):
       lo=max(a,(k+rho)/w);hi=min(b,(k+1-rho)/w)
       if lo<=hi:Y.append((lo,hi))
     Z=Y
    for a,b in Z:
     J.append((t0+a,t0+b) if sign==1 else (t0-b,t0-a))
  assert I==sorted(J)
  mc+=1
print('upper charts',cc,'unique peaks',pc,'ghost rays',gc,'multi-tail checks',mc)
capchecks=0
for q in range(3,11):
 units=[r for r in range(1,q) if gcd(q,r)==1]
 for H in range(q-1,2*q+4):
  D=[v for v in range(q,H+1) if v%q]
  cap=min(r+q*((H-r)//q) for r in units)
  for j in range(min(len(D),3)+1):
   actual=max(min(norms(q,tuple(range(1,q))+X).values()) for X in combinations(D,j))
   want=min(cap,units[j]) if j<len(units) else cap
   assert actual==want
   capchecks+=1
print('patch budget checks',capchecks)
```
