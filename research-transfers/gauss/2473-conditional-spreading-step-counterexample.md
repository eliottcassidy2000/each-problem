# Transfer 2473 — a strict spreading-step counterexample for the archived conditional G2

Source https://github.com/eliottcassidy2000/math/commit/4143c4b079a54ee3ed5335762cad69080e5f8c20 (mac-mini S25; HYP-2834). The witness attainment is not in question. The missing spreading lemma is stronger than the consecutive minimum conjecture. Use the actual script definition https://github.com/eliottcassidy2000/math/blob/4143c4b079a54ee3ed5335762cad69080e5f8c20/04-computation/lrc14_witness_floor_WIDE_macmini_S25.py : G2(E,P)=meas{t: maxgap({et})>1/7 and ||pt||≥1/14 for all p in P}.

Take the archive's own worst-witness P=(1,11,12) for k=10, and
E=(0,1,2,4,5,6,7,8,9,10),
F=(0,1,2,4,5,6,7,8,9,11).
Only the last gap increases by 1; every other consecutive gap is unchanged, and both are primitive. Nevertheless G2(E,P)=20/33 and G2(F,P)=14018/24255, a strict decrease of 10912/388080. Their common exact grid has denominator 388080; mass numerators are respectively 235200 and 224288. Both remain greater than the reference consecutive value 19/49, so this rules out monotone one-step spreading, not the ultimate consecutive extremum or the floor.

For direct replay, let D be all positive differences of E or F separately, L=14 lcm(D∪P). Breakpoints of the order and of threshold gap comparisons are (7k+h)/(7d), d∈D,h=−1,0,1; runner-safety breakpoints are (14k±1)/(14p), p∈P. Between consecutive grid points all relevant signs remain constant. The following integer replay covers the entire unit interval:
```python
from math import lcm
def G(E,P):
    D={b-a for a in E for b in E if b>a}
    L=14*lcm(*D,*P)
    cut={0,L}
    for d in D:
        cut.update((7*k+h)*L//(7*d) for k in range(d+1) for h in (-1,0,1) if 0<(7*k+h)<7*d)
    for p in P:
        cut.update((14*k+h)*L//(14*p) for k in range(p+1) for h in (-1,1) if 0<(14*k+h)<14*p)
    cut=sorted(cut); out=0
    for a,b in zip(cut,cut[1:]):
        z=a+b; u=2*L
        if any(14*min(p*z%u,u-p*z%u)<u for p in P): continue
        s=sorted(e*z%u for e in E)
        if 7*max([u+s[0]-s[-1]]+[y-x for x,y in zip(s,s[1:])])>u: out+=b-a
    return out,L
```
Endpoints carry zero measure. A viable future proof must use a global replacement or a charged sequence with net improvement, not the asserted local monotonicity.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/7a23c5741f4ac4ad1e48b5b888563c457a1517a8 — defected AP rungs: the metric can jump when a single mark moves
- https://github.com/eliottcassidy2000/math/commit/860b3755752169981c35457b41c255ab13ecb1c8 — citation-node audit: attainment is separate from a quantified coverage bound
- https://github.com/eliottcassidy2000/math/commit/35e5041fe6415409c06808f1698b943c016a7ac7 — single-killer moving argmax: evaluating one old binding pair can miss the new global optimum
