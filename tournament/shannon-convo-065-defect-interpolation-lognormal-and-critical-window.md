# C065: full fluctuation transition in the tournament-to-binary-matrix interpolation

Source: conversation lines 28008–28489, convex order of Hamilton path counts under missing/reciprocal defects. We resolve the limiting law for the entire interpolation and the critical defect window. The result is for independent unordered-pair choices, not exact integer-spectrum coverage.

## 1. Exact mixed Walsh basis

At each unordered pair e independently put (s_e,δ_e)=(±1,0) with probabilities (1−θ)/2 each, or (0,±1) with probabilities θ/2 each. For i<j set A_ij=(1+s_e+δ_e)/2 and A_ji=(1−s_e+δ_e)/2. Thus θ=0 uniform tournament, θ=1/2 independent fair off-diagonal binary matrix, θ=1 symmetric fair graph. The three local functions 1,s,δ are orthogonal; s² and δ² have expectations 1−θ and θ. This continues to give a valid expansion at the degenerate endpoints (zero-norm modes may be discarded).

H is the number of directed spanning paths, μ=E H=n!/2^(n−1), Z_n=H/μ. Expand each path's arc product. A nonzero edge support must be a linear forest F of d edges in r nonempty paths. Mark each edge as orientation s or defect δ. A marked monomial survives iff each constituent path has an EVEN number of s-marks, since reversing that path changes precisely the s signs. Contract the r paths, giving (n−d)! orders and 2^r orientations. The exact normalized coefficient is
```
ε 2^r/(n)_d
```
where ε is the product of traversal signs on s-edges only (independent of which traversal is chosen). This is the mixed-defect extension of the ordinary even-path forest formula. All other monomials have zero coefficient.

The sum of variances of all s/δ markings on a path of length l is
```
p_l(θ)= sum_(a even) binom(l,a)(1−θ)^a θ^(l−a) = [1+(2θ−1)^l]/2.
```
In particular p_1=θ and p_2=(1−θ)²+θ². Counting named forests by ordered lengths and quotienting reversals and component permutations gives
```
Var Z_n = Σ_(d≥1,1≤r≤min(d,n−d)) 
  2^r (n)_(d+r)/(r! (n)_d²) 
  Σ_(l_1+...+l_r=d, all l_i≥1) ∏ p_(l_i)(θ).
```
Here (n)_d falling factorial. This is an exact finite polynomial for the entire variance at every n and θ. Independent direct pair-of-permutations calculation checks all n=2,...,6, θ=0,1/4,1/2,3/4,1 (25 exact rational tests): for two paths sharing a same-direction arcs and b oppositely directed unordered pairs, their normalized two-indicator expectation is 2^a(2θ)^b. At n=6 the relative second moments at 0,1/2,1 are 58/45,1631/720,295/72 respectively (variance obtained by subtracting one).

## 2. A uniform lognormal law, including the symmetric and independent-matrix endpoints

For every fixed θ∈[0,1], and indeed θ_n→θ,
```
Z_n ⇒ exp(√(2θ) G − θ),  G standard normal,
E Z_n² → exp(2θ),  Var Z_n → exp(2θ)−1.
```
At θ=0 the limit is the constant 1. This is a statement about the actual path count, not just its moments or convex ordering.

Proof of summable support control. Put k=d−r. Then
```
(n)_(d+r)/(n)_d² = (n−d)_r/(n)_d ≤ (n)_r/(n)_d = 1/(n−r)_k ≤ 1/k!.
```
The number of ordered length compositions is binom(r+k−1,k) ≤ 2^(r+k), and p_l≤1. Hence the variance contribution of (r,k) is bounded by 4^r 2^k/(r! k!), summable independently of n,θ. At each fixed k>0 the ratio is O(n^−k), while k=0 consists of r disjoint singleton edges, with only δ labels allowed, and its variance tends to (2θ)^r/r!. Dominated convergence proves the second moment result.

