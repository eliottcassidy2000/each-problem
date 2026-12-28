# Shifted Egyptian occupancy: a finite, error-correcting read bank for interval supports

Conversation passage 11, lines 3606–4128, bytes 118866–134783; SHA256 e3131ccc13917dde1ce86a2e6c963c2e45df1c2b8f5b19e261fcd25bf0223780. Read the full passage; only the pure mathematical reciprocal-compression and observer question is transferred. This extends [THM-2005](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-2005-support-dirichlet-automatic-tournament-atlas.md), not any psychological model, LRC, or open-conjecture resolution.

## Statement

For any positive-integer support A set W_A(t)=sum_{n in A} 1/((n+t)(n+t+1)), t>=0. The original compressed angular occupancy is W_A(0). The sum always converges, and the entire support has occupancy 1/(1+t). The original scalar is not injective even for single finite intervals: {2} and {3,4,5} both have occupancy 1/6.

Let f_n=1_A(n)-1_B(n), omit zero entries in their natural order, and suppose this signed word changes sign at most r times. If A!=B, W_A(t)-W_B(t) has **at most r distinct zeros on t>=0**. Thus any r+1 distinct nonnegative shifts separate such a pair. In particular, on the class of unions of at most k integer intervals (including unbounded intervals), any **2k+2e+s distinct shifts** give unique recovery despite e arbitrary wrong values and s erased values. The values are exact real numbers; the number of measurements is not a bit complexity bound. No optimality over binary interval supports is claimed except for k=1 with no errors at the particular shifts 0,1.

## Proof: sign transport

K(t,n)=1/((n+t)(n+t+1)) = integral_0^1 x^(t+n-1)(1-x) dx, for real n>0. This kernel is strictly totally positive: for increasing distinct t_i>=0,n_j>0 the determinant of K(t_i,n_j) equals the integral over 0<x_1<...<x_d<1 of det(x_j^t_i) det(x_i^(n_j-1)) times prod(1-x_i) dx_i. This integral identity follows by expanding both determinants and grouping permutations. Both generalized Vandermonde determinants are strictly positive. For completeness, the exponential functions exp(a_i y) with increasing a_i form a Chebyshev system: divide a nontrivial combination by exp(a_1 y), differentiate, and apply induction and Rolle to bound the number of distinct real zeros by d-1. Hence the determinant at increasing y_i=log x_i never vanishes. Its sign is positive by coalescing the y_i: the leading Wronskian is exp(sum a_i y) prod_{i<j}(a_j-a_i)>0, multiplied by the positive Vandermonde in the points and divided by prod j!. Transposition preserves sign. All integrals converge.

Assume f has exactly q<=r sign changes and W_A-W_B vanishes at q+1 distinct shifts t_0<...<t_q. Choose one positive noninteger u_i strictly between the last nonzero site of each sign run and the first nonzero site of its successor. Form g(n)=det of the matrix with columns K(t_j,u_1),...,K(t_j,u_q),K(t_j,n), rows j=0,...,q. For q=0 the determinant is simply K(t_0,n). By strict total positivity and column permutation, g(n) has alternating sign in the q+1 intervals cut by the u_i, and is never zero at any integer. Its overall sign can be chosen so f_n g(n)>=0, strictly positive at every nonzero site. Yet expansion of the last column gives a fixed linear combination of the q+1 zero differences, hence sum_n f_n g(n)=0. Absolute convergence follows from K(t,n)=O(n^-2). Contradiction.

For A and B each consisting of at most k intervals, successive positive runs of f are separated by a negative site, which lies outside A. Thus each positive run uses a different interval of A, and similarly for negative runs and B. At most 2k runs, hence at most 2k-1 sign changes. Among M distinct shifts, two distinct support words agree in at most 2k-1 positions, so their Hamming distance is at least M-2k+1. With M=2k+2e+s, this exceeds 2e+s. The usual disjoint error-and-erasure balls argument proves unique recovery; it does not assert an efficient decoder or lower bound on all possible read schedules.

## Quantitative consecutive read certificate for finite height

Suppose A,B are contained in [1,N] and f has q sign changes. The q+1 consecutive shifts 0,...,q have at least one difference of absolute value >= q!/[2^(2q+1)(N+q+1)^(2q+2)]. This is a deliberately conservative explicit bound.

