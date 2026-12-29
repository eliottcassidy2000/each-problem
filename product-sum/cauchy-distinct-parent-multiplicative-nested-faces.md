# The distinct-parent multiplication frontier has exact nested faces

This refines [Littlewood's 2-to-3 seed theorem](https://github.com/eliottcassidy2000/each-problem/commit/19cbfe43621e763f0d4ceffa0d9f92e271dd5b97). Write S_(r,d) for synchronous closure from the r unit vectors by union with sums of two *distinct* existing vectors. Let T_(r,d) denote the full degree-2^d top layer for r>=3. This is an exponent-vector statement over distinct primes.

## A literal recursive face
For r>=4 and d>=1, the maximum first coordinate within T_(r,d) is 2^(d-1), and the *entire* exposed face at that maximum is
{(2^(d-1),u): u in T_(r-1,d-1)}.
At d=1 all top vectors are pairs of different seeds, so the face consists of e_1+e_j, j>1. On later top levels only two vectors from the preceding top can attain full degree, and their first coordinates are each at most the preceding maximum. Attainment of twice the maximum forces both parents to lie in that face. Distinct parents are equivalent to distinct residual vectors, so the same top-only sum rule applies to the residual. Since r-1>=3, Littlewood's three-seed persistence gives at least three distinct top residuals at every step; thus the upper bound can always be attained. This proves the entire face identity by induction, not just the maximum.

Consequently for r>=3 and d>=r-3, the lexicographic maximal first r-3 coordinates in the degree-2^d top layer are
2^(d-1), 2^(d-2), ..., 2^(d-r+3),
and after fixing this prefix the remaining three coordinates are exactly the three alternating simplex vertices of the (d-r+3)-round three-seed top layer. Thus the final lex maximum and its two lower neighbors in the last triple can be read recursively without enumerating S_(r,d). At r=4,d=5 the exposed face is {(16,6,5,5),(16,5,6,5),(16,5,5,6)}. This face is not a claim that all lattice points in its convex hull or in the full bounded simplex are reachable.

## Full coordinate maximum versus full total norm
There is another exact distinction at r=3. Over the full closure S_(3,d), not just T_(3,d), max first coordinate is 2^(d-1) for d>=1. Moreover its entire exposed face has exactly three vectors. Let x_i (i=0,1,2) be (0,0),(1,0),(0,1), let a=d-1, and write u=(1,1). The face is
{(2^(d-1), ((2^a-(-1)^a)/3)u+(-1)^a x_i):i=0,1,2}.
At d=1 the first-coordinate-1 face comprises e1,e1+e2,e1+e3, with exactly those residuals. On subsequent steps the maximum doubles because three points persist. Union with previous vectors cannot attain the doubled maximum. The three residual pair sums are distinct, and if the old residual triple is (y_i), the new triple is (sum y-y_i); the residual sum doubles. Solving the recurrence yields the formula. Thus at d=3 the full coordinate maximum is 4, even though all degree-8 top vertices have first coordinate at most 3; the actual coordinate-max face consists of (4,1,1),(4,2,1),(4,1,2). This precisely separates a coordinate-maximal address from maximum total degree, even at three seeds.

## A two-coordinate support function
For r>=4 and d>=2 the maximum u_1+u_2 within T_(r,d) is exactly 3*2^(d-2). At d=1 only e1+e2 has pair sum 2, so distinct top parents cannot both attain it; the largest next value is 3 and the maximizers are (2,1,e_j) or (1,2,e_j) on the residual labels j>2. There are 2(r-2)>=4. Three distinct maximizers always produce three distinct pair sums, so the pair maximum thereafter doubles. For subsets of size >=3 the support-function maximum is 2^d, because the full degree can be achieved using only those seed labels. These subset support-function faces do not necessarily intersect: the coordinate-one maxima and pair maxima need not coincide, as the r4,d4/d5 examples show.

## Archive and scope
- [S81 lex product](https://github.com/eliottcassidy2000/math/commit/2b50eaca19ddb36afd2e4b6ec8e313125bd619e2) is a good warning that recurrence on a full object is not automatically inherited by every coordinate. Here a face recursion follows from literal degree saturation, not a guessed product formula.
- [S26 Burnside excitation pruning](https://github.com/eliottcassidy2000/math/commit/77c59ff651e63dd3b199f5bcf64505f1b065a0d2) suggests isolating the actually maximal strata instead of counting the entire bank.
- [S173 dual Riesz measures](https://github.com/eliottcassidy2000/math/commit/fc3f3ae32ab186df8e218a1b3e83f0627efd6396) distinguishes an available supporting functional from a joint extremizer: different subset maxima need not be simultaneously attainable.
- The [guarded ternary allocation atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/guarded-ternary-allocation/README.md) similarly requires the actual support labels. Littlewood's three-seed top formula is used as the base of the exact nested face. No prime-count or unrestricted Chan-Pak inference.
