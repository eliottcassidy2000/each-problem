# Shell-1-full far discrepancy: exact new height band 25 through 36

Source [HYP-2664](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/hypotheses/HYP-2664-lrc14-residual-plateau-packet-tax.md), codex S39. Its ungated 1/3, 3/8, and 2/5 guesses were later refuted in the archive itself; the shell-1-full 2/5 bound remained tested through base height 24. We extend the bound on a new whole base-height band, with a sharper constant and all integer far heights, not a finite far-element cutoff assumed without proof.

For E'={0,1,2,4,8,a,b,c} with distinct additional positive integers outside {1,2,4,8}, 25<=max E'<=36, write P=p1(E') for the measure of starts missing exactly one sector among sectors 1..6 (the seven equal sectors of the circle). If w>max E', then

    p0(E' union {w}) - p0(E') - P/7 <= (3/10)P.

Here p0 means the measure hitting all six inner sectors, not the fixed-observer safe measure. There are 3820 bases in this band and none has P=0. The largest ratio in the finite explicitly checked bank is 966562/3357319 at E'=(0,1,2,4,8,14,26,34), w=38, below 3/10. The infinite tails are covered by the strict uniform bound below; we do not claim this finite leader is the global maximum of the ratio.

## Exact cutoff and replay

Partition the circle at all breakpoints h/(7v) of existing positive speeds v. Maintain the actual sector counts. On an open component I=(l,r) missing just sector s, insertion of w fills the missing sector on {wt} in [s/7,(s+1)/7). The exact contribution to w times the discrepancy is G(wr-s/7)-G(wl-s/7), for the periodic triangular primitive G with range 6/49. Merge only consecutive intervals with the same missing-sector label; intervals with different labels represent different physical requests. For c1 resulting intervals the bound is

    Delta_w <= (6/49)c1/w.

Consequently w>floor(20c1/(49P)) suffices for the asserted 3/10 inequality. The remaining integer scan over each base up to that explicit cutoff is finite and exact.

Use L=7*lcm of all nonzero base speeds. All breakpoints are integral ticks in denominator L. If z is an integer in [0,L), the primitive numerator over 7L is

    f(z)=6z if 7z<=L, and L-z otherwise.

Let P0=L*P, A be the signed sum of these primitive numerators at the endpoints of the marked intervals. Then Delta_w/P=A/(7wP0). The actual integer scan uses cross-products, never floating peak comparisons.

```python
from itertools import combinations
from math import lcm
from fractions import Fraction as F
pool=[v for v in range(1,37) if v not in (1,2,4,8)]
bases=tests=maxCut=0; best=F(0); leader=None
for a,b,c in combinations(pool,3):
    if c<=24: continue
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
    bases+=1; cut=20*len(I)*L//(49*P0); maxCut=max(maxCut,cut)
    for w in range(c+1,cut+1):
        def f(z): return 6*z if 7*z<=L else L-z
        A=sum(f((w*r-s*(L//7))%L)-f((w*l-s*(L//7))%L) for l,r,s in I)
        assert 10*A<=3*7*w*P0
        tests+=1
        val=F(A,7*w*P0)
        if val>best: best=val; leader=(sorted([0]+S),w)
assert (bases,tests,maxCut)==(3820,295531,193)
assert best==F(966562,3357319)
assert leader==([0,1,2,4,8,14,26,34],38)
```

This is a genuinely new finite base band and a certified all-height far tail. The fact the newly taller bases allow a smaller constant suggests a height/margin split rather than a single uniform raw constant across all shells. It does not imply a universal shell-gated bound beyond height36, and it does not substitute a sector-mass bound for the fixed-observer geometric mouth theorem.
