# Spectral conditional mean blindness is exact; variance first separates at seven

Transfer 913, [KPS S15](https://github.com/eliottcassidy2000/math/commit/6b16a7574f2eb56e9ca147bfa9c95fe3d2a08973). The historical OCR experiment found zero explained Hamilton variance from the algebraic (skew spectral) grouping at small order. The following proves exact mean blindness at every order and identifies the first failure of the stronger conditional-variance prediction.

Let S be a labelled tournament's skew sign matrix, and let a switching address D be a diagonal sign matrix modulo simultaneous global negation. Switching sends S to DSD. For 0≤t≤1 let H_t(S) be the soft count obtained by choosing independent arc probabilities (1+tS_ij)/2. Normalize F_t=H_t/(n!/2^(n−1)).

**Theorem 1 (exact conditional mean blindness).** On every switching class,
E_D F_t(DSD)=1
for every t. Thus under ANY distribution invariant under switching (including uniform labelled tournaments), E[F_t | I]=1 whenever I is any switching-invariant statistic, including the entire skew spectrum, commutant dimension, and switched Gram similarity class. Population conditional-mean R² of every such read is exactly zero whenever Var(F_t)>0. This is not statistical independence.

For each fixed ordered Hamilton path, all its n−1 successive edge signs after random switching are independent fair signs. A path is a spanning tree, so prescribing signs along it determines one and only one switching address by propagating a root sign. The mean product of its soft arc probabilities is therefore 2^(−(n−1)), proving the assertion, even before summing paths. A switch-invariant distribution is uniform conditional on its switching orbit; conditioning further on I preserves the same mean. This also establishes the weighted claim, not just the hard H at t=1.

**Theorem 2 (conditional leading variance).** As t→0 with n fixed,
Var_D(F_t)= [2 t⁴/(n²(n−1)²)] [tr(S⁴)−n(n−1)²]+O(t⁶).
The exact coefficient follows from the degree-two path-block formula
F_2(DSD)=[2Σ_(i<j) S_ij²−||DSD1||²]/[n(n−1)].
Its constant cancels and it is (2/[n(n−1)])Σ_(i<j)(S²)_ij d_i d_j. Distinct pair characters are orthogonal under the quotient sign addresses; square and sum them. Since S² symmetric with diagonal −(n−1), the off-diagonal squared sum is tr(S⁴)−n(n−1)². The remaining terms of F_t have degree ≥4, so affect variance only from t⁶ onward. At an odd-order DRT the spectral minimum gives leading coefficient 2/[n(n−1)], and the same minimum holds on its switches. This quantifies exactly one sense in which the skew spectrum controls fluctuation despite controlling no mean.

**Theorem 3 (first hard-count variance collision at n=7).** The complete hard conditional variance on a switching orbit is not determined by the spectrum. Two explicit order-seven boards with outgoing-neighbor masks
```
[10,76,121,64,107,11,33]
[70,64,122,99,43,3,48]
```
share characteristic polynomial x⁷+21x⁵+115x³+119x (tr S²=−42,tr S⁴=422,tr S⁶=−4746; Newton identities), but their orbit sums of H² are 493392 and 493744. Both sum H=5040 across 64 addresses, so the conditional variances differ by 352/64=11/2. The full observed H histograms differ:
```
{"trial":3,"key":"422,-4746","a":[10,76,121,64,107,11,33],"o":{"sum":5040,"ss":493392,"hist":{"13":3,"25":4,"29":2,"33":2,"35":2,"37":4,"49":2,"51":2,"59":2,"67":2,"71":3,"73":2,"79":1,"83":2,"89":2,"91":4,"95":1,"97":4,"109":4,"111":2,"115":2,"117":4,"133":1,"135":4,"143":1,"153":2}},"prev":{"a":[70,64,122,99,43,3,48],"o":{"sum":5040,"ss":493744,"hist":{"17":2,"23":4,"27":1,"29":4,"33":4,"41":1,"43":2,"55":2,"57":2,"65":3,"69":2,"73":2,"75":1,"77":4,"89":2,"91":4,"95":2,"101":2,"103":2,"105":2,"109":2,"115":1,"123":2,"129":5,"137":2,"139":2,"141":1,"159":1}}}}
```

Minimality within orders n=3..6 is certified by complete exact enumeration: normalize a distinguished vertex to a source, enumerate every arbitrary remaining tournament, then compute H through the subset recurrence at every switching address. This exhausts all switching classes, because the source normalization is unique. Group by the complete skew characteristic polynomial, determined in that range by even traces S²,S⁴ (and S⁶ at order six); variance ties within each group:
```
[{"n":3,"N":2,"spectra":1,"collision":null},{"n":4,"N":8,"spectra":2,"collision":null},{"n":5,"N":64,"spectra":2,"collision":null},{"n":6,"N":1024,"spectra":6,"collision":null}]
```
The n=7 witness resolves the existence question without enumerating all n=7 representatives. All arithmetic counts are exact. This is a switching-orbit conditional variance, not an assertion that two founders with the same score list have different total H variance under a different random model.

The [S15 source](https://github.com/eliottcassidy2000/math/commit/6b16a7574f2eb56e9ca147bfa9c95fe3d2a08973) addressed orthogonal control; the [soft packing and Hessian result](https://github.com/eliottcassidy2000/each-problem/commit/a6ae2c3159e3787dd7209fbe74f2ed9eff41c764) supplies the expansion, while the [spectral flatness counterexample](https://github.com/eliottcassidy2000/each-problem/commit/9356d8031fb15d1c8ecccc9e605942a61cbc53db) separates structural extremizers. Hadamard's all-boundary forest transfer gives the higher pair coefficients that are absent from the leading spectral read. The result concerns exact orthogonality under a stated probability model, not a universal principle for arbitrary directed processes.
