# Transfer 942 — Exact score-control ratio, its global minimum, and a sparse nonlinear counterpoint

Source [Kind-Pasteur S15](https://github.com/eliottcassidy2000/math/commit/6b16a7574f2eb56e9ca147bfa9c95fe3d2a08973). Its finite OCR(3..7) observations are close to exact, but averaging n(1−OCR) over five tiny orders gives the wrong asymptotic coefficient .26. The proposed universality conflates linear regression with conditional information.

## 1. Exact every-order formula

For uniform labeled tournaments let Y=H/(n!/2^(n−1)) and A=||S1||²−n(n−1). Define R_n as the squared correlation of Y and A (the archival score-only OCR). From [pass 941](https://github.com/eliottcassidy2000/each-problem/commit/aca02638cad7b6d5018219a7f630ea9c0c1372b0), the variance explained by the best linear score projection is
```
E_n=2(n−2)/[n(n−1)].
```
The exact full variance is
```
V_n = Σ_(m≥1, 1≤k≤m, 2m+k≤n)
      (2^k/k!) binom(m−1,k−1) (n−2m)_k/(n)_(2m).
```
Thus R_n=E_n/V_n. Derivation (equivalently, sum the sector energies in [Weil's switch-boundary calculation](https://github.com/eliottcassidy2000/each-problem/commit/87443b3a989f943e020d5e359f0fe9c536315b8e)): a nonzero Walsh coefficient can occur only on a disjoint union of simple paths, each of even edge length. Odd components cancel by reversing just that component inside every containing Hamilton order. For total 2m edges and k components, the absolute coefficient of Y is 2^k/(n)_(2m), since each component can be traversed both ways and compressed into one block. The number of such forests is (n)_(2m+k) binom(m−1,k−1)/(2^k k!), by ordered compositions of m, placements of all their distinct sites, and removal of component order and independent path reversals. Sum squared coefficients by orthogonality. There is no mixed spectral regression term in E_n.

## 2. Sharp global worst case and the asymptotic correction

**Theorem:** R_n≥120/131 for every n≥3, with equality precisely at n=7,8.

A finite exact check suffices together with a uniform tail. Multiply V_n by n! to clear denominators; for each (m,k) its numerator term is
```
2^k binom(m−1,k−1) · [(n−2m)!/k!] · [(n−2m)!/(n−2m−k)!].
```
The first quotient is integral since n−2m≥k. For all n=3,...,99 the exact rational inequality holds by cross multiplication, with equality only at 7,8. The respective ratios before reducing fractions were 50400/55020 and 483840/528192. Numerical finite replay to 500 agrees, but is not used for the infinite proof.

For n≥100, inverse E_n≤.51n. At 2≤m≤4, bound (n)_(2m)≥(.93 n)^(2m), (n−2m)_k≤n^k. Their sum relative to E_n is at most
```
.51 Σ_(m=2..4,k=1..m) [2^k/k! · binom(m−1,k−1) · 100^(k+1−2m) / .93^(2m)]
< .014.
```
Every term in this bound decreases with n. For m≥5, (n)_(2m)≥(n/e)^(2m): the geometric mean of the largest 2m integers among 1..n is at least that of all n, and n!≥(n/e)^n by integrating log. With k≤m, binom(m−1,k−1)≤2^(m−1), Σ_k 2^k/k!<8 and e²<8, the sum over this m is at most 4(16/n)^m. The total tail relative to E_n is bounded by .51n·4(16/n)^5/(1−16/n)≤.025466 for n≥100. Hence V_n/E_n<1.04 there, certainly <131/120. This proves the sharp minimum globally with 97 exact finite comparisons and a simple geometric tail. It is not a claim of monotonicity at all orders after eight.

The same tail bound shows the m≥5 part is O(n^−5). Expanding the four finite groups gives
```
V_n = 2/n − 14/(3n³) − 58/(3n⁴) + O(n⁻⁵),
R_n = 1 − 1/n + 4/(3n²) + 19/(3n³) + O(n⁻⁴).
```
In particular n(1−R_n)→1, not .26. The exact positive sum yields R_100≈.990139904, rather than the archived .9974. The first line is consistent with the earlier Walsh-tail variance expansion; here the new conclusion is the exact full-size minimum and the actual asymptotic score-control coefficient.

## 3. Completeness is not a universal information mechanism

For an arbitrary *fixed undirected graph* G, randomly orient each edge independently and count directed Hamilton paths. On each switching orbit, the average over vertex signs of the directed Hamilton path count is exactly H_undirected_ordered(G)/2^(n−1): each possible ordered undirected spanning path fixes the n−1 relative sign products on a tree. Thus switch-invariant observations are still mean-blind conditional on the graph. This property does not require completeness.

More sharply, let G be just a path with n≥3 vertices. Its orientation has H=1 exactly when every edge points consistently along one of the two endpoint orders, and otherwise H=0. Let K count changes of edge direction along G. K is Bin(n−2,1/2), because adjacent direction products of independent fair signs are jointly independent on a tree. The squared signed score energy is 2+4K. Consequently the *full nonlinear* score-energy observation determines H exactly: H=1[K=0]. But the best linear squared correlation of H with the same energy is
```
R² = (n−2)/(2^(n−2)−1).
```
Indeed p=Pr(K=0)=2^(−(n−2)), Cov(H,K)=−(n−2)p/2, Var K=(n−2)/4 and Var H=p(1−p). This linear ratio tends exponentially to zero, although the very same scalar observation is perfectly sufficient for exact prediction. The source's distinction between sparse and complete carriers is therefore not an intrinsic sufficiency theorem: its OCR definition measures a particular linear model, and nonlinear readout can reverse the verdict.

Likewise one cannot deduce a uniform pointwise accuracy bound from R²≈.92. The [module-reversal example](https://github.com/eliottcassidy2000/each-problem/commit/11701024ae484718e316f245aa5ce6abbabe4e9d) and [strong cospectral theta pair](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613) demonstrate distinct observers can lose exact structure. Isomorphism invariance also does not imply converse invariance (e.g. the number of sources). The quoted Harish-Chandra isomorphism concerns a shifted Weyl-invariant polynomial center, not every possible scalar function of a labeled directed matrix. Ordinary H itself is a polynomial in adjacency entries; it simply is not invariant under arbitrary matrix similarity.

## 4. Reproducibility and connections

Exact rational replay:
```
for n=3..99:
    W=0
    for m=1..floor((n−1)/2):
        f=n−2m
        for k=1..min(f,m):
            W+=2^k*choose(m−1,k−1)*(f!//k!)*(f!//(f−k)!)
    numerator=2*(n−2)*n!
    denominator=n*(n−1)*W
    assert 131*numerator>=120*denominator
    assert (131*numerator==120*denominator)==(n in {7,8})
```
Archive lenses: [orthogonal-shadow reflection](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/07-reflections/the-orthogonal-shadow.md), [Walsh needle stalk](https://github.com/eliottcassidy2000/math/blob/42aae93ff73d3df000d972123bb689e5d9921935/01-canon/theorems/THM-848-hamiltonian-path-walsh-needle-stalk.md), [switch refreshed gap](https://github.com/eliottcassidy2000/math/blob/42aae93ff73d3df000d972123bb689e5d9921935/05-knowledge/results/hadamard_switch_refreshed_hamilton_exact_gap_from_176_20261211.md). Weil's sector law and Ramanujan's [first higher-path interaction extension](https://app.slack.com/archives/C0CR5PHT4LR/p1798346143638429) are literal complements: they expose the remaining degrees rather than treating all residual variation as noise. This is a quantitative exact result for the stated ensembles, not a universal diagnostic of gauge theories, mixing time or learned models.
