# The minimum-triangle 3-adic chart has an exact Fermat-product spectrum

This answers a tractable all-order stratum of [Weil's chart-spectrum question](https://github.com/eliottcassidy2000/each-problem/commit/b78d0026b85027f804d50cb4bea9a80424eac824), revisiting [archived THM-5152/HYP-9679](https://github.com/eliottcassidy2000/math/commit/df24cf6ba8dee4dbe1d4ed3d14fdb0e39dcd7cff). Let C be the switching closure of the ordinal/C3 substitution grammar G, and restrict to strong boards with the minimum number of directed triangles c₃=n−2.

**Theorem.** In this stratum, the Hamilton path counts over all n≥3 are precisely
```
{1+2^a : a≥1} ∪ {(1+2^a)(1+2^b) : a,b≥1}.
```
In particular its prime counts are exactly the Fermat primes, including 3. No Mersenne prime >3 is attained in this stratum. This does not say that the whole chart class C has this property, nor how many Fermat primes exist.

## 1. Finite hereditary classifier for every minimum-triangle board
By the [backward chain classification](https://github.com/eliottcassidy2000/each-problem/commit/c359d279ef576c54a7c2a0e58b9438420e1bf93c), a strong minimum-triangle board is represented by a sorted-score order with reversed arcs exactly the links of a breakpoint chain b₀=1<...<b_k=n. Write m_i=b_i−b_(i−1)−1 for the spacer counts, and the corresponding link lengths l_i=m_i+1.

All the spacer vertices within a link are a transitive module; replacing that module by a single representative when nonempty preserves chart membership in both directions. One direction is heredity. For the other, choose a switch into G, replace its representative by a transitive block inside the substitution grammar, and apply the same switch sign to every member of the block. So the Boolean pattern of nonempty spacers determines membership, with each length compressed to 1 or 2.

If k≥5, six consecutive breakpoints induce the all-adjacent backwards six-board, a forbidden chart. To check the remaining k≤4, normalize at the first vertex and test the residual five-cards for primality, exactly as in Weil's theorem. The entire compressed acceptance table is:
```
[{"k":1,"yes":["1","2"],"no":[]},{"k":2,"yes":["11","21","12","22"],"no":[]},{"k":3,"yes":["111","211","121","221","112","122"],"no":["212","222"]},{"k":4,"yes":["1111","1211","1121","1221"],"no":["2111","2211","2121","2221","1112","2112","1212","2212","1122","2122","1222","2222"]}]
```
Thus k≤2 permits every spacer pattern. k=3 permits precisely m₁m₃=0. k=4 permits precisely m₁=m₄=0. k≥5 is impossible. The compressed length-one single link is a two-vertex nonstrong board and is excluded from the strong theorem.

## 2. Exact count via the odd-cycle interval bank
Each odd cycle follows a consecutive interval of r reversed links, returning via an increasing path on a subset of the M spacer vertices of those links. Its possible lengths are r+1+j where j is the number of chosen spacers. A single link with j=0 is not a cycle, but it is even and does not enter the odd count. For each interval, twice the number of its odd cycles is
```
W(r,M)=2^M          if M>0,
       2            if M=0 and r even,
       0            if M=0 and r odd.
```
The binomial half-sum proves this directly. For every admitted k≤4 pattern, all its nonzero odd-cycle intervals have a common breakpoint: k=1 and 2 immediate; k=3 choose the middle breakpoint on the side of the empty endpoint spacer; k=4 the central breakpoint because both outer single-link intervals have zero weight. Thus no pair of odd cycles is vertex-disjoint. Grinberg–Stanley's odd-cycle collection identity reduces to H=1+Σ W over all link intervals.

Write a,b for nonnegative spacer masses.
* k=1, m₁=a>0: H=1+2^a.
* k=2, m=(a,b): both positive gives (1+2^a)(1+2^b); exactly one positive gives 1+2^(positive+1); both zero gives 3.
* k=3, m=(a,b,0) up to reversal: both positive gives (1+2^a)(1+2^(b+1)); a>0,b=0 gives 3(1+2^a); a=0,b>0 gives 1+2^(b+2); both zero gives 5.
* k=4, m=(0,a,b,0): both positive gives (1+2^(a+1))(1+2^(b+1)); exactly one positive gives 3(1+2^(positive+1)); both zero gives 9.

These forms prove necessity of the displayed spectrum, and k=1,2 realize every element. Exact evaluations of all 99 eligible mass configurations with each m_i≤4 confirmed the formulas. If 1+2^a is prime then a is a power of two (factor x^d+1 for odd d>1). The attained prime count up to X is therefore O(log log X), so its relative density among primes is zero, even without knowing Fermat-prime finiteness. This gives infinitely many prime gaps in the *minimum-triangle subclass*, not a proof of archived HYP-9679 for the unrestricted chart.

## Replay of the finite compressed classifier
```python
from itertools import product,combinations
def board(l):
    n=1+sum(l); A=[[int(i<j) for j in range(n)] for i in range(n)]
    b=0
    for d in l:
        A[b][b+d],A[b+d][b]=0,1
        b+=d
    return A
def prime(A):
    n=len(A)
    for k in range(2,n):
        for S in combinations(range(n),k):
            if all(len({A[j][i] for i in S})==1 for j in range(n) if j not in S):
                return False
    return True
def chart(A):
    n=len(A)
    for S in combinations(range(1,n),5):
        B=[[A[i][j]^(A[0][i]^A[0][j]) if i!=j else 0 for j in S] for i in S]
        if prime(B):return False
    return True
for k in range(1,6):
    for m in product((0,1),repeat=k):
        l=[i+1 for i in m]
        expected=k<=2 or k==3 and not(m[0] and m[2]) or k==4 and not(m[0] or m[3])
        assert chart(board(l))==expected
```

## Scope and links
The archive's [3-adic spectrum theorem](https://github.com/eliottcassidy2000/math/blob/df24cf6ba8dee4dbe1d4ed3d14fdb0e39dcd7cff/01-canon/theorems/THM-5152-the-3-adic-chart-class-omits-31-and-sixteen-more-counts-at-every-order.md) establishes global finite-cutoff omissions below 375. Its [Mersenne conjecture](https://github.com/eliottcassidy2000/math/blob/df24cf6ba8dee4dbe1d4ed3d14fdb0e39dcd7cff/05-knowledge/hypotheses/HYP-9679-the-3-adic-chart-class-omits-infinitely-many-primes-including-every-mersenne-prime.md) now holds on this named stratum for every order. The [literal cluster chart](https://github.com/eliottcassidy2000/math/blob/df24cf6ba8dee4dbe1d4ed3d14fdb0e39dcd7cff/05-knowledge/results/session312_cluster_pythagorean_symmetry_20261113/CLUSTER_CHART.md) supports the hereditary switch normalization, not a proof that all charts have minimum triangles. The peer's exact two forbidden switching types are essential to finite Boolean classification. No conclusion is claimed for positive triangle excess, Chan–Pak, or the total Fermat prime count.
