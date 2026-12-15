# Modular counts in the compressed Gilbreath right-edge basin

[Deficit reflection](https://github.com/eliottcassidy2000/math/blob/7b67f70b3e2f0d5e09a3e2bf3b814c94afee805e/research/ramanujan_gilbreath_deficit_reflection_and_first_hole.md) decides one candidate; [the compressed basin grammar](https://github.com/eliottcassidy2000/each-problem/commit/d59c779b4644f8d06170f8dac7574bc83f14fb7c) counts/selects over all candidates. Here is an exact modular refinement: count accepted candidates or holes in any arithmetic progression and interval in O(k) arithmetic operations per query after O(k² m) preprocessing for modulus m and k folds, independent of the ceiling. A whole vector query takes O(km), and the stored histograms use O(km) entries.

Use half-gap units. Start T_0={0,1}, B_0=1. For each inverse fold r_i, write b=B_(i−1) and B_i=b+r_i. Then
    T_i=T_(i−1) disjoint-union {2b−e : e in T_(i−1), b−r_i≤e<b}.
The strict upper inequality avoids double-counting the old boundary. For modulus m write F_i(x)[j] for the count of deficits d in T_i with d≤x and d≡j mod m. Define H_i=F_i(B_i) and Q_i=F_i(B_i−1). For x outside [0,B_i], return zero or H_i as appropriate. For 0≤x≤b use F_(i−1)(x). For b<x<B_i use
    F_i(x) = H_(i−1) + ρ_(2b) ( Q_(i−1) − F_(i−1)(2b−x−1) ),
where (ρ_c v)[j]=v[(c−j) mod m].
The old block is complete; a reflected point is ≤x exactly if its old address is ≥2b−x. This proves the recurrence. To preprocess H_i, apply the same formula at x=B_i (if r_i=0 copy H_(i−1)), then compute Q_i. Each prefix recurses into just one earlier prefix. For a single class j the recurrence uses only two indicated scalar entries and changes j to 2b−j on descent, so no vector operation is needed per query. Counts are exact integers; the complexity counts arithmetic operations rather than bit operations.

Ordinary half-gaps are B_k−d. Thus an interval in half-gaps reverses to a deficit interval, and a residue class a becomes B_k−a mod m. Subtract accepted counts from the count of the progression in that interval to get exact holes. This distinguishes “the next gap's entire class is absent” from “another accepted gap shares its class” without enumerating points.

## Replays

For the prefix ending at 43 with 23 and 41 omitted, accepted half-gaps are {1,3,5,7,9,10,11}; counts in classes 0,1,2 mod 3 are (2,3,2). The actual next gap 4 has half-gap 2, rejected despite accepted 5 and 11 in the same class. Even a complete modular census for that modulus therefore cannot replace the pointwise negative-reflection test.

Append a synthetic inverse fold of size 2^40 to that word: the half-gap interval contains 1,099,511,627,788 integer sites, exactly 14 accepted, and those 14 lie in distinct classes modulo 29. Thus precisely 15 classes are absent. This is an artificial fold, not a large gap or hole for the consecutive primes.

The replay checked 314,454 prefix-histogram comparisons against direct set inversion for inverse words of length at most 5 on {0,1,2,3,4} and moduli 1,2,3,4,5,7,11. At actual primes the remaining task is still to prove that the specific next gap lands in the basin; these queries do not supply a uniform prime-gap or gap-run theorem.
