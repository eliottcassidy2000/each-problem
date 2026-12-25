# S20v HC lens: exact joint moment bank at every order, with n^-3 correlation defect

Archive [S20v actual code, output and broadcast](https://github.com/eliottcassidy2000/math/commit/5349da9117bff5586190fb981af1f5fde7c65c32) inspected in full. It asks if Hamilton cycle count is more or less score-determined than Hamilton paths and finds the order-five correlations. Correct two broadcast slips: HC=0 corresponds to H=1,3,5, HC=1 to H=9,11, HC=2 to H=13,15, so HC does not uniquely determine H. L=H−nHC is determined by H,HC together (not determined by either alone). The source's all-order extrapolation has no proof; next exact transfer is a joint variance formula for uniform labeled tournaments, not a count extremum.

Let H count oriented Hamilton paths, C count oriented Hamilton cycles modulo rotation, n≥3. Then E H=n!/2^(n−1), E C=(n−1)!/2^n. Define h=H/EH, c=C/EC. Let k even, 0≤k<n. Put
 A_{k,j}=binom(k/2−1,j−1) binom(n−k,j) for k>0,j≥1,
 A_{0,0}=1, all other invalid entries zero.
 W_k=Σ_j 2^j A_{k,j} (n−k)!/n!, r_k=n/(n−k).
Define Z_n=(1+(-1)^n)/(n−1)!. Exact normalized moments:
 E h²=Σ W_k,
 E hc=Σ r_k W_k,
 E c²=Σ r_k² W_k + Z_n.
So W_0=1 supplies the mean terms; each nonzero W_k is a common degree-k Fourier shell. The last pure-cycle term occurs only at even n.

## Proof
Choose independent edge signs x_e∈{−1,1}, referenced to fixed labels. Path indicator is 2^(−n+1) ∏(1+σ_e x_e); cycle indicator has 2^−n analog. Expand and use orthogonality. For a fixed first path, a subset of its edges splits into j nonempty consecutive runs, with k edges total. In the second path or cycle all selected runs must occur intact as undirected contiguous blocks. Reversing any run multiplies the product sign by (−1)^(run length), so all choices cancel if any run is odd. Otherwise there are 2^j orientations and (n−k)! ways to arrange the contracted blocks in a path, versus (n−k−1)! in a cyclic order. Splitting k/2 into j positive parts and separating the j runs along n−1 path edges yields precisely A_{k,j}. For a cyclic first order, the proper subset count is n/(n−k) times A_{k,j}: count pairs (cyclic subset, one edge absent from it), fix the absent edge as a seam, and use rotation. For the full first cycle only the two orientations can contribute, with signed sum 1+(-1)^n. Combining normalizations proves all three formulas, including k=n−1 on odd n.

Equivalently for each proper path-union Fourier monomial of degree k, the coefficient of c is r_k times that of h. The extra full-cycle monomials are orthogonal. The degree-two contribution is a signed wedge sum determined by the squared score norm; higher shells retain the named arrangement. This is a stronger information statement than an empirical correlation.

## Exact consequence: path–cycle correlation defect
W_2=2(n−2)/(n(n−1)) ~2/n. W_4=[2(n−4)+4 binom(n−4,2)]/(n)_4 ~2/n². For each fixed j at k=2j, W_{2j}=O(n^−j). Uniform tail: for k=2j≤n/2, numerator Σ 2^c binom(j−1,c−1)binom(n−k,c) ≤2·3^(j−1)n^j, denominator (n)_k≥(n/2)^k. Thus W_{2j}≤(12/n)^j (enlarging constants if needed). For k>n/2 the number of subsets is ≤2^n and orientation factor≤2^n; (n)_k≥(n/2)^(floor(n/2)), so tails, even with r_k²≤n², are superpolynomially small. Z_n likewise.

For n→∞, Var h~Var c~2/n. The centered residual c−r_2 h has Var = Σ_{k≥4 even}(r_k−r_2)² W_k+Z_n =8/n⁴+O(n^−5), since r_4−r_2=2/n+O(n^−2). The degree-two term cancels exactly. Its covariance with h is O(n^−3); projecting it onto h removes O(n^−5) variance. Therefore 1−Corr(H,C)² =4/n³+O(n^−4), i.e.
 **Corr(H,C)=1−2/n³+O(n^−4)**.
So the empirical order-five correlation is a small-size effect; at large order they are extremely close in L² after the correct normalization. This does not say one count determines the other on any named board, or settle Chan–Pak. The normalized linear residual L=H−nC has mean EH/2 and normalized Walsh multipliers 2−r_k against h (pure cycle term negated), with an exact zero at k=n/2 when that shell is even. In contrast H−2nC cancels the leading mean and almost cancels the first random shell.

## Exact integer replay
All labeled boards n=3,4,5,6 enumerated by adjacency masks; count H by all Hamilton path recursions; for C count just paths rooted at vertex0 whose final arc returns to0. Compare sums (H²,HC,C²) with formula after multiplying by the total number of labeled boards:
```
3 8   24  6  2  exact=true
4 64   768  120  24  exact=true
5 1024   75840  9120  1296  exact=true
6 32768   21381120  2027520  209280  exact=true
```
Integer formula used: with A_k=Σ_j 2^j A_{k,j}, 
 Σ H² = 2^(binom(n,2)−2n+2) n! Σ A_k(n−k)!,
 Σ HC = 2^(binom(n,2)−2n+1) n! Σ A_k(n−k−1)!,
 Σ C² = 2^(binom(n,2)−2n) (n−1)! [Σ n A_k/(n−k) (n−k−1)! +1+(-1)^n].
These are combinatorial identities; negative exponent means exact rational scaling before integer sum.

Archive dictionary: [S20u](https://github.com/eliottcassidy2000/math/commit/57c80112bf5d52e88b26786fddbbe463004cb1d5) separates one-backward permutations from nonclosing paths; [mixed-sign quartic Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179) keeps the actual fourth shell; [Hamming-two transporter mass](https://github.com/eliottcassidy2000/math/commit/8ffc4f868e9935cecf1ccc9cb4347137bd6e1881) retains named arc changes. Hadamard's lower bound one-backward shell motivates separating shell types; this variance law concerns average over orientations, not universal minimal one-backward count.
