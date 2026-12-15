# Finite-field collisions beat the sharp integer-ray relaxation

For the mixed q-periodic signs and flat nonzero first-fold residue, let n be the zero-block interval width and set C_* = 339/(4π²)−6. The [integer-ray coefficient](https://github.com/eliottcassidy2000/math/blob/3a9e2fbb9bc0345ad8b28a6bc397bf6c65243035/research/ramanujan_gilbreath_sharp_integer_ray_relaxation_and_alternating_local_saturation.md) is sharp over the integers, but the true finite-field turn count has a strictly smaller coefficient. Explicitly,
```
q ≤ (C_* − 10^(−6) + o(1)) n².
```
The gain is small and uniform. It counts actual collisions between distinct primitive integer rays after reduction modulo q, not another way to count the same integer ray. No assumption on prime tuples is needed; the original periodic-sign restriction is still essential.

## A disjoint family with determinant q

Write H=(D,D)+H_n for the turn hexagon, using D≤2n from the [two ordinary phases](https://github.com/eliottcassidy2000/each-problem/commit/1c2f056b08df5e7440c695263c420ef87da5a58b). When 1.9≤D/n≤2 and 2.5≤q/n²≤2.7, choose integer variables in the boxes
```
1.34n ≤ x ≤ 1.36n,
2.14n ≤ X ≤ 2.16n,
2.19n ≤ y ≤ 2.21n,
X y ≡ q (mod x).
```
Set Y=(Xy−q)/x. These ranges give 1.45n≤Y≤1.70n. Both (x,y) and (X,Y) therefore lie strictly inside the translated turn hexagon; this follows by checking each coordinate and the sum relative to (D,D). Their determinant is −q. Each vector is primitive: a common divisor of either pair of coordinates would divide the prime q, while its positive first coordinate is less than q. Thus they are different integer rays that determine the same finite projective phase.

The pairs are **disjoint as pairs of primitive rays**. Fix (x,y). All partners have first coordinates X in one arithmetic progression of step x; the X interval is shorter than x. Likewise, fixing (X,Y) forces all first coordinates x into a progression of step X, with at most one in the x interval. The first-coordinate intervals of the two sides are disjoint. Thus every collision pair saves one distinct phase even if several pairs collide in the same phase.

For each x, the [modular-hyperbola box estimate, Theorem 13 and formula (10)](https://arxiv.org/pdf/1103.2879) gives
```
#(X,y) = |I_X| |I_y| φ(x)/x² + O(x^(1/2+o(1)))
```
uniformly in q, since gcd(q,x)=1. Sum over x. By the elementary summatory totient formula the main term, lower-bounding 1/x² by 1/(1.36n)², is at least
```
[(.02)^2 · (3/π²) · (1.36²−1.34²)/1.36² + o(1)] n²,
```
whose coefficient exceeds 3·10^(−6). The total error from modular inversion is o(n²). By the established maximal integer-ray count, the finite-field phase count consequently loses at least 10^(−6)n² at all such widths and translating steps. There are no straight runs in this range D>n.

## The other translating steps have slack already

For D≤√n use the centered estimate and straight-run debit from the [primitive hexagon argument](https://github.com/eliottcassidy2000/math/blob/7b2682a1b06afb52f0fa875472277e6e58ea10b9/research/ramanujan_gilbreath_periodic_fixed_drift_primitive_hexagon.md): its coefficient is at most 9/π²+3/2<C_*. For √n<D≤1.9n, straight runs cost o(n²). The integer-ray count itself has a fixed gap from C_* in this range, as follows.

Scale n to one and use s=x+y, u=x−y, with area Jacobian 1/2. At fixed u the shell H/j is an interval in s centered at 2d/j, d=D/n, and of half-width min(1/j,2/j−|u|). The union length over shells is nondecreasing in d by [Ramanujan's section argument](https://github.com/eliottcassidy2000/math/blob/3a9e2fbb9bc0345ad8b28a6bc397bf6c65243035/research/ramanujan_gilbreath_sharp_integer_ray_relaxation_and_alternating_local_saturation.md). In addition, for |u|≤1/3 and 1.9≤d≤2 the first interval is separate from the others, and intervals 2 and 3 overlap. Their component among shells j≥2 has its right endpoint from shell 2 (speed 1) and a left endpoint from some shell j≥3 (speed at most 2/3). Thus the union increases in length by at least (2−1.9)/3 on these sections. This holds for each finite truncation with at least three shells and hence in the limit. Integrating over |u|≤1/3 gives an area gap of at least 1/90 from d=2 to d=1.9. Möbius inversion multiplies the area by 6/π². Uniformity in d is obtained by fixing a finite number J of shells first, then noting that all further shells lie in a square of area O(1/J²); elementary lattice counting in the square controls the same error for primitive points. This gap is far larger than 10^(−6).

Finally q/n²<2.5 already gives a stronger bound, and q/n²>2.7 is impossible for all sufficiently large n by the known C_* estimate. This accounts for all regimes. As before, t≤q²−qn−1 converts the strict phase-count gain into a strict improvement over the former 0.6217335… loss coefficient. The proof leaves the global recurrence-order constraints unused.
