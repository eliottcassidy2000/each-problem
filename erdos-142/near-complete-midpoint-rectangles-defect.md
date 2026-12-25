# Erdős #142: repeated midpoints force defects in near-complete rectangles

This extends the complete-rectangle part of the [two-ended repair lemma](https://github.com/eliottcassidy2000/each-problem/commit/60dc1de960cdea973511af67abc3fac6e630b6f0). It applies to arbitrary finite X,Y and any 3-AP-free retained set B, by retaining the literal midpoint graph G on X×Y. Write n=|X||Y|, s=min(|X|,|Y|)≥1, e=|G|, d=n−e, and b for the number of distinct occupied midpoint labels. Let r_m be their multiplicities, and for a missing cell (x,y) put
```
t(x,y) = #{m in B : 2m != x+y, 2m-y in X, 2m-x in Y}.
```
Then
```
sum_m binom(r_m,2) <= sum_{(x,y) missing} t(x,y) <= (s-1)d,
e^2 <= b(e + 2 sum_{missing} t(x,y)).
```
This charges repeated labels to actual uncovered endpoint pairs, not just a support statistic. If b<n, an explicit corollary is
```
d/n >= (n-b) / (2n + b(2s-3)).
```
In the far strips of the prior repair lemma, b≤r_3(H). In particular d=0 recovers the complete-rectangle obstruction n≤r_3(H); taking b=r_3(H) gives an explicit defect requirement when n exceeds that threshold.

Proof. Two distinct entries of one midpoint matching m cross to opposite cells in the resulting 2×2 rectangle. Their cross midpoints sum to 2m and are distinct from m, so they cannot both be in B (a nonintegral midpoint also makes that cell missing). Charge one missing cross cell. For a given missing cell (x,y) and label m, its two generating entries are uniquely (x,2m−x) and (2m−y,y). Thus the stated budget counts every charge with no reuse at a fixed label; t≤s−1 because both reflected partners must differ from the original endpoints. Cauchy–Schwarz gives e²≤b sum r_m². Substituting e=n−d and using (n−d)²≥n²−2nd gives the explicit corollary. Sharp nonzero local example: X=Y={0,2}, B={0,1}; precisely one missing cell pays the one collision. This does not assert sharpness for physical extremizers.

Finite control: exhaustive all nonempty X⊂[0,l),Y⊂[0,r) for 1≤l,r≤5 and all 3-AP-free B⊂[0,5) gives 74,727 panels. The literal budget is tight at positive collision count in 1,599 panels. Direct loops: count r_m by testing x+y=2m, sum t over the complement, and compare the two successive inequalities and the squared bound.

Archive lenses: [single-owner covering refutation](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L3380-L3390) motivates charging repeated witnesses by their shared owner; [hard mirror orbit exception](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L38256-L38268) distinguishes a local projection cut from a surviving named cell; [finite-address closure](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L44598-L44612) suggests retaining the reflect-and-return address, here t(x,y).

The remaining transfer is substantive: a plateau forces a matching lower bound, not a high-density rectangle, so the inequality cannot manufacture cheap covers. Neither signed mean nor the fixed-length asymptotic from the [dossier](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5) follows.
