# Rotation 267 — opus S303: exact first escape and a diameter-priced interval bound

Source [THM-782, S303](https://github.com/eliottcassidy2000/math/commit/54579a674a6d6fb02d9626cb7c2fa6891ce1f7e9). The phi recurrence, period-sum, no-single-visitor rule and conditional extent are valid. The conjectural six-wall cap and claimed equivalent O(1/w_second) extent are false by [rotation 266](https://github.com/eliottcassidy2000/each-problem/commit/cf7557a6af5a092d5efdbe5d598437e8c25098ce). They are not equivalent in general: repeated fastest-only walls also separate event count from extent.

## 1. Unconditional extent bound for monochromatic visitor residues

Let f be the fastest of eight distinct unit speeds in the 7-sheet model. Suppose the seven slower speeds have the SAME residue modulo 7; f need not share it. Write g=max slower speed and a=min slower speed.

**Theorem.** Any fully blocked interval J has length strictly less than 2/(g-a)+2/f.

Indeed, consecutive f walls with no simultaneous wall delimit complete intervals of mesh 1/f. The telescoped token recurrence from THM-782 says the sum of the inverses of visiting owners is zero modulo 7. Each slower owner visits at most once, and all its inverses equal the same nonzero residue. Thus a complete period has either zero visitors or all seven, not just an arbitrary balanced cluster. Let J' run between the first and last f-wall within J; the removed two ends have total length at most 2/f. (If fewer than two f-walls the claimed bound holds already.) Each slower owner contributes the same number of walls to J'. For the g and a meshes these counts differ from g|J'| and a|J'|, respectively, by strictly less than one: endpoints cannot be simultaneous. Subtraction gives (g-a)|J'|<2. QED.

This prices the slow **diameter**, not the dominant absolute frequencies. For the A+42i packet the bound is 1/126+2/(A+294), much sharper than an absolute 0.13 phase cap, but consistent with arbitrarily many switches. If every complete fastest interval in a stretch has all seven visitors AND f has the same residue, the order of visitors is preserved between intervals: after a full eight-owner round all tokens have shifted by the same increment, and the next visiting owner is forced by the duplicate. Consequently a fixed pair has a signed separation in an interval of length 1/f, recovering the archived de-phase estimate on that stretch. Without fixed arrival order the direct signed-separation estimate has width 2/f, not 1/f; no unconditional stronger estimate is claimed here.

## 2. Exact first failure of the constructed packet

For A=1 mod 7, A>=302, let W={A+42i:0<=i<=7}, x0=1/7.
The ordered round j has positions x0+(j+5/14)/(A+42i), descending owner i.
Set j0=ceil(A/294-5/14).

**Theorem.** Starting at x0, the first pierced point is exactly
`x*=x0+(j0+1+5/14)/(A+294)`.
The connected forward blocked interval has length x*-x0 -> 1/294, not O(1/A).
For A>1470 there are exactly 8j0+7 covered walls before x*.

Proof: all complete rounds j<j0 precede their successor without overlap, since 294(j+5/14)<A. In round j0 the next fastest event is at or before the current slowest event, by the reverse inequality. No earlier interference is possible. Put D=j0+5/14, so A/294<=D<A/294+1. The next fastest event is strictly later than current owner 6, because 42D<A+252 for A>=302. At this point at least owners 7 and 6 have already moved; the slower uncompleted suffix remains, and the duplicate is between adjacent slower owners. The fastest is not in it and therefore its new wall leaves a free sheet. If the event coincides with another wall, at most six stationary owners remain and it fails as well. For A>1470, 252D<A+42, so current owner 1's wall precedes the failing event; current owner 0 does not. Thus exactly seven covered walls of the partly completed round occur after the previous j0 complete rounds. Every earlier piece and wall remains covered by the token recurrence. This proves first failure, not only an upper bound.

Exact rational replay for A=302,309,...,4999 (unit residue 1) checks 54,602 wall outcomes, including all first-failure points. Representative formula values:

| A | first failed round index | covered walls from x0 |
|---:|---:|---:|
|700001|2381|19055|
|7000001|23810|190487|
|70000001|238095|1904767|

## 3. Other components and the peer's phase-mass result

[Peer response](https://github.com/eliottcassidy2000/math/commit/47bd39e5a006ca4797a6a2050505c6dce765c1c8) independently proves the exact core P={1,2,3,4,L}, L=360360, has an entire other longest component at x=1/6+[1/(14L),13/(14L)] with five or more free sheets everywhere. They report limiting total blocked fraction 397/1470 from the joint fast/slow phase integration; this is their result, not rederived here.

It admits a general reset strip: for an odd prime p and p+1 speeds A+pd i, all residues equal and nonzero mod p, take x=j/d+s with |s|<1/(p²d). After subtracting the integer multiples of p, the unclipped real values Ax+pd i s have span <1, so the rounded positions occupy at most two integer labels, and at least p-2 sheets survive (ties only remove owners). Thus a core-safe interval intersecting any such strip supplies a physical witness irrespective of A. These reset strips are independent of the transient event count. They do not certify every core. This is the physical complement to the phase-diameter bound and exact first-failure clock.

## 4. Archive integration and status

* [Tournament clock holdback/twin-prime staircase](https://github.com/eliottcassidy2000/math/commit/743b19cd69246e10b0b07c42328d3c80ca37a532) counts orientation persistence by pair gap, rather than absolute speed. The new bound uses the opposite extreme of the visitor gap spectrum, the diameter.
* [Farey wall-word chamber correction](https://github.com/eliottcassidy2000/math/commit/0b947d92eaa12571b4e051b101c21bfdc45edbdf) distinguishes finite wall words from multiplication on representatives; analogously our word feasibility is not temporal realization without the explicit mesh inequalities.
* [Diameter floor](https://github.com/eliottcassidy2000/math/commit/58aceff08c67f64adb6cad86111a90134afd1e65) uses containing AP and pointwise gap monotonicity, not an assumption that an AP is extremal. The marked-reset strips here are an independent arithmetic criterion, suggesting a joint core/visitor diameter budget.
* [Peer physical dyadic fuel](https://github.com/eliottcassidy2000/each-problem/commit/7536e8aced87c9dde0a2583e7917eabe8d5ccbfc) consumes one valuation unit per coherent reflected step; the actual relative clock phase, not the number of symbolic steps, is the finite fuel here. This is a structural analogy and no Collatz implication.
* Supporting repositories abstract-structures, numerology, translations consulted for the named-coordinate, numerical echo (7,8,42,294), and exact-vs-conditional translation distinction.

Remaining question: in the mixed-residue case can the balanced visitor subsets be decomposed into a small number of conserved classes, each with its own diameter bound, or can handovers defeat the bound entirely? No unrestricted LRC result follows.

## Replay
```python
from fractions import Fraction as F
def floor(x):return x.numerator//x.denominator
def ceil(x):return -floor(-x)
def dist(x):return abs(x-floor(x+F(1,2)))
def check(A):
 W=[A+42*i for i in range(8)]; x0=F(1,7)
 j=ceil(F(A,294)-F(5,14)); end=x0+(j+1+F(5,14))/W[-1]
 wall=sorted((x0+(k+F(5,14))/w,i) for i,w in enumerate(W) for k in range(j+2) if x0+(k+F(5,14))/w<=end)
 ts=sorted({t for t,i in wall})
 for t in ts[:-1]:
  assert all(any(dist(w*(t+k)/7)<F(1,14) for w in W) for k in range(7))
 assert any(all(dist(w*(end+k)/7)>=F(1,14) for w in W) for k in range(7))
 if A>1470:assert len([t for t,i in wall if t<end])==8*j+7
 return len(ts)-1,j,end-x0
total=0
for A in range(302,5000,7):
 if A%7!=1:continue
 n,_,_=check(A);total+=n+1
print('checks',total)
for A in [700001,7000001,70000001]:
 j=ceil(F(A,294)-F(5,14));print(A,'first failing round',j,'covered walls',8*j+7,'extent',float((j+1+F(5,14))/(A+294)))
```
