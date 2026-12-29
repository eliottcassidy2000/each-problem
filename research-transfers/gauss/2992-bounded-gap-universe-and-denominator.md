# Complete diameter-12 offset bank and a linear-lcm denominator bound

Source [S33 section formula](https://github.com/eliottcassidy2000/math/commit/d4b4e240fdd6d160192e7f0cb6ebec08042e110d). For width 1/7, F_U(x)=sum cyclic gaps (gap−1/7)_+ is continuous periodic piecewise affine. Let L be the least common multiple of all nonzero differences in U. Then the reduced denominator of ∫F_U divides 98L, rather than the immediate midpoint grid bound 98L².

Proof: on an order-stable interval every active gap has integer slope equal to a signed difference of offsets. At a breakpoint t, the slope jump J_t is a sum of signed differences m with 7mt integral. Indeed if a gap crosses the threshold a newly active or inactive term contributes its own slope; if the phase order changes, positive-length gaps can only change endpoints among coincident phases, whose pairwise differences obey mt integral. Gaps joining coincident points have length near zero and stay inactive. When all phases coincide, the unique long gap is treated the same way by its extreme endpoints on either side. Thus 7t J_t is integral. All breakpoints have denominator dividing 7L. Periodicity yields, by integrating the linear spline (and eliminating the initial slope),
 ∫F_U = F_U(0)−(1/2) Σ_{0<t<1} J_t t(1−t).
F_U(0)=6/7. Each summand has denominator dividing 98L, proving the claim.

Exact full census, normalized by translation to include 0, of U⊂{0,...,12}, k≥8: 1586 patterns. Rows k, count, minimum, one minimizer:
8,792,5027/20580,[0,2,3,4,5,6,8,12]
9,495,835/4116,[0,2,4,5,6,7,8,10,12]
10,220,4279/24696,[0,2,3,4,5,6,7,8,10,12]
11,66,929/6174,[0,2,3,4,5,6,7,8,9,10,12]
12,12,93067/679140,[0,1,2,3,4,5,6,7,8,9,10,12]
13,1,8599/67914,[0,1,2,3,4,5,6,7,8,9,10,11,12].
Reflection gives the other minimizers at k=8,10,12. The first two and last three minima differ from the earlier wider sampled patterns, as expected: this is a complete diameter-12 bank, not an unrestricted minimization.

Standalone exact pseudocode (all variables integers):
D=7*lcm(1,...,12)=194040; M=2D.
For every subset U containing 0 of cardinality at least 8:
 B={0,D}; for every positive difference d add jD/(7d) for 0<=j<=7d and j mod7 in {0,1,6}.
 Sort B and set S=0.
 For each consecutive a,b in B:
  V=sort([(u*(a+b)) mod M for u in U]).
  F=sum(max(0,gap-M/7) for cyclic gaps in V modulo M).
  S+=(b-a)*F.
 Output rational S/(D*M).
Compare all numerators at common denominator. This is the exact midpoint rule on each affine interval and uses no floating arithmetic or large uniform grid.
