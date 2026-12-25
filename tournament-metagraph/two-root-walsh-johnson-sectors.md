# Disjoint rooted Walsh covariance and the three Johnson sectors

Use the [shared-root covariance](https://github.com/eliottcassidy2000/each-problem/commit/3b40d98ea4159151134f871202d601d7d30dd1ff), [diagonal energy](https://github.com/eliottcassidy2000/each-problem/commit/36899db63044361473eb37425eb1be4f79), and [named forest expansion](https://github.com/eliottcassidy2000/each-problem/commit/9b16a18164b501a4dd3241d5f50573ffaf5faf24). Let X_ab be the r^k coefficient of the symmetric unordered-root split read for an independent uniformly oriented complete graph. Take even k<n−2; k=n−2, when present, is constant and its covariance is zero. Odd k vanish. Write D=E[X_ab²], C=E[X_ab X_ac], E=E[X_ab X_cd] for four distinct sites in the last expression. We compute the missing E.

## Disjoint roots

Set N=n−4, F=x+2x³/(1−x²), G=(1+x²)/(1−x²), U=1/(1+x). Then
```
E = N! k! [x^N] (2 F^k U² − 4k F^(k−1) G² U + k(k−1) F^(k−2) G⁴).
```
Omit summands whose prefactors vanish. A common forest can pair 0, 1, or 2 roots from opposite observers in shared components. A paired-root component has two prescribed endpoints with opposite orientations, contributing −U (each ordered interior list receives sign (−1)^(1+length of that list)). An unpaired-root component is free for the other observer, must have even edge length, and contributes G with weight two if nonsingleton. There are two perfect cross pairings, four single cross pairings, and one all-unpaired pattern. The remaining fully free components number k, k−1, k−2, respectively. Their unordered-list factorial, combined with the two coefficient factors k!, gives the displayed k and k(k−1). The sign convention factor (−1)^(n−2) cancels between observers.

Independent expansion of the two path covers, collecting signed monomials, reproduces these disjoint second products for n=4,5,6,7,8, even k in ascending order (the final deterministic product is not a covariance):
```
4: 2, 4
5: -4, -16
6: 12, 104, 576
7: -48, -720, -2304
8: 240, 6432, 93312, 518400
```

## Three covariance sectors

Unordered root pairs give the Johnson action, not the skew edge action. Covariance is D on the diagonal, C on intersecting pairs, E on disjoint pairs. The all-ones subspace, vertex-star contrasts f({i,j})=u_i+u_j with Σu_i=0, and functions with Σ_{j≠i}f({i,j})=0 at every i have respective dimensions 1,n−1,n(n−3)/2 and eigenvalues
```
λ0 = D + 2(n−2)C + binom(n−2,2)E,
λ1 = D + (n−4)C − (n−3)E,
λ2 = D − 2C + E.
```
The first is the row sum. Summing incident and disjoint pair values gives the other two directly by the star constraints. For odd n, λ0=0 *exactly*: every compatible forest has an odd-length component, since it has k+2 components and k is even. Such a component must be anchored; switching its anchoring endpoint cancels the coefficient when summing over all unordered pairs.

For fixed even k, let n→∞. The leading normalized eigenvalues are λ1/D→k+1 and λ2/D→1 on both parities, while λ0/D→(k+1)(k+2) on even n and is zero on odd n. To see the nonconstant contribution, D's leading pole at +1 gives (n−2)!k! n^(k+1)/(k+1)!, and n C/D→k. In E the pole of order k+2 has coefficients k(k−1) at +1 and 2+4k+k(k−1) at −1, in the bases (1−x)^−(k+2) and (1+x)^−(k+2), respectively. Thus n² E/D differs at leading order by parity. The lower-order poles contribute o(1) after this normalization.

For s uniformly sampled distinct root pairs from the M=binom(n,2) pairs, independently of the board, the variance of their average is
```
D (M−s)/(s(M−1)) + λ0 (s−1)/(s(M−1)).
```
This is exact by averaging all off-diagonal covariances, whose mean is (λ0−D)/(M−1). For s=o(n²) the leading variance is D/s; across s of order n² the constant sector matters, and the all-pair mean vanishes literally on odd orders. This is an exact second-moment threshold, not a tail concentration theorem or a Hamilton extremum.
