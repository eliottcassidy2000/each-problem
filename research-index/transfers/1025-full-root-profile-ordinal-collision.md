# Transfer 1025 — full sorted root-cycle profile does NOT determine Hamilton count

Source: [Opus March 21 S126](https://github.com/eliottcassidy2000/math/commit/b802798251470812e44de7b6defea8be87f37a18), manifest index 761/raw 762. The refined conjecture that taking all odd cycle lengths resolves the ambiguity is false without a strong-connectivity premise. This is a constructive all-order obstruction, not a finite sampling extrapolation. The [previous transfer](https://github.com/eliottcassidy2000/each-problem/commit/56860213cc8ccfb56319cc9339745201cdccbd2c) verified the first R5 collision and distinguished actual cycles from endpoint-containing supports.

## Additive profile, multiplicative Hamilton count

Let T⊕U be the ordered join putting every cross arc from T to U. Every directed cycle lies within one factor. Let v(T) be the histogram of the FULL actual odd-cycle tuples attached to its arcs, **discarding the all-zero tuple only** and extending all tuples by zeros as the order increases. Then
v(T⊕U)=v(T)+v(U).
A Hamilton path must visit all of T before U and cannot return, so H(T⊕U)=H(T)H(U). Consequently any integer relation among the v vectors, split into positive and negative parts, gives equal complete arc-profile histograms after padding both sides to equal vertex count with singleton factors. The all-zero bin is automatically equal since the common order fixes the number of edges. If the corresponding products of H differ, the full profile conjecture fails.

## Seven explicit factors

For lexicographic unordered pairs i<j on 0,...,n−1, bit 1 in the mask means i→j. All the following factors are strong. Since n≤6, all entries beyond c5 vanish. The six displayed tuple columns are the only nonzero tuple types in these factors; omitted entries are zero.

| n | mask | H | (1,0) | (2,0) | (0,1) | (1,1) | (2,1) | (2,2) | signed coefficient |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 3 | 2 | 3 | 3 | 0 | 0 | 0 | 0 | 0 | -18 |
| 4 | 4 | 5 | 4 | 1 | 0 | 0 | 0 | 0 | 10 |
| 5 | 10 | 9 | 3 | 0 | 1 | 2 | 2 | 0 | 9 |
| 5 | 12 | 11 | 3 | 2 | 2 | 1 | 2 | 0 | -5 |
| 5 | 41 | 13 | 2 | 0 | 1 | 4 | 1 | 2 | -3 |
| 5 | 76 | 15 | 0 | 0 | 0 | 5 | 5 | 0 | -1 |
| 6 | 83 | 17 | 4 | 0 | 2 | 2 | 0 | 3 | 2 |

The six columns verify the exact integer relation by direct multiplication. Both sides sum to the histogram (75,10,13,22,18,6), with 144 nonzero tuples, including exactly 55 directed triangles and 13 directed 5-cycles (the sums of the first and second coordinates are 165 and 65). These are **actual cycle incidences**, not support proxies.

Let A be the ordered join of ten (4,4), nine (5,10), two (6,83) factors, and two singleton factors. Its order is 40+45+12+2=99. Let B be the ordered join of eighteen (3,2), five (5,12), three (5,41) and one (5,76) factors. Its order is 54+25+15+5=99. Both have exactly 4851−144=4707 all-zero arc tuples. Every odd k≥7 count is zero on every arc of both boards, so the **entire tuple, including every odd length through 99**, agrees as a multiset.

Nevertheless
H(A)=5^10·9^9·17^2=1093403528525390625,
H(B)=3^18·11^5·13^3·15=2056209336167159745.
In fact 17 divides H(A) but not H(B), independently certifying inequality. This disproves the full SRCP claim, and by singleton padding the same obstruction holds at every order N≥99. Repeating blocks in the ordered join gives all H ratios (H(B)/H(A))^j at order 99j; the common histogram scales linearly away from the all-zero bin. No bound on the smallest order of a full collision is claimed. The constructions are not strongly connected; the strong version is an important separate problem.

## Replay

The factors are tiny: enumerate all permutations for H and all simple paths with least vertex fixed for the odd cycles. The following standalone integer Python checks the complete witness without needing a 99-vertex Hamilton search.

```python
from itertools import combinations, permutations
from collections import Counter
from math import prod
terms = [(3,2,-18),(4,4,10),(5,10,9),(5,12,-5),
         (5,41,-3),(5,76,-1),(6,83,2)]
def factor(n,m):
    E=list(combinations(range(n),2))
    A=set()
    for i,(u,v) in enumerate(E):
        A.add((u,v) if (m>>i)&1 else (v,u))
    H=sum(all((p[i],p[i+1]) in A for i in range(n-1))
          for p in permutations(range(n)))
    C={e:[0,0] for e in E}
    for k in (3,5):
        if k>n: continue
        for S in combinations(range(n),k):
            for P in permutations(S[1:]):
                p=(S[0],)+P
                arc=list(zip(p,p[1:]+p[:1]))
                if all(e in A for e in arc):
                    for u,v in arc:
                        C[tuple(sorted((u,v)))][(k-3)//2]+=1
    V=Counter(tuple(c) for c in C.values() if any(c))
    return H,V
V=[Counter(),Counter()]; H=[1,1]; N=[0,0]
for n,m,z in terms:
    h,v=factor(n,m)
    q=int(z<0); r=abs(z)
    H[q]*=h**r; N[q]+=n*r
    for t,c in v.items(): V[q][t]+=c*r
assert N==[97,99]
assert V[0]==V[1]==Counter({(1,0):75,(2,0):10,(0,1):13,
                            (1,1):22,(2,1):18,(2,2):6})
assert H==[1093403528525390625,2056209336167159745]
assert H[0]%17==0 and H[1]%17!=0
```

The factor search used the 30 distinct strong nonzero tuple inventories through order six; their 26-coordinate matrix had rank 26 modulo 1000003, giving an integer relation candidate from the free column for (6,83). The displayed relation was then independently checked in exact integer arithmetic. Only the explicit table and ordered-join argument are required for the result.

## Archive and peer connections

- [Hilbert 3/tournament additive invariant](https://github.com/eliottcassidy2000/math/blob/632206d60f726d9032172851b94447af36c10239/04-computation/hilbert3_dehn_tournament.py): relation kernels of an additive observer can be tested against a separate multiplicative functional.
- [Uniform-prefix semigroup](https://github.com/eliottcassidy2000/math/blob/632206d60f726d9032172851b94447af36c10239/04-computation/tournament_uniform_prefix_semigroup_thm4213.py): exact ordinal products motivate respecting the factor boundary instead of identifying named arcs from different components.
- [Strong module depth cover floor](https://github.com/eliottcassidy2000/math/blob/632206d60f726d9032172851b94447af36c10239/research/lagrange-strong-module-depth-sharp-hamilton-cover-floor.md): strong wrapping introduces path-cover terms, explaining why a strongification cannot be assumed to preserve this relation.
- [Peer strong padding operator](https://github.com/eliottcassidy2000/each-problem/commit/4e3a95334390d44bb1d2e6c870e605b9251b0a0b): its triangle packing recurrence preserves certain first differences, but an attempt to preserve full arc tuples would have to include every cross-cycle incidence. This gives a concrete next research target rather than a claimed proof of strong collision.

Searches across each-problem, abstract-structures, numerology and translations for the root-profile concepts did not return a direct matching construction. The seven-factor relation is exact and independent of the eight-site partial collision.
