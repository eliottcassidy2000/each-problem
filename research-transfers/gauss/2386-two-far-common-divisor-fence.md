# Transfer 2386 — two far singleton runners with a common divisor, all reduced ratios

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L52449 (KPS S23 single-far closure; multi-far remains open). Let E={0,1,2,3,4,5,6,ga,gb} with a,b distinct coprime positive integers and g>=190. Then the physical full seven-sector cover probability is strictly below 45/91. This resolves one genuine, infinite two-far branch uniformly in the reduced ratio, including its smallest resonances.

Proof. Freeze y={gx}; conditionally x is a g-point grid as in Transfer 2384. The base {0,...,6} has 84 distinct cyclic breakpoints (verify below); on each y slice the full cover event is a union of at most 42 intervals, so grid error<=42/g. In the independent (x,y) model the two new labels, floor(7{ay}) and floor(7{by}), each uniform, can fill at most two missing sectors. If exactly one sector is missing the success probability is <=2/7 by union. If two are missing, the two new labels must hit them in either order. Put h=max(a,b)>=2. A single named ordered pair of sector hits has probability <= ceil(h/7)/(7h): condition on the phase of the h-frequency label, then the other phase enumerates a shifted h-point grid by coprimality, whose count in a half-open sector is at most ceil(h/7). For every h>=2 this bound <=1/14 (h<=7 gives 1/(7h); h>=8 gives ceil(h/7)/h<=1/2). Hence two missing sectors can be filled with probability <=1/7. This is uniform even for a:b=1:2 and does not treat them as independent. 

The base miss histogram p_j has numerators (62,144,81,58,39,26,10) over 420. Therefore full cover <=p0+(2p1+p2)/7+42/g=803/2940+42/g <45/91 for g>=190. No fixed upper bounds on a,b or on the physical speeds. The bound is a sufficient certificate, not an assertion of sharp g=190. For other bases the same theorem uses their own distinct walls and histogram. The general two-far case with gcd<190 remains outside this argument.

Exact replay:
```python
from fractions import Fraction as F
from math import lcm
es=list(range(1,7)); L=7*lcm(*es)
bs=sorted({0,L}|{j*(L//(7*e)) for e in es for j in range(1,7*e)})
p=[0]*7
for l,r in zip(bs,bs[1:]):
    hit={0}|{7*((e*(l+r))%(2*L))//(2*L) for e in es}
    p[7-len(hit)]+=r-l
assert L==420 and len(bs)-1==84
assert p==[62,144,81,58,39,26,10]
assert F(p[0],L)+F(2*p[1]+p[2],7*L)==F(803,2940)
assert F(803,2940)+F(42,190)<F(45,91)
```

Archive connections:
- https://github.com/eliottcassidy2000/math/commit/d674becc8282ccae4ac5691794c49a1f30360f63 — kind-pasteur-2026-03-22-S20ap: 6 competitive algorithms benchmarked and verified
- https://github.com/eliottcassidy2000/math/commit/98b851faba943a4fde3970986c7a14fa4ceaf3d2 — klein-2026-07-02-S108: session letter (hwindow slice 2)
- https://github.com/eliottcassidy2000/math/commit/fb1d4ce6aba7f88debb27caf532a18ab8b96b111 — opus-2026-07-10-S211: PROVE TwoDetunedClearing, the THM-678 d=2 counting (kernel-pure, foundational-axioms-only, root-wired) -- LRCIntervalCount.lean (card_le_of_mem_Ioo: <=floor(W
The competitive algorithm archive suggests reducing a speed search to exact event tests; the finite h-window witness bank isolates a bounded obstruction; the end-to-end clearing demo distinguishes a strict sufficient bound from the unrestricted runner problem. Riemann's translated-AP secondary Farey roof (https://github.com/eliottcassidy2000/each-problem/commit/456888c4afa7632215e58b4a7eae6545e67b6d62) is a different phase extremum. Here the integer base walls, not a selected maximizer, certify the full cover bound.