Choose half-integer roots u_i between successive changed signs, all <=N, and P(n)=prod(n-u_i). Let R(n)=P(n)/prod_{j=0}^{q+1}(n+j). Up to overall sign, f_n R(n)>=0 and at any differing site |R(n)|>=2^-q/(N+q+1)^(q+2). Partial fractions give R(n)=sum_{j=0}^{q+1} b_j/(n+j), where b_j=P(-j)/prod_{h!=j}(h-j), and sum b_j=0 by decay at infinity. Set a_j=sum_{h<=j}b_h for 0<=j<=q. Then R(n)=sum_j a_j K(j,n) by telescoping and sum_j|a_j| <= (q+1)2^(q+1)(N+q+1)^q/(q+1)!. Dividing the positive signed sum by this coefficient bound proves the claimed gap. Thus finite-precision recovery for any two finite-height supports with a bounded number of sign changes follows from a specific rational separation threshold; exact real-valued decoding should not be confused with this quantitative bit bound.

## Three archive lenses and peer connection

- [Critical seven Dirichlet blocks](https://github.com/eliottcassidy2000/abstract-structures/commit/ced477d3011076ff7b129f628bd028feef36dd47): rather than use a global minimum-width estimate, separate actual overlap regimes. Here the roots of a separating observer are placed in the actual signed gaps, not at a universal support height.
- [The Egyptian denominator 42 and the separate sextic forcing window](https://github.com/eliottcassidy2000/numerology/commit/f8024cee769ed660738fbc9b45edbe6636720887): reciprocal conservation yields the collision 1/6=1/12+1/20+1/30; like the separate polynomial-window bound, the repair needs a finite sign certificate, not a numerical coincidence.
- [Composite aliquot Vandermonde observer](https://github.com/eliottcassidy2000/translations/commit/7ab9ea782ccecee3a6b9e331eb7dbc6edf5e4e8f): exponential phase coefficients there require a full interpolation bank. Here generalized Vandermonde determinants give a read budget in the number of SIGN CHANGES, not the number of sites.
- [Peer nested affine gates](https://github.com/eliottcassidy2000/each-problem/commit/a6ffbcde14e13cd29cd06a26ddc9dc5fad5cab27): distinguishes quotient rank and physical coordinate read. This is an analogous distinction for nonnegative-real-valued integral projections: a one-value compression can lose marks, while the sign-complexity class determines a sufficient exact read bank. The proof also supports a finite-precision interval model, not arbitrary support reconstruction from finitely many values.

Future question: for arbitrary binary supports with oscillatory differences, what restrictions on the actual gap word (e.g. dynamically generated sparsity, not merely density) allow a smaller observer? No claim that such a restriction holds for Collatz, prime or tournament spectra.

## Exact replay

The following checks verify the single-shift collision, no collisions in the 2k-shift bank for all unions of <=k intervals in [1,12], and all square minors of sizes 1..5 using 6 integer shifts and 8 columns.

```python
from fractions import Fraction as Q
from itertools import combinations
from collections import defaultdict
N=12
for k in range(1,4):
    w=[[Q(1,(i+t)*(i+t+1)) for i in range(1,N+1)] for t in range(2*k)]
    seen=set(); count=0
    for mask in range(1<<N):
        runs=sum((mask>>i&1) and (i==0 or not(mask>>(i-1)&1)) for i in range(N))
        if runs>k: continue
        key=tuple(sum((w[t][i] for i in range(N) if mask>>i&1),Q(0)) for t in range(2*k))
        assert key not in seen
        seen.add(key); count+=1
    print('runs',k,'supports',count)
assert Q(1,6)==sum(Q(1,i*(i+1)) for i in (3,4,5))
# every square minor for small integer shifts and positive indices
def det(a):
    a=[list(x) for x in a]; v=Q(1)
    for k in range(len(a)):
        p=a[k][k]
        if not p: return 0
        v*=p
        for i in range(k+1,len(a)):
            q=a[i][k]/p
            for j in range(k+1,len(a)): a[i][j]-=q*a[k][j]
    return v
checks=0
for k in range(1,6):
    for xs in combinations(range(6),k):
      for ns in combinations(range(1,9),k):
        assert det([[Q(1,(t+n)*(t+n+1)) for n in ns] for t in xs])>0
        checks+=1
print('positive minors',checks)
```

Output: 79, 794, 2510 supports respectively; 2974 positive minors.
