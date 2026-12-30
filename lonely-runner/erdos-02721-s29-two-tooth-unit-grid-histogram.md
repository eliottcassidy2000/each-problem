# Two-tooth unit-grid witness law (S29 transfer 439)

Source [KPS S29](https://github.com/eliottcassidy2000/math/commit/208b6dc32afd7bbae8dc94c94332c7f84a21611c), including the actual LonelyRunnerMathlib.lean source. Its norm_natCast_div and isLonelyAt_of_forall_not_dvd give the elementary one-tooth witness; the following exact extension treats a grid on which two nonzero positive bad residues occur. No Lean compilation is claimed here. At S29 the author also explicitly integrates the earlier pair-overlap correction, so S28's independence gloss was already retired in the archive.

## Theorem: full grid histogram

Let q≥5 be odd, h∈(0,1/2), and 2<qh≤3. Let S be positive integer speeds, none divisible by q. We count witnesses t=a/q with a a unit mod q and all ||va/q||≥h.

Set U=(Z/qZ)^*/{±1}, M=φ(q)/2, l=ord_U(2), s=M/l. Let W⊂U be the set of distinct inverse classes of the unit speeds in S, r=|W|. Then the set of bad unit-numerator classes is W∪2W. Nonunit speeds cannot hit ±1 or ±2 (q odd); zero is excluded by the hypothesis. The full unit-grid witness count is twice G=|U\(W∪2W)|.

The exact distribution over all r-start masks is:

    # {W: |W|=r, G=g} = [x^r y^g] (tr(T^l))^s,
    T = [[y,x],[1,x]].

In particular the minimum possible G at fixed r is

    max(0, M−2r, s ceil(l/2)−r).

The empty primitive-grid threshold is exactly r₀=s ceil(l/2), not in general ceil(M/2). At r₀ there are exactly 2^s masks if l is even, and l^s if l is odd. More generally the zero-witness coefficient polynomial in x is x^M times I(C_l,1/x)^s, with the length-two cycle interpreted as a single edge; I is the independence polynomial. Thus the relevant Lucas/Fibonacci structure is literal, not just similar numerics.

**Proof.** Multiplication by 2 is a permutation of U with s disjoint cycles of common length l. In each cycle write a binary word whose 1s are W. A numerator is good iff both it and its predecessor are 0: adjacent 00 contributes one. Multiplying the transition matrix along the closed word gives x per selected node and y per 00 edge. Taking the trace and multiplying independent lanes yields the distribution.

For one lane with j selected nodes, G≥l−2j since each selected node covers at most two vertices, and G≥0. The bound is achievable: when j≤floor(l/2), choose nonadjacent starts; when j≥ceil(l/2), choose starts whose complement is independent. For even l these two regimes meet. For odd l, allocate the first s floor(l/2) starts without collisions, removing two good vertices per start. Then the next s starts each remove the last good vertex of a separate lane; after that zero persists. This gives the stated maximum of three affine terms. At minimal cover, each even lane alternates in exactly two ways; in an odd lane a maximum independent complement has one pair of adjacent selected vertices and hence l rotations. Finally G=0 precisely when unselected nodes form independent sets. This proves everything.

At q prime the grid has no other nonzero numerators; for composite q the assertion is only about reduced-denominator q. If any speed is divisible by q, the entire grid is automatically blocked.

## Finite exact prime bank at h=1/14, eleven speeds

    q   M   l    s   minimal starts   minimum-mask count  r=11 empty masks / all
    29  14  14   1        7                  2             210 / 364
    31  15   5   3        9                125             450 / 1365
    37  18  18   1        9                  2             540 / 31824
    41  20  10   2       10                  4             100 / 167960

These are counts of distinct inverse pairs, not counts of ordered integer speed tuples.

There is a physical CRT separation: given finitely many distinct odd primes in the two-tooth band with r₀≤k≤M for each, choose k-start cover masks at every prime, rotate each to include 1, and choose one speed residue as the inverse of each start, consistently labelling the first speed 1. CRT with the extra congruence v≡1 mod 2 yields k distinct positive odd speeds, including 1 (hence primitive), blocking every tested prime grid. Yet the literal time t=1/2 has clearance exactly 1/2. This proves a finite grid bank is no substitute for an actual global maximum. For example the four primes above have a common explicit 11-speed witness:

    [1,2045675,909189,573787,2448157,439761,1652619,1263657,1696513,1531087,1370403]

All 11 speeds are odd, distinct and jointly primitive. Each of the 29,31,37,41 grids has no h-safe point, including 0; at t=1/2 every phase is opposite the origin.

## Replay

Integer-only enumeration of 3,470,720 masks across this q bank checked the full joint (r,G) histogram (not only the minima), via cyclic-lane convolution. Compact Python replay:

```python
from math import gcd,ceil
from collections import Counter
from itertools import product
Q=[7,9,11,15,17,19,21,23,25,27,29,31,33,35,37,39,41,43]
checked=0
for q in Q:
    rep=lambda x:min(x%q,q-x%q)
    U=[x for x in range(1,(q+1)//2) if gcd(x,q)==1]
    idx={x:i for i,x in enumerate(U)}
    M=len(U)
    l,a=1,rep(2)
    while a!=1:
        a=rep(2*a); l+=1
    s=M//l
    P=Counter()
    for mask in range(1<<l):
        bits=[(mask>>i)&1 for i in range(l)]
        P[sum(bits),sum(not bits[i] and not bits[(i+1)%l] for i in range(l))]+=1
    H=Counter({(0,0):1})
    for _ in range(s):
        J=Counter()
        for (r,g),v in H.items():
            for (a,b),w in P.items(): J[r+a,g+b]+=v*w
        H=J
    C=Counter()
    for mask in range(1<<M):
        r=mask.bit_count()
        g=sum(not ((mask>>i)&1) and not ((mask>>idx[rep(2*x)])&1) for i,x in enumerate(U))
        C[r,g]+=1; checked+=1
    assert C==H
    for r in range(M+1):
        assert min(g for (a,g) in C if a==r)==max(0,M-2*r,s*((l+1)//2)-r)
assert checked==3470720
A=[1,2045675,909189,573787,2448157,439761,1652619,1263657,1696513,1531087,1370403]
assert len(set(A))==11 and all(v%2 for v in A) and 1 in A
for q in [29,31,37,41]:
    assert all(any(14*min(v*a%q,q-v*a%q)<q for v in A) for a in range(q))
```

## Three archive bridges

- [Early odd-cycle conflict graph and Lucas polynomial](https://github.com/eliottcassidy2000/math/commit/eb628b9f330ee4ee2d6b22bd8d3bcf03ba0c329e): the empty-unit-grid polynomial now comes directly from the cyclic conflict graph of missing inverse labels, not the Hamilton score statistic.
- [Zeckendorf summand and Fibonacci cube](https://github.com/eliottcassidy2000/math/commit/e992a76d60dac6308eecc55ff4983922f50751b4): cutting a doubling lane gives admissible consecutive-zero-free words, and closing the seam changes Fibonacci to Lucas.
- [Cyclotomic doubling quotient and marked anchor](https://github.com/eliottcassidy2000/math/commit/b8a812d68b1069d6fe22b719f84b3bc36c114f2d): here the physical lane length is the order modulo signs, not necessarily the multiplicative order on all residues.

The adjacent [finite AP overlap law](https://github.com/eliottcassidy2000/each-problem/commit/0a6317280478a17a15e9e32c4f1c8a3edff8dcd6) also separates marginal readings from physical phase. The next grid level adds ±3, giving two generator directions on U and a true higher-dimensional covering problem. No claim of unrestricted Lonely Runner or new Lean theorem.
