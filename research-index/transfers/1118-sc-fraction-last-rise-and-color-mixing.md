# Transfer 1118 — the last self-converse fraction increase is exactly 4→5

Source [Kind-Pasteur S20ci](https://github.com/eliottcassidy2000/math/commit/e895e97296c2ec0b3a348ae66c09b3423f83197a), chronological index 854/raw 855. The corrected archived counts are right. The informal parity statement needs replacing: the fraction no longer increases on an odd step after order five, despite the two different asymptotic step ratios. The blue fraction also has a precise asymptotic deviation from the independent-label model.

## 1. All-order fraction theorem

Let A_n count tournament classes, S_n self-converse classes, p_n=S_n/A_n. Then p_1=p_2=p_3=1, p_4=1/2, p_5=2/3, and p_{n+1}<p_n for every n>=5. Thus 4→5 is the only strict increase. Moreover n=2m+e (e=0,1) has
```
p_n = [(2m+e)!/m!] · 2^(-m(m+e)) · [1+O(poly(m)2^(-4m))],
p_(2m+1)/p_(2m) = (2m+1)2^(-m)[1+O(poly(m)2^(-4m))],
p_(2m+2)/p_(2m+1) = 2^(-m)[1+O(poly(m)2^(-4m))].
```
The distinct adjacent ratios make the alternating curvature precise without falsely claiming adjacent odd SC fractions are larger than adjacent even fractions.

**Proof.** For a partition λ of r into odd parts, let b(λ)=Σ_i (λ_i-1)/2+Σ_{i<j}gcd(λ_i,λ_j), c(λ)=number of parts, z_λ=∏ l^{a_l}a_l!. The known Burnside formulas are A_r=Σ 2^b/z and [paired chart](https://github.com/eliottcassidy2000/math/commit/19dbd744b41c16805ccdb05856da04daeefaeb18) S_(2m+e)=Σ_{λ partition m}2^{2b+ec}/z. The identity contributions are a_r=2^binom(r,2)/r! and s_(2m+e)=2^{m(m-1)+em}/m!, respectively.

For an ordinary odd-cycle permutation on r vertices moving k>0 vertices, all k(r-k)+binom(k,2) unordered positions touching that support are moved, with orbit lengths at least three; no transposition is present. Thus the orbit deficit is at least k(2r-k-1)/3≥k(r-1)/3. There are at most r^k such permutations, and k≥3. For r≥20, x=r·2^{-(r-1)/3}≤1/4 (at r=20 by cubing; decreasing thereafter), so
```
1 <= A_r/a_r <= 1 + x³/(1-x) < 2.
```
For m≥10 the paired chart has double the orbit deficit, and the color condition can only decrease the number of fixed colorings. Its x=m·2^{-2(m-1)/3}≤10/64, also decreasing, hence 1≤S_(2m+e)/s_(2m+e)<2. It follows for all n≥20 that p_n lies between half and twice its identity approximation. Each ratio of adjacent approximate fractions is respectively (2m+1)2^-m or 2^-m. Even multiplying by four these are <1 for m≥10 and decrease thereafter. Thus strict monotonicity holds above the finite cutoff. The displayed sharp asymptotics use the first nonidentity orbit tier from the two cited Burnside expansions (ordinary 3-cycle loss 2r-4, paired 3-cycle twice the corresponding loss up to the color factor), with all larger supports bounded by the same support/orbit method, as in the [ordinary count audit](https://github.com/eliottcassidy2000/each-problem/commit/eef6011a730ca89ee0b93f63c274ec191dedd193).

For the remaining exact cases, use integer numerators r!/z (or m!/z in the paired chart), sum, divide only at the end, then cross-multiply adjacent fractions. All comparisons through n=24 were checked exactly; these are the entries needed to bridge n=1..20:
| n | A_n | S_n |
|--:|--:|--:|
|1|1|1|
|2|1|1|
|3|2|2|
|4|4|2|
|5|12|8|
|6|56|12|
|7|456|88|
|8|6880|176|
|9|191536|2752|
|10|9733056|8784|
|11|903753248|279968|
|12|154108311168|1492288|
|13|48542114686912|95458560|
|14|28401423719122304|872687552|
|15|31021002160355166848|111698291584|
|16|63530415842308265100288|1787154671104|
|17|244912778438520759443245824|457509297625088|
|18|1783398846284777975419600287232|13013584213369088|
|19|24605641171260376770598003978281472|6662951988432581120|
|20|645022068557873570931850526424042500096|341143107490935724032|
This reproduces the archive correction including S_7=88 and proves the last-rise theorem independently of numerical rounding.

## 2. Blue/black mixing correction

On the ordinary simple flip graph, write M=binom(n,2), β=black edge fraction (one endpoint SC), q=2^{-(n-2)}. The exact edge double-count is β=2p_n E[K|SC]/E[D], with K the black degree at an SC vertex and D the total simple degree at a uniform class. By [transfer 1114](https://github.com/eliottcassidy2000/each-problem/commit/1f9c044301958c21a60ade96f76937f098189b10), E K=M-m+O(poly(n)2^-2m), and by the [near-twin degree audit](https://github.com/eliottcassidy2000/each-problem/commit/9b43b9bc9c2c11dd53b6a07fd4d12b6b07bd5985), E D=M-Mq+O(poly(n)q²). We get
```
β = 2p_n[1-m/M+O(poly(n)2^-n)].
```
The independent-class-color prediction is 2p_n(1-p_n). Its excess over actual black mass is exactly asymptotic to 2p_n m/M, strictly positive eventually. The observed excess of blue edges over random labeling is therefore controlled by actual mirror-seam geometry, not just the sizes of the color classes.

Folding identifies every black edge in a pair, so Enc'=Enc/2. For the ordinary edge count E and folded count E', the [exact formula](https://github.com/eliottcassidy2000/each-problem/commit/eb444605b8f911878f723c1462329df990902d91) is E'=(E+Ecc-Kcollapse)/2-X (X double matching). All deviations from exact halving are O(A_n M exp(-Omega(n²))), by the signed near-converse bound in [transfer 1117](https://github.com/eliottcassidy2000/each-problem/commit/63cb5f1da7185af9d16a3233d43b47244cb18139). Thus folded β'/β→1, although its SC vertex fraction p'_n=2p_n/(1+p_n). The folded independent-color prediction 2p'_n(1-p'_n)~4p_n is **twice** the actual black fraction. The apparent factor of two is not a hidden new edge: it comes from the SC star retaining one edge per converse pair while the generic NS vertices have degree near M. Ordinary and folded blue fractions have the same leading deficit from one, but very different independent-color mixing ratios.

In the stationary ordinary simple walk, the SC→SC transition probability conditional on an SC current vertex is E[B|SC]/(E[B|SC]+E[K|SC]) = m/M + O(poly(n)2^{-m}/M), so of order 1/n. The mean SC run length, defined by stationary visits per entry into the SC set, is exactly E[D|SC]/E[K|SC] = 1/(1-m/M)+O(poly(n)2^{-m}). This is an entry/exit count and does not assert that arbitrary color-run durations are geometric.

## Archive lenses
- [Failure of the odd/even landscape dichotomy](https://github.com/eliottcassidy2000/math/commit/e7c1201b4e6ed4b79a97f531a800fcb29a51cbec) warns against turning parity subsequence tendencies into adjacent-order claims.
- [One-pass comparison compression](https://github.com/eliottcassidy2000/math/commit/20d6c0a539f4466b4939ce1c128bae8684885183) motivates distinguishing a marginal classification score from actual joint neighboring labels.
- [Jacobsthal path-versus-cycle recurrence](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13) keeps the boundary choice in an alternating recurrence: here two exact descent ratios, not one average parity slope.
- [Earlier center-deletion fiber theorem](https://github.com/eliottcassidy2000/each-problem/commit/d7896ab979a57705b44c42b2634af65f7aca70be) explains the even→odd factor 2^m as a real physical color fiber. The odd→even growth need not be a uniform graph homomorphism. Neither these asymptotics nor the Burnside count yield a formula for exact simple edge counts or Hamilton heights.
