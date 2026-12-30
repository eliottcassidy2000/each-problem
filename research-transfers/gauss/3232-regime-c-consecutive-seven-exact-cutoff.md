# Transfer 3232 — the consecutive-seven regime C window closes at 169

Source [kps S25](https://github.com/eliottcassidy2000/math/commit/58e81b684d0ee21d16f70db564363ac5986ecccf): the density/Hunter method suffered singles slack and numerical apparent threshold around 1100 for consecutive blocks. The actual unrestricted-window problem is substantially easier.

**Exact theorem (restricted family).** For w≥23, every closed interval of length 1/154 contains t clearing speeds w,…,w+6 at 1/14 iff
w ∉ {23,…,144,147,154,161,168}.
In particular the first permanent cutoff is 169; w=145 already succeeds. This is the far-block property for *all* such windows, independent of core, not general LRC14.

Proof: transfer 3230 with M=6 and L=1/154 gives all w≥616, because 1/154<1/30. For 23≤w≤615 the open union component condition in transfer 3231 is exact. Integer endpoint sweep below, independently run using BigInt cross products, 1,340,773 literal interval entries. No equality case. The listed failing rows have a component strictly longer than L, so a closed length-L subwindow exists. At w=148 the maximum is 1033/159544 <1/154; at w=150 the maximum is 23/3640. Failing arbitrary windows do not imply failing windows constructed by an actual core.

```python
from fractions import Fraction as F
def gap(w):
    rows=sorted((F(14*k-1,14*v),F(14*k+1,14*v))
        for v in range(w,w+7) for k in range(v+1))
    l,r=rows[0]; best=r-l
    for a,b in rows[1:]:
        if a<r: r=max(r,b)
        else: best=max(best,r-l); l,r=a,b
    return max(best,r-l)
bad=[]; equal=[]
for w in range(23,616):
    g=gap(w)
    if g>F(1,154): bad.append(w)
    if g==F(1,154): equal.append(w)
assert bad==list(range(23,145))+[147,154,161,168]
assert not equal

```

A related general improvement to S25's conditional ledger: for any interval of length L, the largest mass of a danger comb is (floor(vL)/7+min({vL},1/7))/v. Its excess above L/7 is at most 6/(49v), not 3/(7v). Hence seven singles are at most L+6/(7w). If a named Hunter spanning tree really supplies six pair intersections each ≥L/49 in this same window, its lower bound is positive at w>7/L=1078. With a single such pair credit the threshold is w>42/L=6468. These are conditional only; the direct consecutive theorem above needs no Hunter assumptions.

Sources used: S47 kernel witness; S47b batch correction; S25 actual probes and MISTAKE-072; new gap-rail proof and open interval sweep. The remaining near-equal small nonconsecutive shapes and arbitrary spread remain open.