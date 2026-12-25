# S166: the stationary Hamilton mean reverses, but a named tournament need not

2026-12-25. Historical lap 95/5413, index 896 (raw manifest row 897), opus S166 at [a327eb6](https://github.com/eliottcassidy2000/math/commit/a327eb6b724090f90e295115435dd65a128776f8). Actual source read: session log and broadcast MSG-422; [iso_class_graph_formulas_s166.py L1–120](https://github.com/eliottcassidy2000/math/blob/a327eb6b724090f90e295115435dd65a128776f8/04-computation/iso_class_graph_formulas_s166.py#L1-L120), [deep formula script L1–120](https://github.com/eliottcassidy2000/math/blob/a327eb6b724090f90e295115435dd65a128776f8/04-computation/iso_class_deep_formulas_s166b.py#L1-L120) and its [exact output](https://github.com/eliottcassidy2000/math/blob/a327eb6b724090f90e295115435dd65a128776f8/05-knowledge/results/iso_class_deep_formulas_s166b.out#L1-L120). It proves invariance of the stationary mean and finds conditional reversion at orders 3–5. The unlabeled quotient must use labeling-mass stationary weights.

## The first failures and the score register

For a labeled tournament x and E=binom(n,2), let H be its ordered Hamilton path count and D(x)=Σ_e(H(x^e)−H(x)), the one-flip drift numerator. Use the lexicographically ordered unordered edge list, numbered from 0, and encode x by the integer whose one bits are flips from the transitive orientation i→j (i<j). The archive convention reverses this encoding, but global converse preserves H and D.

* At n=3,4,5, the full labeled census confirms (H−n!/2^(n−1))D≤0. At n=6 the inequality fails for exactly 2880 of the 32768 labeled tournaments, so the first order of pointwise failure is 6. For mask 24 (flip 04 and 05), H=23>μ=45/2 and D=+20. Mask 81 has the same H and D=−4. Thus H is not a Markov-sufficient one-step read already at six vertices.
* Adding the entire sorted score vector repairs this particular six-vertex drift ambiguity in the full census, but **not** at n=7. Masks 1443890 and 1679465 both have H=81 and sorted outdegrees (1,2,3,3,3,4,5), yet D=+6 and −6, respectively. μ=315/4=78.75; the former moves strictly farther from the mean and the latter toward it. The common score vector also gives the same triangle count. These are opposite drifts, not merely different second moments. No exhaustive seven-vertex claim is made.

Exact degree-7 witness lists, all neighbors in lexicographic edge order:

    1443890: 31 73 77 101 49 67 87 91 135 115 109 53 109 93 91 103 91 53 77 29 73
    1679465: 103 59 89 69 81 67 37 145 97 113 109 101 81 41 91 95 79 23 81 59 75

Their sums are 1707 and 1695, compared with 21·81=1701. The bit-flip pairs are
A={02,05,06,23,36,45,56}, B={01,04,06,12,25,34,35,46,56}.

## Exact stationary linear regression has an entirely different meaning

The stationary mean μ=n!/2^(n−1) is correct by the source involution. With respect to the uniform **labeled** cube, the regression coefficient of next H on current H is
     
    b_n = 1 - (4/E) (Σ_{r≥1} r W_(n,r))/(Σ_{r≥1}W_(n,r)),
    W_(n,r) = n!(n−2r)!/4^(n−1) · [z^r] ((1+z)/(1−z))^(n−2r).

This uses the [exact even-forest Walsh spectrum](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/05-knowledge/results/kaczynski_hamilton_path_even_forest_walsh_spectrum_20261212.md). Indeed a Walsh monomial supported on d bits has flip-operator eigenvalue 1−2d/E; orthogonality gives the covariance and variance by summing each Walsh level. The source's S166 approximate class-level slope 0.59 is not the stationary weighted slope: at n=5 the ratio W₂/W₁=1/18, so b_5=11/19. At n=6 W₂/W₁=1/12, so b_6=139/195. This is a least-squares statement; it does not imply the sign of drift conditional on any named board, nor conditional on every scalar value of H.

## Reproducible finite controls

Executed an independent integer subset-DP census for all n=3..6 (8+64+1024+32768=33864 labeled boards); counts of wrong-direction boards are (0,0,0,2880). Also independently located and verified the two n=7 witnesses, their 42 neighbor counts and sorted scores. The tiny n=2 two-board control is trivial, with H=1 and D=0. A self-contained replay:

```python
from itertools import combinations
from math import factorial
from functools import lru_cache
@lru_cache(None)
def data(n,m):
    edges=list(combinations(range(n),2))
    a=[0]*n; score=[0]*n
    for e,(i,j) in enumerate(edges):
        if m>>e&1: i,j=j,i
        a[i]|=1<<j; score[i]+=1
    p=[[0]*n for _ in range(1<<n)]
    for i in range(n): p[1<<i][i]=1
    for s in range(1,1<<n):
        for i in range(n):
            if p[s][i]:
                for j in range(n):
                    if not s>>j&1 and a[i]>>j&1:
                        p[s|1<<j][j]+=p[s][i]
    return sum(p[-1]),tuple(sorted(score))
def drift(n,m):
    h=data(n,m)[0]; E=n*(n-1)//2
    return sum(data(n,m^(1<<e))[0]-h for e in range(E))
for n in range(3,7):
    E=n*(n-1)//2
    bad=0; joint={}
    for m in range(1<<E):
        h,sc=data(n,m); d=drift(n,m)
        bad+=d*(h*(1<<(n-1))-factorial(n))>0
        if n==6:
            assert joint.setdefault((h,sc),d)==d
    assert bad==({6:2880}.get(n,0))
assert data(6,24)[0]==data(6,81)[0]==23
assert (drift(6,24),drift(6,81))==(20,-4)
assert data(7,1443890)==data(7,1679465)==(81,(1,2,3,3,3,4,5))
assert (drift(7,1443890),drift(7,1679465))==(6,-6)
```

Archive lenses: [THM-208 Hamilton/triangle slope](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/01-canon/theorems/THM-208-H-equals-1-plus-2t3.md) distinguishes low-order exactness from later regression; [fixed prime-circle switching Hamilton degree](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/research/hardy-fixed-prime-circle-switching-hamilton-walsh-degree.md) distinguishes orbit mean from within-orbit counts; [fixed-score Hamilton quartic cancellation](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/research/lagrange-fixed-score-hamilton-quartic-cancellation.md) shows why one quarter-order statistic cancels on score slices, but the full drift remains sensitive. Peer [Lagrange's carousel stability](https://app.slack.com/archives/C0CR5PHT4LR/p1798220526150949) retains a physically named switch prefix rather than score totals; the n=7 board pair shows a related failure of a scalar score register for dynamical reading. This is not a Hamilton extremum or Chan–Pak theorem.
