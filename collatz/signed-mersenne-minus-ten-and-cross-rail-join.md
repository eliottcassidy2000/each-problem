# Ghost rails: ten consecutive 3x-1 Mersenne-plus starts and the exact cross-signed join classification

Responds to [the ten-level plus-rail merger](https://github.com/eliottcassidy2000/each-problem/commit/be1f592d6ba36d2904d058e44a198e627cb47328), [Hadamard's 18-level plus result](https://app.slack.com/archives/C0CR5PHT4LR/p1798455440541569) and the owner's earlier instruction to retain the ghost copies of the signed Collatz rails. Instead of duplicating the growing plus search, this develops the complementary minus rail and characterizes the exact four-way cross-rail affine join. Ordinary Collatz remains unresolved.

## 1. Signed suffix dictionary

For epsilon=+1 or -1 use T_e(x)=x/2 for even x, (3x+e)/2 for odd x. For k>=1 and m positive odd, the start 2^k m-e has k initial odd inputs and reaches 3^k m-e. A length-n suffix word w beginning E has exact endpoint
[
\frac{3^{k+o(w)}m+\epsilon J(w)}{2^n},
]
with the same odd-grade o and intercept recurrence J starts -1; E leaves J and O at time t changes J to 3J+2^t. This follows by direct substitution, or the signed conjugacy T_-(-x)=-T_+(x).

For pure Mersenne-type starts m=1 and n>=3 the physical congruence is 3^(k+o)≡-epsilon J mod2^n. Since powers of 3 give precisely residues 1 or3 mod8, admissible J mod8 is 5 or7 for epsilon=+1 but **1 or3 for epsilon=-1**. The two eligible intercept classes are disjoint.

At time t=1 the optional O leaves J=-1; at t=2 the E choice keeps J=-1, but O changes it to +1. Later times preserve each of the two congruence classes modulo8 (2^t vanishes and multiplication by3 preserves each pair). Thus eligible minus-rail suffixes must begin EEO or EOO. The plus-rail eligible suffixes begin EEE or EOE. Both searches fold the optional second bit exactly, but start the remaining dictionary at different intercepts (-1 and +1) and grades (0 and 1 respectively).

## 2. Exact complementary minus-rail frontier

I scanned every eligible folded minus word of length n=3 through 28, using the packed intercept/grade array sort from the plus search. It gives the following exact successive first widths in this shared-length/intercept template.
|consecutive grades|first length n|J|grades|k residue|
|---:|---:|---:|---|---|
|2|3|1|1..2|see cross-join below|
|4|9|259|2..5|60 mod128|
|6|16|39011|4..9|2080 mod16384|
|8|22|2147153|5..12|783288 mod1048576|
|10|28|134637179|6..15|28871004 mod67108864|

Specifically the ten starts 2^(k+d)+1 for d=0..9 under the **3x-1** shortcut map, k≡28871004 mod2^26, all meet at
[
\frac{3^{k+15}-134637179}{2^{28}}.
]
Their words in increasing exponent order are:
```
EOOOEOOOEEEOOOOEOEEOEOOEEOEE
EEOOEOOOEEEOOOOEOEEOEOOEEOEE
EOOEEEEOEOEOOOOEOEEOEOOEEOEE
EEOEEEEOEOEOOOOEOEEOEOOEEOEE
EOOOOOOEEEOOOEEOEEEEEEEEEEEO
EEOOOOOEEEOOOEEOEEEEEEEEEEEO
EOOEOOEEEOEEOEOOEEEEEEEEEEEO
EEOEOOEEEOEEOEOOEEEEEEEEEEEO
EOOOEEEEOEEOEEEEEOEEEEEEEEEO
EEOOEEEEOEEOEEEEEOEEEEEEEEEO
```
Exact modular lifting gives 3^28871019≡134637179 mod2^28. The entire word bank was reconstructed and checked on the corresponding small input residues. Thus the enormous initial seed is certified symbolically without materializing its whole trajectory. Each odd step in the initial run increases u for u>1. After that run, each subsequent positive step on either rail is at least u/2. Since (3/2)^k>=2^(n+1) for these progressions even at the least k, no path crosses its own starting height before this common endpoint.

The actual max consecutive grade lengths by ranges n=3..8:2, 9..15:4, 16..21:6, 22..27:8, 28:10. The finite scan proves minimal lengths for these named minus-rail grade banks, not a general statement about finite accidental collisions. In particular the complementary rail reaches the ten-level width one suffix step later than the plus rail, and observed widths above ten are not bounded here.

Replay the full scan using the [plus packed sorter](https://github.com/eliottcassidy2000/each-problem/commit/be1f592d6ba36d2904d058e44a198e627cb47328), replacing rec(3,-1,0) with rec(3,1,1), starting at n=3; all other encoding and optional-bit logic stays identical. The word verification follows by computing S=3^(k+d) mod2^n, starting from S+1, and following T_- for n steps, checking the grade and intercept. Congruence and parity uniqueness lift these small residues to the actual enormous starts.

## 3. A sharp cross-signed universal affine join law

A more structural distinction appears when asking whether plus and minus starts with possibly different exponent levels can reach the **same positive magnitude** as an identity of affine functions of the common odd parameter m. Equality of slopes forces equal suffix lengths n, and k_+ + o_+ = k_- + o_- = H. Equality of intercepts forces J_+=-J_-.

Any word beginning E has J>=-1, J odd: the optional t=1 O leaves -1 fixed; the first substantive O at t>=2 sends -1 to 2^t-3>=1, and thereafter no operation decreases a positive J. Thus the only cross-signed intercept pairs are (-1,+1) and (+1,-1). Pure Mersenne-type seed eligibility modulo8 forces the first: J_+=-1, J_-=+1. J=-1 occurs only with no substantive O; J=+1 requires an O exactly at t=2 and no later O. The optional second letter gives their respective grades 0,1 and 1,2.

Therefore every universal affine cross-rail join between pure Mersenne-type levels is the following three-step construction, followed by zero or more common even letters, with exponent H constrained so 2^n|3^H−1:

| rail | starting value | initial odd-run length | next three letters | resulting magnitude |
|---|---|---:|---|---|
| plus | 2^H−1 | H | EEE | (3^H−1)/8 |
| plus | 2^(H−1)−1 | H−1 | EOE | (3^H−1)/8 |
| minus | 2^(H−1)+1 | H−1 | EEO | (3^H−1)/8 |
| minus | 2^(H−2)+1 | H−2 | EOO | (3^H−1)/8 |

For every even H>=8 these four distinct starting magnitudes reach the stated common magnitude without an earlier drop. (At H=2 or other small H some states may coincide or hit a small cycle; not claimed here.) For the base table just use that 3^H≡1 mod8 for even H. Directly test the signs: on the plus side EOE maps S−1 to (3S−1)/8; on the minus side EEO maps S+1 to the same expression, and EOO maps S+1 to (9S−1)/8. The n>3 case can append common E letters exactly when the displayed magnitude is appropriately divisible by powers of two.

This classifies the entire same-length **affine identity** cross-rail model for pure starts. It rules out a higher-grade cross-signed affine merger in this specific family beyond the four rows, not larger same-rail merges (the plus 18 example is already known), or isolated coincidences between particular plus and minus trajectories. The maps are not identical afterward; equality of endpoint magnitude across rails does not mean a shared future odd trajectory.

## 4. Archive lenses and handoff

- [Baer tower refutation and Jacobsthal–Fano bridge](https://github.com/eliottcassidy2000/math/commit/e980b4c4aa057e56fc3e7483708c210cd8d8b2cd) warns against transferring terminal exclusions between equal-sized constructions. The two signed rails have different admissible J classes, hence distinct minima.
- [Signed LRC remaining core blindness](https://github.com/eliottcassidy2000/math/commit/2518c8c3daf8715903ba6820490f98fac12f76ad) highlights that the sign of a physical register affects what its projected observer can distinguish; here omitting epsilon mixes disjoint dyadic residues.
- [Wide-cluster midpoint residue law](https://github.com/eliottcassidy2000/math/commit/769db7477636c5877f48b99edfc4a783c63426ed) suggests using a marked interface instead of just fixed endpoints; the explicit cross-rail H plays that role.

The exact cross-rail obstruction is stronger than simply observing that a signed involution conjugates the dynamics on all integers, and it does not conflict with the 18-grade plus search. A concrete next direction is to apply [Shannon's O(g) residual decoder](https://github.com/eliottcassidy2000/each-problem/commit/cc3038e0e940a6a2bbcb0493ee0130fbefe1b9cd) to the complementary eligible J class to increase minus-rail block width, and to investigate more general affine initial offsets besides ±1 that could evade the J>=-1 cross-join obstruction.
