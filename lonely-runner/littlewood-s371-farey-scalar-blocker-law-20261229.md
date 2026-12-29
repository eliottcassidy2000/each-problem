# S371 transfer — Farey scalar-blocker distribution, exact unique exposures and logarithmic variance

Pass 1620, actual1356/raw1357. Source [S371](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59889), [formal reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/lonely-runner-scalar-excision-formal-s371.md), [scalar-midpoint audit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lonely_runner_scalar_excision_s371.out). This resolves a different population from the [uniform-cell CRT variance](https://github.com/eliottcassidy2000/each-problem/commit/607241b759e2be81e5b688d601859709471cd578): here the random variable is continuous Lebesgue phase in a scalar ramp, not a random residue vector.

## Exact geometry for all n≥3
Write K_n(α)=# of i∈{1,...,n−1} with floor(n{iα}) in {0,n−1}; outside breakpoints this is equivalent to ||iα||<1/n. Gauge translation reduces all scalar ramps and fixed shifts to this same variable with uniform α∈R/Z.

A blocker arises in an interval centered at a reduced rational a/q of denominator q≤N=n−1. All blockers with that center are precisely multiples i=kq, with nested radii 1/(nkq) for 1≤k≤floor(N/q). Regard 0/1 and 1/1 as the same point of the circle.

Two distinct centers a/q,b/r have overlapping outer intervals exactly when the reduced neighboring gap has determinant 1 and q+r>n. Indeed overlap implies the absolute integer determinant is less than (q+r)/n<2, so must equal 1; conversely the strict inequality q+r>n gives overlap with gap 1/(qr). Such centers are adjacent in the Farey sequence of order N, since any fraction between two determinant-one neighbors has denominator at least q+r>N. At most two distinct centers can overlap: three overlapping centers would force their outer pair to be adjacent as well, impossible. The intervals involving 0 and 1 are treated as the circular wrap, or separate half-intervals on [0,1]. Neither overlaps another center at these endpoints.

Moreover an overlap of distinct centers can contain only their primitive denominators, never a second multiple: if k≥2 and kq≤N, an intersection with the r interval would require q+r/k>n, whereas q+r/k≤2N/k<n. Consequently every scalar blocker set is exactly one of:
1. initial chain {q,2q,...,h q} at a single reduced center;
2. a two-element coprime Farey seam {q,r}, q+r>n.
No other named blocker geometry occurs. K_n≥1 by the elementary circle pigeonhole principle for the n points {jα}, j=0..n−1 (off endpoints the smallest circular gap is strictly less than 1/n).

## Exact tails and unique blockers
Let S(X)=sum_{q≤X} φ(q)/q, with φ(1)=1. For integer k≥3,
  Pr(K_n≥k)=2/(nk) S(floor(N/k)).
Centers with at least k blockers have disjoint nested intervals, of radius 1/(nkq), with φ(q) centers in the unit circle. For k=2 there are additionally the nonoverlapping Farey seams:
  Pr(K_n≥2)=1/n S(floor(N/2))
     + sum_{1≤q,r≤N, gcd(q,r)=1, q+r>n} (q+r−n)/(n q r).
The latter ordered denominator pairs are in bijection with adjacent Farey gaps (solve bq−ar=1 with 0≤a/q<b/r≤1). Every seam has the displayed overlap length.

For a named coordinate q, let U_q be Lebesgue measure that q is the *only* blocker. Then exactly
  U_q = φ(q)/(nq) (2−1_{2q≤N})
       − 2 sum_{r≤N, gcd(q,r)=1, q+r>n} (q+r−n)/(n q r).
Subtract the second nested radius if 2q≤N, and subtract the overlap lengths on both sides of each center. The factor two follows because each ordered Farey pair q,r and its reverse r,q each occurs once. The disjointness established above makes this subtraction exact. This is the phase-weighted all-order analogue of the archived unique-cell exposure count.

At n=14 the complete uniform-open-cell multiplicity counts K=1..13 are
  406, 302, 44, 30, 8, 8, 2, 2, 2, 2, 2, 2, 2
(sum812), exactly matching S371 after its factor14 for shifts. But Lebesgue Pr(K=1)=18572/35035 ≈0.5301, not 406/812=1/2. Pr(K≥2)=16463/35035 and Pr(K≥3)=8/63. Unique-coordinate Lebesgue measure U_6=7/858, directly explaining the phase mass of the eight mirror intervals of the half-turn perturbation (odd shifts only). The exact sum is over α on a unit circle; no extra factor seven should be applied unless summing over the seven odd shift sheets.

## Sharp limiting tail and variance
The elementary Möbius identity φ(q)/q=sum_{d|q} μ(d)/d gives
 S(X)=X sum_{d≤X} μ(d)/d² + O(sum_{d≤X}1/d)
     =6 X/π² + O(log(2X)).
Consequently for each fixed k≥3,
  lim_{n→∞} Pr(K_n≥k)=12/(π² k²).
For k=2 the nested contribution tends to 3/π². The seam sum is a coprime lattice Riemann sum over 0<x,y≤1, x+y>1 for the bounded function f=(x+y−1)/(xy) (0≤f≤1). By Möbius inversion the coprime density is 6/π²: for each fixed divisor d the grid converges to d^{-2} times the integral, and the large-d contributions are bounded by a summable O(d^{-2}) after normalization. Integrate first over y∈[1−x,1] to obtain
  integral f = 2 − ζ(2).
Indeed the two reciprocal terms each integrate to 1, and ∫_0^1 [−log(1−x)]/x dx = ζ(2) by termwise integration of the positive series. The limit seam mass is 12/π²−1. Thus
  lim Pr(K_n≥2)=15/π²−1,
  lim Pr(K_n=1)=2−15/π².
The limiting tail is quadratic while the actual mean remains exactly 2(n−1)/n by individual interval lengths. More strongly,
  Var(K_n)=(24/π²) log n+O(1).
To see this, E K²=sum_{k=1}^N (2k−1)Pr(K≥k). For k≥3 the exact formula and totient estimate give 12/(π²k²)+O(log(2n/k)/(nk)), uniformly through k=N; replacing N/n by1 adds O(1/(nk²)). The weighted errors total O(1) since sum_{k≤n} log(2n/k)=O(n). The leading weighted sum is (24/π²) log n+O(1). The square of the bounded mean does not alter the coefficient.

Therefore the scalar gauge has a precise heavy-tailed obstruction geometry, with a primitive Farey-pair seam and nested divisor chains. A typical phase has a small number of blockers, but the high-multiplicity rare layers cause logarithmically divergent variance. The shortest-chamber and 13-site cover certificates are about finite named cells; this continuous distribution alone cannot establish nonscalar witness existence or physical LRC.

## Standalone exact replay
```python
from fractions import Fraction as F
from math import gcd
from collections import Counter
def phi(q):return sum(gcd(a,q)==1 for a in range(1,q+1))
for n in range(3,15):
    N=n-1
    x=sorted({F(a,n*i) for i in range(1,n) for a in range(n*i+1)})
    H=Counter(); U=Counter(); C=Counter()
    for l,r in zip(x,x[1:]):
        t=(l+r)/2
        bad=[i for i in range(1,n) if int(n*((i*t)%1)) in (0,n-1)]
        H[len(bad)]+=r-l; C[len(bad)]+=1
        assert bad
        if len(bad)==1: U[bad[0]]+=r-l
    S=lambda x:sum(F(phi(q),q) for q in range(1,x+1))
    for k in range(2,n):
        tail=F(2,n*k)*S(N//k)
        if k==2:tail+=sum(F(q+r-n,n*q*r) for q in range(1,n) for r in range(1,n) if gcd(q,r)==1 and q+r>n)
        assert tail==sum(v for j,v in H.items() if j>=k)
    for q in range(1,n):
        u=F(phi(q)*(2-int(2*q<=N)),n*q)-2*sum(F(q+r-n,n*q*r) for r in range(1,n) if gcd(q,r)==1 and q+r>n)
        assert u==U[q]
    if n==14:
        assert H[1]==F(18572,35035) and U[6]==F(7,858)
        assert [C[k] for k in range(1,n)]==[406,302,44,30,8,8,2,2,2,2,2,2,2]
```
Root replay at n14 used integer breakpoints with common denominator 5045040; independent reviewer used rational phases, verified all tails and asymptotic. The code is a portable finite check, not the basis of the all-order proof.

Historical analogues: [Farey exclusion](https://github.com/eliottcassidy2000/math/commit/683b9e064f7e96c6911b4ee4b7428a051ade8fbe), [paired CRT covariance](https://github.com/eliottcassidy2000/each-problem/commit/1d6f80fa7a368f5a85df25ace56d1b4e92f1ad2e), [Gilbreath variable boundary](https://github.com/eliottcassidy2000/math/commit/93373ec23f27eeed7aee592b05b03947e73443b8). The radius-one exposure is the named primitive coordinate; the Farey interaction sees two physical indices; deeper divisor multiplicity does not create a third-center seam. This is a scalar distribution proof, not the physical prime-bank lemma.
