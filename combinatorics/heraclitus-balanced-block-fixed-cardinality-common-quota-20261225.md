# Balanced block partitions maximize every fixed-cardinality common lower quota

2026-12-25. Source reading receipt: [crypto-notes map.md L341–420](https://github.com/anthropics/crypto-notes/blob/a9d52cd52f439085d5bcb306a8c318cd258878e9/notes/000001-threshold-ml-dsa/map.md#L341-L420), classification tables and distinction of local versus joint eligibility (remaining linked technical files are not read yet). The source merely motivates a pure combinatorial question on partition occupancy. This note neither analyzes nor proposes any cryptographic protocol, security property, attack or operational setting.

Let a set of N named points be partitioned into m bins of positive sizes b_1,...,b_m. For each k count k-subsets meeting every bin in at least r points, r≥1. Let B_(a,r)(z)=Σ_{j=r}^a binom(a,j) z^j. The entire count polynomial is ∏ B_(b_i,r)(z). Among all partitions of fixed N and m, the balanced sizes (differing by at most one) **coefficientwise maximize this polynomial**. More generally, every elementary equalizing move from a larger bin a to a smaller b, a≥b+2, is coefficientwise nondecreasing.

For a,b≥r the exact change is
    B_(a−1,r) B_(b+1,r) − B_(a,r) B_(b,r)
    = z^r [binom(b,r−1) B_(a−1,r) − binom(a−1,r−1) B_(b,r)].

This follows from Pascal's recurrence B_(u+1,r)=(1+z)B_(u,r)+binom(u,r−1)z^r. For j≥r the ratio binom(u,j)/binom(u,r−1) is a product of j−r+1 consecutive increasing linear factors of u divided by a fixed positive factor; take it as zero for u<j. Thus every coefficient in brackets is nonnegative, strictly positive at each degree j=r,...,a−1. If b<r the old product vanishes and the new one is nonnegative; if any other bin is undersized both full products vanish. Iterating balances all bins.

When N≥mr, k≥mr and all bins ≥r, an unbalanced profile is strictly worse than balanced if k≤N−min_i b_i+r−1: choose a largest and smallest bin and multiply the displayed positive consecutive-degree range by the other positive bin polynomials (their full support is an interval). This gives strict improvement precisely in that range. For k≥N−min_i b_i+r every subset already passes the old profile, giving equality. If some bin <r, its count is zero whereas the balanced count is positive for mr≤k≤N. Below mr every profile has zero count. These are all equality cases.

For r=1 a stronger distribution law follows. Mark occupied bins by y, so each factor is 1+y((1+z)^b−1). A balancing move changes the product of the two affected factors by A(z)(y²−y) for a polynomial A with nonnegative coefficients (indeed their union-size and zero-hit counts are unchanged, and the two-hit count increases). Multiplying by the other factors and extracting any fixed k proves that every upper tail of the number of occupied bins is nondecreasing: for each monomial y^j of the others, mass moves from j+1 to j+2. Thus balanced partitions stochastically maximize the occupied-bin count under uniform sampling without replacement, not merely its mean. No independent occupancy assumption is needed.

Exact integer checks: 157,325 (a,b,r,k) tests with a≤30, 1≤b≤a−2 and 1≤r≤b verified the displayed coefficient difference against direct binomial convolution using arbitrary precision. An ordinary floating-point check at a=30,b=27,r=1,k=25 demonstrably rounded the count difference by 2, so use exact integers. Replay:
```python
from math import comb
def C(n,k): return comb(n,k) if 0<=k<=n else 0
for a in range(2,31):
 for b in range(1,a-1):
  for r in range(1,b+1):
   for k in range(a+b+1):
    def count(u,v):return sum(C(u,j)*C(v,k-j) for j in range(r,u+1) if k-j>=r)
    t=k-r
    rhs=C(b,r-1)*(C(a-1,t) if t>=r else 0)-C(a-1,r-1)*(C(b,t) if t>=r else 0)
    assert count(a-1,b+1)-count(a,b)==rhs>=0
```

Historical connections: [Prouhet mixed slot anchor balance](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/research/prouhet-mixed-slot-and-switch-erasure-anchor-law.md) optimizes a second binomial moment, here strengthened to coefficientwise sampling counts; [Weil's hypergeometric–Poisson transfer](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/research/weil-selector-second-order-hypergeometric-poisson-transfer.md) distinguishes without-replacement draws from independent choices; [Ramanujan's Syracuse hypergeometric decoder](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/05-knowledge/results/ramanujan_syracuse_mixed_read_hypergeometric_decoder_reduction_20261211.md) reads occupied slots as subsets, not independent registers. This is an extremum of a partition model, not a statement for arbitrary overlapping set systems or physical Collatz samples. Next source line 421.
