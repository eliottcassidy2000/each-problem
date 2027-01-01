# Shell-1-full far tax: an exact all-far-height band through base height 60

Source [HYP-2665](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/hypotheses/HYP-2665-lrc14-p1-tax-envelope-refinement.md), codex S40. Its raw p1/3 conjecture is false, and subsequent archived results gate the weaker 2p1/5 tax on the full shell {1,2,4,8}. The preceding [new band 25–36](https://github.com/eliottcassidy2000/each-problem/commit/0f1e456ead56fe4fbc0717b6952edac1176611b6) proves a 3/10 tax for every higher w. The next band permits an even stronger constant.

**Theorem.** For E'={0,1,2,4,8,a,b,c}, a,b,c distinct positive integers outside {1,2,4,8}, 37<=max(E')<=60, and every integer w>max(E'), the exact seven-sector discrepancy satisfies

    Delta_w = p0(E' union {w})-p0(E')-p1(E')/7 <= p1(E')/4.

Here p0 is full coverage of the six inner sectors and p1 the mass of exactly one missing inner sector; neither is the fixed-observer clearance measure.

There are 22,760 such bases. Every one has p1>0. The exact finite scan has 3,460,946 far rows, max cutoff385, with zero violations. A high observed ratio is 24201/102361 (about .2364), realized at E'=(0,1,2,4,8,12,34,38), w=42. We make no claim of a globally sharp ratio; the theorem is the explicit 1/4 cap across all w in the stated base band.

## Proof and finite replay

As in S39, keep the physical one-missed labelled intervals (u,v,s), merging only touching intervals of the same label. Let k1 be the number of these components, P=p1, and G the periodic primitive of the shifted indicator 1_[0,1/7)-1/7. Its exact oscillation is 6/49. Hence

    Delta_w <= 6*k1/(49*w).

For w>floor(24*k1/(49*P)) this gives the result immediately. For all smaller far speeds use the exact endpoint formula. In units L=7*lcm(nonzero E'), let P0=LP and f(z)=6z if 7z<=L, L-z otherwise, z in [0,L). The discrepancy ratio is A/(7wP0), where A=sum[f((wv-sL/7) mod L)-f((wu-sL/7) mod L)] over the integer interval endpoints. Test 4A<=7wP0. All these integers and the threshold comparisons fit well below 2^53 in the executed integer sweep; alternatively use arbitrary precision as below.

```python
from itertools import combinations
from math import lcm
from fractions import Fraction as F
pool=[v for v in range(1,61) if v not in (1,2,4,8)]
bases=tests=maxCut=0
example=None
for a,b,c in combinations(pool,3):
    if c<=36: continue
    S=[1,2,4,8,a,b,c]
    L=7*lcm(*S)
    E=sorted((h*(L//(7*v)),z,h%7)
             for z,v in enumerate(S) for h in range(1,7*v))
    count=[8,0,0,0,0,0,0]; labels=[0]*7
    I=[]; last=0; P0=0; i=0
    while True:
        t=E[i][0] if i<len(E) else L
        miss=[s for s in range(1,7) if count[s]==0]
        if t>last and len(miss)==1:
            s=miss[0]; P0+=t-last
            if I and I[-1][1]==last and I[-1][2]==s:
                I[-1]=(I[-1][0],t,s)
            else: I.append((last,t,s))
        if i==len(E): break
        while i<len(E) and E[i][0]==t:
            _,z,s=E[i]; i+=1
            count[labels[z]]-=1; count[s]+=1; labels[z]=s
        last=t
    assert P0>0
    bases+=1; cut=24*len(I)*L//(49*P0); maxCut=max(maxCut,cut)
    for w in range(c+1,cut+1):
        def f(z): return 6*z if 7*z<=L else L-z
        A=sum(f((w*r-s*(L//7))%L)-f((w*l-s*(L//7))%L) for l,r,s in I)
        assert 4*A<=7*w*P0
        tests+=1
        if (a,b,c,w)==(12,34,38,42): example=F(A,7*w*P0)
assert (bases,tests,maxCut)==(22760,3460946,385)
assert example==F(24201,102361)
```

This is a strict new height band, not a repeat of the archive's height24 scout. Combining the archived low band, S39 and this proof gives increasingly tighter certified constants as the base height grows through60, subject to the shell-1-full gate. It supplies no extrapolation to arbitrary heights, no shell-damaged argument, and no unrestricted LRC proof.
