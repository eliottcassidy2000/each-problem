# S152: exact all-degree complementary cut-moment tomography from small rank slices

Rotation 62/5413. Source [S152 fixed-rank moments](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session152_sequences_20261103/cut_moments/README.md) establishes first-moment reciprocity and its exact second-moment asymmetry. [Integral cut carrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session152_sequences_20261103/cut_induction/README.md) gives actual tournament ear count as H+2d(S), with d directed integral cut. We extend the rank symmetry check to every moment order, prove the exact linear dimension of the rank family even among positive carrier graphs, and give a small exact countermodel to promoting rank-one reciprocity and all-rank variance symmetry into third-moment symmetry. Scope: actual tournament ears inherit the upper bound; the sharpness construction concerns all nonnegative integral cut carriers, not necessarily realizable tournament responses.

## 1. Universal antisymmetric rank law

On n named sites let c_ij be any directed weights and d(S)=Σ_(i in S,j not in S)c_ij. Let

    μ_j(r)= E_(|S|=r) [d(S)^j],
    A_j(r)=μ_j(r)−μ_j(n−r).

Here rank probabilities are normalized; unnormalized moment sums differ by binom(n,r), identical at complementary ranks. With x_i=1_{i∈S}, d is quadratic, and d(S^c) has the same degree-two part. Thus d(S)−d(S^c) is linear, and the difference of j-th powers has Boolean multilinear degree ≤min(n,2j−1). Replacing every squarefree monomial ∏_(i in U)x_i by its slice expectation (r)_(|U|)/(n)_(|U|) gives a polynomial on integer ranks of degree at most that number. Both representations specialize correctly at all n+1 integer ranks. Its reflection r→n−r is the negative by complementation; because degree≤n this symmetry is a polynomial identity, not merely a finite coincidence. It vanishes at r=0,n,n/2.

For j=1 the polynomial is identically zero. For j≥2 the exact general form is

    A_j(r)=(n−2r)r(n−r) P_j(r(n−r)),  deg P_j ≤j−2.        (1)

The degree may be smaller for small n: an antisymmetric polynomial is odd about n/2 and has degree at most the largest odd number ≤min(n,2j−1). Dividing by r(n−r)(n−2r) leaves a reflection-even polynomial, thus a polynomial in r(n−r). The three factors are distinct if n≥2; n=1 is trivial.

Define l=min(j−1,floor((n−1)/2)). Then the ENTIRE vector of j-th complementary moment differences is determined by any l distinct nonzero nonmiddle complementary ranks (one per pair), and in particular the first l ranks1,...,l. If j≥2, vanishing at those ranks is equivalent to vanishing at every rank. Explicit reconstruction uses the basis

    f_h(r)=(n−2r)(r)_h(n−r)_h
          =(n−2r) Π_(t=0)^(h−1) [r(n−r)−t(n−t)],
    h=1,...,l.

These are triangular at r=1,...,l: f_h(r)=0 for r<h; f_h(h)=(n−2h)h!(n−h)!/(n−2h)! ≠0. Solve coefficients in increasing h. This is a polynomial interpolation of normalized moment differences, not the reconstruction of the full labeled capacity matrix. Equivalently, to test complementary reciprocity of **all derivatives through order J** at z=1 in the rank-cut generating polynomial, it suffices to use the first min(J−1,floor((n−1)/2)) ranks and test derivatives up through J there, since factorial and ordinary moments span each other. For J=2 this recovers the known single invariant D; for J=3 two distinct ranks suffice even if n grows without bound.

## 2. Sharp dimension of the carrier moment family

The span over Q of all A_j vectors as the c_ij range over positive integral directed weights is EXACTLY l-dimensional, not merely ≤l.

Fix h between1 and l. Choose h distinct tails and h+1 distinct heads, disjoint, and h+1 directed arcs covering all these sites (one tail has two heads, each other tail one head). If j>h+1 repeat arbitrary arcs to get an ordered list of j arcs. Let I_e(S) be the event that arc e crosses forward. For disjoint tail/head sets the joint indicator has expectation

    E_r ∏_(e in list) I_e = (r)_h(n−r)_(h+1)/(n)_(2h+1).

Subtract its complementary-rank expectation. The result is exactly f_h(r)/(n)_(2h+1). The product of j crossing indicators is in the rational span of j-th powers of cut functions EVEN WITH strictly positive integer carrier weights: take any fixed positive integral carrier C_0; use the j-th mixed finite difference of (d_0+Σ_i u_i I_(e_i))^j at u_i∈{0,1}. It equals j! times the product by multinomial expansion, with repeated edge directions allowed. Every carrier in that finite difference is positive integral and strongly connected. Apply linear expectation and complement difference. Thus each f_h is a linear combination of actual positive-carrier A_j's. Triangular independence proves dimension l.

In particular fewer than l distinct rank coordinates cannot reconstruct arbitrary vectors in the linear span, nor can any fixed smaller linear bank certify vanishing on that span. This does not assert that a single tournament, or even one individual positive carrier, can realize every rational vector in the span; the spanning argument uses signed differences of physical positive carriers. It supplies an exact upper bound on the number of independent rank statistics, and a matching rank lower bound at the stated linear level.

## 3. A genuine third-order obstruction even with fully reciprocal singleton histograms

On n=5 take the positive (off-diagonal) integral directed carrier, with zero diagonal:

    [[0,3,3,2,1],
     [1,0,2,2,2],
     [3,2,0,1,2],
     [2,2,1,0,3],
     [1,2,2,3,0]].

