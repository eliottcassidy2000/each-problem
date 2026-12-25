# Sharp 4/3 for weighted repair with three literal midpoint centers

This closes the prescribed three-center repair ratio left by the [175/131 calculation](https://github.com/eliottcassidy2000/each-problem/commit/93bbd6aa45958be58c68d6e4562f2be19c7bb4b7). For a pair of AP-free shores and three fixed literal midpoint labels, choose weighted deletions of shore sites and labels to hit all triples (left, midpoint, right). The worst-case integrality gap of its vertex-cover LP is **exactly 4/3**. The proof only prices this finite-center local repair, not its availability on extremizers.

## Upper bound: a shared mixture of whole repair rounds

The previous proof handles at most one fractional center and all but two of its 22 feasible residual pairs at factor ≤4/3. Re-running its exact rational optimizer confirms that the only exceptions are (4/7,5/7) and (6/11,7/11). Keep the earlier normalization: the fixed residual is 1, the two others are a≤b; the fractional deletions of the two centers are 1−a and 1−b. At a vertex optimum all shore variables are in the grid i/D for D=7 or 11 respectively. Integral variables do not require additional rounding.

A row (C,j,k,w) below means: with probability w/(3D), retain only the labels whose residuals are ≥C/D (delete all lower-residual centers), then choose thresholds (j/D−ε,(k−1)/D+ε) in random order for the two shores, for 0<ε<1/D. Every row has j+k=C+1, so the sum of the actual thresholds is C/D. If neither endpoint of an active edge passes its threshold, the sum of its LP coordinates is strictly below C/D, which is impossible. Thus **each outcome is an integral repair**, not merely feasible in expectation.

```
D=7:  (4,1,4,4) (4,2,3,5) (5,1,5,4) (7,2,6,2) (7,3,5,4) (7,4,4,2).
D=11: (6,1,6,4) (6,2,5,4) (6,3,4,5) (7,1,7,4)
      (11,3,9,2) (11,4,8,8) (11,5,7,4) (11,6,6,2).
```

The row weights at C=Da,Db,D are respectively (9,4,8) and (13,4,16), so both center deletion probabilities are exactly 4/3 times their fractional deletions. For a shore coordinate i/D the numerator of its selection probability with denominator 6D is the cumulative weight of all integer cutoffs j,k at most i. The lists for i=1,…,D are
```
D=7:   8,15,24,32,40,42,42
D=11:  8,12,19,32,40,48,56,64,66,66,66.
```
Each is ≤8i at coordinate i, and the zero coordinate is never selected. Hence every individual vertex, regardless of its weight, has selection probability ≤(4/3) of its fractional deletion. Summing expected costs proves the claimed bound. Unlike optimizing each repair bound separately, this keeps a common center-deletion budget for all components before choosing shore thresholds. No extremal graph realization of the 22-pair outer bank was needed.

## Sharpness on a literal AP configuration

Take shore sites L={−100,−98}, R={102,104} with old center set {1,2,5} and unit costs. Both shores and the old set are AP-free. All three midpoint triples are
```
(−100,1,102), (−100,2,104), (−98,2,102).
```
There are no other APs on this combined seven-site set: the fourth cross pair sums to 6 and its midpoint 3 is absent; other possible placements have the wrong scale. Every two triples intersect, but there is no common vertex to all three. Two deletions are necessary and sufficient. Put fractional weight 1/2 on −100, 102, and 2, and zero elsewhere. This covers all three triples at cost 3/2. The dual charging 1/2 to each triple proves optimality, since no site belongs to all three. The gap is 2/(3/2)=4/3. The unused third center can be retained; any translation preserving the marked interval geometry gives an equivalent nonnegative example.

This locates an exact local sharp constant. Neither the needed prevalence of cheap covers in actual 3-AP-free maxima, either signed mean, nor the fixed-length asymptotic is proved.
