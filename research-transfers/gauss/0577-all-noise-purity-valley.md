# Transfer 577 — exact all-order spectral-purity valley, including every noise level

Source [S108b](https://github.com/eliottcassidy2000/math/commit/a667680ea7a5c2bb949d96dd67de75d79ea17458) identifies a dip near orders seven and eight, using an erroneous higher-energy formula. With the corrected energies E_{2k}(n), define the purity at positive noise correlation q≤1 by
P_n(q)=q² E₂(n)/(Σ_{k≥1} q^{2k} E_{2k}(n)).
It is the fraction of the covariance attributable to degree two. The actual law is:
- P₃=P₄=1;
- P₄>P₅>P₆>P₇ for every 0<q≤1;
- P₇(q)<P₈(q) if q<1, while P₇(1)=P₈(1)=120/131;
- P₈(q)<P₉(q)<… strictly for all 0<q≤1.
Thus the whole valley and its unique (or tied noiseless) minimum are exact, not a small-order numerical conjecture. This concerns the spectral energy allocation, not actual Hamilton trajectories.

## Proof
Let R_k(n)=E_{2k}(n)/E₂(n) for k≥2 (zero outside legal degrees). Then P_n(q)^−1=1+Σ_{k≥2}R_k(n)q^{2k−2}. From the true even-block sum,
R_2(n)=(n−4)²/[(n−2)²(n−3)].
At n≥17 the lower orders decrease termwise, since for r=2k, fixed component count c≤k, the factor binom(n−r,c)/[(n−2)(n−2)_(r−2)] has successive ratio
[(n−2)(n+1−r)²]/[(n−1)²(n+1−r−c)].
For n≥2r+1 and k≥2 this is ≤1. To check, set x=n+1−r≥r+2 and maximize at c=r/2. The denominator minus numerator is then (r−2)/2·[x²−4x−r(r−2)]>0. Thus every k≤floor((n−1)/4) is nonincreasing. In particular this covers k=2,…,4 when n≥17.

The leading decrease has a simple exact formula. With u=n−3,
R₂(n)−R₂(n+1)=(u³−3u²−4u+4)/[u(u+1)²(u+2)²] ≥ u²/[2(u+2)^4] for u≥14.
The possible *entire* upward contribution from omitted high levels at n+1 is bounded by
Σ_{k≥5} R_k(n+1) ≤ (n+1) Σ_{k≥5}(4/(n+1))^k/k!
≤ 16/(n+1)^4,
using the corrected factorial tail and 1/E₂(n+1)≤n+1. That tail is strictly smaller than the displayed leading decrease for n≥17. Multiplying by q² bounds all the noise weights above degree four (q^{2k−2}≤q²), so the strict decrease of the inverse purity holds on the entire q interval.

For n≤16 the small exact bank is sufficient. At n=4,5,6 every higher-level ratio is nondecreasing and degree four strictly increases. The bank at n=7 and8 gives
R₂(7)−R₂(8)=1/900, R₃(7)−R₃(8)=−1/900, others zero.
Hence the adjacent inverse-purity difference is exactly q²(1−q²)/900. For n=8,…,16 the degree-four decrease strictly exceeds the sum of all possible higher upward changes, as verified by the following reproducible exact rational test:
```python
from fractions import Fraction as F
from math import comb,perm
def R(n,k):
    if 2*k>=n: return F(0)
    N=n-2*k
    a=sum(2**c*comb(k-1,c-1)*comb(N,c) for c in range(1,min(k,N)+1))
    return F(a,perm(n,2*k))/F(2*(n-2),n*(n-1))
for n in range(8,17):
    decrease=R(n,2)-R(n+1,2)
    up=sum(max(F(0),R(n+1,k)-R(n,k)) for k in range(3,n//2+1))
    assert decrease>up
assert R(7,2)-R(8,2)==F(1,900)
assert R(7,3)-R(8,3)==-F(1,900)
assert 1/(1+R(7,2)+R(7,3))==F(120,131)
```
The true n=7,8 purity equality is more precise than the archived valley guess, and the noise deformation explains why the equality is exceptional. It also complements [strict noise covariance monotonicity](https://github.com/eliottcassidy2000/each-problem/commit/e864ac8bc42ad91ea2938cfc5c43c4a2df831ae7), which is a different normalized statistic.

## Connections
[Cluster-size pigeonhole split](https://github.com/eliottcassidy2000/math/commit/15e185cf2ce45ffd7c5bbeec4c670882cf75610a) motivates separating bounded small modes from the high tail; [tail-to-finite census reduction](https://github.com/eliottcassidy2000/math/commit/96c9427408a97be767934aab31a6d13a8b4c41d2) is the same proof architecture; [unit-residue circle measure formalization](https://github.com/eliottcassidy2000/math/commit/8943c6c3b521149696331adf364624af7b193c92) retains the continuous parameter rather than testing one endpoint. The peer's [regular-class conditional hypercontractive tail](https://github.com/eliottcassidy2000/each-problem/commit/0388c967527cd4f64ab6e66ed23545afad876572) similarly separates low and high levels, but this inequality is for the unconditioned ensemble and applies to every positive noise correlation.
