# Finite symbolic irreducible lane reductions for bases 4–8

Transfer Opus S87, [ternary lane reduction and metagraph lines](https://github.com/eliottcassidy2000/math/commit/a3267e1c21a4a9129ee5c91f126e15874374d676); the base-4..8 candidate gap sets are from [KPS S18](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/kps_s18_ternary_chains_digraph_weights_20261109/README.md#6-beyond-base-3-the-gap-sets-of-bases-4-8-finite-exact-not-pre-registered), verified only through alpha-sum 30,000. Generalize the ternary factorization theorem to all five bases. This is an exact reduction for the conjectural candidate monoids, not an assertion that all their members occur.

## 1. Missing-atom theorem

Let U_b={positive integers congruent 1 mod b}; unique prime factorization identifies it with zero-sum prime-residue sequences in the unit group (Z/b)^×. Its atoms are precisely nonempty minimal identity-product residue sequences. For a finite set F composed entirely of such atoms, M=U_b\F is itself a monoid: no missing atom factors into two nontrivial elements of U_b. Every N in M factors into its irreducibles by descent on the integer.

Take any ambient atom factorization of an M-irreducible. If length >=4, split into 2+remaining >=2; each product of multiple atoms is necessarily outside F and nontrivial, contradiction. If length=3 and some factor is not missing, split it off from the remaining two; if length=2 and neither is missing, split the two. Thus every M-irreducible is one of:
- ambient atoms outside F;
- product of a missing atom with any ambient atom (possibly missing);
- product of three missing atoms.
Not every candidate survives alternate factorizations. The exact survival test is no nontrivial proper divisor d≡1 mod b with neither d nor N/d in F. This test removes precisely the redundant candidates. It works independently of the number or sizes of generic primes.

To make finite templates let S be the primes dividing F. For each unit residue r introduce a symbol P_r representing any prime of that residue outside S, allowing equal as well as distinct primes. All ambient atoms have length <=D((Z/b)^×), the Davenport constant; for b=4,5,6,7,8 these are 2,4,2,6,3 respectively (cyclic groups and C2²). The cyclic bound follows by partial products of a sequence of group order length; the C2² bound follows because an identity or repeated nonidentity gives a subsequence of length <=2, otherwise the three distinct nonidentity elements multiply to identity. Hence there are finitely many multiset templates in the symbols S and P_r. Minimality and factor splitting depend only on residues and precise multiplicities of special primes; equality among generic primes of one residue cannot change the possible submultisets. The numeric divisibility test becomes a symbolic submultiset test.

## 2. Exact census

Using the verified small candidate gaps, every proposed missing value is an ambient atom (minimality by the same finite test).
```
b=4: F=13,57,109 ; S=3,13,19,109; D=2
b=5: F=16,51,136 ; S=2,3,17; D=4
b=6: F=19,61,85,127,277 ; S=5,17,19,61,127,277; D=2
b=7: F=22,71,99,204 ; S=2,3,11,17,71; D=6
b=8: F=25,281,417 ; S=3,5,139,281; D=3
```
Count templates of ambient atoms, distinct composite candidates before the exact factor split, and retained composite templates (generic / purely special):
```
b=4: atoms 9; candidates 34; retained 27 = 9 generic + 18 special
b=5: atoms 37; candidates 103; retained 27 = 14 generic + 13 special
b=6: atoms 11; candidates 80; retained 71 = 17 generic + 54 special
b=7: atoms 145; candidates 554; retained 191 = 148 generic + 43 special
b=8: atoms 18; candidates 61; retained 44 = 26 generic + 18 special
```
The first-creator lane implication is exact: if every retained irreducible of M has a strong H_b realization, then every member of M has some H_b realization by ordinal join. Conversely an irreducible can only be attained by a tournament with exactly one nontrivial strong component, since two would factor the count into nontrivial elements of M (assuming F are genuine gaps, which the source verifies all-order for the small values). The atoms outside F are included even when not explicitly listed below.

## 3. Surviving composite lists

P_r always means an arbitrary prime not in S congruent r mod b. These are symbolic multisets (not necessarily singleton isomorphism types). 
### Base 4
Special-only values: 117, 169, 513, 741, 981, 1417, 2197, 4693, 6213, 9633, 11881, 18421, 20577, 39349, 80769, 154453, 677217, 1295029.
Generic templates: 13*P1, 3*19*P1, 109*P1, 13*P3^2, 109*P3^2, 13*19*P3, 19*109*P3, 3*13*P3, 3*109*P3.

### Base 5
Special-only values: 96, 256, 306, 816, 2176, 2601, 4096, 4131, 18496, 34816, 132651, 157216, 4259571.
Generic templates: 2^4*P1, 3*17*P1, 2^3*17*P1, 3*17*P4^2, 2^4*17*P3, 3*17^2*P3, 3^2*17*P2, 2^5*P3, 3*17^3*P4, 3^3*17*P4, 2^5*17*P4, 2^6*P4, 2^6*17*P2, 2^7*P2.

### Base 6
Special-only values: 361, 475, 1159, 1525, 1615, 2125, 2413, 3175, 3721, 5185, 5263, 5491, 6859, 6925, 7747, 10795, 16129, 16897, 17629, 22021, 23545, 24565, 30685, 35179, 36703, 45847, 70699, 76729, 80053, 98515, 99997, 147193, 205105, 226981, 306451, 316285, 321043, 447355, 472567, 658495, 668401, 983869, 1030717, 1370965, 1436245, 1457851, 2048383, 2145919, 2990215, 4467733, 4680469, 6521965, 9744583, 21253933.
Generic templates: 19*P1, 61*P1, 5*17*P1, 127*P1, 277*P1, 19*P5^2, 61*P5^2, 127*P5^2, 277*P5^2, 17*19*P5, 17*61*P5, 17*127*P5, 17*277*P5, 5*19*P5, 5*61*P5, 5*127*P5, 5*277*P5.

### Base 7
Special-only values: 176, 484, 568, 792, 1562, 1632, 2178, 2556, 3564, 5041, 7029, 9801, 11502, 12342, 14484, 16038, 29282, 34364, 39831, 51759, 55539, 65178, 69938, 72171, 82076, 94501, 110902, 131769, 154638, 225709, 293301, 357911, 369342, 499059, 695871, 1028364, 1662039, 2092938, 9418221, 11859982, 53369919, 302429541, 1713767399.
Generic templates: 2*11*P1, 71*P1, 3^2*11*P1, 2^2*3*17*P1, 2*11*P6^2, 71*P6^2, 3^2*11*P6^2, 2*11*P3*P5, 71*P3*P5, 71*P2*P4, 2*11*17*P5, 17*71*P5, 2*11^2*P2, 11*71*P2, 3^2*11^2*P2, 2*3*11*P5, 3*71*P5, 3^3*11*P5, 2^2*11*P4, 2*71*P4, 2*3^2*11*P4, 71*P4*P5*P6, 71*P4^3, 71*P3^2*P4, 71*P2*P5^2, 71*P2*P3*P6, 71*P2^3, 17*71*P3*P4, 17*71*P2*P6, 17^2*71*P4, 2*11^2*P5*P6, 11*71*P5*P6, 11*71*P4^2, 2*11^2*P3^2, 11*71*P3^2, 2*11^2*17*P3, 11*17*71*P3, 11^2*71*P4, 3*71*P3*P4, 3*71*P2*P6, 3*17*71*P4, 2*3*11^2*P3, 3*11*71*P3, 3^3*11^2*P3, 3^2*71*P4, 3^4*11*P4, 2^2*11*P5^2, 2*71*P5^2, 2^2*11*P3*P6, 2*71*P3*P6, 2*71*P2^2, 2^2*11*17*P6, 2*17*71*P6, 2^2*3*11*P6, 2*3*71*P6, 2*3^3*11*P6, 2^2*71*P2, 71*P5^3*P6, 71*P4^2*P5^2, 71*P3*P4^2*P6, 71*P3^3*P6, 71*P2^2*P5*P6, 71*P2^2*P3^2, 17*71*P4^2*P6, 17*71*P3^2*P6, 17*71*P2^2*P3, 17^2*71*P3*P6, 17^2*71*P2^2, 17^3*71*P6, 11*71*P4*P5^2, 11*71*P3*P4*P6, 11*17*71*P4*P6, 11^2*71*P5^2, 11^2*71*P3*P6, 11^2*17*71*P6, 3*71*P4^2*P6, 3*71*P3^2*P6, 3*71*P2^2*P3, 3*17*71*P3*P6, 3*17*71*P2^2, 3*17^2*71*P6, 3*11*71*P4*P6, 3*11^2*71*P6, 3^2*71*P3*P6, 3^2*71*P2^2, 3^2*17*71*P6, 3^3*71*P6, 3^5*11*P6, 2*71*P2*P5*P6, 2*71*P2*P3^2, 2*17*71*P2*P3, 2*17^2*71*P2, 2*3*71*P2*P3, 2*3*17*71*P2, 2*3^2*71*P2, 2^2*71*P5*P6, 2^2*71*P3^2, 2^2*17*71*P3, 2^2*3*71*P3, 71*P4*P5^4, 71*P2*P3^4, 17*71*P2*P3^3, 17^2*71*P2*P3^2, 17^3*71*P2*P3, 17^4*71*P2, 11*71*P5^4, 3*71*P2*P3^3, 3*17*71*P2*P3^2, 3*17^2*71*P2*P3, 3*17^3*71*P2, 3^2*71*P2*P3^2, 3^2*17*71*P2*P3, 3^2*17^2*71*P2, 3^3*71*P2*P3, 3^3*17*71*P2, 3^4*71*P2, 2*71*P3^4, 2*17*71*P3^3, 2*17^2*71*P3^2, 2*17^3*71*P3, 2*3*71*P3^3, 2*3*17*71*P3^2, 2*3*17^2*71*P3, 2*3^2*71*P3^2, 2*3^2*17*71*P3, 2*3^3*71*P3, 71*P5^6, 71*P3^6, 17*71*P3^5, 17^2*71*P3^4, 17^3*71*P3^3, 17^4*71*P3^2, 17^5*71*P3, 3*71*P3^5, 3*17*71*P3^4, 3*17^2*71*P3^3, 3*17^3*71*P3^2, 3*17^4*71*P3, 3^2*71*P3^4, 3^2*17*71*P3^3, 3^2*17^2*71*P3^2, 3^2*17^3*71*P3, 3^3*71*P3^3, 3^3*17*71*P3^2, 3^3*17^2*71*P3, 3^4*71*P3^2, 3^4*17*71*P3, 3^5*71*P3.

### Base 8
Special-only values: 225, 625, 2529, 3753, 7025, 10425, 15625, 78961, 117177, 175625, 260625, 483025, 1974025, 2929425, 5429201, 8056857, 22188041, 32926737.
Generic templates: 5^2*P1, 281*P1, 3*139*P1, 5^2*P7^2, 281*P7^2, 3*139*P7^2, 281*P5^2, 3*139*P5^2, 5^2*P3^2, 281*P3^2, 5^2*139*P3, 139*281*P3, 5^3*P5, 5*281*P5, 3*5*139*P5, 3*5^2*P3, 3*281*P3, 281*P3*P5*P7, 139*281*P5*P7, 5^3*P3*P7, 5*281*P3*P7, 5^3*139*P7, 5*139*281*P7, 3*281*P5*P7, 3*5^3*P7, 3*5*281*P7.

## Replay algorithm

Generate all nonempty nonnegative count vectors (length at most D) over S union P_r. Residue product is computed modulo b. Retain residue-one vectors with no nonempty proper residue-one subvector as ambient atoms. Check all F are atoms. Form a set of candidate vectors by adding any ambient atom to any one missing atom and by adding any triple of missing atoms. For each candidate x iterate all subvectors y with 0<|y|<|x| and residue 1. Reject if y,x-y are both outside the listed missing vectors. Collect all remaining x; evaluate special-only vectors numerically. This finite search exactly yields the counts and lists above. Repeated generic symbols need no primality search, because the argument is structural.

## Archive lenses
- [Ternary irreducible lane reduction](https://github.com/eliottcassidy2000/math/commit/a3267e1c21a4a9129ee5c91f126e15874374d676), same underlying factor monoid.
- [Exceptional-prime grammar](https://github.com/eliottcassidy2000/math/commit/8cfe19e5425dadca368164bb7cc311b6852f2e4d), condensation and actual strong fibers are separate.
- [Repunit packing bases](https://github.com/eliottcassidy2000/math/commit/9d3191377ce0fe9a0361fc92ced259755e2397e5), distinguishes moving packing gaps from numerical coincidences.
- [Shannon's finite S-unit locus](https://github.com/eliottcassidy2000/each-problem/commit/75c6c0bcc0093a92f990e6f8e53393fee05b320a) retains finite structural types despite infinite prime values. The present classification is elementary finite-group arithmetic; no new attained integer or full base-b conjecture proved.
