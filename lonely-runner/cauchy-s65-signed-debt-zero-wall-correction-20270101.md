# S65: exact sign-run integration requires internal zero walls

Pinned manifest entry S65 points to [a state-only checkpoint](https://github.com/eliottcassidy2000/math/commit/04838cc13cab5bda97d1d834591a4621f2841f20). The substantive same-session source is [624e9a4](https://github.com/eliottcassidy2000/math/commit/624e9a416c93fd7dcaf73f7bcd6a9a6724f6d2e7), including [the scout](https://github.com/eliottcassidy2000/math/blob/624e9a416c93fd7dcaf73f7bcd6a9a6724f6d2e7/04-computation/lrc14_death_chain_band_automaton_codex_s65.py) and [its exact output](https://github.com/eliottcassidy2000/math/blob/624e9a416c93fd7dcaf73f7bcd6a9a6724f6d2e7/05-knowledge/results/lrc14_death_chain_band_automaton_codex_s65.out). The later [magic-spread checkpoint](https://github.com/eliottcassidy2000/math/commit/8b03ea939cd3d3c65961fb8157cf7b865ffe3344) emphasizes retaining actual residual-language information. Here we correct one loss even in the signed scalar quotient itself.

## Theorem (exact signed debt tariff)

A one-cluster singleton-context pressure is affine between its sector-wall breakpoints, because conditional phase-cell lengths are affine and the singleton completion kernel is independent of x. Its signed integral is correctly computed by midpoint quadrature. But midpoint sign does not in general classify its positive and negative regions.

On a cell of width w with endpoint differences a,b, if ab>=0 the whole-cell classification is valid. If ab<0, put p=max(a,b)>0, q=-min(a,b)>0. The internal root is at fraction a/(a-b) of the cell. The positive and negative lengths are wp/(p+q) and wq/(p+q). The exact positive mass is wp^2/[2(p+q)], and the signed negative mass is -wq^2/[2(p+q)].

Therefore the midpoint sign ledger understates BOTH absolute masses by
```
w min(p,q)^2/[2(p+q)]
```
on each crossing cell, while the total signed mass remains unchanged. This follows by integrating the two affine triangles and subtracting max(0,w(a+b)/2) from the positive one. It applies to each actual slope band, and exact zero insertion also repairs the local sign-run intervals. No assumption of independent shared-x carriers is made.

## Actual source example

Part D of the archived output gives the following most negative band example:
K=(0,1,2,3,4), B=(0,1,2,5,6), r=2. The aggregate 171/12005 remains correct, as does its band word -++-++-. But the sign ledger is wrong:
```
                            archive          exact
positive mass               263/12005        685/31213
signed negative mass        -92/12005        -1202/156065
positive length             2/5              36/91
negative length             10/21            656/1365
```
Internal zero walls occur precisely at x=34/91 and 57/91 in a refinement by the uniform phase grid. Both absolute masses increase by 6/156065; negative length increases by 2/455, and positive length decreases by 2/455. The source's other Part D witness K=(0,1,2), B=(0,1,3),r=4 has no internal crossing and all four archived scalar sign statistics are correct. This correction does not disturb the signed aggregate or claims made solely from its integral.

## Exact executable replay

```python
from fractions import Fraction as F
from math import lcm,comb
def pressure(A,x,M,r):
    b=[a*x%M for a in A]
    cuts=sorted({0,M}|{(j*M//7-y)%M for j in range(7) for y in b})
    n=0
    for lo,hi in zip(cuts,cuts[1:]):
        h=len({((2*y+lo+hi)%(2*M))*7//(2*M) for y in b}-{0})
        n+=(hi-lo)*sum((-1)**j*comb(6-h,j)*(7-j)**r for j in range(7-h))
    return F(n,M*7**r)
def replay(A,B,r):
    D=7*lcm(*range(1,max(A+B)+1))
    vals=[pressure(A,i,D,r)-pressure(B,i,D,r) for i in range(D+1)]
    pos=neg=plen=nlen=F(0); roots=[]
    for i,(a,b) in enumerate(zip(vals,vals[1:])):
        pts=[(F(0),a),(F(1),b)]
        if a*b<0:
            t=a/(a-b)
            pts.insert(1,(t,F(0))); roots.append(F(i,D)+t/D)
        for (x,y),(z,w) in zip(pts,pts[1:]):
            mass=(z-x)*(y+w)/(2*D)
            length=(z-x)/D
            if mass>0: pos+=mass; plen+=length
            if mass<0: neg+=mass; nlen+=length
    return pos,neg,plen,nlen,roots
assert replay((0,1,2),(0,1,3),4)==(F(320,117649),F(-180,117649),F(4,21),F(2,7),[])
assert replay((0,1,2,3,4),(0,1,2,5,6),2)==(F(685,31213),F(-1202,156065),F(36,91),F(656,1365),[F(34,91),F(57,91)])
assert F(685,31213)-F(1202,156065)==F(171,12005)
```

Actual Python Fraction replay executed. Compare [S63 all-clock reversal](https://github.com/eliottcassidy2000/each-problem/commit/e8b598de004968ca82a89d1e48a1854731a8cd09), [S64 exact merging reversal](https://github.com/eliottcassidy2000/each-problem/commit/46a4ef85895d6b52aef732ac6550468ded14b176), and [S61 quadrature correction](https://github.com/eliottcassidy2000/each-problem/commit/bdd81fcbdaf0bcf795db3a77c289aa1da1936bf2). In contrast to S61's product issue, midpoint is exact for the signed integral here; the defect arises only by splitting signs before integrating. No Lonely Runner proof is asserted.
