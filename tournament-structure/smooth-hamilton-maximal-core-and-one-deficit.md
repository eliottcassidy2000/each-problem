# Smooth Hamilton counts: exact maximal nonsingleton order and first-deficit census

Motivation: the [fixed-H rare-event polynomial](https://github.com/eliottcassidy2000/each-problem/commit/3c8683a35d3b0797153a6471cd15b11dd4bba933), the [archived induced-gap logarithmic cutoff](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/chanpak_log_induced_gap_cutoff_20261118/README.md), and [Hardy's corrected birthday block weights](https://github.com/eliottcassidy2000/each-problem/commit/139bdec9661d6adfef2a21d275d69520a6422b55). Here the upper size bound is on a deterministic individual count, not an ensemble correction.

## Theorem
Normalize a tournament by deleting all singleton SCCs. For H(T)=3^a5^b>1 the maximum possible normalized order is
```
N=3a+4b.
```
Equality holds exactly for ordinal sums of a directed triangles and b strong four-vertex tournaments, in any order. The exact number M_N of such tournaments on N labeled sites is
```
M_N/N! = binom(a+b,a)/3^a.
```
The only normalized tournaments of order N−1 consist of these same prime blocks except for exactly one replacement:
```
two 3-blocks -> a strong 5-vertex H=9 block;
one 3 and one 5 -> a strong 6-vertex H=15 block;
two 5-blocks -> a strong 7-vertex H=25 block.
```
Here a '3-block' or '5-block' means Hamilton count, not number of vertices. The exact labeled multiplicity at order N−1, divided by its factorial, relative to the maximum-order factorial-normalized multiplicity, is
```
[(M_(N−1)/(N−1)!)/(M_N/N!)]
   = [18a(a−1)+6ab+b(b−1)]/(a+b).
```
The numerator vanishes when a+b=1.

## Upper bound and rigidity
A strong component of size s>=3 and count 3^i5^j has, by [Busch's sharp exponential bound](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v13i1n3), s<=1+3 log_5(3^i5^j). The factorization is forced by multiplication of H across SCCs. For i+j=1, the exact possibilities are a triangle (H=3) or a strong four-vertex tournament (H=5). Busch's bound excludes larger orders, and a smaller order cannot have those counts (direct small census).

If i+j>=2 its lost normalized sites relative to prime stacking satisfy
```
3i+4j−s >= (3−3 log_5 3)i+j−1.
```
Since 3−3 log_5 3 > 2/3 (equivalently 3^9 < 5^7), the deficit is positive for at least two prime atoms, and at least two as an integer for at least three prime atoms. This proves equality rigidity and restricts the one-deficit possibility to merging exactly two atoms in exactly one SCC, with s=3i+4j−1. The constructions and exact multiplicities of those three strong cases are verified below. No probabilistic forest estimate is needed.

In particular the earlier H-vertex fixed-target search can use floor(1+3 log_5 H) per strong core in general; this is a direct deduction from Busch, not a new exponential lower bound. The new refinement is the exact top two normalized order shells for all 3,5-smooth counts.

## Sharp one-deficit multiplicity
The normalized path census below finds respectively 18,30,25 boards for which the order 0,...,s−1 itself is a Hamilton path. For strong count h, the labeled count b_{s,h} times h equals s! times the number with that fixed path, by counting the named paths. Therefore the three composite factorial-normalized weights are 18/9=2, 30/15=2, 25/25=1. The two prime weights are 2/3!=1/3 and 24/4!=1. Let r=a+b. The three one-deficit contributions to M_(N−1)/(N−1)! are respectively
```
2(r−1)!/[3^(a−2)(a−2)! b!],
2(r−1)!/[3^(a−1)(a−1)!(b−1)!],
(r−1)!/[3^a a!(b−2)!],
```
omitting negative factorial cases. Divide by r!/(3^a a! b!) to obtain the formula.

The census can be reduced to 2^binom(s−1,2) rather than 2^binom(s,2) because a fixed directed Hamilton path pins s−1 arcs. Since that path is present, strong connectivity is equivalent to a directed return path from final to initial vertex.

## Exact replay
```python
from itertools import combinations
def normal(s,h):
    E=[(i,j) for i,j in combinations(range(s),2) if j>i+1]
    count=0
    for mask in range(1<<len(E)):
        A=[0]*s
        for i in range(s-1): A[i]|=1<<(i+1)
        for q,(i,j) in enumerate(E):
            if not mask>>q&1: i,j=j,i
            A[i]|=1<<j
        R=1<<(s-1)
        for _ in range(s):
            for i in range(s):
                if R>>i&1: R|=A[i]
        if not R&1: continue
        D=[[0]*s for _ in range(1<<s)]
        for i in range(s): D[1<<i][i]=1
        for m in range(1,1<<s):
            for i in range(s):
                if D[m][i]:
                    for j in range(s):
                        if A[i]>>j&1 and not m>>j&1:
                            D[m|1<<j][j]+=D[m][i]
        count+=sum(D[-1])==h
    return count
assert [normal(s,h) for s,h in [(5,9),(6,15),(7,25)]]==[18,30,25]
```
Exactly 64+1,024+32,768=33,856 normalized path masks were tested. This is a restricted exact structural theorem, not a proof of unrestricted Chan–Pak. Higher site deficits now reduce to a finite list of possible merged prime-atom types, since each component loses a linear number of sites as atom count grows; their finite marked census can be inserted into the same factorial-normalized block formula.
