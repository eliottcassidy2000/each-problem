# Transfer 1065 — eight- and synchronized nine-site silent flip shells

Pinned [Kind-Pasteur March 22 S20al](https://github.com/eliottcassidy2000/math/commit/6e2cc456f8ed8910f2433012ce6bdf376dcd0b42), index 801/raw802. The source verifies a dyadic denominator only through n6 by rounding; it also studies two-tile interactions. The previous [three-shell law](https://github.com/eliottcassidy2000/each-problem/commit/ee26b5dbf2c1ce5cd0043cb689220fe79e31ae11) gives the exact labeled silent-flip rates through n7. Here extend to n8,n9, and distinguish genuinely synchronized odd support from even modules.

## Theorem

Let p_n be the probability that reversing the fixed edge e={0,1} of a fair labeled tournament yields an isomorphic tournament. For large n,

    p_n = 2^(-(n-2))
        + 2*C(n-2,2)*2^(-(3n-8))
        + 12*C(n-2,4)*2^(-(5n-18))
        + [720*C(n-2,6)+2520*C(n-2,7)]*2^(-(7n-32))
        + O(n^14*2^(-8n)).

The first three events are exact disjoint twin/four/six minimal-module shells as proved in pass1063. The fourth line has two distinct sources: pure eight-cycles and genuinely synchronized six-plus-three cycles. The sum without the error is exact for all n<=9. In particular the numerator relative to the source's dyadic denominator 2^C(n-1,2) is 33908 at n8 and 2120441 at n9. These finite equalities are NOT a proof of that denominator for every n.

## 1. Exact affine replay, no 2^36 board scan

For each candidate witness permutation pi, solve pi(T)=T^e by walking its unordered edge orbits. Use bit 1 for i->j when i<j; map edge u to next edge v with endpoint-reordering bit s. Then the orientation recurrence is x_v=x_u XOR s XOR 1[v=e]. Seed each orbit with zero, check consistency, and obtain all solutions by independently complementing each orbit. This is the affine recurrence of the earlier proof and generates only admissible boards.

For a board, its minimal module containing e can be read without a subset search: start S={0,1}; while an x outside S sees the vertices of S nonuniformly, add x. At termination S is a module. Every module containing e must have contained each added vertex, by induction, so this is exactly the minimal module.

### Eight-cycle pure witnesses

On a fixed eight-set containing e, enumerate the 6!=720 cyclic orderings (0,a,b,c,1,d,f,g), where the remaining six letters are permuted. Each has four edge orbits, yielding 16 solutions. Exact affine replay gives 11520 incidences and 11520 distinct boards; every board has minimal module containing e equal to the whole eight-set, each with one witness in this bank. Example bit mask 2294768, outgoing rows [224,29,193,133,13,30,58,114].

As before pure-cycle external constraints are uniform signs to the whole module. Each support contributes 11520/2^28 times 2^(-7(n-8)) = 720*2^(-(7n-32)). Different supports are disjoint because they are the actual minimal e-module.

### Synchronized six-plus-three witnesses: the nine-site obstruction is real

On a fixed nine-set containing e, choose four other vertices for the even cycle, enumerate their 24 cyclic orderings with e opposite, and the two orientations of the remaining three-cycle. There are C(7,4)*24*2=1680 permutations. Each has seven unordered-edge orbits: three within C6, one within C3, and gcd(6,3)=3 cross orbits. Thus exactly 128 orientation solutions per permutation. The replay produces:

| minimal e-module size | witness incidence multiplicity | distinct boards |
|---:|---:|---:|
|2|4|6720|
|2|2|40320|
|6|2|13440|
|9|1|80640|

Total 215040 incidences, 141120 distinct boards. The six-module in every size-six row is exactly the marked six-cycle support and its induced orientation lies in the pure-six bank of pass1063. In every size-two row both endpoints are in the marked six-cycle by definition. Thus these smaller-shell examples are already counted, even when embedded in larger order: outside vertices are uniform separately on each of the two cycles. The 80640 boards in the last row are genuinely new, and no pure smaller-even-support isomorphism can explain them. For example outgoing rows [112,77,161,261,142,282,316,107,151], mask21777486648, witness (0,2,3,1,4,5)(6,7,8) from the lex bank; its e-module closure is all nine vertices. (The witness is checked by the same affine equality, not just score sequence.)

For external vertices, only uniformity on **each** cycle is needed; not uniformity on the union. Seven binary constraints per outside site. For each nine-set the new-event mass is 80640/2^36 * 2^(-7(n-9)) = 2520*2^(-(7n-32)). The witness at fixed support in the new bank is unique internally, so this multiplies its distinct board count directly.

No smaller module containing e can reappear in a larger embedding: intersect such a purported module with the nine-set to obtain a proper module containing e in the induced board, impossible. This also excludes overlap with the pure-eight shell. However different nine-sets are not automatically modules globally, so their events can overlap. We explicitly price that next.

## 2. Bound intersections and the remaining witness tail

Two distinct nine-support events each impose an equality partition on cross signs at any outside vertex x: one six-class and one three-class, with rank seven. The second support contains a new vertex absent from the first. It belongs to a relation class of size >=3, adding at least one new independent equality (either to an old class or between new vertices). Thus the combined rank is >=8. The union support has at most 16 sites since both contain e. Over all outside vertices the combined probability is at most 2^(-8(n-16)). The number of support pairs is O(n^14); the possible internal witness patterns are fixed finite banks. The sum of pair intersections is O(n^14*2^(-8n)), establishing the claimed leading coefficient by the two-term union bound. For n9 there is only one nine-support, so exact disjointness holds.

For all remaining witness types, the support r is at least 10. By the signed antipodal argument in pass1063, there is one even cycle and only odd cycles otherwise. Even length2 or4 witnesses reduce to pure permutations by a CRT power. At r8 the only remaining type is pure8; at r9 it is 6+3. For r10 the only remaining type is pure10, with r-c=9; for r>=11 the bound r-c>=2r/3+1 gives at least9. The moved-to-fixed edge-orbit deficit is (r-c)(n-r). For each fixed r=10,...,23 the witness probability sum is O(n^(r-2)2^(-9n+9r+O(1))), negligible compared to n^14*2^-8n. For 24<=r<=n/2 use a slightly stronger cutoff: r-c>=2r/3+1, so at r24 the leading half-bound is 8.5n, and for sufficiently large n, r log2 n <= r n/100, hence exponent at least (r/3+1/2-r/100)n >= 8.26n. Sum geometrically. For r>n/2 at least r(r-2)/4 internal edge-orbit deficit dominates n! witnesses, as before. This proves the uniform tail. No blanket disjointness of synchronized supports, and no need to assert a universal module classification.

## 3. Exact small-order counts

Complement to source S20al's small-order denominator test; use symmetry to multiply fixed-edge counts by M:

| n | fixed-edge count of orientations | all silent flips | numerator over 2^C(n-1,2) |
|---:|---:|---:|---:|
|6|2528|37920|79|
|7|71616|1503936|1119|
|8|4340224|121526272|33908|
|9|542832896|19541984256|2120441|

Counts n8,n9 follow from the disjoint internal pattern banks and exhaust all permissible permutation types, without enumerating all 2^28 or 2^36 tournaments. The board mask example is one of many nine-support witnesses. The dyadic divisibility at n9 may be coincidental at larger orders; proving every numerator integer requires controlling simultaneous witness fibers, not rounding.

## Supporting archive lenses

* [Signed-orbit law for silent double flips](https://github.com/eliottcassidy2000/math/blob/cc546c80f5365e651d347cfeb59ae551a97ae378/research/silent-tournament-double-flips-signed-orbit-law.md) likewise separates defect number from the edge-orbit sign.
* [Signed cycle-type prefix rigidity](https://github.com/eliottcassidy2000/math/blob/cc546c80f5365e651d347cfeb59ae551a97ae378/research/cauchy-crypto100-signed-cycle-type-prefix-rigidity.md) retains the full factorization, here the gcd(6,3) cross orbit changes the probability.
* [A000568 graded spectrum](https://github.com/eliottcassidy2000/math/blob/cc546c80f5365e651d347cfeb59ae551a97ae378/research/euclid-crypto-199-signed-walsh-a000568-graded-spectrum.md) explains why the one-defect class of permutations differs from ordinary automorphism counts.
* Previous [three-shell law](https://github.com/eliottcassidy2000/each-problem/commit/ee26b5dbf2c1ce5cd0043cb689220fe79e31ae11) remains correct; this is its new next order. Searches across abstract-structures, numerology, translations and each-problem found no exact nine-site synchronized result.

Next: control overlapping synchronized supports exactly rather than only in the asymptotic error, and see whether the source's proposed denominator survives all orders. The path-count interactions, which depend on a distinct fixed-base-path conditioning, are not equivalent to this isomorphism event.
