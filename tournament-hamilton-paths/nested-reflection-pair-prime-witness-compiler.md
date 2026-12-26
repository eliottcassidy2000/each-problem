# Nested reflection-pair prime witness compiler

In the natural order on n=2m or 2m+1 vertices, pair i with n+1−i, i=1,...,m. Reverse an arbitrary subset of these reflected-pair arcs; retain every other arc increasing. Reflection in the midpoint is an anti-involution. Number pairs from outermost to innermost.

## Exact half-transversal read

In the [controller gate theorem](https://github.com/eliottcassidy2000/each-problem/commit/dfa6518a5ccd4d7787a9ad9d96c5efa54a01c39d), the controller is transitive in outer-to-inner order and all outgoing flags at each controller agree. Thus an interior double demand is always inconsistent. At odd order the center-facing terminal flag agrees with those flags; every backward run conflicts, so F=1. At even order, the terminal flag is flipped by reversing the within-pair arc. The only additional compatible controller orders are increasing to m, followed by one decreasing suffix terminating at a reversed pair i<m. Select any subset of labels strictly between i and m for that suffix, giving 2^(m−i−1) orders, each contributing two choices. Consequently
```
F_odd = 1
F_even = 1 + sum_(i<m, pair i reversed) 2^(m−i).
```
This gives exact inversion of the even-order marked reversal bits except the innermost pair (which is externally homogeneous and whose arc reversal is just a relabeling). In the odd-order family the scalar half-count erases all reversal bits.

## Full-slot compiler

Build the board from its inner core outwards. Start f(r)=1 (empty core) or f(r)=r (one center), for nonnegative integer r. A forward outer pair with source above and sink below the entire core acts
```
A f(r)=r² f(r).
```
A reversed outer pair is exactly the cyclic wrapper of the [full-slot theorem](https://github.com/eliottcassidy2000/each-problem/commit/9b3c23295aca830ef0a36d398bfc870f76157f6c), so
```
B f(r)=r² f(r)+r(f(r+1)−f(r−1)).
```
At r=0 the expression is zero for any added pair; take it separately. These are literal slot-count operators. The output H is the result at r=1. They preserve the anti-involution, so an output that is a prime ≥5 gives a rigid board and a unique anti-involution by the free automorphism action and the cyclic-triangle obstruction.

Two reversed outer pairs around a transitive even k-site core (k≥2) yield
```
H=5·2^k+2·3^k−1.
```
With s forward pairs inserted between those reversed pairs,
```
H=1+2^k+4^s [4·2^k+2(3^k−1)].
```
The first formula at k=2,4,6,8,10 gives actual prime values 37,241,1777,14401,123217, respectively; the second at k=2,s=3 gives 2053. Exact trial division through the square roots verifies these. This is a family of explicit prime-H witnesses, not a claim of infinitude of primes in either exponential family. It does not assert that the examples are the first known tournaments realizing these numbers.

## Arithmetic limitations

Even order: starting from 1, f(r) is odd for odd r, and f(2) is divisible by 4 after the first pair. Under either operator both facts persist (in B at r=2, 2(f(3)−f(1)) is a multiple of 4). Thus H≡1 mod4 through every nesting.

Odd order: starting from r, f(1),f(2) are opposite mod3 and f(3)≡0. A preserves these relations; the first B sends both f(1) and f(2) to zero mod3, and all later A or B preserve the zeros. Hence any odd-order member with a reversal has H divisible by 3. Only 3 can be prime on this shore. These obstructions delimit the compiler, not the general self-converse spectrum.

## Replay

Direct physical signed-half subset DP and independent full ordered-slot subset DP for r=1,2 checked all 124 labeled masks at m=1..5 on both even and odd shores. All 372 comparisons agreed with the formulae above. The half count distinguishes reversal bits only in the even family; a general anti-invariant tournament needs the controller plus flags.

The canonical marked deletion key and the cycle/run resolvent retain different structures. A reflected scalar count by itself is insufficient to determine the full count in the odd family, even though both share the same physical controller. No unrestricted Chan–Pak or prime-spectrum assertion follows.

## Next dyadic precision without the full slot triangle

Index the reversal bits b_j now from **innermost to outermost** (missing bits zero). For the even-order family,

    H ≡ 1+4b_2+16[(1−b_2)b_3+sum_(odd j≥5) b_(j−1)b_j] (mod32).

After two pairs the two possible polynomials are r^4 and r^4+4r². Every even-r value is divisible by16, while all odd-r values coincide modulo8. These properties persist under A and B, as the even-r B correction is r times the difference of two congruent odd-r values, with the stronger modulo-16 congruence at the preceding step accounted for below. More explicitly, at odd r the update B equals A modulo16 if the even values are divisible16; so for odd r the residue after m≥2 pairs is (1+4b_2) r^(2(m−2)) mod16. In particular f_m(r+1)−f_m(r−1) at even r is divisible by8 (odd squares are 1 mod8); multiplying by even r preserves divisibility16. Thus the invariants hold by induction. It follows f_m(3)−f_m(1)≡8·1[m odd] mod16; f_(m+1)(2)≡16·1[m odd]b_(m+1) mod32. Also f_2(2)≡16(1−b_2). Adding the B-increments H_(m+1)−H_m=b_(m+1)f_m(2) proves the formula. Verified all 32,766 words up through 14 pairs.

At any fixed p-adic precision p^s, expand the operators as weighted walks in positive integer slot rank, from rank 1; A stays with weight r², B also steps up/down with signed weight ±r. Every walk that reaches rank R has weight divisible by (R−1)! from its first upward departures. Truncate at the first R with v_p((R−1)!)≥s: all discarded walks vanish mod p^s. This is an exact fixed-width two-matrix compiler, O(m R) time and O(R) memory, not reconstruction of unbounded H from a fixed number of bits.
