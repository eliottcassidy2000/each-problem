# Exact all-budget C5-substitution capacity, rows 9–32

Hadamard chronological sweep 12: [S122 archive](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session122_sharp_periods_and_tail_extensions_20261031). This extends S122's already proven rows 5–8, not the unrestricted Ramsey problem. Its exact dyadic-period result and sharper finite generators also precede our independent S121 derivation.

## Theorem

Let D be the class generated from one vertex by joins, disjoint unions and nonempty C5 substitutions. Write F(A,B) for maximum order with clique number ≤ A and independence number ≤ B. For every 9 ≤ A ≤ 32 and every B ≥ 1, put L=2^ceil(log₂ A), B=tL+r (0≤r<L). Then

F(A,B)=t L w(A)+h_A(r),

where w(1)=1, w(2a)=5w(a)/2, w(2a+1)=3w(a)/2+w(a+1), and h is the table below. The exact translation threshold is 1, and the least period is L by S122's prior [dyadic equality theorem](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session122_sharp_periods_and_tail_extensions_20261031/ramsey/DYADIC_PERIOD.md). Complementation gives the corresponding columns.

| A | L | Lw(A) | h(0),…,h(L−1) | maximum upper cutoff |
|---:|---:|---:|---|---:|
| 9 | 16 | 274 | 0, 9, 22, 35, 54, 67, 86, 105, 133, 143, 157, 171, 191, 205, 225, 245 | 54 |
| 10 | 16 | 310 | 0, 10, 25, 39, 60, 74, 95, 115, 145, 157, 175, 191, 215, 231, 255, 277 | 60 |
| 11 | 16 | 346 | 0, 11, 27, 43, 66, 81, 103, 125, 157, 171, 191, 211, 239, 257, 283, 309 | 72 |
| 12 | 16 | 400 | 0, 12, 30, 48, 75, 91, 115, 139, 175, 191, 215, 239, 275, 295, 325, 355 | 38 |
| 13 | 16 | 436 | 0, 13, 32, 51, 79, 97, 123, 149, 187, 205, 231, 257, 295, 319, 353, 387 | 75 |
| 14 | 16 | 490 | 0, 14, 35, 55, 85, 105, 135, 163, 205, 225, 255, 283, 325, 353, 395, 433 | 95 |
| 15 | 16 | 544 | 0, 15, 37, 59, 91, 113, 145, 177, 223, 245, 277, 309, 355, 387, 433, 479 | 43 |
| 16 | 16 | 625 | 0, 16, 40, 64, 100, 124, 160, 196, 250, 274, 310, 346, 400, 436, 490, 544 | 31 |
| 17 | 32 | 1298 | 0, 17, 42, 67, 104, 129, 166, 203, 258, 283, 320, 357, 412, 449, 504, 559, 641, 659, 685, 711, 749, 775, 813, 851, 907, 933, 971, 1009, 1065, 1103, 1159, 1215 | 211 |
| 18 | 32 | 1370 | 0, 18, 45, 71, 110, 136, 175, 213, 270, 296, 335, 373, 430, 468, 525, 581, 665, 685, 715, 743, 785, 813, 855, 895, 955, 983, 1025, 1065, 1125, 1165, 1225, 1283 | 261 |
| 19 | 32 | 1442 | 0, 19, 47, 75, 116, 143, 183, 223, 282, 309, 349, 389, 448, 487, 545, 603, 689, 711, 743, 775, 821, 851, 895, 939, 1003, 1033, 1077, 1121, 1185, 1227, 1289, 1351 | 284 |
| 20 | 32 | 1550 | 0, 20, 50, 80, 125, 153, 195, 237, 300, 328, 370, 412, 475, 515, 575, 635, 725, 749, 785, 821, 875, 907, 955, 1003, 1075, 1107, 1155, 1203, 1275, 1319, 1385, 1451 | 128 |
| 21 | 32 | 1622 | 0, 21, 52, 83, 129, 159, 203, 247, 312, 341, 384, 427, 491, 533, 595, 657, 749, 775, 813, 851, 907, 943, 995, 1047, 1123, 1157, 1207, 1257, 1331, 1379, 1449, 1519 | 348 |
| 22 | 32 | 1730 | 0, 22, 55, 87, 135, 167, 215, 261, 330, 360, 405, 449, 515, 559, 625, 689, 785, 813, 855, 895, 955, 995, 1055, 1111, 1195, 1231, 1285, 1337, 1415, 1467, 1545, 1619 | 258 |
| 23 | 32 | 1838 | 0, 23, 57, 91, 141, 175, 225, 275, 348, 379, 425, 471, 539, 585, 653, 721, 821, 851, 895, 939, 1003, 1047, 1111, 1175, 1267, 1305, 1361, 1417, 1499, 1555, 1637, 1719 | 191 |
| 24 | 32 | 2000 | 0, 24, 60, 96, 150, 186, 240, 294, 375, 407, 455, 503, 575, 623, 695, 767, 875, 907, 955, 1003, 1075, 1123, 1195, 1267, 1375, 1415, 1475, 1535, 1625, 1685, 1775, 1865 | 106 |
| 25 | 32 | 2072 | 0, 25, 62, 99, 154, 191, 246, 301, 383, 417, 467, 517, 591, 641, 715, 789, 899, 933, 983, 1033, 1107, 1157, 1231, 1305, 1415, 1459, 1523, 1587, 1681, 1745, 1839, 1933 | 270 |
| 26 | 32 | 2180 | 0, 26, 65, 103, 160, 198, 255, 311, 395, 431, 485, 537, 615, 667, 745, 821, 935, 971, 1025, 1077, 1155, 1207, 1285, 1361, 1475, 1523, 1595, 1663, 1765, 1833, 1935, 2033 | 397 |
| 27 | 32 | 2288 | 0, 27, 67, 107, 166, 205, 263, 321, 407, 445, 501, 557, 639, 693, 773, 853, 971, 1009, 1065, 1121, 1203, 1257, 1337, 1417, 1535, 1587, 1663, 1739, 1849, 1921, 2027, 2133 | 434 |
| 28 | 32 | 2450 | 0, 28, 70, 112, 175, 215, 275, 335, 425, 465, 525, 585, 675, 731, 815, 899, 1025, 1065, 1125, 1185, 1275, 1331, 1415, 1499, 1625, 1681, 1765, 1849, 1975, 2051, 2165, 2279 | 196 |
| 29 | 32 | 2558 | 0, 29, 72, 115, 179, 221, 283, 345, 437, 479, 541, 603, 695, 755, 843, 931, 1061, 1103, 1165, 1227, 1319, 1379, 1467, 1555, 1685, 1745, 1833, 1921, 2051, 2135, 2257, 2379 | 355 |
| 30 | 32 | 2720 | 0, 30, 75, 119, 185, 229, 295, 359, 455, 499, 565, 629, 725, 789, 885, 977, 1115, 1159, 1225, 1289, 1385, 1449, 1545, 1637, 1775, 1839, 1935, 2027, 2165, 2257, 2395, 2525 | 398 |
| 31 | 32 | 2882 | 0, 31, 77, 123, 191, 237, 305, 373, 473, 519, 587, 655, 755, 823, 923, 1023, 1169, 1215, 1283, 1351, 1451, 1519, 1619, 1719, 1865, 1933, 2033, 2133, 2279, 2379, 2525, 2671 | 141 |
| 32 | 32 | 3125 | 0, 32, 80, 128, 200, 248, 320, 392, 500, 548, 620, 692, 800, 872, 980, 1088, 1250, 1298, 1370, 1442, 1550, 1622, 1730, 1838, 2000, 2072, 2180, 2288, 2450, 2558, 2720, 2882 | 99 |

