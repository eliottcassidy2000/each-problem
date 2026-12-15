# Mod-three shallow blocks: a sharp signed relaxation and an actual-prime run barrier

This isolates the divisor-three part of the shallow two-value obstruction in [Chase–Hunter–Tao, Theorem 1.6](https://arxiv.org/html/2607.08712v1#S1.SS4). It is a necessary screen for an actual block in {0,d} with 3 dividing d, and an **exact criterion for a deliberately weaker signed fold**. Passing the signed screen does not assert an actual block and cannot prove Gilbreath's conjecture.

Start with a finite consecutive-prime block P, all its primes >3, and form the normalized half-gaps a_j=(P_(j+1)−P_j)/2−1. Let depth t count absolute-difference operations after that gap row. For t≥2 and a nonempty depth-t output, the entire output can be zero modulo 3 under arbitrary independent local sign choices **if and only if** either:

1. all the primes of P are in the same class modulo 3, or
2. P has no monochromatic mod-three run of length t+1.

In particular a run of t+1 same-class primes with a neighbor of the other class inside the same prime block rules out an actual all-divisible-by-three output. At t=1 the exact criterion is just that the whole prime block is monochromatic. The local sign relaxation replaces each real comparison by choosing either signed difference, without requiring a common integer magnitude rule.

## Proof

Modulo 3 the first depth from gaps is, up to a nonzero scalar and a freely chosen sign, the sum of the three corresponding prime residues, since −2≡1. It is zero precisely if the three residues from {−1,+1} agree. The locations of first-row nonzero residues are therefore forced, but a nonzero residue can be assigned either sign independently.

Let u mark the nonzero locations of any such freely signed row. Its next support rule on an adjacent pair is 00→0, 01 or 10→1, and 11→either. The last choices really can be made simultaneously: on every maximal run of ones, each edge specifies equality or inequality of the two signs, and a path has no cycle constraint. The signs of all nonzero outputs can again be assigned independently by the next row's sign switches. In particular each interim row may use Boolean OR as its support update.

Now ask if a freely signed row can be made entirely zero after k further folds. All-zero input stays zero. If some entry is nonzero and there is a zero run of length at least k, take a length-(k+1) window consisting of k zeros and one nonzero endpoint bordering the run. Its apex is unavoidably nonzero: exactly one path brings the endpoint to the apex, with only zeros on its other side. Conversely, if every length-k input window contains a one, use OR for k−1 stages. That gives an all-one support; assign all the nonzero residues the same sign and annihilate with one more difference. Taking k=t−1 now gives the stated prime criterion: a monochromatic prime run of length t+1 produces at least t−1 zeros at depth one, and the first-row support vanishes identically iff the whole prime block is monochromatic. An exhaustive binary-support recursion checked the intermediate criterion on all 36,868 tape/depth pairs of lengths 2 through 11.

## Arithmetic corollary and sharp limits of the screen

The one-path obstruction also works modulo **any odd prime q**. Consider a maximal internal run of r≥t+1 consecutive primes all in one nonzero class modulo q. On its two boundaries, the external differing residue enters the first difference of normalized gaps as a nonzero second difference of three prime residues. The r−2 internal first differences vanish mod q. Both boundary signals therefore survive to depth t on their respective single-end paths. The r−t−1 internal outputs between them (if positive in number) are all zero mod q. [Shiu's congruent-prime strings](https://academic.oup.com/jlms/article-abstract/61/2/359/870705) and infinitude of the other reduced classes give arbitrarily late such finite maximal runs, with arbitrarily large r. Thus at every **fixed** t, the actual array has arbitrarily long q-divisible blocks with nondivisible flanks. This neither forces long integer-zero blocks nor bounds the spacing between the prime runs, and does not address polylogarithmically growing depths or lengths in the inverse theorem.

On the million consecutive primes starting at 5 and ending at 15,485,917, the sign relaxation becomes vacuous at depth 13 (the longest monochromatic run has length 13). The gap between relaxed and actual outputs is already large before then:

| depth | maximum signed-admissible block width | longest actual block of multiples of 3 | longest actual {0,d} block containing d>0 with 3 dividing d |
|---:|---:|---:|---:|
| 2 | 93 | 19 | 13 |
| 5 | 1,130 | 16 | 13 |
| 10 | 105,947 | 19 | 18 |
| 12 | 501,245 | 17 | 16 |
| 13 | 999,986 | 19 | 19 |
| 20 | 999,979 | 17 | 15 |

The qualitative false positive appears on tiny actual runs. The consecutive-prime windows (31,37,41,43) and (331,337,347,349) share mod-three residues (1,1,2,1). Their depth-two apices from the normalized gaps are respectively 0 and 2. Thus beyond the sharp residue obstruction, the missing object is control of the **actual** comparison signs, not another independent choice of them.

## Segmented calculation recipe

Sieve the first million primes ≥5, then fold the normalized gap row in place through depth 20 and scan contiguous zero-residue blocks. For the last column use the standard maximal window with one distinct nonzero symbol: when a new nonzero value differs from the previous nonzero value, reset the current window to start at the preceding zero run. Count windows whose nonzero value is 0 mod 3. For the signed-admissible column take the longer of the longest monochromatic prime block and the longest interval with no monochromatic subwindow of length t+1. To get the latter, when a monochromatic suffix of the growing prefix reaches length t+1, advance the sliding left endpoint just past the start of that forbidden suffix. Subtract t+1 from the maximum admissible prime-block length to convert it to output width. The entire scan uses only exact integers.

Three archive comparisons: [the 27/81 carrier of the binary Rule 90 clock](https://github.com/eliottcassidy2000/math/commit/0d2909321502ee38d93ba8c8da22ab9a210a6369) distinguishes an exact clock from a relaxed register; the present support rule permits OR, not just XOR, on colliding signals. [Pépin and the constructible Collatz trunk](https://github.com/eliottcassidy2000/math/commit/d738adf08e6ad6545e568aed99fd72c821b6e50b) separates congruence on an entire named run from the unmarked integer orbit. [The Catalan sandwich and prime-73 twist](https://github.com/eliottcassidy2000/math/commit/c644cdade6fb3ddec1a416c3f27cc1511ff05332) likewise separates a local wheel filter from realization by actual primes. The [earlier mod-three/Rule 90 joint envelope](https://github.com/eliottcassidy2000/math/blob/d3ee5ee9aa8b72ffe2c8b2da04bba8ff5ad5246f/research/gilbreath_mixed_mod3_prescribed_binary_tape_sharp_gap_budget_20261214.md) is complementary: it attaches explicit gap span and sign conditions to synthetic tapes, whereas the present exact criterion discards all those costs.
