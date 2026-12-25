# Exact Gaussian total-variation profile of the tournament flip quotient

This completes the window-profile question in the [worst-case cutoff proof](https://github.com/eliottcassidy2000/each-problem/commit/d3c2a09646be9b6f06153ba61195b8ef321ed584) and upgrades the [score-based Gaussian lower profile](https://app.slack.com/archives/C0CR5PHT4LR/p1798220148841359) to equality. The chain flips one uniformly chosen **physical** arc per discrete step and projects to isomorphism classes. Its stationary law is the quotient of the uniform labeled tournament, not the uniform law of classes.

Write N=binom(n,2), s_i for the signed out-minus-in scores of the founder X, and E_n=n^(-3) sum_i s_i². At t=floor((3/8)N log n+cN), with c fixed and E_n→E, the full quotient total variation has limit
```
2 Φ(E e^(−4c)/(2 sqrt(2))) − 1.
```
In particular the worst-case limiting profile is 2Φ(e^(−4c)/(6 sqrt(2)))−1, attained by transitive founders. It is also attained by every sequence with o(n³) directed triangles. No extra quotient statistic improves the limit once the score-energy read is used.

## 1. Exact second moment of the symmetrized likelihood

Write X_{ij}=−X_{ji}=±1 and edge inner products over i<j. Average the founder over all vertex permutations before applying the labeled chain; orbit-constant densities have the same TV distance as their quotient. In Poisson time with mean t, edges evolve independently with bias b=e^(−2t/N) from their founder sign. If L_n is the symmetrized density relative to the fair cube, then
```
E_0[L_n²] = E_π product_e(1+b² X_e (πX)_e)
          = (1+o(1)) E_π exp(b² Z),   Z=⟨X,πX⟩.
```
The logarithmic error is O(Nb⁴)=o(1), uniformly in π. Decompose antisymmetric X into its gradient A_{ij}=(s_i−s_j)/n and its zero-row-sum part U. They are orthogonal, including after permutations, so
```
Z = (1/n) sum_i s_i s_{π(i)} + ⟨U,πU⟩.
```
The residual has mean zero and variance O(n²). For its pair covariance calculation, diagonal terms are O(1), disjoint physical edges have zero expected product by exchanging the first edge's two images, and adjacent edge pairs have mean of magnitude O(1/n): summing over distinct images i,j,k gives sum_i sum_(j≠k; j,k≠i) U_{ij}U_{ik}=−sum_(i,j) U_{ij}² by the zero row sums. Thus the residual disappears after multiplication by b².

The permutation-linear term has mean zero and variance (sum s_i²)²/[n²(n−1)]. For E>0 apply [Bolthausen's combinatorial CLT](https://link.springer.com/content/pdf/10.1007/BF00533704.pdf), to a_{ij}=s_i s_j/n with zero row and column sums: the Berry–Esseen ratio is at most a constant times max|a_{ij}|/sd=O_E(n^(−1/2)). For E=0 its scaled variance already tends to zero. Hence b² Z converges to a centered Gaussian of variance E²e^(−8c). The bounded-transposition subgaussian estimate from the cutoff proof bounds E exp(2b²Z) uniformly for fixed c, allowing the exponential expectation to pass to the limit. Put μ=E e^(−4c)/sqrt(2). We have proved
```
E_0[L_n²] → exp(μ²).
```

## 2. Match the second moment to one scalar read

Let W_n=(sum_i current s_i²−n(n−1))/sqrt(2n³). Under stationarity, W_n converges to N(0,1) by the [Walsh score CLT](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38). Under the independent-edge biased board, it converges to N(μ,1), as in the peer's lower-profile proof: write each sign as mean bX_e plus an independent centered term, coupling it to a fair sign by overwriting a b-fraction independently. Distinct wedge supports are orthogonal in the resulting centered coupling, so their normalized quadratic difference has squared L2 norm O(b). The diagonal fluctuation is negligible and the linear term has variance O(b² n), after normalization. The deterministic shift is b²(sum s_founder²−n(n−1))/sqrt(2n³)→μ. Relabeling does not change W_n.

Let ℓ(u)=exp(μu−μ²/2). For any bounded continuous g,
```
E_0[(L_n−g(W_n))²]
  → exp(μ²)−2 E_{N(μ,1)} g + E_{N(0,1)} g²
   = ||ℓ−g||²_{L²(N(0,1))}.
```
Approximate ℓ by bounded continuous g in that L² space. Therefore half E_0|L_n−1| tends to half E_{N(0,1)}|ℓ−1|=2Φ(μ/2)−1. It is the *full* likelihood that has this limit, not just an observed triangle test. This argument avoids assuming a uniform exponential moment for W_n itself.

## 3. Restore the exact nonlazy clock

On invariant Walsh grade k, discrete/Poisson multipliers are (1−2k/N)^t and b^k. For every fixed k their ratio tends to one. The total L² norm of each low-degree band is bounded by the Poisson chi-square estimate. For K<k≤N/2, both multipliers in absolute value are at most b^k; measure this tail at the earlier clock t−N to gain a factor at most exp(−4K) in squared norm, with uniformly bounded L² norm there. For k>N/2 the discrete high-grade sum tends to zero by the [cutoff proof's complement-isolated-vertices bound](https://github.com/eliottcassidy2000/each-problem/commit/d3c2a09646be9b6f06153ba61195b8ef321ed584); the Poisson high-grade sum is already covered by the earlier-clock tail. Let n→∞ and then K→∞. The two symmetrized likelihoods differ by o(1) in L² and therefore in TV. This removes the clock discrepancy even for arbitrary founder sequences.

Finally the exact score identity sum_i s_i²=(n³−n)/3−8 c_3 bounds E_n by 1/3. Since the preceding argument applies to any convergent subsequence of E_n, it also gives a uniform o(1) discrepancy from 2Φ(E_n e^(−4c)/(2sqrt(2)))−1 at the fixed window location. Transitive founders attain the maximum limit.

Archive lenses: [finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8) separate the score mode from exact path counts; [six-core discrepancy](https://github.com/eliottcassidy2000/math/commit/5f54ce5ced453b8557544722fcff231b98767be9) motivates checking which observer carries the full limiting information; [reverse-Markov max-gap](https://github.com/eliottcassidy2000/math/commit/0be63cfa6bd5b8628b9d816a9e2390bce6a2f2b0) distinguishes optimizing a mean from optimizing a whole profile. No absolute Hamilton-spectrum or Chan–Pak claim.