## Exact proof

Use the source's [finite-generator argument](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session122_sharp_periods_and_tail_extensions_20261031/ramsey/ROWS_5_TO_8.md), extending its sharp reduction to allow a child period as large as L. Induct on A, starting from the known first eight rows. Put H(B)=w(A)L floor(B/L)+h(B mod L) and D=max_{0≤r<L}(w(A)r−h(r)). At a C5 root any positive clique pattern may be increased to a maximal one, namely each vertex meets a tight adjacent inequality. Dihedral orbits suffice. Reorder by 0,2,4,1,3 so independence ports obey b_i+b_(i+1)≤B. Let c_i=w(a_i). The LP slope is m=max(Σc_i/2, max c_i, max(c_i+c_(i+2))). The odd-cycle polytope has only stable-set vertices and the all-half vertex: a fractional vertex must have all five edge equalities active, since a proper tight path with fractional entries admits an alternating perturbation. Stable sets in C5 have size ≤2. 

If m<w(A), any violating root obeys (w(A)−m)B<D, hence B≤ceil(D/(w(A)−m))−1. For a join the analogous bound uses gap w(A)−w(x)−w(A−x).

If Σc_i=2w(A), the cycle dual y_i+y_(i−1)=c_i has y_i=(c_i−c_(i−1)+c_(i−2)−c_(i−3)+c_(i−4))/2. Every sharp pattern in the asserted rows has positive y. For σ_i=B−b_i−b_(i+1), the exact identity Σc_i b_i=w(A)B−Σy_iσ_i implies total slack ≤S=ceil(D/min y)−1 for any violation. The inverse odd-cycle system is 2b_i=B−t_i with |t_i|≤S. Set P=max(L,2 max_i L(a_i)), a common period for the parent and twice every child period. Replace B with its smallest congruent B'≥2+max t_i; then B'≤S+P+1 and all ports remain positive integers. The child exact identities preserve the entire difference from H. Thus every violating sharp root has a witness in this explicit finite range.

