# Mac-mini S76: the proposed common cumulant extremizer fails at fourth order

[Archived S76](https://github.com/eliottcassidy2000/math/commit/99fc1155de7bbba117952c198eabd4353fe20847) checks 400 random anchored eight-site sets and concludes that AP jointly maximizes second/third cumulants and bimodality while minimizing the fourth cumulant. The latter is false, even in the small physical span-14 bank. We independently exhaust the full bounded bank and give exact witnesses, separating the parity targets rather than conflating them.

For E⊂{0,...,20}, |E|=8, 0∈E, and t uniform in [0,1], color each e by floor(7{et}). Let N=7−number of occupied colors and q_j=P(N=j). Cumulants are defined in terms of the ordinary raw moments of N (not the cumulants of separately named missing indicators). Exactly partition by endpoints j/(7e), with e>0; every open cell has a constant occupancy mask. With L=7·lcm(1,...,20)=1,629,547,920, all endpoints lie on the integer L-grid. On the 896 cells, integer lengths give exact masses for every subset. We enumerate all binom(20,7)=77,520 anchored sets.

| statistic | proposed AP direction | strict beaters among 77,520 | ties |
|---|---|---:|---:|
| κ₂ | maximum | 0 | 2 |
| κ₃ | maximum | 0 | 2 |
| κ₄ | minimum | 38 | 2 |
| q0+q6 | maximum | 0 | 2 |
| q6 | maximum | 0 | 2 |

The two ties for each are AP and its double. Min κ₄ instead occurs at E={0,3,6,8,11,14,16,19}, with value −1290645601696476339/703962359951523904≈−1.833401436. AP has κ₄=−8508306608/10809001875≈−0.787150072. These are bounded exact extremal counts, not a claim of unbounded extremality for κ₂ or κ₃.

The first span admitting any κ₄ beater is 14. There are four in the full binom(14,7)=3432 bank:
- {0,1,2,3,11,12,13,14};
- {0,1,4,5,6,9,10,14};
- {0,1,4,5,9,10,13,14};
- {0,4,5,8,9,10,13,14}.

A particularly simple two-block witness is the first. On the common L14=2,522,520 grid, AP and this two-block set have mass numerators, from q0 through q6:
```
AP:        (825396,616044,429000,267696,204204,128700,51480)
two-block: (490500,575850,654240,437190,254940,84060,25740).
```
The two-block κ₄ equals −409908539052005771/260346788885491308≈−1.574471269, almost twice the negative AP value. Its κ₂≈2.03664 and κ₃≈1.36858 are both *lower* than AP's 2.61196 and 3.73994. It also has lower q0 and q6. Thus the fourth cumulant cannot serve as an equivalent extremal target, even where the second, third and bimodal targets remain aligned in the observed bank. Every common integer dilation preserves the occupancy distribution by Haar invariance, producing infinitely many scaled counterexamples.

## Exact AP clump mass

The archived q6 formula itself has a simple proof at any number P≥2 of sectors and anchored AP {0,...,k−1}, k≥2. If every multiple lies in sector0, t∈[0,1/P); successive additions of t to an already allowed fractional value cannot wrap around 1, since both terms are <1/P and 2/P≤1. Inductively all unreduced multiples up to (k−1)t are <1/P. Conversely that condition suffices. Hence q_(P−1)=1/[P(k−1)], up to null endpoints. This is an AP identity, not an inequality over arbitrary sets.

## Reproducible exact comparison

For integer masses q_j L define u_r=sum j^r q_j L and D=L. Compare the integer numerators of the cumulants at common denominators:
```
D² κ₂=u₂D−u₁²;
D³ κ₃=u₃D²−3u₂u₁D+2u₁³;
D⁴ κ₄=u₄D³−4u₃u₁D²−3u₂²D²+12u₂u₁²D−6u₁⁴.
```
A literal Python replay (the independently run exact common-grid engine uses the same integer formulas):
```python
from math import lcm
from itertools import combinations
P=7;N=20;D=P*lcm(*range(1,N+1))
ends=sorted({0,D}|{j*(D//(P*e)) for e in range(1,N+1) for j in range(1,P*e)})
cells=[(b-a,[1<<(P*(e*(a+b)%(2*D))//(2*D)) for e in range(N+1)]) for a,b in zip(ends,ends[1:])]
def calc(S):
    q=[0]*7
    for w,A in cells:
        m=1
        for e in S:m|=A[e]
        q[7-m.bit_count()]+=w
    _,u,v,w,x=[sum(j**k*q[j] for j in range(7)) for k in range(5)]
    return (v*D-u*u,w*D*D-3*v*u*D+2*u**3,
         -(x*D**3-4*w*u*D**2-3*v*v*D**2+12*v*u*u*D-6*u**4),q[0]+q[6],q[6])
B=calc(range(1,8))
count=[0]*5;ties=[0]*5
for S in combinations(range(1,N+1),7):
    A=calc(S)
    for j in range(5):
        count[j]+=A[j]>B[j];ties[j]+=A[j]==B[j]
assert count==[0,0,38,0,0] and ties==[2]*5
```

The fourth cumulant includes mean and variance cross corrections with alternating signs; labeling it an even positive/negative face does not make its ordering follow from κ₂, κ₃ or q0. This agrees with the prior [Fejér-autocorrelation obstruction](https://github.com/eliottcassidy2000/each-problem/commit/2404a414a319c989632cb6c885d2655dc4269e32) that separate observers need separate extremal proofs. No general cap or Lonely Runner theorem follows.