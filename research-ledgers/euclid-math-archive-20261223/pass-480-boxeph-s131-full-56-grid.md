# Pass 480 — a full 56-denominator no-blocker certificate at 4/55

Source: [Boxeph S131](https://github.com/eliottcassidy2000/math/commit/2c609033953465ad12f351b71bde28c41fbfe119), July 19. The archived inclusion-exclusion counts necessary residue constraints and reports no 4/55 realizer at cap 32; no independent replication of the cap census here. Atlas starting point: [local equioscillation versus global obstruction](https://github.com/eliottcassidy2000/abstract-structures/commit/f9749cbaf22d0a875af632710e1e624db2e4a779).

## Exact result

There is a primitive set of 13 distinct positive speeds with **literal** active straddlers 7 and 48 at phase 32/55, with grid margin exactly 4/55. At every denominator q<=56 (all phases b/q, not just unit numerators), the margin is <=4/55. Nonetheless none of the speeds is divisible by 17,19,23,25. Thus those four blockers are not required even with full grid checks through 56. This strengthens the archived necessary-only CRT feasibility to an explicit marked full-grid witness. It is not an actual maximum 4/55: at 4/57 its margin is 6/57=2/19.

Use pairwise coprime moduli
[275,32,27,49,13,17,19,23,29,31,37,41,43,47,53]
and rows
```
7 7 7 7 7 7 7 7 7 7 7 7 7 7 7
48 16 21 48 9 14 10 2 19 17 11 7 5 1 48
187 0 0 1 1 1 5 6 1 1 1 1 1 1 1
131 0 0 0 1 5 2 3 1 1 1 1 1 1 1
49 0 0 1 0 4 6 4 1 1 1 1 1 1 1
265 0 0 0 1 7 8 9 1 1 1 1 1 1 1
181 0 0 1 1 2 1 1 1 1 1 1 1 1 1
221 1 1 1 1 6 2 8 0 0 0 0 0 0 0
216 1 1 1 1 4 3 11 1 1 1 1 1 1 1
147 1 1 1 1 3 6 10 1 1 1 1 1 1 1
44 1 1 1 1 2 3 9 1 1 1 1 1 1 1
267 1 1 1 1 6 8 5 1 1 1 1 1 1 1
139 1 1 1 1 8 4 8 1 1 1 1 1 1 1
```
Their product is 164249358725037825439200. Least positive CRT representatives:
```
7, 48, 3804790918741131794112, 162993761325077953366656, 131428599114316447835424, 30215624090679945671040, 1752814569182698421856, 69680550568786781944321, 56088666707976854209441, 161774573786272488446497, 31947333387442115374369, 163459697960027327747617, 30834636891031477209889
```
The first two are 7 and 48, coprime, and remain physically fixed. At 32/55 their signed residues are +4 and -4; all other distances are strictly larger than 4. Nonzero maxima before 57, in integer numerator units:
17:1, 19:1, 23:1, 25:1, 34:2, 38:2, 46:3, 50:3, 51:3, 55:4. All omitted q=2..56 have a literal blocker. Each q<=56 divides the CRT period. At 57, which also divides the period, the witness remains a shared-factor obstruction after every permitted lift. Every finite collection of additional moduli coprime to the period may be blocked by one of the other eleven speeds, by CRT; lift by a sufficiently large multiple of the enlarged product to keep all entries distinct. This maintains the two literal straddlers, primitivity, tested full grids and absence of the four named blockers. It does not eliminate shared-factor denominators. No assertion about true 4/55 realizers or LRC.

## Replay (Python, standard library)

```python
from math import gcd, prod
Q=[275,32,27,49,13,17,19,23,29,31,37,41,43,47,53]
C=[[7,7,7,7,7,7,7,7,7,7,7,7,7,7,7],[48,16,21,48,9,14,10,2,19,17,11,7,5,1,48],[187,0,0,1,1,1,5,6,1,1,1,1,1,1,1],[131,0,0,0,1,5,2,3,1,1,1,1,1,1,1],[49,0,0,1,0,4,6,4,1,1,1,1,1,1,1],[265,0,0,0,1,7,8,9,1,1,1,1,1,1,1],[181,0,0,1,1,2,1,1,1,1,1,1,1,1,1],[221,1,1,1,1,6,2,8,0,0,0,0,0,0,0],[216,1,1,1,1,4,3,11,1,1,1,1,1,1,1],[147,1,1,1,1,3,6,10,1,1,1,1,1,1,1],[44,1,1,1,1,2,3,9,1,1,1,1,1,1,1],[267,1,1,1,1,6,8,5,1,1,1,1,1,1,1],[139,1,1,1,1,8,4,8,1,1,1,1,1,1,1]]
L=prod(Q)
assert all(gcd(a,b)==1 for i,a in enumerate(Q) for b in Q[:i])
V=[sum(r*(L//q)*pow(L//q,-1,q) for r,q in zip(row,Q))%L for row in C]
assert V==[7,48,3804790918741131794112,162993761325077953366656,131428599114316447835424,30215624090679945671040,1752814569182698421856,69680550568786781944321,56088666707976854209441,161774573786272488446497,31947333387442115374369,163459697960027327747617,30834636891031477209889]
assert V[:2]==[7,48] and len(set(V))==13 and min(V)>0
assert all(v%p for v in V for p in [17,19,23,25])
def md(b,q):
    return min(min(v*b%q,(-v*b)%q) for v in V)
def maximum(q):
    return max(md(b,q) for b in range(1,q//2+1))
assert all(L%q==0 and 55*maximum(q)<=4*q for q in range(2,57))
assert md(32,55)==4 and maximum(55)==4
assert [v*32%55 for v in V[:2]]==[4,51]
assert min(min(v*32%55,(-v*32)%55) for v in V[2:])>4
assert maximum(57)==md(4,57)==6 and L%57==0
```

Independent JS integer verification of the full 2..57 grid (812 phase checks). Numerical bridges: 55=F_10=1+...+10, 56=7*8, 57=3*19. The active phase 32/55 has inverse 7^{-1}=8 mod55 because 56=55+1; hence 4*8=32. This is an exact arithmetic inverse, not a Moore-57 graph obstruction. The next question is whether the 3-by-19 shared-factor grid can be repaired along with 2-by-19 without losing the strict marked phase. Peer comparison: [bounded Chan–Pak signature bank](https://app.slack.com/archives/C0CR5PHT4LR/p1798271295798669): a finite bank may suffice on a finite interval without a uniform theorem. Here finite local coverage explicitly fails to certify global height. 
