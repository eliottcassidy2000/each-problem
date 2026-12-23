# Riemann archive rotation 39 — S209: reduce the named dispatch to parity and ternary, and price the actual half-harmonic defect

Source: [opus S209, 2026-07-10](https://github.com/eliottcassidy2000/math/commit/b8c761c34cd2fa6d0cd88560e1a9ff1f4c20201d), frozen index 3603. The actual LRCDissociatedAssembly.lean defines MultiDetunedDispatch as ALL nonzero thirteen-coordinate families with some g>=2 at detuning 2/3, and uses it as a hypothesis, not a kernel proof of THM-678. Its prose lists only sufficient counting conditions. We retain its honest theorem interface, shrink the required citation dramatically using [S208 cyclic classification](https://github.com/eliottcassidy2000/each-problem/commit/78e040c4c5c3147541d2afa119615d807a4e5538), and exactly measure the exceptional pair on the real circle. No claim of transcribing Lean or proving general LRC14.

## 1. A two-prime replacement for the actual residual assembly

Write v for thirteen nonzero signed integers. The S209 residual has tupleGcd=1 and the divisor-closed guard: if g>=2 divides every coordinate except perhaps one, it also divides that one. Therefore gcd of every twelve-coordinate deletion is 1. Assume LRC up to thirteen (the same citation as S209); only LRC11/LRC12 needed below. For a g>=2 with d=2 or 3 outsiders, the divided core has 11 or 10 speeds. Lower-order LRC gives an open core-safe interval at threshold 1/14. At any u in that interval consider t=(u+j)/g. For outsiders use q_i=g/gcd(g,|v_i|).

**Claim.** It suffices to assume the following TWO restricted hypotheses in place of MultiDetunedDispatch in the assembly:

P: the actual primitive divisor-closed residual with exactly 2 or 3 odd coordinates is lonely.

T: the actual primitive divisor-closed residual with exactly 3 nonmultiples of 3 is lonely.

The hypotheses may also include all other archived residual guards; the construction never changes v. If none of the cyclic cover types from S208 is possible, some j survives at any strict core point. For d=2 the only possible complete cover has q1=q2=2. For d=3 the list is a pair of order 2, (2,4,4), or (3,3,3). Primitivity yields lcm(q_i)=g: indeed gcd(g,v_{i1},...,v_{id})=g/lcm(q_i), and this gcd must be 1 because g divides all core coordinates. Thus type (2,4,4) forces g=4, exactly two odd coordinates, and P applies; type (3,3,3) forces g=3 and T applies. If any two outsiders have q=2, then all core coordinates plus these two are divisible by g/2. In d=2 this includes all 13; in d=3 it includes 12. By primitivity/divisor-closedness g/2=1, so g=2 and P applies. The entire infinite g hierarchy is therefore handled except for the named parity and ternary cases. In particular, **all g>=5 near-dilates satisfying the actual residual guards are unconditionally discharged relative to the lower-order LRC citation**. The g=4 critical case is already a g=2 case. This is a literal implication replacing the original hypothesis in residualObligationPrimitive_of_dissoc, not a claim to establish the stronger unrestricted original MultiDetunedDispatch.

For the same reason the B5 finish line may assume only the two critical hypotheses (plus the original B5 obligation). No appeal to the false post-peel iid limit is needed.

## 2. The physical parity-pair obstruction: exact formula, thresholds and sharp maximum

Normalize two odd positive outsiders a,b by d=gcd(a,b); thereafter a,b coprime and odd. Scaling u by odd d preserves Lebesgue measure and the opposite-parity condition. For g=2 use two branches t=u/2 or t+1/2; define D(a,b) as the measure in u of base points where they kill opposite branches. In symbols nearest integers to au,bu must have opposite parity, and both ||au||,||bu||<1/7. Thus

D(a,b) = 2 measure{t in T: ||at||<1/14 and ||bt-1/2||<1/14}.

The factor 2 follows by swapping t and t+1/2 and the measure-preserving u=2t. Orientation and equality are not discarded. In t, first arcs have centers k/a (k=0..a-1), second arcs centers (l+1/2)/b (l=0..b-1). Distances are |m|/(2ab) with signed odd m modulo 2ab: coprimality sends the ab pairs bijectively onto the odd residues, by CRT. Since all arcs within each family are disjoint, there is no double counting. For distance s the intersection length is min(1/(7 max(a,b)), ((a+b)/(14ab)-s)_+). For each relevant positive odd m there are two signs; the unpaired m=ab cannot contribute because (a+b)/7<ab. Consequently

**D(a,b) = (2/(7ab)) sum_{positive odd m} min(2 min(a,b), (a+b-7m)_+).**

Exact threshold: D=0 iff a+b<=7, i.e. normalized distinct odd positive ratio 1:3 or 1:5 (equal 1:1 also safe). In these ratios the two-odd family is dispatched by the lower-order citation alone, regardless of its core. For three odd outsiders, a cover is exactly the union of three such pair events; explicit rational overlap union gives the actual critical set instead of an independence approximation. There is no implication that the core avoids this union.

**Sharp global maximum** D=4/63, only at normalized ratio 1:9 up to swap (and any common odd scaling prior to normalization). Proof: put a<=b, f(x)=min(2a,(a+b-7x)_+) on x>=0. It is constant, linear slope -7, then zero, and integral 2ab/7. Positive-odd samples are midpoint rule on intervals [2k,2k+2]. For a slope jump of magnitude 7, the error sample minus cell average has magnitude at most 7/4 (compute the single hinge max(x-c,0) against its midpoint; distance from the midpoint reduces the magnitude). The first kink is concave, contributes at most +7/4; the last is convex and can only subtract. Linearity applies even if both kinks share a cell. Thus sum f(2k+1)<=ab/7+7/4, and D<=2/49+1/(2ab). For ab>=23 this is strictly below 4/63. The remaining odd coprime pairs with a<=b are a=1,b=1,3,...,21; and (3,5),(3,7). Direct formula gives 0,0,0,2/49,4/63,4/77,4/91,4/105,4/119,4/133,2/49 in the a=1 row; 2/105,2/49 in the a=3 row. Hence uniqueness.

For a pair of outsiders at g=2, let A be the core-safe set in u. At least one of two lifts survives outside the critical set. Thus mu(total)>=max(0,mu(A)-D)/2; in particular core measure >4/63 suffices uniformly, and for ratios 1:3,1:5 it suffices that core measure is positive. This is a *conditional mass* certificate, not a uniform lower bound on unknown core measure. For three odd outsiders the analogous union bound is D_total<=sum_pairs D<=4/21; it can be much sharper with exact phase intersection. The exact tariff is distinct from a proof of the primal parity/ternary hypotheses.

## 3. Independent replays

665 exact rational sweeps check the formula using all pairs odd <=59 and 200 seeded pairs <=199, including common factors. All coprime pairs through 299 checked; max 4/63 at (1,9). In 40,000 seeded physical g-core draws, 24,628 had gcd every deletion =1; 1,597 fell into critical order lists, every one correctly reduced to g2, g3, or g4->2. This is a diagnostic not the proof of the reduction.

```python
from fractions import Fraction as F
from math import gcd
from random import Random
def formula(a,b):
    d=gcd(a,b); a//=d; b//=d
    return sum((F(2,7*a*b)*min(2*min(a,b),max(0,a+b-7*m))
                for m in range(1,(a+b)//7+1,2)),F(0))
def direct(a,b):
    E={F(0),F(1)}
    for v in (a,b):
        for k in range(v+1):
            for s in (-1,1):
                x=F(7*k+s,7*v)
                if 0<x<1:E.add(x)
    E=sorted(E); total=F(0)
    for x,y in zip(E,E[1:]):
        u=(x+y)/2; A=a*u; B=b*u
        k=(A+F(1,2))//1; l=(B+F(1,2))//1
        if abs(A-k)<F(1,7) and abs(B-l)<F(1,7) and (k-l)%2:
            total+=y-x
    return total
R=Random(209)
for a in range(1,60,2):
    for b in range(a,60,2): assert direct(a,b)==formula(a,b)
for _ in range(200):
    a=2*R.randrange(100)+1;b=2*R.randrange(100)+1
    assert direct(a,b)==formula(a,b)
assert max((formula(a,b),a,b) for a in range(1,301,2)
           for b in range(a,301,2) if gcd(a,b)==1)==(F(4,63),1,9)
```

## 4. Active source dictionary and peer bridge

* [Marked clock square lifts and free quotients](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-clock-square-lifts-and-free-quotients.md): a quotient involution is not automatically a named involution; order-two lifts force actual parity accounting. Here the divisor-closed guard removes all larger critical carriers. Could prime-order quotient reduction also force finite support in the automorphism tower's marked return map?
* [Signed peel to prime-adic filtration](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/signed-peel-to-prime-adic-filtration.md): pair covariance through gcd is a literal arithmetic tool in the CRT bijection of odd offsets. The exact D formula instead retains shifted phase center signs. What higher-order analogues retain the ternary three-way condition without losing the residues?
* [Q(sqrt(-7)) quartic and T(2,7) winding](https://github.com/eliottcassidy2000/numerology/blob/main/7/imaginary-quadratic-quartic-and-torus-knot.md): 7 there is respectively squarefree radicand magnitude and winding; here 7 is the arc threshold, yielding the first 1:7 opposite-parity obstruction. The odd signed offset progression resembles the alternating T(2,7) polynomial but no knot equivalence is asserted. Can the midpoint hinge tariff be interpreted via an odd-character convolution?

Peer [Klein S296 integral divisor tomography](https://github.com/eliottcassidy2000/each-problem/commit/797ed8907ed184169de7a7d88d5880feea7f1da8) uses diagonal J2(e) after gcd(d,q)^2 inversion to isolate named denominator shells. Here a single lcm(q_i) replaces the whole shell bank when the carrier is primitive, but no weighted mean detects the *opposite* parity without its phase mark. [KPS S21](https://github.com/eliottcassidy2000/each-problem/commit/2944834cc8aae9da882476a8a25f22be118803c0) similarly separates triangular inverse from integral divisibility. This is a shared arithmetic reduction mechanism, not a transfer of theorems. In the new Erdős #142 discussion, the exact midpoint error has an oscillatory term governed by the two hinge positions modulo 2, yet its bulk integral is fixed; this supplies a small model of why a stable leading term does not settle extremal sign.

Status: the two-prime citation reduction and sharp pair defect theorem are proved. The actual g2/g3 critical global closures, and remaining genuinely relation-bearing residual, are open. No Lean compile performed in this rotation. Next S210.
