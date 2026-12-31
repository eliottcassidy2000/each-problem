# S677: all-height single-coordinate apex-debt exclusion

Archive source: [S677 HYP-2253 actual coherent carry probe](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_apex_debt_lebesgue_s677.py) and [S676 base definitions](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_lebesgue_wall_s676.py).

For AP=(1,...,13) and Vstar=(1,2,3,4,5,6,7,8,9,10,11,13,24), delete any named entry q and insert any integer w≥14. The new row has positive strict-safe measure at 1/14, except AP replacing 12 by 24 (which is Vstar) or Vstar replacing 24 by itself (also Vstar). In particular ALL one-coordinate apex-debt rows with w a positive multiple of 14 are strict, with no carry-height restriction.

Proof. For the deleted core, intersect the exact strict-open safe intervals on (0,1/2). Let L be their longest length. The dangerous components for w have width at most 2/(14w). If w>1/(7L), at least one point of the longest core component survives in an open safe interval. Thus only the finite integer w from 14 through floor(1/(7L)) need checking. The caps in the order of the deleted entries are:

AP: 4,104/11,12,176/9,20,264/5,208/21,21/2,13,91/4,16,35,24.

Vstar: 16/3,104/11,12,176/9,240/11,176/7,144/17,336/11,13,91/4,16,16,35.

Exact rational intersection of strict safe cells gives 97 AP tests and 80 Vstar tests, with only the named walls. This is the single-apex all-height case, including arbitrary new w, not the full multi-carry Res27 fiber.

```python
from fractions import Fraction as F
D=F(1,14)
def cells(V):
    c=[(F(0),F(1,2))]
    for v in V:
        b=[((k+D)/v,(k+1-D)/v) for k in range((v+1)//2)]
        c=[(max(l,L),min(r,R)) for l,r in c for L,R in b if max(l,L)<min(r,R)]
    return c
for name,V in [('AP',list(range(1,14))),('Vstar',[1,2,3,4,5,6,7,8,9,10,11,13,24])]:
    caps=[]; fails=[]; tests=0
    for q in V:
        core=[v for v in V if v!=q]
        C=cells(core)
        cap=2*D/max(r-l for l,r in C)
        caps.append(cap)
        for w in range(14,int(cap)+1):
            tests+=1
            if not cells(core+[w]): fails.append((q,w))
    assert (tests,fails)==((97,[(12,24)]) if name=='AP' else (80,[(24,24)]))
    print(name, caps, tests, fails)
```

The two exceptions are the same named Vstar wall, not counterexamples at the weak threshold; the measure test does not settle other primitive multiple rows with several simultaneous carries.