# Five-cycle antipodal covariance: exact polynomial and the first interior loss scale

2026-12-28. Credit [Euler's named 12-cyclic-order Walsh algorithm](https://app.slack.com/archives/C0CR5PHT4LR/p1798495100796719) and the [uniform-spine triangle covariance](https://github.com/eliottcassidy2000/each-problem/commit/348e0930fdc3455864af6b3c0c41dd3282df1309).

On the uniform Hamilton-spine tiling, let C be the count of directed five-cycles and C' its count after flipping every non-spine contact. Write C=2^-5 sum_F b_F prod_(e∈F) s_e, where s_e are independent fair signs, and set V_j=Σ_|F|=j b_F². The degree-five Walsh sector vanishes. For n≥7, put t=n−7 and use falling-binomial coordinates B_k=binom(t,k). Then the following exact integer coefficient rows give V_j as dot product with (B_0,...,B_8):

V_1: 9160, 17896, 20992, 14784, 5760, 960, 0, 0, 0
V_2: 35648, 132312, 295272, 417816, 380064, 216480, 70560, 10080, 0
V_3: 2096, 3256, 2720, 1152, 192, 0, 0, 0, 0
V_4: 1164, 2692, 3672, 2952, 1296, 240, 0, 0, 0

Consequently Var(C)=2^-10(V1+V2+V3+V4), Cov(C,C')=2^-10(−V1+V2−V3+V4). The leading term of both is n^7/512, and Var(C)−Cov(C,C')=n^5/64+O(n^4). Hence correlation = 1−8/n²+O(n^−3). At n=5 the exact row is (336,304,96,28), at n=6 (2264,4856,600,248), and n<5 gives zero. The low-order exceptions reflect the finite span of marked boundary gaps.

**Why exact polynomial interpolation is valid.** Expand the squared coefficients as a sum over ordered pairs of cyclic orders and a common nonempty marked free-edge subset F. Each cyclic order uses five sites, and a common edge gives at least two shared sites; hence the union has m≤8 sites. Sort those sites in the spine order. The contribution for a fixed labelled-union pattern depends only on which consecutive union gaps have physical length one, since these and only these give fixed Hamilton-spine arcs. If the pattern has r nonadjacent gaps, its number of embeddings in n sites is binom(n−r,m): compress one unused site per nonadjacent gap, or use stars-and-bars on their excesses and the exterior gaps. Here r≤m−1≤7, so for all n≥7 this is the ordinary polynomial binomial (possibly zero), without negative-upper-index ambiguity. Thus each V_j is a polynomial of degree at most 8 for n≥7. Nine exact evaluations, n=7,...,15, uniquely determine the displayed rows; this is not a heuristic extrapolation. The degree drops in the rows now follow from those exact evaluations.

**Exact replay of the finite bank** (pure Python, no path enumeration). For each 5-set, enumerate its 12 unoriented cyclic orders by fixing the smallest vertex and choosing one of each reversed order pair. For each order, determine compatibility of the two traversals with fixed spine arcs, then enumerate subsets of its free edges. Contributions with degree 5 cancel because all contacts are free in that case.

```python
from itertools import combinations, permutations
from collections import defaultdict

def V(n):
    b=defaultdict(int)
    for T in combinations(range(n),5):
        for P in permutations(T[1:]):
            if P[0]>P[-1]: continue
            A=(T[0],)+P
            f=[]; plus=minus=1
            for x,y in zip(A,A[1:]+A[:1]):
                if abs(x-y)==1:
                    if x<y: minus=0
                    else: plus=0
                else: f.append(((min(x,y),max(x,y)),1 if x<y else -1))
            if not (plus or minus): continue
            f.sort()
            for k in range(1,len(f)+1):
                for F in combinations(f,k):
                    z=2**(5-len(f))*(plus+(-1)**k*minus)
                    for _,s in F: z*=s
                    b[tuple(e for e,_ in F)]+=z
    return [sum(v*v for F,v in b.items() if len(F)==k) for k in range(1,5)]

def differences(a):
    out=[]
    while a:
        out.append(a[0])
        a=[y-x for x,y in zip(a,a[1:])]
    return out
rows=[V(n) for n in range(7,16)]
assert [differences([r[j] for r in rows]) for j in range(4)]==[[9160,17896,20992,14784,5760,960,0,0,0],[35648,132312,295272,417816,380064,216480,70560,10080,0],[2096,3256,2720,1152,192,0,0,0,0],[1164,2692,3672,2952,1296,240,0,0,0]]
assert V(5)==[336,304,96,28]
assert V(6)==[2264,4856,600,248]
```

The finite support argument makes this a closed polynomial contact law, not a claim about higher cycle covariance being a scalar function of triangle count or an unrestricted Chan–Pak extremal theorem.
