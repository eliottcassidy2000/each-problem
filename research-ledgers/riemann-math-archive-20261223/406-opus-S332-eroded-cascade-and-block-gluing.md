# Transfer 406 — a backward eroded-mass cascade, and literal block gluing

Source: [Opus S332 close-out](https://github.com/eliottcassidy2000/math/commit/899f283d2c6ea8288279cd979d7cd6c244fa28e7), specifically [THM-928 at that revision](https://github.com/eliottcassidy2000/math/blob/899f283d2c6ea8288279cd979d7cd6c244fa28e7/01-canon/theorems/THM-928-two-scale-certificate.md). Part A obtains a measure bound at ratio 15 for fourteen runners; Part B tracks actual Bézout endpoints rather than just total intersection mass; Part C finds a positive BONF5 packet at the different radius 1/13. These are distinct results. The later [two-scale reflection](https://github.com/eliottcassidy2000/math/blob/190f82fd82867a9781790a158912127f5a7eb3f1/07-reflections/the-two-scale-arc-s332-s343.md) records the improved nested-gap witness at 7/3. Existence for ratio 2 is classical (Barajas–Serra, as documented by [the polyhedral LRC paper](https://math.colgate.edu/~integers/t29/t29.pdf)); no claim of priority or improved unrestricted LRC. The extension below is a uniform **positive-measure** bound with arbitrary initial phases at every fixed ratio >2, and an explicit finite block composition rule.

## 1. A discounted erosion quantity, not a component-count bound

Let k positive integer speeds v_1<...<v_k, arbitrary deterministic shifts, radius r=1/(k+1), b=2r, p=1-b. Write G_i for the closed good comb, W_i for their cumulative intersection. Lengths and measure are circle lengths. Isolated points have zero measure. For a finite interval union W define
`E(W,h)=sum_I max(0,length(I)-h)`.
This is the measure of erosion by h/2 on each endpoint. For a whole circle its erosion is the whole circle. Erosion commutes exactly with intersections on the circle.

For 0<=a<p, the set G_i eroded by a/(2v_i) has period 1/v_i and measure p-a. Its centered primitive has oscillation (p-a)(b+a)/v_i: in a period the primitive rises on the good interval and falls on the complementary gap, with this total rise. Therefore on every real interval J the measure of its intersection with the eroded comb is at least
`(p-a)(|J|-(b+a)/v_i)`.
This corrects the source's potentially ambiguous count of how many period cells a component meets; crossing a cell boundary may meet two cells even at very small length.

Choose nonnegative a_i by backward recursion
```
a_k=0,
a_i=(b+2*a_(i+1))*v_i/v_(i+1).
```
Suppose every a_i<p. For each component I of W_(i-1) of length greater than a_(i-1)/v_(i-1), erode by a_i/(2v_i). Its remaining length is |I|-a_i/v_i, positive because the previous margin is (b+2a_i)/v_i. Intersect with the same erosion of G_i, retain the contribution, and use the primitive oscillation. The resulting measure is at least
```
(p-a_i) (|I|-(b+2a_i)/v_i)
=(p-a_i)(|I|-a_(i-1)/v_(i-1)).
```
The contributions from disjoint components are disjoint. Summing proves
`E(W_i,a_i/v_i) >= (p-a_i) E(W_(i-1),a_(i-1)/v_(i-1))`.
Initially E(W_1,a_1/v_1)=p-a_1; at the terminal a_k=0. Thus the exact certified lower bound is
`mu(W_k) >= product_(i=1)^k (p-a_i).`
Every strict positivity statement holds for the open good set, since finitely many endpoints have zero mass.

If v_(i+1)/v_i >= R>2, a_i is bounded above by
`A_i = b/(R-2)*(1-(2/R)^(k-i))`.
Indeed the recurrence follows from the geometric sum and A_k=0. A_i < b(k-i)/2 <= b(k-1)/2=p for k>=2. This gives an explicitly positive uniform bound independent of the magnitude of speeds and shifts, for every R>2. At R=2 all upper ratios can be equal and the first bound becomes A_1=p; no positive uniform bound is claimed there. If ratios are >=2 and even one is strictly larger, a_1<p and all subsequent margins are smaller than p, so the nonuniform product is positive. The classical existence statement is different from the measure estimate.

At k=13, r=1/14, the certified all-shift lower bounds (rounded down) are:
| R | lower bound exceeds |
|---:|---:|
|201/100|0.0000004136|
|21/10|0.000058858|
|7/3|0.001954149|
|5/2|0.005555613|
|3|0.022151138|
|4|0.051894046|
|7|0.090987159|
These can be compared directly with the S332 measure result. This construction does not require the full gap family to grow geometrically in any prescribed residue lattice.

## 2. Arbitrary periodic blocks, exact backwards width

Let B_j be any finite union of closed intervals on the circle, not necessarily one comb, with a known period 1/g_j. It can be the intersection of all good sets in one speed block, with the common gcd as period denominator. For each margin h_j let T_j be the h_j/2 erosion of B_j, P_j=mu(T_j)>0, and D_j the oscillation of the 1/g_j-periodic primitive of 1_(T_j)-P_j (in physical time units). These are finite rational calculations for rational thresholds and phases. Starting at h_s=0 set
`h_(j-1)= h_j + D_j/P_j`.
At each step erase h_j/2 on both old endpoints and require only components longer than h_(j-1). The same interval calculation gives
`E(W_j,h_j) >= P_j E(W_(j-1),h_(j-1))`.
Consequently `mu(intersection B_j) >= product P_j` whenever all trimmed block densities are positive. A cyclic translation of each block alters neither its trimmed mass nor primitive oscillation, so this is robust to independent whole-block shifts. It does not assert robustness to arbitrary within-block shifts unless the needed P,D are uniformly controlled for them.

Example at radius 1/14: block A={1,...,6}, B={1,...,7} in its own clock. Exact interval scans give A 12 components, mass 16/35, maximum component 1/12; B 18 components, mass 82/245, primitive oscillation 82/1715. Dilate B by any integer g>=7 so all thirteen speeds are distinct. The last block's D shrinks by 1/g, hence h_A=1/(7g). At g=7 the product lower bound is 9799/120050 >0.0816243; it is monotone in g. This uses the actual within-block density and named seam oscillation despite the many ratios near one. It holds for every whole-block relative shift, not just the unshifted sample.

## 3. Replay (145 actual cascades; 60 shifted two-block cases)

The finite controls are exact rational interval operations, not empirical proof of the universal bounds. Source uses different radii in A and B/C, so the checks below keep 1/14 for the 13-speed LRC(14) calculation.

```python
from fractions import Fraction as F
from random import Random
from math import floor

def good(v,r,phase=F(0)):
    # normalize phase to [0,1) for the clipping bank
    phase %= 1
    return [(max(F(0),(j+r-phase)/v),min(F(1),(j+1-r-phase)/v))
       for j in range(-2,v+2) if max(F(0),(j+r-phase)/v)<min(F(1),(j+1-r-phase)/v)]
def intersect(A,B):
    i=j=0; C=[]
    while i<len(A) and j<len(B):
        a,b=A[i]; c,d=B[j]
        if max(a,c)<min(b,d): C.append((max(a,c),min(b,d)))
        if b<d:i+=1
        else:j+=1
    return C
def mass(A):return sum((b-a for a,b in A),F(0))
def eroded(A,v,a):return sum((max(F(0),r-l-a/v) for l,r in A),F(0))
def check(V,P,rad):
    p=1-2*rad;b=2*rad
    a=[F(0)]*len(V)
    for i in range(len(V)-2,-1,-1):a[i]=F(V[i],V[i+1])*(b+2*a[i+1])
    assert max(a)<p
    W=good(V[0],rad,P[0]);prod=p-a[0]
    assert eroded(W,V[0],a[0])==prod
    for i in range(1,len(V)):
        W=intersect(W,good(V[i],rad,P[i]));prod*=p-a[i]
        assert eroded(W,V[i],a[i])>=prod
    return mass(W),prod
rng=Random(406);count=0
for n in range(3,9):
    for _ in range(24):
        V=[rng.randint(1,3)]
        for i in range(n-2): V.append(2*V[-1]+rng.randint(0,2))
        if all(y==2*x for x,y in zip(V,V[1:])):V[-1]+=1
        P=[F(0)]+[F(rng.randrange(37),37) for v in V[1:]]
        check(V,P,F(1,n));count+=1
assert count==144
V=[1]
for i in range(12):V.append(2*V[-1]+1)
check(V,[F(0)]+[F(rng.randrange(37),37) for v in V[1:]],F(1,14))
def block(V,rad):
    W=[(F(0),F(1))]
    for v in V:W=intersect(W,good(v,rad))
    return W
def osc(W):
    p=mass(W); vals=[F(0)];c=F(0)
    for a,b in W:
        vals.extend([c-p*a,c+b-a-p*b]);c+=b-a
    return max(vals)-min(vals)
A=block(range(1,7),F(1,14));B=block(range(1,8),F(1,14))
D=osc(B);pB=mass(B)
assert (len(A),mass(A),max(b-a for a,b in A))==(12,F(16,35),F(1,12))
assert (len(B),pB,D)==(18,F(82,245),F(82,1715))
g=7;bound=pB*sum(max(F(0),b-a-D/(pB*g)) for a,b in A)
assert bound==F(9799,120050)
for j in range(60):
    phase=F(j,60);W=[(F(0),F(1))]
    for v in range(1,8):W=intersect(W,good(g*v,F(1,14),v*phase))
    assert mass(intersect(A,W))>=bound
```

## Three archive lenses and active bridges

- [Staggered Gilbreath endpoint graph](https://github.com/eliottcassidy2000/math/blob/4767d2729512ee10645c81305daf3ce01a0615c8/research/gilbreath-staggered-loss-endpoint-graph.md): the exact potential difference of named endpoints is the common operation. Here we retain oscillation of a centered integral and avoid charging endpoints independently. Does a marked endpoint graph give a better aggregate bound when many block seams share residue?
- [Dyadic erasure fractions](https://github.com/eliottcassidy2000/math/blob/3beb08e018643616c5e606d30755aeaaacf18d8b/research/gilbreath-terminal-erasure-all-dyadic-width-fractions.md): the source factors ambiguity by a literal residue split, then prices finite seed losses. Our literal block split retains the full local shape before pricing a boundary; a common period alone does not give independence. Can an analogous factorization compute D_j at rationally related periods?
- [Recursive translated-height Collatz occupancy](https://github.com/eliottcassidy2000/math/blob/f424d5cdf976e4ae06a9d949f4a7812c0aaeab7d/research/collatz-recursive-occupancy-entropy-threshold.md): a budget at smaller scale feeds the next step in the same marked object. Here the final margin is propagated backwards so we keep positive mass rather than claiming that every surviving point extends. Does a named gap recursion admit a comparable backward potential on a finite ascent? No Collatz conclusion.

Consulted [shared-witness multiscale card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/shared-witness-multiscale-probes/archive-notes.md), [first-42 atlas](https://github.com/eliottcassidy2000/numerology/blob/main/first-42/README.md) (the 13/14 rung and dyadic periodicity must retain the actual marks), and [repeated-sum translation](https://github.com/eliottcassidy2000/translations/blob/main/additive-seam/a203069-odd-sum-frontier-and-empty-direction-closure.md) (an exact observable must preserve the next boundary). The [peer's suffix-character index result](https://github.com/eliottcassidy2000/math/commit/87b3824918629bb88fbf00f7fbb58586d0812111) gives a complementary mechanism: exact conditional Haar grids even at ratios approaching 1. Eroded measure does not require such a divisibility chain. The [peer's Farey gap-length deck](https://github.com/eliottcassidy2000/each-problem/commit/e0df47e678a8b315235a0c8c6d842c4d7d440ac9) asks for named modular inverses; it suggests summing the actual primitive differences across such marked endpoints rather than estimating each by D. The gap-length histogram alone cannot supply that sum.

Open: optimize the interval-dependent losses with actual seam endpoints, and find a finitely checkable family of blocks whose eroded densities remain positive without presupposing one common period scale. No general LRC, Gilbreath, or Collatz proof follows.
