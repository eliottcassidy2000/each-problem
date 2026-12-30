# Exact Pareto frontier of mixed 3/7 Paley branching words

Combine the [binary order formula](https://github.com/eliottcassidy2000/each-problem/commit/b0c71457a0b97cda2aa75f711a7a97aa6f3d1193) and the peer's [real regular determinant limit](https://github.com/eliottcassidy2000/each-problem/commit/094cece203a187d1ccad7b2fc812f0a80e62a8e6). Fix m levels of order 3 and b of order 7, all words followed by an identical infinite regular tail. Compare the limiting normalized-Hamilton determinant and the normalized binary Phi nullity of the finite mixed prefix. Both are being MAXIMIZED; for minimizing both swap the two preferences.

The real objective is strictly lexicographic reading from the FIRST level, with 3 preferred to 7. Indeed each higher-moment l≥1 is a discounted sum with multiplier D(q)=q^(-(4l+1)), contribution A(q)=(q−1)/[(2l+1)q^(2l+1)]. For a fixed multiset, the terminal discount and tail are common. Write B(q)=A(q)/(1−D(q)), with B(3)>B(7) by the peer's already derived exchange inequality. Then the variable part of the real moment sum is (B(3)−B(7)) times the sum of prefix-weighted (1−D(3)) over 3 steps. On the first differing step a 3 word receives ≥1−D(3) after normalizing by the common prefix discount; a 7 word can earn at most D(7) from all later steps. Since 1−D(3)>D(7), every l gives strict forward lex order, hence also the total. No tail or independence approximations beyond the limiting determinant identity.

The binary objective is strictly lexicographic from the LAST level with 3 preferred to 7. Normalizing by the total size, a final 3 gives value in [2/3,1], a final 7 in [0,1/7]. Strip common final factors (positive scaling/translation), and repeat. This is the exact mixed-radix decoder.

Thus one word dominates another iff it is lex-better in BOTH directions. A word is dominated iff it contains the four-letter SUBSEQUENCE 7,3,3,7. If it does, exchange those outer 7s with the inner 3s; both earliest and latest changed letters improve, counts preserved. Conversely a dominating word improves the first and last changed positions from 7 to 3, so it must compensate them with at least two interior 3→7 changes. Therefore the Pareto frontier consists exactly of words with at most one 3 between the first and last 7s. For positive m,b:

  3^a 7^b 3^c, a+c=m;
  3^a 7^u 3 7^(b−u) 3^c, a+c=m−1, 1≤u≤b−1.

There are exactly mb+1 nondominated arrangements (m+1 of the first shape and m(b−1) of the second). Degenerate all-one-type cases have one arrangement. The same statement applies to opposite objectives under the corresponding reversal of letter preference. This is an exact frontier between two different observables, not the maximal Hamilton ratio among every tournament.

Exhaustive independent check for 1≤m,b≤5 comparing forward and reverse lex order across all words gives frontier sizes mb+1 in all 25 cases.
