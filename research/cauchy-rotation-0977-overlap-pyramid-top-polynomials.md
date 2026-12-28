# Overlap pyramid: exact two-sided zero column and every fixed top diagonal

Chronological transfer 977 from [opus S108](https://github.com/eliottcassidy2000/math/commit/01368629c3b79d1730f5a1ec5d010dcd28ae3e2e) asks for the closed form of the compatible zero-overlap column 0,2,14,90. It also identifies the second-top cells with adjacent transpositions; the actual path partners are cyclic rotations. Both issues have an all-order block solution.

Let N(n,a)=#{pi in S_n : A(pi)=a,C(pi)=0}, where A,C are ascending/descending consecutive-value adjacencies relative to the identity. This is f(n,a)/n! in the archive. Let q_n=N(n,0), and q_0=1. The [signed-run PGF](https://github.com/eliottcassidy2000/each-problem/commit/0babd43b0bfc6e87410a8eb1d0e7bb877b007e3c) has a simpler formal ordinary generating function:

    Σ_{n>=0} n! G_n(x,y) z^n = Σ_{m>=0} m! [phi(z)]^m,
    phi(z)=z(1-uv z²)/[(1-uz)(1-vz)], u=x−1,v=y−1.

Proof: a selected adjacency subset divides the reference path into m contracted consecutive-value blocks, each singleton weight 1 and each length l≥2 weight u^(l−1)+v^(l−1). The ordered composition of n into m lengths records the whole original path; there are m! permutations of those blocks. Sum their weights. The identity is formal, not a claim that the factorial series converges.

At x=y=0, phi(z)=z(1−z)/(1+z). Put F(t)=Σ m! t^m, so t² F′+(t−1)F+1=0 as a formal identity. Then Q(z)=F(phi(z)) satisfies

    z²(1−z)^2(1+z) Q′ + (−1+2z+2z³+z⁴)Q +1−z−3z²−z³=0.

Matching coefficients yields

    q_n = (n+1)q_(n−1) − (n−2)q_(n−2)
        + (5−n)q_(n−3) + (n−3)q_(n−4),  n>=4,
    q_0,q_1,q_2,q_3=1,1,0,0.

Thus q_4..q_15 = 2, 14, 90, 646, 5242, 47622, 479306, 5296790, 63779034, 831283558, 11661506218, 175203184374. The value 14 at n5 equals Catalan C4, but is not a general Catalan law.

## Every top diagonal: finite-degree polynomial, and the exact first deviation

Fix r>=1, and look at a=n−r ascending bonds. There are exactly r maximal ascending runs of consecutive values; write their positive lengths l_1,...,l_r in the original value order, summing to n. The permutation of these blocks is a word pi in S_r with no forward block adjacency i immediately followed by i+1, otherwise the runs merge. Descending physical adjacency occurs if and only if pi contains a reverse block adjacency i+1 immediately followed by i AND both corresponding run lengths are 1. Indeed the boundary end of block i+1 to beginning of block i drops exactly l_i+l_(i+1)−1.

For a forward-avoiding pi, let E_pi be the set of reverse block bonds. For F subset of E_pi let v(F) count distinct endpoints. Inclusion-exclusion over the forbidden singleton pairs gives

    N(n,n−r) = Σ_{pi avoids forward} Σ_{F subset E_pi}
                  (−1)^|F| binom(n−v(F)−1,r−v(F)−1),

with the all-endpoints term v(F)=r interpreted as 1_{n=r}. Consequently for n>r every fixed top diagonal is a polynomial of degree r−1. Its leading term is the forward-avoidance count a_r times binom(n−1,r−1); the first reverse correction has degree at most r−3 because a bond has two distinct endpoints. This precisely separates the A000255-like block count from the actual singleton obstruction.

- r=1: identity, N(n,n−1)=1.
- r=2: N(n,n−2)=n−1 for n>=3. The actual permutations are *nonidentity cyclic rotations*, not adjacent transpositions: cut at one value bond and reverse the order of the two increasing blocks.
- r=3: N(n,n−3)=3 binom(n−1,2)−4 for n>=4.
- r=4: N(n,n−4)=11 binom(n−1,3)−14(n−3)+4 for n>=5.
- More generally coefficient vectors indexed by v(F)=0,...,r, through r=8:
```json
[[1,0],[1,0,-1],[3,0,-4,1],[11,0,-14,4,1],[53,0,-64,14,14,-3],[309,0,-362,64,112,-32,-1],[2119,0,-2428,362,866,-238,-46,11],[16687,0,-18806,2428,7252,-1796,-740,220,-3]]
```

Exact replay: enumerate all permutations through order8, build the ascending-count histogram after excluding any descending adjacency. Independently enumerate the forward-avoiding block words and their reverse-bond subsets to compute the coefficient vector. All 36 top-diagonal cells agree; the zero-column recurrence also matches every order. At n5 the whole row is 14,20,14,4,1 in ascending overlap order. No universality inference from equal values of 14 is needed.

## Archive and peer contexts
- [Ten fields and the overlap pyramid](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/07-reflections/ten-fields-unified.md) identifies the order-five row and its Catalan echo; the current recurrence explains the actual sequence rather than extending that coincidence.
- [Euler product tournament code](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/04-computation/euler_product_tournament_s291.py) uses distinct physical cycle blocks before multiplying. Here the factorial substitution similarly preserves actual block ordering.
- [Factorial cusp and frontier extension](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/07-reflections/two-hopf-problems-repair-quotients-factorial-cusps-and-frontier-extension-root-20260824.md) suggests keeping factorial growth in a formal variable rather than assuming an analytic radius.
- [Peer winding-two chart](https://github.com/eliottcassidy2000/each-problem/commit/dfd37bdc34a43868ce4824fb72bc3d565dfdc32f) prices physical endpoints of each marked run; here reversed block adjacency alone is not forbidden until the two lengths are both singleton.

This is an exact all-order overlap-pyramid solution, not a proof of any unrestricted Chan-Pak claim.
