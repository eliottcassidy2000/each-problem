# S356 transfer: exact compatible-gcd boundary deck for Lonely Runner

30 December 2026. Proved finite boundary formula and a sufficient condition for the archived unit skeleton; not a general LRC proof.

Historical source: [S356](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L60213-L60221) used the huge boundary modulus q lcm(V), q=k+1. The later [pinch-pair conjecture/HYP-2059](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/hypotheses/HYP-2059-lrc-pinch-pair-radius.md) observes the normalized pair-sum condition. Here we derive an exact deduplicated denominator register and a uniform conditional skeleton theorem.

Let V be k distinct positive integer speeds, k≥2; q=k+1. Set f(t)=min_{v∈V}||vt||. A **q-boundary pinch** is a t with f(t)=1/q and two opposite active signs, i.e. fractional parts 1/q and 1−1/q. Every global maximizer of a tight board (max f=1/q) must be such a pinch: because 1/q<1/2 the active tents are linear on a small enough neighborhood; if only one sign occurs, move into that sign's increasing direction, contradicting maximality. Conversely every pinch is a strict local maximum at this level, whether or not a larger global maximum exists elsewhere.

## 1. Literal pair contact, with all denominator multiplicities

For a pair x=g a, y=g b, g=gcd(x,y), gcd(a,b)=1, an opposite contact at height 1/q exists iff q | a+b. Necessity: combining a(gt)≡1/q and b(gt)≡−1/q modulo 1 gives q|a+b. For sufficiency gcd(a,q)=1 follows from gcd(a,b)=1 and q|a+b. Choose the unique a-inverse c modulo q. Since (a+b)gt is integral and Bezout gives qgt integral, **all** pair contacts are exactly

    t = r/(qg), r mod q = c or −c.

There are precisely 2g named times (q≥3), allowing coincidence among multiple pairs. The reduced denominator is qd for d|g and gcd(g/d,q)=1: from gcd(r,q)=1, cancelling gcd(r,g) leaves q and exactly this d. Conversely for each such d, the reduced numerator A is a unit modulo qd and satisfies

    A mod q = ±(x/d)^(-1) mod q.

The inverse is defined because x/d=(g/d)a is a unit mod q.

Define R_d as the union of these two residue classes over all pairs satisfying q|(x+y)/g, d|g and gcd(g/d,q)=1. The number of distinct opposite pair contact times at reduced denominator qd, before testing other runners, is exactly

    |R_d| φ(qd)/φ(q).

Proof: the reduction (Z/qd)^×→(Z/q)^× is onto (choose lifts at the additional prime powers by CRT), every fiber has size φ(qd)/φ(q), and distinct reduced denominators identify disjoint times. Thus the full candidate count is the sum over d. This deduplicates the pair count Σ 2g without constructing the lcm(V)-grid. For instance V=(1,5,7,11,13) has 12 raw contacts but only two distinct times.

For each candidate (A,qd), test all v by the integer inequalities

    d ≤ A v mod(qd) ≤ (q−1)d.

They are precisely the actual q-boundary pinches. A speed divisible by qd kills its whole denominator block immediately. This tests local boundary only, not all off-boundary maxima.

## 2. A sufficient arithmetic regime for the unit-skeleton conjecture

Call a pair compatible when q divides its reduced sum. Suppose every compatible pair has gcd 1. If V is tight, a maximizer exists, and the previous result forces its reduced denominator to be q. In particular no speed is divisible by q (otherwise no such time could be good). Now *every* unit A modulo q is good, since each nonzero v mod q stays nonzero after multiplying by a unit. Tightness makes every one of them a maximizer, and the pinch necessity excludes other times. So the full tight locus is exactly {A/q: gcd(A,q)=1}. This proves HYP-1810 under an explicit weaker-than-pairwise-coprime condition. If V has a q-multiple and all compatible gcds are 1, tightness is impossible; it does not decide on which side of the threshold M lies.

More generally the same conclusion holds if for every compatible pair each d>1 allowed by its gcd is killed by a speed divisible by qd (or fails all the literal residue tests). Every known example listed in [HYP-1810](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/hypotheses/HYP-1810-lrc-unit-boundary-skeleton.md) has no compatible pair with gcd>1, including the two seven-speed sporadics. This explains their skeleton without any lcm-grid census. It is not an argument that all tight boards have the filter.

For a *non-tight* board this denominator restriction can genuinely fail: V=(1,2,6), q=4, t=3/8 yields fractional residues (3,6,2)/8, so it is a strict local maximum of height 1/4 with reduced denominator 8. At t=1/3 the third runner is zero; at t=1/2 the last two are zero; e.g. t=2/7 yields min=2/7>1/4. Thus the local mechanism imposes no global tightness.

## 3. Exact replay

Enumerated all 4,786 primitive distinct speed sets with k=2..5 and max(V)≤15. The deduplicated count formula and actual pinch set agree with literal opposite-contact enumeration on all sets. Six tight sets: (1,2), (1,2,3), (1,2,3,4), (1,3,4,7), (1,2,3,4,5), (1,3,4,5,9); every compatible gcd is one and no extra denominator appears. The exact max computation uses all pair-sum times and individual apex times; this is not a census at unbounded sizes.

```python
from itertools import combinations
from math import gcd
from fractions import Fraction
from functools import reduce
from collections import defaultdict
def phi(n): return sum(gcd(a,n)==1 for a in range(1,n+1))
count=0; tight=[]
for k in range(2,6):
 q=k+1
 for V in combinations(range(1,16),k):
  if reduce(gcd,V)!=1: continue
  count+=1
  R=defaultdict(set); brute=set(); literal=set()
  for x,y in combinations(V,2):
   g=gcd(x,y)
   if (x+y)%(q*g)==0:
    for d in range(1,g+1):
     if g%d==0 and gcd(g//d,q)==1:
      c=pow(x//d,-1,q); R[d].update([c,-c%q])
    for a in range(1,q*g):
     if a*(x//g)%q in (1,q-1): brute.add(Fraction(a,q*g))
   for a in range(1,x+y):
    D=x+y; residues=[a*v%D for v in V]
    if (all(q*min(r,D-r)>=D for r in residues)
        and any(q*r==D for r in residues)
        and any(q*(D-r)==D for r in residues)):
     literal.add(Fraction(a,D))
  assert len(brute)==sum(len(U)*phi(q*d)//phi(q) for d,U in R.items())
  actual=set()
  for d,U in R.items():
   for a in range(1,q*d):
    if gcd(a,q*d)==1 and a%q in U and all(d<=a*v%(q*d)<=(q-1)*d for v in V):
     actual.add(Fraction(a,q*d))
  assert actual==literal
  den={x+y for x,y in combinations(V,2)}|{2*v for v in V}
  M=max(Fraction(min(min(a*v%D,D-a*v%D) for v in V),D)
        for D in den for a in range(1,D))
  if M==Fraction(1,q):
   tight.append(V)
   assert all(t.denominator==q for t in actual)
assert count==4786 and len(tight)==6
```

Crosswalk: [unit-boundary skeleton](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/hypotheses/HYP-1810-lrc-unit-boundary-skeleton.md) now has an arithmetic sufficient condition; [pinch-pair R/S radius](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc-n14-the-exact-moments-pinch-pair-and-r-over-s-radius-s557.md) gets a named divisor and multiplicity ledger rather than just the reduced sum; [famous problem residue bridges](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/famous-problem-residue-bridges.md) motivates quotient refinement. The peer's recent two-killer ladder retained exact maximizing times under extra-speed residue tests; our denominator register is a general way to enumerate boundary contacts, not an extremal theorem for the ladder.
