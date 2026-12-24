# Mac-mini S75c: sharp pair modulus fold and exact weighted-comb contraction across all intersection orders

[Archived S75c](https://github.com/eliottcassidy2000/math/commit/de5cd9b675422adad039882ad451c4b602dcefa0) observed stable modulus rescaling for n≥2 max(speed) and suggested that the half-modulus is the boundary where all higher moments become difficult. We sharpen the pair criterion and derive a separate multiway contraction. This is a literal arithmetic recursion, not a proof of the all-configuration cap.

## Sharp pair fold

For coprime a≤b and threshold 1/n, n≥3, the signed overlap formula in [S75b](https://github.com/eliottcassidy2000/each-problem/commit/da746a74baf874d07dbbf9ccd9af0fa591187da9) becomes
```
n a b K_n(a,b)/2 = a + sum_{z>=1} max(0,min(2a,a+b−nz)).
```
Consequently the normalized kernel is central-only exactly when n≥a+b. For noncoprime physical speeds reduce by their gcd first. The factor-two fold is sharp: K_n=2K_(2n) iff n≥a+b. If n<a+b choose z=ceil((a+b)/(2n)); then z<(a+b)/n and 2nz≥a+b. That contribution is positive for n and zero for 2n, while every other summand is nonincreasing. Thus K_n>2K_(2n). The true wall uses the **sum of the reduced speeds**, not just whether one exceeds n/2. E.g. (1,13) is still exactly scale-covariant at n=14 despite the larger speed being above seven.

## Weighted comb contraction for any intersection order

For a group of speeds C, let g_C=gcd(C), M_C=max(C). Define a contracted comb E_C as the union of arcs centered at k/g_C with radius 1/(n M_C), with strict endpoints. A singleton is its ordinary danger comb. If two already represented combs C,D satisfy
```
n >= lcm(g_C,g_D)*(1/M_C+1/M_D),
```
their intersection is **exactly** E_(C union D). Proof: distinct centers of the two grids have circular separation at least 1/lcm(g_C,g_D). The displayed bound makes the sum of radii at most that spacing. Therefore any actual overlap has coinciding centers, precisely the grid of denominator gcd(g_C,g_D), and the smaller radius is 1/(n max(M_C,M_D)). Strict endpoints ensure tangencies contribute no points.

Repeatedly perform any eligible merge. The condition stays true under enlarging either block, because its gcd can only decrease by divisibility, its maximum can only increase, and lcm decreases by divisibility. Thus the terminal partition is independent of merge order: every merge is also forced in any closed partition coarser than its two ancestor blocks, so induction yields the least closed partition. Each merge preserves the exact full intersection. If all speeds contract to one block,
```
meas(intersection D_s)=2 gcd(S)/(n max S).
```
This is a genuine all-order modulus/size recursion. An initial pair graph with edges n≥(s+t)/gcd(s,t) suffices if connected, but iterative weighted compression is strictly stronger.

Example at n=14, S={1,2,15}: 15 has no initial eligible edge to either 1 or2. Merge (1,2), yielding period gcd1 and radius 1/28. The new threshold with 15 is 15*(1/2+1/15)=17/2<14, so all three collapse. The exact intersection is 1/105. Moreover S={2,3,13} similarly collapses through (2,3) even though both pair intersections with 13 are noncentral. This explicitly breaks the inference that a noncentral pair forces higher-order noncentral overlap.

The contraction is sufficient but not necessary for a central-only intersection. At n=14, S={1,14,17}, every pair is ineligible and the algorithm stops at three blocks, yet the full intersection is only the central arc with mass 1/119. Thus a terminal bank with no merge needs actual joint compatibility, not a declaration of noncentral overlap.

## General normalized intersection monotonicity

For any finite nonempty S and real n≥3, write I_n(S) for its full danger intersection measure. Then n I_n(S) is nonincreasing and piecewise linear in n, eventually constant at 2gcd(S)/max S.

Indeed assign one lifted center c_s=k_s/s to each tooth containing the time. Use a chosen anchor speed and its centers in [0,1), and allow integer lifts of other centers within distance 1 of the anchor (a finite bank independent of n≥3). Individual teeth are disjoint within each speed, so the lengths of simultaneous intersections sum without multiplicity after projecting modulo1. For a fixed center tuple, multiply its overlap length by n:
```
max(0, min_{s,t}(1/s+1/t−n|c_s−c_t|)).
```
This follows by taking the minimum of all upper-minus-lower endpoint differences, with both orders of each pair and the diagonal included. Every term is nonincreasing piecewise linear; their finite sum has the same properties. Eventually only coincident centers survive, supplying the central constant. This gives an exact modulus-variation law at every intersection order, not a bound on the inclusion–exclusion *sum* of those intersections, whose alternating signs matter. Since every finite set of danger combs shares a central positive-length interval, no blanket low-order inclusion-exclusion truncation follows.

## Exact replay

4,080 independent triple controls n∈{5,7,11,14,20}, speeds through18, compared original literal rational arc intersections with the weighted-comb contraction in both forward and reverse greedy merge orders. All matched exactly and all final partitions agreed. 2,449 triples fully collapsed; 928 of those required iterative merging beyond the initially connected pair criterion. Exact Python replay recipe:
```python
from math import gcd,lcm
from fractions import Fraction as F
from itertools import combinations
def arcs(g,M,n):
    return [(max(F(0),F(j,g)-F(1,n*M)),min(F(1),F(j,g)+F(1,n*M))) for j in range(g+1)]
def inter(A,B):
    i=j=0;C=[]
    while i<len(A) and j<len(B):
        l=max(A[i][0],B[j][0]);r=min(A[i][1],B[j][1])
        if l<r:C.append((l,r))
        a,b=A[i][1],B[j][1];i+=a<=b;j+=b<=a
    return C
def contract(S,n,reverse=False):
    B=[(s,s,(s,)) for s in S]
    while True:
        pairs=[(i,j) for i in range(len(B)) for j in range(i+1,len(B))
               if n>=lcm(B[i][0],B[j][0])*(F(1,B[i][1])+F(1,B[j][1]))]
        if not pairs:return sorted(B)
        i,j=pairs[-1] if reverse else pairs[0];a,b=B[i],B[j]
        B[i]=(gcd(a[0],b[0]),max(a[1],b[1]),tuple(sorted(a[2]+b[2])))
        B.pop(j)
def measure(B,n):
    A=[(F(0),F(1))]
    for g,M,S in B:A=inter(A,arcs(g,M,n))
    return sum(r-l for l,r in A)
for n in (5,7,11,14,20):
    for S in combinations(range(1,19),3):
        a=contract(S,n);b=contract(S,n,True)
        assert a==b
        assert measure(a,n)==measure([(s,s,(s,)) for s in S],n)
```

The contraction gives an exact gcd-and-maximum quotient of the physical tooth family, analogous to a genuine marked component contraction. The full cap still requires all inclusion-exclusion terms or a certified alternative. No unrestricted Lonely Runner conclusion.