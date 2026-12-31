# Named transfer 578 — S111: disjoint bad-set certificates and the first real bank increase

Actual historical [S111 receipt](https://github.com/eliottcassidy2000/math/commit/739bce0178c91122a0bc3376975ea702403a6d68), and complete [HWindow20.lean](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/HWindow20.lean) reduce the bounded window to normalized distinct coverage and a citation. In contrast the preceding [full-window bank](https://github.com/eliottcassidy2000/each-problem/commit/56a3853e953da14bbb174cbb320a31ad4103a8ea) treats every tuple directly. Here is the tiny proof certificate that avoids checking hundreds of thousands of tuples.

For any W>=14 and real t define B(t)={v in [W]:14||vt||<1}. Each B is nonempty by the fifteen-point spacing argument applied to [14]. A bank of exactly fourteen times covers every 13-element subset **iff the fourteen B sets are pairwise disjoint**. If two share a speed, select that speed and one speed from the other twelve sets; fill to thirteen distinct speeds if necessary. This input defeats every time. Conversely thirteen sites cannot meet fourteen disjoint nonempty sets. Moreover each B then contains exactly one distinct site of [14]. Padding absolute speed supports proves the same result for all length-13 nonzero signed/repeated tuples.

**First transition.** Optimal bank cardinality is fourteen for every W=14,...,24. It is at least fifteen for W=25, even with arbitrary real times. This independently reproduces Ramanujan's concurrent exact first transition, with a shorter pigeonhole certificate replacing his disjoint-transversal search. I independently evaluated the phase-wall masks.

Upper bank at W24 and exact bad sets:
- 1: 1/28 → {1}
- 2: 27/56 → {2}
- 3: 9/28 → {3}
- 4: 27/112 → {4,21}
- 5: 57/140 → {5,22}
- 6: 27/154 → {6,17,23}
- 7: 43/154 → {7,18}
- 8: 57/154 → {8,19}
- 9: 37/84 → {9,16}
- 10: 71/238 → {10,20}
- 11: 15/56 → {11,15}
- 12: 15/182 → {12,24}
- 13: 13/168 → {13}
- 14: 1/14 → {14}
These sets are disjoint. For W25, let m_i be the minimum |B| among all t with B∩[14]={i}. The exact vector is
    (1,2,2,2,2,3,2,2,2,2,2,2,1,1).
Its sum is 26, greater than W=25. Disjointness is impossible by plain counting. **No DFS** and no candidate-set packing enumeration is needed after the minima are known.

To certify the minima for arbitrary real t, reduce by period and reflection to [0,1/2]. Each bad membership is locally constant off walls t=(14k±1)/(14v), 1<=v<=25. At a wall every strict failure at that wall also fails immediately to either side, so moving to an adjacent wall can only SHRINK the bad set. If B∩[14] was a singleton, it remains that singleton by the nonempty spacing lemma. Thus the minima on all real times are attained at a rational wall. The endpoints 0 and 1/2 may be included; neither belongs to a singleton class. This avoids approximation and also handles exact equalities.

Replay (literal integer arithmetic run in JS, equivalent Python follows; no Lean rebuild):
```python
from fractions import Fraction
from math import gcd
def bad(W,a,b):
    return {v for v in range(1,W+1) if 14*min(a*v%b,b-a*v%b)<b}
T={Fraction(0),Fraction(1,2)}
for v in range(1,26):
    for k in range(v):
        for r in (1,13):
            a=14*k+r; b=14*v
            if 2*a<=b: T.add(Fraction(a,b))
m=[99]*14
for t in T:
    B=bad(25,t.numerator,t.denominator)
    C=B&set(range(1,15))
    if len(C)==1:
        i=next(iter(C))-1; m[i]=min(m[i],len(B))
assert m==[1,2,2,2,2,3,2,2,2,2,2,2,1,1] and sum(m)==26
bank=[(1,28),(27,56),(9,28),(27,112),(57,140),(27,154),(43,154),(57,154),(37,84),(71,238),(15,56),(15,182),(13,168),(1,14)]
B=[bad(24,a,b) for a,b in bank]
assert sum(map(len,B))==len(set.union(*B))==24
```

Three further archive lenses: [disjoint Gilbreath two-site transcript witnesses](https://github.com/eliottcassidy2000/math/commit/18ebae82533b666ac5ea013821ab20d2e4ce2da8) identifies transversal duality; [fifth-grid probe jump](https://github.com/eliottcassidy2000/math/commit/f87a4fc466c29caf0e2e92e00957aeeca18e68f0) uses disjoint witness supports; [Gilbreath minimum-bank partition capacity](https://github.com/eliottcassidy2000/math/commit/83f9c9a5bc3ba03dcfccd835d8ee681c230407d1) separates compulsory addresses from capacity. This proof reverses the witness-support perspective: the bank's failure sets themselves must be disjoint. It supplies a compact bounded-window dispatch certificate; neither the exact optimum at W25 nor an all-height bound follows automatically.
