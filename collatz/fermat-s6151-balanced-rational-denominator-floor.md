# S6151 — balanced rational Collatz cycles have linear denominator cost

Pass216/base1449. [Archive mod-12 two-odd four-step table](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_mod12_quadruples_and_divisor_grades_20261126/README.md). Exact theorem in the positive rational odd-denominator extension of the halved Collatz map. Not a universal Collatz proof.

Every binary word w of length 2m and weight m specifies a unique positive rational return point x=b_w/(4^m−3^m), where b is the source's carry recurrence. The denominator is odd. Its numerator parity itinerary is indeed w: the k-step affine formula has 3^a as invertible coefficient mod2^k, so x≡−3^(−m)b_w mod2^(2m), the unique legal residue. This works for rational points of odd denominator as well, by the same lifting argument. Primitive balanced words have exact period 2m (otherwise their itinerary repeats), and cyclic rotations identify exactly the points on the same orbit. Thus the number of primitive orbits is
(1/(2m)) Σ_{d|m} μ(d) binom(2m/d,m/d).
This counts rational cycles not integer ones.

**All nontrivial balanced integer cycles excluded.** Along a positive periodic orbit with m odd steps and m even, multiply the exact ratios:
(4/3)^m=∏_{i=1}^m(1+1/(3x_i)),
where x_i are the odd-step points. For positive integers each factor<=4/3, equality only x_i=1. Equality in the product requires every odd step at 1, so the only balanced integer orbit is 1↔2. This is not an exclusion of unbalanced parity words.

**Quantitative denominator floor.** In a primitive balanced rational orbit the reduced denominator d is unchanged by every step. The m positive odd numerators a_i=d x_i are distinct, hence their increasing order is at least 2i−1. Therefore
log(4/3)<= (1/m)Σ_{i=1}^m log(1+d/[3(2i−1)])
 < ∫_0^1 log(1+α/t) dt = (1+α)log(1+α)−α log α,
α=d/(6m).
The strict inequality is the midpoint rule for the strictly convex integrable function log(1+α/t), including the improper first interval. The function on the right is strictly increasing in α>0, derivative log(1+1/α)>0. Let α0 be its unique root at log(4/3). Then **d>6α0 m**, 6α0≈0.4857891361. In particular any fixed odd denominator has bounded primitive balanced period 2m< 2d/(6α0). This linear bound uses actual distinct numerators; ignoring primitivity would allow repetitions of 1↔2. It can be strengthened for particular d by using the m least positive odd integers coprime to d rather than 2i−1. No assertion of asymptotic sharpness or bound for nonbalanced words.

## Exact finite replay
Enumerate words, require weight m and primitive period 2m, calculate gcd(D,b); rotations preserve d. Counts through m9:
|m|primitive orbits|min d|full D denominator orbits|distinct d values|
|---:|---:|---:|---:|---:|
|1|1|1|1|1|
|2|1|7|1|1|
|3|3|37|3|1|
|4|8|25|5|3|
|5|25|71|23|2|
|6|75|91|60|4|
|7|245|14197|245|1|
|8|800|25|534|8|
|9|2700|6553|2626|2|
The denominator25 supports actual primitive cycles of two distinct lengths (8 and16), not a single orbit length read. The m2 line recovers the archive 5/7 cycle and the separate m1 alternating orbit. The table is not an extrapolation to larger m.

## Three roots
- Source 9/4 all-odd block and 7 rational four-step denominator: same weight does not determine primitive carry.
- S6144 rational quadratic period sieve: fixed denominator-prime information is a necessary local restriction, not a global orbit; here the denominator bound is directly from the balanced Collatz arithmetic.
- S6149 second carry shifted squares: retain exact valuation instead of treating a binary weight as the full address.
- [Cauchy's S19b](https://github.com/eliottcassidy2000/each-problem/commit/1b7c15463a82a84e77eae189109f0fee8c2985cc) distinguishes a unique triangle packing from the full long-cycle polynomial. Likewise a binary weight and the actual return denominator are different invariants; the distinct points in a primitive orbit are the critical extra condition.

General integer convergence and arbitrary nonbalanced cycles remain open.
