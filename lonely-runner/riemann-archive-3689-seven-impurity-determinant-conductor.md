# Critical seven-impurity tiling: a determinant-graph conductor and explicit strict scale

Rotation 3689, [death-star S15](https://github.com/eliottcassidy2000/math/commit/4d0155dc30dbc88310750c3e330d07c7d518872f), [THM-721](https://github.com/eliottcassidy2000/math/blob/4d0155dc30dbc88310750c3e330d07c7d518872f/01-canon/theorems/THM-721-two-dimensional-decorrelation-atom.md). Source gives the seven-impurity tiling dichotomy but leaves quantitative delta(W) write-up open. Here resolve that quantitative gap without a derivative estimate, and without an assumption of the lower-order lonely runner conjecture.

## 1. Exact conductor obstruction

There are six pure speed lifts K and seven impure pairs (k_i,b_i), b_i nonzero, B=max |b_i|. Let c=1/14 and

    gamma(s)=max_u min_i ||k_i s+b_i u||.

The seven open u-danger systems have total measure 7*2c=1. Therefore gamma(s)>=c for every s (if gamma<c the strict danger sets cover the compact circle and their total length 1 would force disjoint open arcs, impossible). More directly, if gamma<=c, the seven CLOSED danger systems cover, and their total measure equals one, so the component arcs must tile, with pairwise disjoint interiors.

At a shared boundary of distinct systems i,j, both k_i s+b_i u=m_i+eps_i/14 and k_j s+b_j u=m_j+eps_j/14, eps_i,eps_j in {±1}. Eliminate u:

    14 D_ij s is an integer,
    D_ij=k_i b_j-k_j b_i.

The cyclic sequence of component arcs in a tiling visits every system, so its inter-system adjacency graph is connected. Thus at a rational s=a/q in lowest terms, a necessary condition for critical tiling is that the 7-vertex graph

    G_q: i~j iff q divides 14 D_ij

be connected. This also implies q/gcd(q,14) divides the gcd of all D edges of some spanning tree. If slopes are mixed, every spanning tree contains a nonzero determinant, so critical s are rational of denominator <=14 max|D|. Irrational s cannot tile. This is an explicit finite-conductor result (not merely isolated critical s); graph connectivity is necessary, not sufficient.

More precise: q/gcd(q,14) must be a divisor of at least one of the finitely many nonzero spanning-tree gcds. It suffices to compute the disconnectedness of G_q, never enumerate physical tilings. For prime P not dividing 14, any disconnected G_P rules out criticality for all a=1,...,P-1.

## 2. Rational-margin quantization replaces the slope derivative

Fix s=a/q. The continuous piecewise-linear min of the seven folded affine phases has a maximum at a half-integer peak of one phase or an actual pair crossing. (Between all such events and zeros it is an affine function of slope ±b_i !=0; identical pieces introduce no extra maxima.) At a pair event, u=(m-(k_i±k_j)s)/(b_i±b_j) with denominator dividing q|b_i±b_j|. The value there is rational with denominator at most 2Bq. At a self-peak the value is exactly 1/2. Consequently whenever G_q is disconnected,

    gamma(s) >= 1/14 + 1/(28 B q).

This proves a uniform explicit gap at the chosen rational phase. It avoids relying on a local slope-direction inequality, which would need to track both one-sided adjacent arcs and their widths. It also works if some individual slopes agree.

## 3. Pure-phase selection with no cited LRC

Take a prime P>=73 that divides none of the six pure lifts and for which G_P is disconnected. Such a prime always exists for mixed slopes: any prime larger than max(72, max K,14 max |D|) works. (K contains positive integers; zero lifts among impure are permitted.)

As a runs over 0,...,P-1, each pure k permutes the grid. Each open danger arc at height 1/13 contains at most ceil(2P/13) grid sites. The six forbidden systems cover at most 6ceil(2P/13)<P, as checked for 73..78 and immediately for P>78. Thus obtain s=a/P simultaneously 1/13-safe for the pure lifts. Necessarily a!=0. Smaller primes are entirely allowed if a literal pure witness exists and G_P is disconnected; in particular P=13 works whenever no pure lift is divisible by 13 and G_13 is disconnected. This is a much cheaper actual reader than a bound involving every k_i.

Take u attaining gamma(s). Choose m nearest to L u-s, t=(m+s)/L. Pure phases exactly k*s, impure phases within B/(2L) of their torus phases. Hence

    M(V)>1/14 whenever L>14 B^2 P.

All constants explicit and elementary. This solves the quantitative fixed-profile mixed-slope j=7 tail; the needed P may depend on the profile, so no uniform arbitrary-profile conclusion when k_i or B vary with L.

## 4. Equal slope also closes without lower-order LRC

If every k_i/b_i agrees, translation of u removes all phases k_i*s. Thus gamma(s)=gamma(0) independent of s. At u=0 all seven danger systems overlap on a common positive-length interval, so their union has measure <1 and gamma(0)>1/14. The same rational-event argument with q=1 gives gamma>=1/14+1/(28B). A pure s with margin >=1/13 exists by measure union (six strips, total 12/13). Physical rounding then gives M(V)>1/14 for L>14B^2. This is weaker than the source's cited 1/8 route when that lower-order theorem is available, but elementary and removes the need for it here.

## 5. Exact replay

One archived adversary K=1,...,6; impure k=7,...,13 all b=1 has the critical s=1/7 from S15. At P=13, s=1/13 (all pure safe), G_13 is edgeless and gamma=7/26 at u=19/26. The gap is 72 times our conservative rational-margin lower bound.

301 exact mixed-profile controls: that adversary plus 300 seeded random charts. K sampled as six distinct integers in [1,99]; impure pairs sampled as seven distinct members of {0,...,24} x ({-6,...,-1} union {1,...,6}), seed 72115. For each use the smallest prime P>=13 with disconnected G_P and a literal pure witness; select smallest positive a. Histogram {13:194,17:82,19:19,23:5,29:1}. All exact gamma values satisfy the new gap; at L=14B^2P+1 all thirteen physical distances strictly exceed 1/14. These are phase-profile controls, not a census of primitive DC charts.

Replay core:
```python
from fractions import Fraction as F
from itertools import combinations
from math import isqrt
from collections import Counter
import random
rho=F(1,14)
def d(x): return min(x%1,-x%1)
def gamma(A,s):
    E=set()
    for k,b in A:
        E.update(((i+F(1,2)-k*s)/b)%1 for i in range(abs(b)))
    for (k,b),(l,c) in combinations(A,2):
        for sign in [-1,1]:
            z=b+sign*c
            if z:
                E.update(((i-(k+sign*l)*s)/z)%1 for i in range(abs(z)))
    return max((min(d(k*s+b*u) for k,b in A),u) for u in E)
def connected(P,A):
    S={0}
    while True:
        T=S|{j for j,(l,c) in enumerate(A)
             if any((A[i][0]*c-l*A[i][1])%P==0 for i in S)}
        if T==S:return len(T)==len(A)
        S=T
def choose(K,A):
    for P in range(13,2000):
        if any(P%j==0 for j in range(2,isqrt(P)+1)):continue
        if connected(P,A):continue
        for a in range(1,P):
            s=F(a,P)
            if all(d(k*s)>=F(1,13) for k in K):return P,s
    raise RuntimeError
rng=random.Random(72115)
cases=[(list(range(1,7)),[(i,1) for i in range(7,14)])]
for _ in range(300):
    K=rng.sample(range(1,100),6)
    A=rng.sample([(i,b) for i in range(25)
                  for b in range(-6,7) if b],7)
    cases.append((K,A))
hist=Counter()
for K,A in cases:
    P,s=choose(K,A);hist[P]+=1
    B=max(abs(b) for k,b in A)
    g,u=gamma(A,s)
    assert g>=rho+F(1,28*B*P)
    L=14*B*B*P+1;t=(round(L*u-s)+s)/L
    assert min(d((L*k+b)*t) for k,b in A)>rho
    assert min(d(L*k*t) for k in K)>rho
assert hist==Counter({13:194,17:82,19:19,23:5,29:1})
```

## 6. Cross-archive dictionary

- [Cyclic interval gain matroid](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/gauss-cyclic-interval-gain-matroid-physical-capacity.md): literal cyclic interval adjacency is the bridge; here each permitted adjacency must have zero determinant phase mod P, so a disconnected gain-compatible graph vetoes the entire cycle.
- [Wall cocircuit to divisor clock](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s164-wall-cocircuit-to-divisor-clock.md): opposite binders enforce a named divisibility, applied here to two affine boundaries; determinants replace pair sums.
- [One-mark Frobenius and thirteen Petersen comparison planes](https://github.com/eliottcassidy2000/numerology/blob/main/13/one-mark-frobenius-and-petersen-comparison-planes.md): an actual projective comparison direction over a finite field rather than its population. With no zero rows modulo P, G_P components are precisely equal projective directions in F_P^2, making the marked phase criterion a genuine rank-one versus rank-two test. No equivalence with the Petersen comparison construction asserted.
- Peer Klein S124's coordinatewise glue failure shows why differences of phases matter even if individual ratios look generic. Likewise our obstruction depends on actual determinants of pairs, never on the individual offsets alone. Weil S231's joint-clock capacity (unavailable to any pair partition) remains the natural next direction for j>=8, where there is no exact tiling premise at height 1/14.

No new Lean claim; unrestricted LRC(14) and j>=8 mixed-slope strata remain open.
