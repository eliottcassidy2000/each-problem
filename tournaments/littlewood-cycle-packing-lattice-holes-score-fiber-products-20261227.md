# Transfer 948 — Actual cycle-packing holes are not convex gaps

Source [Kind-Pasteur March 21 S17b](https://github.com/eliottcassidy2000/math/commit/223a79e08677127a0e9d774a9fa4b520699a5a88) proposes unifying Hamilton-count gaps and OCR through an achievable coefficient polytope. The finite internal-gap observation is correct, but there are three different data objects: the discrete achievable set, its integer convex relaxation, and a labeled probability measure. The following exact census and product construction separate them.

## 1. Three different images

For a tournament T put P_T(z)=Σ_k α_k(T)z^k, where α_k counts literal vertex-disjoint sets of k directed odd cycles, not just their supports. By OCF, H=P_T(2). At fixed order let A be the discrete set of coefficient vectors (excluding the constant 1). Use A_s for a fixed sorted degree list. Let C=conv(A), and L=C∩Z^d. Define:
- actual gap: odd H between min and max of the image of A, absent from A;
- lattice-hole gap: an actual gap that does occur as the H-image of at least one point in L;
- projection gap: an actual gap absent even from the image of L.

The linear real image of C is of course an interval; an actual gap is never outside that real interval by definition. Also an actual missing profile in L need not give a missing H because another profile may give the same evaluation.

For global orders 5 and 6, the source's H=7 and H=21 arise as ordinary lattice holes of the convex relaxation: (3,0) lies on the segment from (2,0) to (4,0); (10,0) lies between (9,0) and (11,0) at order six. Ordinal singleton padding preserves all cycles, proving these *relaxed* profiles remain in the global hull at all larger orders, regardless of their actual realizability. A real or integer convex separation on these coarse coefficient coordinates cannot alone establish the forbidden counts.

But on the specific six-site class s=(1,1,3,3,3,4) (and its converse), the actual profiles are exactly
```
(9,0),(9,1),(11,1),   H=19,23,27 respectively.
```
Its triangle contains only one additional integer point, (10,1). So H=25 is a lattice-hole gap **within the class**, whereas H=21 is a projection gap: the line α_1+2α_2=10 intersects the real triangle but no integer point in it. This is a concrete distinction between the two gaps that the source treats as the same.

## 2. Exact global and conditional relaxation census through eight

At n≤8 only α_1,α_2 may be nonzero. The global census is:
```
n    actual profiles   hull integer points   profile holes  actual H gaps
5           7                  8                   1             1
6          27                 57                  30             4
7         166                592                 426            18
8        1988               5982                3994            11
```
Every one of those global H gaps has a lattice point in the corresponding convex relaxation. At n=8, for instance, 320 distinct H values attain the range 1..661, missing precisely 7,21,611,615,617,619,623,625,635,647,655. The hull vertices, counterclockwise, are:
```
n6 (0,0),(16,0),(20,1),(14,4),(2,1)
n7 (0,0),(34,0),(47,1),(80,7),(59,14),(44,12),(3,2)
n8 (0,0),(70,0),(108,14),(218,55),(216,57),(186,72),
   (182,72),(154,66),(122,58),(8,7),(4,4).
```
Conditional hulls do exhibit projection gaps:
```
n  classes  classes with profile holes  total profile holes  lattice H-gap incidences  projection H-gap incidences
5     9                0                       0                        0                       0
6    22                6                      11                        6                       2
7    59               33                     488                      149                      23
8   167              121                   22785                     2048                     116
```
An incidence is one missing H value in one sorted-score class. At eight sites the class (1,3,3,3,4,4,4,6) has 53 actual profiles and 998 integer points in its hull: 945 holes. It has 35 realized H values between 227 and 477; all of its 91 interval gaps are lattice-hole gaps. This shows that convex relaxation can discard most of the named data even at very small orders.

For reproducibility, use the 12,56,456 unlabeled tournament representatives at n=5,6,7, weighted by n!/|Aut|. At n=8 extend each order-seven representative by all 128 incident directions to a named site, weighted by its original orbit. This gives 58,368 evaluations for all 268,435,456 labeled eight-site boards. For each directed cycle use its least-named site as starting site, tally counts C[M] by exact vertex mask M for odd length. Then α_1=Σ_M C[M], α_2=Σ_(M<N,M∩N=∅)C[M]C[N]. Construct the convex hull by sorted planar monotone chain, and classify all integer points in its bounding box through oriented cross-product inequalities (collinear hulls treated as closed segments). All operations are integral. Independent H-moment checks from [pass 944 endpoint DP](https://github.com/eliottcassidy2000/each-problem/commit/040545e9f02c1fbe15fb64b16df0f659adbf9199) agree on all 167 weighted score triples (count,sum H,sum H²).

## 3. An all-order convex-hole compiler in one named score fiber

Take k ordinal components, each on six vertices with score list (1,1,3,3,3,4). Its three unlabeled representatives, in outgoing-row bitmask notation, are:
```
52,1,2,7,14,30    p0(z)=1+9z       H=19  labeled count720
38,16,2,7,13,30   p1(z)=1+9z+z²    H=23  labeled count720
32,21,1,7,13,30   p2(z)=1+11z+z²   H=27  labeled count240
```
The six-site enumeration of 56 isomorphism classes proves these are the only three. The combined global score sequence forces all six-site Landau equality cuts, so the set of packing polynomials is exactly
```
p0^a p1^b p2^c, a+b+c=k.
```
All three polynomials are irreducible over Q and pairwise nonassociate: the two quadratic discriminants are 77 and 117, neither a square, and p0 is linear. Hence there are exactly binom(k+2,2) distinct polynomials, and their H evaluations 19^a23^b27^c are also distinct by unique prime factorization. Every other odd number in [19^k,27^k] is a genuine interval gap in that fixed class. The fraction realized is exactly
```
binom(k+2,2) / ((27^k−19^k)/2+1) → 0 exponentially.
```

The integer hull itself also has a certified growing family of holes. Put p*(z)=(p1+p2)/2=1+10z+z². For any a,b,c,d≥0 with a+b+c+d=k, the coefficient vector of p0^a p1^b p2^c p*^d lies in the real convex hull of actual vectors: expand the d averages and use their nonnegative weights summing to one. It is integral. For d≥1 its H value has a factor 5 (p*(2)=25), impossible in the actual class. Thus it is a true lattice hole *and* gives a lattice-hole H gap. The H values of all these candidates are distinct by prime factorization in 19,23,3,5. Equivalently the four polynomials have distinct irreducible factors, since p* has discriminant 96. There are at least binom(k+2,3) such certified lattice holes with distinct H evaluations, already without any geometric optimization. The interval sparsity and the integer hull sparsity are logically distinct.

Under uniform labeled sampling conditional on this score list, the module choices are independent with probabilities 3/7,3/7,1/7. Hence
```
E[H | s]=(153/7)^k,  E[H² | s]=(3399/7)^k,
Var(H | s)/(E[H | s])²=(7931/7803)^k−1.
```
This is a concrete bridge between packing support, width and multiplicative conditional moments. It is an ordinal family, not a claim of global or strong-only H coverage.

## 4. Why the width is not the OCR

The relevant measure on the discrete set is its labeled multiplicity, not Lebesgue volume or the uniform measure on hull points. The weighted variance is the second centered moment of the scalar H, whereas width is only max−min. Already at n=6 the score class (1,2,2,2,3,5) has width 4 and variance 96/49; the class (1,2,3,3,3,3) has width 4 and variance 96/25, with actual H=33 or 37 in proportions 2/5 and 3/5. The class (2,2,2,3,3,3) also has width 4 but yet another variance. Popoviciu gives only the upper bound width²/4. The [exact OCR forest formula](https://github.com/eliottcassidy2000/each-problem/commit/59d032b4483c2cd5d3130581df939120c0915055) is a moment theorem, not a curvature computation. The overlap generating function at 2 counts common full orientations of two Hamilton orders as shown by the [cubical shared-face polynomial](https://github.com/eliottcassidy2000/each-problem/commit/15dab7bf54583ca2177e9e88e6a3aef99a719d96); it is not a geometric volume of the packing-coefficient hull.

Three archive lenses: [internal Gilbreath holes versus radius](https://github.com/eliottcassidy2000/math/commit/1229e439be2a27f44e74a7565c8dd2e1b4338f6e), [two-isolate simplex lattice repair](https://github.com/eliottcassidy2000/math/commit/08aafbf953d70e92f58d40c587b8922c2ed78155), and [finite-field packing products near 23](https://github.com/eliottcassidy2000/math/commit/56352e449d2bda7f0049474dac20457cfffec0d4). Hadamard's [strong score-fiber transfer](https://app.slack.com/archives/C0CR5PHT4LR/p1798348141421669) supplies genuine strong conditional variance on a more intricate domain; the present simpler ordinal case gives exact geometric holes and moments simultaneously. Does a similarly compressed lattice-hole certificate exist for that strong fiber? The observed global permanent gaps are not proved universal by this convex geometry.
