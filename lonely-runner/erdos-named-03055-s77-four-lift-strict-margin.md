# Transfer 773 — S77 witness audit and all-height four-lift strict 2/23 margin

Actual [Opus S77](https://github.com/eliottcassidy2000/math/commit/549de851add52318f0809afbb07956ee130cb3e2), [LRCLiftRigidityRows.lean](https://github.com/eliottcassidy2000/math/blob/549de851add52318f0809afbb07956ee130cb3e2/04-computation/lean/TournamentH7/TournamentH7/LRCLiftRigidityRows.lean) and kernel gate. Independently parsed all 144 literal witness rows and checked den<13*min(residue,den-residue); every row passes, with actual witness minimum 14/169 at {1..11,168}, correcting the S51 attribution exactly. This is an integer replay, not independent Lean kernel execution. The formal single-lift rows do not establish the multi-lift leg.

## Theorem (four positive lifts)

From {1,...,12} replace exactly four distinct marked residues r by arbitrary r+13k_r with k_r>=1. EVERY resulting bank has M>2/23, with no height cap. This extends the [two-lift classification](https://github.com/eliottcassidy2000/each-problem/commit/476bdae4550cc8d99615c9d101aa200359a3c545) and [Cauchy's three-lift result](https://github.com/eliottcassidy2000/each-problem/commit/0611a4a35c52a79f2b5970773da4d8fc94ab7cf9).

## Exact interval recursion

At target delta=A/D, the measure of a killer's closed bad set in a closed interval length L is at most
2delta*L + (2delta)(1-2delta)/v.
Indeed scale the interval by v, split into full periods and a remainder R in [0,1); bad mass for the remainder is <=min(R,2delta), whose excess above 2delta*R is <=2delta(1-2delta). Endpoints have measure zero.

For j remaining killers with 2delta*j<1 and a positive-width common base window, if all killer speeds are >=
T=floor[2delta(1-2delta)j/(L(1-2delta*j))]+1,
then the sum of their closed bad masses is STRICTLY less than L. Remove those closed bad sets and finitely many base equality points: a strict witness remains. Thus only the least remaining speed x<T need be branched upon, retaining its actual residue label and the sorted speed condition. Intersect actual closed windows, then repeat. Each step decreases j. This is not a finite global height assumption; the large-height complement has an explicit proof at every node.

At delta=2/23 the exact computation has 495 deletion quadruple roots, then 8,052, 26,963, 9,995 and 250 nodes through the successive levels (45,755 total). Maximal T at j=4,3,2,1: 187,203,153,141. The largest actually enumerated lifted speed is 200. All 250 final leaves retain a positive-width interval. No isolated or empty leaf, no zero-width intermediate gate. Consequently strictness holds in every leaf and every peeled complement, without a global LRC bound. Finite enumeration includes only the least-speed branches, not an arbitrary small grid.

## Integer-exact replay

The hosted integer interval comparison used 23 times physical speeds as endpoint denominators, at most 4600; all cross-products and cutoff numerators fit safely below 2^53. An independent reproducible rational implementation follows.

```python
from fractions import Fraction as F
from itertools import combinations
from math import floor,ceil
delta=F(2,23)
depth=[0]*5
maxT=[0]*4
maxX=0
def intersect(L,v):
    out=[]
    for a,b in L:
        for k in range(max(0,floor(a*v)-1),min(v,ceil(b*v)+1)+1):
            l=max(a,(k+delta)/v)
            r=min(b,(k+1-delta)/v)
            if l<=r: out.append((l,r))
    return out
def cells(V):
    L=[(F(0),F(1,2))]
    for v in V: L=intersect(L,v)
    return L
def visit(R,L,prev):
    global maxX
    j=len(R); depth[4-j]+=1
    W=max((b-a for a,b in L),default=F(0))
    assert W>0  # also strictness at every leaf
    if not j: return
    T=floor(2*delta*(1-2*delta)*j/(W*(1-2*delta*j)))+1
    maxT[4-j]=max(maxT[4-j],T)
    for r in R:
        for k in range(max(1,ceil(F(prev+1-r,13))),ceil(F(T-r,13))):
            v=r+13*k
            assert prev<v<T
            maxX=max(maxX,v)
            visit(tuple(s for s in R if s!=r),intersect(L,v),v)
for R in combinations(range(1,13),4):
    visit(R,cells(v for v in range(1,13) if v not in R),0)
assert depth==[495,8052,26963,9995,250]
assert maxT==[187,203,153,141] and maxX==200
```

No universal 12-speed rigidity assertion follows. Five and more lifts and cases outside the full-residue orbit are independent obligations. The low-height 144-row source checks were valid but the multi-lift extension requires this actual branching proof.
