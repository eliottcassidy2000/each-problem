# S4 transfer 718: marked order-statistic grid and deletion peak polynomial

Source logical index 3000, kind-pasteur:2026-07-05:S4, actual [Lean source addition](https://github.com/eliottcassidy2000/math/commit/4239e05a930f00e3583926bfd3df67283172e618), LRCGridAttainment.lean, read through EOF. It proves the two-sided binding-runner perturbation and zero-slack rational certificates with denominator at most 2B for the minimum. The following is an independent extension to all order statistics and all marked deletions, not a new Lean kernel replay. Our [S603 first-hit opening](https://github.com/eliottcassidy2000/each-problem/commit/51c16806970098f32204f8360ab60b8abf0e39c1) handles the minimum and singleton sign owners, not the joint deletion peak polynomial.

Let S be a nonempty finite set of distinct positive integer speeds, B=max S, and f_k(t) the kth smallest of the distances ||vt||, 1<=k<=|S|, on the unit circle. Let a candidate point have value h=f_k(t). At a nonroof positive level 0<h<1/2 define l=# values strictly below h, A=#{v: vt mod1=h}, D=#{v: vt mod1=1-h}, j=k-l. Then:

**Exact peak lemma.** t is a strict local maximum of f_k iff j<=min(A,D). At h=1/2 it is always a strict local maximum, and at h=0 never a local maximum. All local maxima consequently lie on the original sum grid t=m/(u+v), u,v in S, including u=v for the roof. In particular one and the same finite grid computes every max_t f_k(t). No difference grids are necessary for maxima.

Proof: On a sufficiently short two-sided neighborhood, every nonbinding distance stays on its side of h and each binding distance has derivative +v or -v. On the right, the jth of the binding branches is negative relative to h iff j<=D; on the left it is negative iff j<=A. No binding branch is flat. At a roof binding branches all fall on both sides, while at zero they all rise on both sides. The two signs at interior peaks give (u+v)t an integer. All continuous f_k attain a maximum, which is positive (choose a sufficiently small positive time) and cannot be flat. This also proves the exact robust witness condition: at least |S|-k+1 constraints succeed at threshold beta at some real time iff they succeed at a sum-grid time.

For a reduced t=a/q at an interior peak, the two signed classes modulo q are r and q-r, distinct, where r is defined by ar=q h mod q. Each has at least j distinct positive speeds at most B, giving B >= (j-1)q + max(r,q-r) >= (j-1)q + ceil((q+1)/2). Hence (2j-1)q <= 2B-1, strengthened to 2B-2 when q is even. The odd-q bound is attained: t=1/q for any odd q>=3, speeds (q-1)/2+iq and (q+1)/2+iq for 0<=i<j. All bind, f_j has a strict peak, B=(j-1)q+(q+1)/2. This is a local peak sharpness construction, not a global extremum claim.

## A named deletion-deck polynomial

At every distinct rational sum-grid point t and each distinct positive distance h there, put l=# below, c=# above, A,D as above. Count subsets deleted from S (survivors nonempty) whose surviving minimum has a strict local peak at t of height h; weight each deletion by X. The complete polynomial is

    X^l (1+X)^c [(1+X)^A-X^A][(1+X)^D-X^D]   (0<h<1/2).

All l low sites must be removed, each high site is optional, and at least one binding runner of each sign must survive. At h=1/2 replace the product of the two brackets by (1+X)^r-X^r, r=# roof sites. At h=0 use zero. The formula counts actual named choices, not just whether a deletion exists. Summing over h and distinct grid points, coefficient X^e gives the total number of (e-deletion, strict local peak) incidences for all deletions in one pass. The point t and height h are uniquely determined by an incidence; do not count unreduced fractions multiple times. This is not a count of distinct deletions with global maximum at a specified level: the latter needs to deduplicate across peaks.

## Independent exact replay

For every nonempty subset of {1,...,8}, enumerate reduced grid points by all u+v and nonzero |u-v| (the latter independently includes crossings of same slopes). For each reduced a/q and B=max S, compare integer distance numerators at a/q and the two offsets +/-1/(8Bq), all on denominator 8Bq. These offsets are short enough not to alter binding/nonbinding order before the first neighboring intersection: distinct center numerators differ by at least 1/q and each moving distance changes by at most 1/(8q). Nonzero nonroof distances have distance at least 1/(2q) to a kink. At zero and roof use the literal triangular distance. Compare all k and every nonempty survivor subset with the predicted peak criterion and coefficients. Results: 58,370 exact order-statistic tests, 16,144 positive peaks, 1,214 sharp odd-denominator inequalities, 412,404 marked survivor tests; every comparison agrees. Pseudocode for the direct replay:
```
for S in nonempty_subsets(1..8):
  Q = unique_reduced_fractions([a/d for u,v in S for d in [u+v,abs(u-v)] if d>0 for a in range(d)])
  for a,q in Q:
    H=8*max(S)*q
    distances(e)=[min(r,H-r) for v in S where r=v*(8*max(S)*a+e)%H]
    C,L,R=distances(0),distances(-1),distances(1)
    for k in 1..len(S):
      assert (sorted(L)[k-1]<sorted(C)[k-1] and sorted(R)[k-1]<sorted(C)[k-1]) == predicted_peak(k,C,a,q)
    actual[e]=sum over survivor subsets T of size len(S)-e of
        (min(L[T])<min(C[T]) and min(R[T])<min(C[T]))
    assert actual == sum of the stated polynomials over positive distinct C-levels
```

Historical lenses checked:
- [Marked Gilbreath deletion-deck ranks](https://github.com/eliottcassidy2000/math/commit/157ded17f94464bbb52c5f1015921d1cc54dce42): adjacent retained/deleted swap reads only active Pascal positions; here named survival choices rather than deck rank are retained.
- [Fixed-window prime-tuple statistic expansion](https://github.com/eliottcassidy2000/math/commit/71bab4f14282e13f96e37b68770b8a67b18dfa0d): local cluster weights within bounded observation windows, not merely tuple counts. The peak polynomial is a finite local weight with exact disjoint classification within one grid point.
- [Minority-prime point process and compound height](https://github.com/eliottcassidy2000/math/commit/22f06ea8c5216c826430ae444f1c3907657e3fc6): the scalar count loses positions. Here signed classes and the exact lower-distance layer determine the tariff; a total binding count cannot substitute for them.

The simultaneous Hasse support compiler suggested by the public [M66903 ordinary derivative source](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-11/src/P/M66903.lean) is a complementary marked register: counting actual retained slots differs from counting the independent coefficients that can be recovered. Our polynomial counts actual named deletion-peak incidences, not independent/global witnesses.

The general Lonely Runner conjecture still requires a uniform bound on the minimum (k=1), over unbounded speed banks. The new certificate and marked census do not supply this bound.
