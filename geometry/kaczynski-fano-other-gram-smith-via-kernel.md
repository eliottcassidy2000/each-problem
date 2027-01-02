# Other Fano partition Gram H^T H via an actual 22-dimensional saturation

Euler's reduction https://app.slack.com/archives/C0CR5PHT4LR/p1798868876654379 is exact: a unit-Smith rectangular H=BC with primitive column and row frames gives nonzero Smith(HH^T)=Smith(CC^T) and nonzero Smith(H^TH)=Smith(B^TB). The column lattice equals the orthogonal complement of the primitive kernel K of H^T in the unimodular Z^360. Its discriminant group is isomorphic to K's with opposite pairing. Therefore it suffices to calculate the Gram of the ACTUAL saturated 22-column kernel, not the unsaturated named point/color frame. This complements [the 360×360 Gram](https://github.com/eliottcassidy2000/each-problem/commit/a9530e525cd23ab97ac0f907162ff4ca49fe5f12).

Start with the 360×22 integral named point/color difference matrix M constructed from the literal PG(2,4) masks. For each p=2,3,5,7, take a nonzero modular null vector c of M mod p. Scale a chosen nonzero coefficient c_j to 1 and lift all coefficients to 0,...,p−1. Replace column j by (M c)/p. All entries are integral since c annihilates mod p, and the old lattice is a sublattice of index p in the new one, because c_j=1. Repeat until full modular rank. The exact replay takes 11 such steps at p=2, one each at 3,7, none at5, precisely matching the independently computed index 43008. No other prime can divide the remaining saturation index. Thus the resulting column matrix is an integral basis of K.

The actual 22×22 Gram (one choice of basis from deterministic first-free-column modular elimination) is:
```
168 84 84 84 84 84 84 84 336 84 84 84 336 336 336 336 504 294 294 882 252 2436
84 168 84 84 84 84 84 84 378 84 84 84 378 336 336 336 462 336 336 882 252 2604
84 84 168 84 84 84 84 84 378 84 84 84 378 336 336 294 504 294 294 882 294 2562
84 84 84 168 84 84 84 84 378 84 84 84 378 336 294 336 504 294 336 882 252 2562
84 84 84 84 168 84 84 84 378 84 84 84 378 294 336 336 504 336 294 882 294 2520
84 84 84 84 84 168 84 84 378 84 84 84 336 294 294 336 504 336 294 924 294 2520
84 84 84 84 84 84 168 84 378 84 84 84 336 336 294 294 504 336 336 924 252 2478
84 84 84 84 84 84 84 168 378 84 84 84 336 294 336 294 504 294 336 924 294 2478
336 378 378 378 378 378 378 378 1512 336 336 336 1428 1260 1260 1260 1974 1260 1260 3570 1092 10038
84 84 84 84 84 84 84 84 336 168 84 84 378 294 336 294 504 336 336 924 294 2520
84 84 84 84 84 84 84 84 336 84 168 84 378 294 294 336 504 294 336 924 252 2478
84 84 84 84 84 84 84 84 336 84 84 168 378 336 294 294 504 336 294 924 294 2478
336 378 378 378 378 336 336 336 1428 378 378 378 1512 1260 1260 1260 1974 1260 1260 3570 1092 10038
336 336 336 336 294 294 336 294 1260 294 294 336 1260 1176 1092 1092 1722 1092 1092 3108 924 8736
336 336 336 294 336 294 294 336 1260 336 294 294 1260 1092 1176 1092 1722 1092 1092 3108 966 8736
336 336 294 336 336 336 294 294 1260 294 336 294 1260 1092 1092 1176 1722 1092 1092 3108 924 8736
504 462 504 504 504 504 504 504 1974 504 504 504 1974 1722 1722 1722 2772 1722 1722 4956 1512 13692
294 336 294 294 336 336 336 294 1260 336 294 336 1260 1092 1092 1092 1722 1176 1092 3150 966 8736
294 336 294 336 294 294 336 336 1260 336 336 294 1260 1092 1092 1092 1722 1092 1176 3150 924 8736
882 882 882 882 882 924 924 924 3570 924 924 924 3570 3108 3108 3108 4956 3150 3150 9000 2730 24780
252 252 294 252 294 294 252 294 1092 294 252 294 1092 924 966 924 1512 966 924 2730 942 7569
2436 2604 2562 2562 2520 2520 2478 2478 10038 2520 2478 2478 10038 8736 8736 8736 13692 8736 8736 24780 7569 69334
```
BigInt exact p-primary minimum-valuation pivots yield
 p=2: 0^2,1^18,3^2
 p=3: 0^1,1^20,2^1
 p=5: 0^20,1^2
 p=7: 0^3,1^19.
No nonzero pivot reaches the chosen precision p^30. The determinant independently agrees with det(K)=2^24·3^22·5²·7^19 (exact 150034200621822857347095524592844800). Smith of this saturated Gram is
   [1,3,6,42^17,840,2520].
Hence the other 960×960 partition Gram has complete Smith list
   H^T H: [1^317, 3, 6, 42^17, 840, 2520, 0^622].
There are 338 nonzero entries. This is not the same Smith list as HH^T, despite equality of their nonzero real spectra. The difference is exactly which primitive lattice (row versus column) furnishes the integral Gram. No 960×960 Smith computation is needed.
