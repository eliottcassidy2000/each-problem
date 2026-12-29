# Alternating two-rail lift: exact boundary degeneration and parity-maximizer law (transfer 583)

Source [opus July19 S410, manifesto and check at m=6, L=30,60,120,240](https://github.com/eliottcassidy2000/math/commit/99c1728e9ef5f99c6077a1411cb61bc9ec1ab307). It sampled a rational boundary curve. Here all rail lengths, all sufficiently large lift parameters, and all maximizing phases are exact.

For m>=2 and integer L>=2m−2 let V={L+1,L+3,...,L+2m−1} ∪ {2L+2,2L+4,...,2L+2m}. Write Q=3L+2m+1. Then

    M(V)=(L+1)/Q.

The full maximizing phase set, modulo t↔1−t (take [0,1/2]), is exactly two times:
    1/Q, and
    1/2−1/Q          if L is odd,
    1/2−1/(2Q)       if L is even.

So the apparently stable first/last active structure at the sampled small phase does not describe the other maximizing phase. The even case is primitive (all parity labels are retained); the odd case has common divisor 2.

Proof. The time t0=1/Q has all raw phases in [(L+1)/Q,(2L+2m)/Q], and endpoints attain the claimed value U. L>=2m−2 implies U>1/4. It suffices to bound any t whose clearance M>=U. Reflect t to [0,1/2]. All phases in both rails lie in the single ordinary interval [M,1−M] of width <1/2. Consecutive sites on either rail differ by +2 speeds, so their coordinate differences equal one common signed representative s of 2t mod 1 in (−1/2,1/2); no alternate wrap is possible in width <1/2. Put p=m−1 and x=frac((L+1)t). The second rail starts at y=frac(2x), and endpoint phases of the two rails are x+ps,y+ps. Since x and y both have clearance M, M<=1/3 and x is in either
    low: [M,(1−M)/2], y=2x
    high: [(1+M)/2,1−M], y=2x−1.
Let delta=1−3M. The endpoint constraints yield:
    low, s>=0: p|s|<=delta
    high,s>=0: 2p|s|<=delta
    low, s<0: 2p|s|<=delta
    high,s<0: p|s|<=delta.
E.g. low positive uses y+ps<=1−M with x>=M; low negative x+ps>=M and 2x<=1−M. The high cases follow by complementing both coordinates and reversing sign.

If s>=0 then s=2t. Low x forces (L+1)t>=M; high x forces (L+1)t> M, so delta>=2pM/(L+1), strict in high case. If s<0 set h=1/2−t>0, |s|=2h. For odd L, x=frac(−(L+1)h), hence high x requires (L+1)h>=1−x>=M and low x requires (L+1)h>=1−x> M. The same bound follows, strict in low case. For even L, x=frac(1/2−(L+1)h). Low x requires (L+1)h>=1/2−x>=M/2, giving delta>=2pM/(L+1). High x requires (L+1)h>=3/2−x>=1/2+M>M, strict. This excludes all M>U by rearranging 1>=3M+2pM/(L+1).

Equality in the permitted cases forces t0 or h=t0 for L odd, h=t0/2 for L even. For odd L all speeds even, so the second phase is the reflected t0 after a half-turn. For even L at t=1/2−1/(2Q), low x=(1−U)/2, y=1−U, s=−1/Q. The final x+ps=U, and y+ps>=U. All intermediate phases lie in the allowed interval. Thus all maxima found. QED.

Limit for fixed m is 1/3, with exact defect
    1/3−M = 2(m−1)/(3(3L+2m+1)).
This is an all-height boundary degeneration, not evidence of general Giri–Kravitz reverse inclusion. More generally the proof is a conserved signed step calculation on two named glide-reflection rails with common increment. It is not an assertion about the continuum Markov spectrum.

Independent exact check: all 759 pairs 2<=m<=12,2m−2<=L<=80, via enumerating every pair-sum grid (max is an opposite-slope pinch because U<1/2, single peak half-integer impossible). All maxima exactly the two predicted reflected times.

```python
from fractions import Fraction as F
from math import gcd
n=0
for m in range(2,13):
 for L in range(2*m-2,81):
  V=[i+(1 if i%2 else 2)*L for i in range(1,2*m+1)]
  Q=3*L+2*m+1; U=F(L+1,Q)
  expected={F(1,Q),F(1,2)-F(1,Q if L%2 else 2*Q)}
  seen=set()
  for q in {v+w for i,v in enumerate(V) for w in V[i+1:]}:
   for a in range(1,q//2+1):
    t=F(a,q)
    val=F(min(min(v*a%q,q-v*a%q) for v in V),q)
    assert val<=U
    if val==U: seen.add(t)
  assert seen==expected,(m,L,seen)
  n+=1
print(n) # 759
```

S410's other anchors require care: the weighted partial-quotient flattening sequence comes from a finite rational sampling grid, not actual maximizers in general (see [581](https://github.com/eliottcassidy2000/each-problem/commit/9c57c6d52f8083f9d00e3718afea674b468ef392)). The two-ledger model remains a lens, not a classification of tight families. Cross-topic: [Hardy's endpoint-weighting split](https://github.com/eliottcassidy2000/each-problem/commit/38bcd71eb67a50e5d1560a85e0a6fe9820e21738) separates physical endpoint marks from smooth clock averages. Here parity changes the exact second maximizing endpoint but not the value.
