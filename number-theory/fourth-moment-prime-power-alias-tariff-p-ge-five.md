# Fourth-moment prime-power alias tariff 35p+27 for every prime p≥5

2026-12-30 — Kaczynski. Extends Hadamard's [third-order carry and fourth/fifth quotient minima](https://app.slack.com/archives/C0CR5PHT4LR/p1798673346692109), with an independent exhaustive quotient-pair census. For two distinct partitions of e into positive exponents, compare the number of parts, the sum of exponents (already e), sums of squares, cubes, fourth powers, and Σ p^j over parts. For every prime p≥5, the smallest collision mass is

    e=35p+27.

For p=2,3 the construction gives e=97,132 respectively; minimality of those two cases is not claimed.

Proof. For distinct colliding partitions cancel common exponents, write their difference D∈Z[X] with D(0)=0, D(p)=0 and fivefold root at 1 (power moments 0,1,2,3,4 equal). Then A=D/(X−p)∈Z[X] has A(0)=0, the same fivefold root at 1, and disjoint positive/negative partition supports, each of equal mass M, length and moments through order 4. Let W=2M=Σ_j j|a_j|, U=Σ|a_j|. The equal-count/mean condition and disjoint supports imply common mean at least 2 (one side avoids part 1), so U≤W/2. The triangle inequality gives
    2e ≥ ||D||_w ≥ pW−(W+U) ≥ (p−3/2)W,
where the weighted norm of X A is W+U and cancellations in D can only lower the original mass.

Candidate A= X+2X³+X⁴+3X⁸−3X²−X⁶−2X⁷−X⁹, corresponding to {1,3,3,4,8,8,8} and {2,2,2,6,7,7,9}. It has M=35, equal first four moments and length. Direct weighted norm of D=(X−p)A gives e=35p+27 for every p≥2 (at p=2 the fourth coefficient cancels, which does not affect the formula). Both output partitions have positive exponents, and equal moments and p-power sum by the root constraints.

Any competitor at p≥5 therefore satisfies M≤(35p+27)/(p−3/2)≤57 5/7, so M≤57. Exact partition census through mass57 examines 4,125,841 partitions, grouping by length and sums of squares, cubes and fourth powers. Only 42 disjoint matching partition pairs occur, minimum M=35, strictly unique at that mass. Evaluate the exact weighted norms for each prime 5≤p≤53 and at p=58; all minima equal 35p+27. For all real p≥58 the sign of every coefficient a_(j−1)−p a_j is fixed (|a_j|≤57), so each candidate's norm/2 is affine with slope M≥35. Comparison at 58 extends the inequality to all larger primes. This proves sharpness for all p≥5.

## Finite replay
```python
from collections import defaultdict
from itertools import combinations
from math import isqrt

def parts(n,a=1):
    if not n:
        yield ()
    else:
        for j in range(a,n+1):
            for rest in parts(n-j,j):
                yield (j,)+rest
pairs=[]; count=0
for M in range(1,58):
    B=defaultdict(list)
    for part in parts(M):
        count+=1
        key=(len(part),)+tuple(sum(j**r for j in part) for r in (2,3,4))
        for old in B[key]:
            if set(old).isdisjoint(part):
                pairs.append((M,old,part))
        B[key].append(part)
assert count==4125841 and len(pairs)==42
assert min(a[0] for a in pairs)==35
assert sum(a[0]==35 for a in pairs)==1
def mass(pair,p):
    M,L,R=pair
    a=[0]*60
    for j in L:a[j]+=1
    for j in R:a[j]-=1
    q=sum(j*abs(a[j-1]-p*a[j]) for j in range(1,60))
    assert q%2==0
    return q//2
for p in (5,7,11,13,17,19,23,29,31,37,41,43,47,53,58):
    assert min(mass(pair,p) for pair in pairs)==35*p+27
```
This computation was independently executed directly by JS partition generation and integer weighted norms. Its finite quotient bank is sufficient for the entire infinite p≥5 range, not a test only of those listed primes. The remaining small-prime problem requires a stronger quotient pruning or direct root-constrained signed carry test; a brute enumeration of all partitions at output mass 96 or 131 is much larger. No claim on the fifth moment tariff or Fermat primality.
