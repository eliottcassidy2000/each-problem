# The complete all-height far-tax frontier at base height 13

Source [HYP-2667](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/hypotheses/HYP-2667-lrc14-p1-tax-packet-frontier.md), codex S41. Its exact 13,728-row bank scanned only the next eight far speeds. Here the same sharp leader and exceptional counts are proved over EVERY integer far speed, using a mathematically justified tail cutoff (no shell condition).

**Theorem.** Let E' consist of 0 and any seven distinct positive integers from [1,13], and let w>max E' be any integer. Put P=p1(E') (mass missing exactly one of six inner sectors at the seven-sector scale). Then P>0 and

    Delta_w/P <= 997/2562.

Equality holds uniquely for E'=(0,1,2,4,6,7,8,10), w=12. Across the entire infinite far bank, exactly 17 rows exceed 1/3, exactly two exceed 3/8, none exceed 2/5. Thus the archived finite exceptions are the full exceptions for this base bank, not a statement limited to eight additional speeds.

## Proof

For each base partition the circle into cells at the rational breakpoints h/(7v) of its seven positive speeds. Keep the actual one-missed-sector label on each cell and merge touching cells only when they have the same label. With k1 such labelled intervals, the exact primitive identity and oscillation 6/49 give Delta_w<=6k1/(49w). Therefore for w>floor(18k1/(49P)), the ratio is strictly below 1/3. Below or at that bound we test all rows exactly. This one finite threshold controls the full frontier, the sharp maximum, and the exception counts simultaneously.

The common denominator L=7*lcm(S) gives exact integer ticks for the cell boundaries. Let P0=L*P and f(z)=6z for 7z<=L, L-z otherwise, for z in [0,L). The signed shifted endpoint sum A of f satisfies Delta_w/P=A/(7wP0). The raw source formula is verified by integrating the centered sector indicator; there is no assumption of independent sectors.

## Exact replay

```python
from itertools import combinations
from math import lcm
from fractions import Fraction as F
bases=rows=maxCut=0
counts=[0,0,0]
target=F(997,2562); ties=[]
for S in combinations(range(1,14),7):
    L=7*lcm(*S)
    E=sorted((h*(L//(7*v)),j,h%7)
             for j,v in enumerate(S) for h in range(1,7*v))
    counts_sector=[8]+[0]*6; labels=[0]*7
    I=[]; P0=0; last=0; i=0
    while True:
        t=E[i][0] if i<len(E) else L
        missing=[s for s in range(1,7) if counts_sector[s]==0]
        if t>last and len(missing)==1:
            s=missing[0]; P0+=t-last
            if I and I[-1][1]==last and I[-1][2]==s: I[-1]=(I[-1][0],t,s)
            else: I.append((last,t,s))
        if i==len(E): break
        while i<len(E) and E[i][0]==t:
            _,j,s=E[i]; i+=1
            counts_sector[labels[j]]-=1; counts_sector[s]+=1; labels[j]=s
        last=t
    assert P0>0; bases+=1
    cut=18*len(I)*L//(49*P0); maxCut=max(maxCut,cut)
    for w in range(max(S)+1,cut+1):
        rows+=1
        def f(z): return 6*z if 7*z<=L else L-z
        A=sum(f((w*v-s*(L//7))%L)-f((w*u-s*(L//7))%L) for u,v,s in I)
        y=F(A,7*w*P0)
        assert y<=target
        if y==target: ties.append((S,w))
        for j,q in enumerate([F(1,3),F(3,8),F(2,5)]):
            counts[j]+=int(y>q)
assert (bases,rows,maxCut)==(1716,73685,117)
assert counts==[17,2,0]
assert ties==[((1,2,4,6,7,8,10),12)]
```

The independent exact sweep using cross-multiplication reproduced 73,685 finite candidates, maximum cutoff117, a unique equality and the exact exception counts. A separate scan using just the target 997/2562 yields 59,953 rows, cutoff100, also with that unique equality. The extra checks above certify the complete counts down to threshold1/3.

This corrects the evidentiary status of the archived leader: it is now a true all-far-height maximum at B13. B14 has an archived shell-damaged counterexample to the global 2/5 conjecture, so this result cannot be extrapolated to arbitrary base heights or unrestricted Lonely Runner.
