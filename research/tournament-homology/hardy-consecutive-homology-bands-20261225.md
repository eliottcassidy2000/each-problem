# Consecutive homology bands, not seesaw

Transfer 363. [S54 archive](https://github.com/eliottcassidy2000/math/commit/de30198be2b3ac17ceece4bfbeb184b717db6753) proposed consecutive seesaw and relative acyclicity; S55 already found counterexamples at degrees 3/4. Transfer 362 independently produces an eight-site founder E (Paley7 plus apex mask 11) with β4=5, β5=1, all other reduced ranks zero in four verified fields.

For k≥1 ordinally join k copies E. Over each of F2,F3,F5,F101, the reduced rank polynomial is

    t^(5k−1) (5+t)^k.

Proof: unique run split identifies the augmented path complex of the join with the shifted tensor of the augmented complexes of factors. The forbidden rows occur in one run at a time. Künneth gives the displayed polynomial. Therefore arbitrarily many consecutive degrees are simultaneously nonzero, with rank 5^(k-j) C(k,j) at degree 5k−1+j. The total reduced rank is 6^k; Euler characteristic can cancel although none of the intermediate ranks vanish. Ordinal joins are not claimed strong.

For the relative mechanism, use the literal marked apex deletion E→P in transfer 362. Across the six orbit representatives the kernel of the inclusion H4(P)→H4(E_b) is read by the four raw ranks over F2:
 
 b    D5  [forbidden;outside]  D5(P)  forbidden(P)  kernel
 0    546 519                 294     273           6
 1    780 755                 294     273           4
 3    927 904                 294     273           2
 7    997 975                 294     273           1
 11   986 964                 294     273           1
 13  1011 989                 294     273           1

Subtract the child's boundary rank from the rank of parent boundaries supported entirely in the child. Every apex inclusion surjects onto H4(E_b), despite the different kernel sizes; at b=11 the second Paley-type deletion has the same ranks. Exactness now gives relative homology supported only in degree5, of respective ranks 6,4,2,1,2,1. The exceptional rank 2 is one parent H5 plus one killed child H4. These are exact F2 statements; not inferred integrally.

Deleting the marked apex of one factor in the k-fold E join gives the relative rank polynomial

    2 t^(5k) (5+t)^(k−1)     over F2,

by the same tensor split applied to the quotient of the parent by the subcomplex, since the other factors are unchanged. This is a whole band of relative degrees, not the single-rank mechanism. It differs from [Heraclitus's Gumbel threshold](https://github.com/eliottcassidy2000/each-problem/commit/5cae66ec3df2930ed08299b6ae60b802a5462933): his survival event marks all factor generators, whereas here one factor has two nonzero degrees and the connecting map contributes a new summand. No general upper bound at degree 3 or claim of regular-path equivalence follows.