For the full law compare to the real product
```
Q_n=∏_(e) (1+2δ_e/n).
```
Its matching monomial coefficient is (2/n)^r, compared with 2^r/(n)_r for Z_n. Their squared difference tends to zero after summing all fixed-r matchings since their ratio tends to 1. For fixed r the number of r-edge supports which are not a matching is O(n^(2r−1)), so their total product variance is O(n^−1). Product degree tails are uniformly summable because binom(binomial(n,2),r)(4θ/n²)^r≤2^r/r!. The preceding forest tail bound gives uniform summability for Z_n as well. Hence E|Z_n−Q_n|²→0. For n>2 all factors of Q_n are positive. Taylor with bounded δ gives
```
log Q_n = (2/n)Σ δ_e − (2/n²)Σ δ_e² + O(1/n).
```
The first sum converges in law to N(0,2θ) by the triangular-array bounded-summand CLT, the second converges in probability to θ by independence. The continuous mapping theorem and the L² approximation finish the proof. This explicitly identifies a multiplicative defect effect that persists even at a fixed tiny θ.

## 3. Sharp critical interpolation window θ_n n→λ in [0,∞)

At this scale the tournament score wedge and additive defect edge both contribute:
```
√n (H/μ−1) ⇒ N(0, 2+2λ).
```
The two independent Gaussian sources have variances 2 and 2λ. In particular the transition from concentrated tournaments to the order-one lognormal law begins at defect probability 1/n, not at 1/n².

Proof with a uniform L² error. Assume θ_n≤C/n. If a forest has r paths and k=d−r, at least s=max(r−k,0) paths are singletons. Its composition contribution is ≤θ_n^s. For k≤n/4, r≤n/2 by support size, so 1/(n−r)_k≤(4/n)^k. Thus the grouped variance is bounded by 4^r 2^k/r! times (4/n)^k(C/n)^s, and k+s≥max(k,r). Except (r,k)=(1,0),(1,1) this is at least two; fixing any n0>max(16,2C) shows the sum of those groups is O_C(n^−2), by factoring out n^−2 and summing the resulting geometric k-tail and factorial r-tail. For k>n/4 the global 4^r 2^k/(r!k!) bound has superpolynomially small sum. These estimates justify dropping all higher forest terms in √n scale. In (1,1), the δδ wedge terms have variance O(θ_n²/n), and the mixed sδ terms vanish.

Let X_e,Y_e be independent symmetric Rademachers and B_e independent Bernoulli(θ_n); represent s_e=X_e(1−B_e), δ_e=Y_e B_e. The surviving orientation-wedge sum differs in L² from the all-X wedge sum by O(θ_n/n) in squared normalized norm, because each of the orthogonal wedge monomials is altered with probability ≤2θ_n. The pure X wedge has coefficient ±2/(n)_2, variance 2(n)_3/(n)_2²~2/n and its standardized version converges to a Gaussian by the [shared-edge pairing moment proof](https://github.com/eliottcassidy2000/each-problem/commit/dbdce77d072cc635e61a7f04f543df29af690c48). It is independent of every δ_e. Meanwhile √n(2/n)Σδ_e has variance 2nθ_n(1−1/n)→2λ, each summand bounded by 2/√n, so has Gaussian limit (degenerate zero if λ=0). Orthogonality and the proved error complete the joint-scale limit. This does not apply to arbitrary adversarial or dependent defects.

## 4. Archive bridges and scope

- [Degree-dependent moment extraction](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033): full-tail control, not just a finite low-degree bank.
- [Finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114): the defect product's logarithm is the actual additive read of its leading fluctuations.
- [Two missing rows and endpoint compaction](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/tournament_two_missing_rows_second_moment_compaction_20261209.md): orientation and defect coordinates must be retained before averaging.
- Peer [four-mode half-converse audit](https://github.com/eliottcassidy2000/each-problem/commit/2b1be0d1c8ff46e52ab9dba3193e81a5dbb53f41) separates real and imaginary symmetry rather than claiming independent hidden modes. Here independence at the critical scale is justified by the explicit disjoint source coupling.

Next test: compute a quantitative local limit (lattice point probabilities) for the pure tournament and the O(1/n) defect window; weak convergence and convex order do not certify any particular odd integer is attained. Chan–Pak remains open.