For each root and B we maximize the exact sum, not its LP relaxation. Fix b_0, propagate a prefix-maximum DP through the four remaining ports, and close the edge b_4+b_0≤B. Joins are directly checked. Superadditivity is certified by all L² residue pairs. Lower witnesses at B=1,…,L are constructed by the same recursion (unions have smaller positive B); extend by repeated disjoint union with the sharp B=L witness. This proves both bounds at all positive B by induction, without extrapolating a plateau.

Initial enumeration returned 108,175 finite root/join/union checks, 1,466 maximal C5 dihedral patterns, no violations. A separate exact integer-scaled cutoff recomputation reproduced all 24 maximum cutoffs. The largest is 434 at row 27, not at the largest row. Replay: `node s122-check-rows-9-to-32.js` (uses scale 128, exact integer ratios and additional redundant seed-range checks). The source's all-A finite generator theorem remains the general route; this is an extended finite family of exact all-B rows, not a claim that threshold 1 holds for all A.

## Archive dictionary

* The sharp root is a five-port gluing with one common period. Keeping the five slack marks realizes a transport certificate, rather than merely reading the rational slope denominator (S122 dyadic period).
* The positive dual gives a bounded finite exceptional chamber. This is analogous to the S122 interval conductor's finite-prefix + translation decomposition, not an identification of the semigroups.
* Zero-cost full-period union is the generator analogue of a safe tail extension: the finite seed must be attainable before repetition, as in S122's five-tail work. No cyclic self-certificate is used.

## Later archival source credit
The immediately following S123 source [ALL_BUDGET_KERNEL.md](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session123_realizers_and_binary_capacity_20261031/monoidal_ramsey/ALL_BUDGET_KERNEL.md) already proves all A,B by a uniform parity-cover argument. This finite extension is an independent certificate and not a strengthening of that later archived theorem. The next sweep step derives the sharp additive-gluing defect and all equality cases from the all-budget kernel.