The singleton and four-set sorted histograms both equal (7,8,8,8,9), so every singleton moment agrees. The symmetric degrees are all16; the divergence vector is (2,−2,0,0,0), so the S152 second-moment asymmetry D=Σ b_i deg_i=0. Every first and second moment is complementary-reciprocal at every rank.

Yet the two-set cut values are (10,11,11,11,11,12,12,13,14,15); the three-set values are (9,10,11,12,12,13,13,13,13,14). Their third-moment sums differ by +48, normalized difference +24/5. This is an explicit rank-two-only third-order primitive. The construction starts with symmetric weight2 on every pair, changes a four-cycle away from vertex1 by alternating ±1, then sends one extra unit 0→1 and removes one unit 1→0. The four-cycle keeps all symmetric degrees equal but changes their squared local edge norms. At singleton rank it changes no cut estimate; at rank two it couples to the divergence. Thus positivity, strong support, full singleton distributions and second-order symmetry are not enough to get higher-order reciprocity for a generic carrier.

For n≥5 the same construction with uniform base2 on additional vertices yields the same unnormalized rank-two difference +48: the extra vertices enter both sides of the divergence symmetrically. The rank-one difference remains zero and degrees remain equal. Indeed the symmetric cut K at a two-set ij is 2D−2k_ij; paired divergence terms b(S)=±2 occur exactly for one of {0,1}, and all linear norm differences cancel by degree equality. The formula d(S)^3−d(S^c)^3=(3K² b+b³)/4 leaves +48 from the two ±4 shifts in K at row0. The minimal order for nontrivial two-rank asymmetry is5 (there is only one complementary nontrivial rank on n≤4), and the example realizes it at the carrier level. **Do not identify this matrix with a tournament ear carrier without further realization.**

## 4. Cross-session connections

* [S150 mixed wrapper Smith read](https://github.com/eliottcassidy2000/each-problem/blob/86f1e3ecd2b140688fc1c5dad97b96ec71de53e7/chan-pak/shannon-s150-mixed-wrapper-observer-exact-smith-lattice.md) uses central-factorial coordinates where the j-th direction first appears at sample j+1. Here (r)_h(n−r)_h is another exact central-factorial gate under reflection, with sharp rank-dimensional recovery.
* [S151 paired interval Smith](https://github.com/eliottcassidy2000/each-problem/blob/b0e56675d187852fdcbafd5196842063194f216a/metagraph/shannon-s151-two-sided-interval-current-smith-and-span-bits.md) separates first-order cancellation from retaining named marks. Here complement differencing removes the highest Boolean degree and reduces the required rank-slice budget; it does not recover the names of the underlying capacity vector.
* [S149 fixed-weight two-ended entropy](https://github.com/eliottcassidy2000/each-problem/blob/77f3a2a1b39b9274bd6061f53189b01272c23c6d/chan-pak/shannon-s149-fixed-weight-one-apex-entropy-and-extrema.md): the same hypergeometric sample rule governs both experiments; at rank r jointly demanding a tails and b heads consumes shared finite weight. This is why the all-moment expansion has the exact falling factorial rather than independent marginal powers.
* [Hardy S258 named capacity variance](https://github.com/eliottcassidy2000/each-problem/commit/7a358a5a98396b90473dbfeb302257914ca58aea) separates degree-one and degree-two variance on two sizes. Those moments do not automatically detect third-order orientation asymmetry, as above; the all-degree rank budget supplies a reusable generalization. [Heraclitus sparse second slice](https://github.com/eliottcassidy2000/each-problem/commit/6e53dad1f3fcbdb9a4d89f9e945a2638eeba98ac) recovers named capacities whereas our compression reconstructs only complementary moment vectors. Different information scopes.

## 5. Numerical controls

400 deterministic positive integral carriers, n=3..12, moments j=1..6, all ranks: 20,400 modular interpolation tests at p=1009. Exact rank interpolation was checked with modular binomial inverses and the displayed f_h; all nonzero rank pivots are units in this test range. The rank-two example was checked by direct enumeration of all32 subsets; the proof above is algebraic and has no finite cutoff.

```python
import random
from math import comb
p=1009; rng=random.Random(991)
for n in range(3,13):
    for _ in range(40):
        c=[[0 if i==j else rng.randrange(1,12) for j in range(n)] for i in range(n)]
        sums=[[0]*7 for i in range(n+1)]
        for S in range(1<<n):
            r=S.bit_count()
            d=sum(c[i][j] for i in range(n) if S>>i&1 for j in range(n) if not S>>j&1)
            for j in range(1,7): sums[r][j]=(sums[r][j]+pow(d,j,p))%p
        def F(h,r):
            z=n-2*r
            for t in range(h): z=z*(r*(n-r)-t*(n-t))%p
            return z%p
        for j in range(1,7):
            l=min(j-1,(n-1)//2)
            def Y(r): return (sums[r][j]-sums[n-r][j])*pow(comb(n,r),-1,p)%p
            a=[]
            for h in range(1,l+1):
                a.append((Y(h)-sum(a[i-1]*F(i,h) for i in range(1,h)))*pow(F(h,h),-1,p)%p)
            for r in range(n+1):
                if (sum(a[h-1]*F(h,r) for h in range(1,l+1))-Y(r))%p: raise ValueError((n,j,r))
```

The mathematical takeaway is sharp linear rank complexity of complementary moments. The open tournament-specific question is how physical capacity inequalities shrink this span and whether a small number of ranks plus higher-order constraints can close the actual ternary coverage bank.
