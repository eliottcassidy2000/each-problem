# Exact all-height shell-gated far frontier, base height 14

Source [HYP-2668](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/hypotheses/HYP-2668-lrc14-b14-shell-gated-p1-tax.md), codex S42, and the [all-height B13 predecessor](https://github.com/eliottcassidy2000/each-problem/commit/e9ce24c0b584e813ede91af0296ee9a9f2ff3711). The archive checked only the next eight far speeds. Here both maxima, uniqueness, and all exception counts hold for EVERY positive integer far speed beyond the base.

Let E'={0}+any seven-subset of [1,14] and w>max E'. Define the seven-sector p0 and p1 as the masses covering every inner sector and missing exactly one inner sector; define Delta_w=p0(E' union {w})-p0(E')-p1/7.

**Theorem.** Write R=Delta_w/p1. Every base has p1>0. Then:

* Over all bases, R<=7071/17584, attained uniquely at E'=(0,1,4,6,8,10,12,14), w=16. This is the unique row exceeding 2/5.
* Over shell-1-full bases ({1,2,4,8} retained) the sharp maximum remains 997/2562, attained uniquely at E'=(0,1,2,4,6,7,8,10), w=12.
* Across the complete far-height bank exactly 32 rows exceed 1/3, exactly 5 exceed 3/8, exactly 1 exceeds 2/5, and zero exceed 5/12.

No gcd restriction is needed here: the 3,432 bases even include the all-even base. There are exactly 120 shell-1-full bases. The proof certifies the complete finite frontier of exceptional responses, not just the original +8-row bank.

## Proof

On each one-missed-sector component (u,v,s), the exact shifted primitive G(y)=integral_0^{frac y}(1_[0,1/7)-1/7) has oscillation 6/49. If its merged labelled interval count is c1, Delta_w <=6c1/(49w). Thus w>floor(18c1/(49p1)) strictly misses the lowest threshold 1/3; it cannot affect either maximum or any exception count. The endpoints of all cells are integer multiples of 1/L, L=7*lcm of the seven positive speeds. In numerator units 7L the primitive is f(z)=6z for 7z<=L and L-z otherwise, z in [0,L). For P0=Lp1 and signed sum A of f at shifted endpoints, the exact ratio is A/(7wP0). All comparisons below are rational and the cutoff is exact.

## Replay

```python
from itertools import combinations
from math import lcm
from fractions import Fraction as F
bases=fullbases=rows=maxCut=0
counts=[0,0,0,0]
target=[F(7071,17584),F(997,2562)]
ties=[[],[]]
for S in combinations(range(1,15),7):
    bases+=1
    gate=all(x in S for x in (1,2,4,8))
    fullbases+=int(gate)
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
    assert P0>0
    cut=18*len(I)*L//(49*P0); maxCut=max(maxCut,cut)
    for w in range(max(S)+1,cut+1):
        rows+=1
        def f(z): return 6*z if 7*z<=L else L-z
        A=sum(f((w*v-s*(L//7))%L)-f((w*u-s*(L//7))%L) for u,v,s in I)
        y=F(A,7*w*P0)
        for k in ([0,1] if gate else [0]):
            assert y<=target[k]
            if y==target[k]: ties[k].append((S,w))
        for j,q in enumerate([F(1,3),F(3,8),F(2,5),F(5,12)]):
            counts[j]+=int(y>q)
assert (bases,fullbases,rows,maxCut)==(3432,120,160743,132)
assert counts==[32,5,1,0]
assert ties==[[((1,4,6,8,10,12,14),16)],[((1,2,4,6,7,8,10),12)]]
```

Independent exact integer replay: 160,743 rows, cutoff maximum132, unique maxima as stated. Thus the first global 2/5 failure in this B14 frontier is genuinely shell-damaged, and no additional such failure appears at higher w. This is a bounded-base proposition of sector coverage, not a proof of the shell-1 geometric mouth gate or unrestricted LRC14.
