# Transfer 772 — S76: full two-lift rigidity with a unique 2/25 exception

Source: [Opus S76](https://github.com/eliottcassidy2000/math/commit/03549e208e7989f4541352fce7257b732b848c2e), actual 143-line LRCWindowMargin13.lean diff and log. It formalizes the one-killer long-interval bound, not the multi-lift tower; reported green build not independently replayed. The contemporaneous S51 entry's corrected 14/169 minimum is valid for one lift but its attribution to {1..11,25} is false; the [sharp one-lift theorem](https://github.com/eliottcassidy2000/each-problem/commit/2bf9f12598e52b115cb7e9123d27d0ad5f47aa14) gives {1..11,168} instead.

## Theorem (all heights)

Take {1,...,12} and replace exactly two DISTINCT marked residues r,s by r+13k,s+13j, k,j>=1. Every such bank has M>=2/23 EXCEPT the unique bank {1,2,3,5,7,8,9,10,11,12,17,19}, for which M=2/25 exactly (t=6/25). This exceptional bank is a full nonzero system mod13 and has no dilated 11-term consecutive AP. Thus the earlier claim that only the AP-containing branch has the razor value 2/25 is also false. This establishes the all-height two-lift rigidity, not arbitrary multi-lifts.

## Two-killer closed-window reduction

Let delta=2/23, J any closed interval of length L>0 on which the ten fixed speeds are delta-good. A killer speed x>0 has strictly bad mass inside J at most 2delta L+2delta/x: split into floor(xL) periods and one residual interval, whose bad mass is at most one full bad arc. Thus two speeds x,y>=T cannot cover J if
4delta L+4delta/T < L.
Take T=floor(4delta/[L(1-4delta)])+1. This is a per-deletion-pair finite cutoff; no LRC citation needed.

If one speed x<T occurs, compute a positive-length closed safe component of the 11-speed bank at the SAME delta. The other speed y needs no search once y>=ceil(2delta/L'), because an open bad component cannot contain a closed interval of length at least its entire open length 2delta/y. This enforces a finite per-x cutoff; strictness at equality is intentionally retained. It corrects the archive's informal iteration from one killer to two.

## Exact certificate

For every one of 66 deletion pairs, compute the literal closed interval intersections in [0,1/2]: for speed v its safe intervals are [(m+delta)/v,(m+1-delta)/v]. Choose a widest surviving interval. Reproduce the exact integer/rational enumeration below. Every core and every small first-lift has positive interval width. The maximum T is 123, maximum U is 96, and only 226 ordered finite two-lift checks are required (the two orientations of the exceptional pair are counted separately). Every other pair has a delta-good point. This does not use an incomplete uniform time grid. The exceptional bank is evaluated independently at every potential tent intersection denominator v+w or |v-w|, including v=w for peaks. Its maximum is 2/25.

```python
from fractions import Fraction as F
from itertools import combinations
from math import floor,ceil
delta=F(2,23)
def cells(V):
    L=[(F(0),F(1,2))]
    for v in V:
        Z=[]
        for a,b in L:
            for k in range(max(0,floor(a*v)-1),min(v,ceil(b*v)+1)+1):
                l=max(a,(k+delta)/v)
                r=min(b,(k+1-delta)/v)
                if l<=r: Z.append((l,r))
        L=Z
        if not L: break
    return L
def width(V):
    return max((b-a for a,b in cells(V)),default=F(0))
bad=[]; checks=0; MT=MU=0; small=0
for r,s in combinations(range(1,13),2):
    V=[v for v in range(1,13) if v not in (r,s)]
    W=width(V); assert W>0
    T=floor(4*delta/(W*(1-4*delta)))+1
    MT=max(MT,T)
    for u,v in ((r,s),(s,r)):
        for x in range(u+13,T,13):
            small+=1
            L=width(V+[x]); assert L>0
            U=ceil(2*delta/L)
            MU=max(MU,U)
            for y in range(v+13,U,13):
                checks+=1
                if not cells(V+[x,y]): bad.append(tuple(sorted(V+[x,y])))
assert (MT,MU,small,checks)==(123,96,267,226)
E=(1,2,3,5,7,8,9,10,11,12,17,19)
assert bad==[E,E]
def exact(V):
    return max(F(min(min((a*z)%d,d-(a*z)%d) for z in V),d)
      for x in V for y in V for d in (x+y,abs(x-y)) if d
      for a in range(1,d//2+1))
assert exact(E)==F(2,25)
assert all(not set(c*j for j in range(1,12))<=set(E) for c in range(1,3))
```

Independent hosted integer cross-multiplication replay confirmed all window/cell counts and the exceptional optimum. The 2/25 global second-value conjecture is not refuted; its supposed all-loose margin 2/23 is false even WITH full mod-13 residue pinning. All >=3-lift cases remain open. Related [S60 counterfamily](https://github.com/eliottcassidy2000/each-problem/commit/5624e881308fa4b14d91afbe81db98cef110f2b8), [one exact Farey ladder](https://github.com/eliottcassidy2000/each-problem/commit/13415bfb9e62e383f7ef224b4f90b7998dc8661c).
