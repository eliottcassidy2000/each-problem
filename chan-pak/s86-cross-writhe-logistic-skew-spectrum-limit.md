# S86 transfer: random cross-writhe on inflated regular founders has an exact logistic spectral limit

[Historical S86 Fibonacci interleaving](https://github.com/eliottcassidy2000/math/commit/3612d9a5f86e055287509f89760611480fceb34e). Its prose reverses the parity signs: F_{−n}=(-1)^(n+1)F_n, so odd-index Fibonacci is symmetric and even-index is antisymmetric. Its output itself records this correction. Here the signed tournament strand keeps genuinely antisymmetric information, not automatically a second reconstruction of Hamilton counts.

Let S be the real skew adjacency of a fixed k-site tournament: S_ab=+1 for a→b, −1 for b→a, diagonal zero. Inflate each site to b named vertices, and randomly order all kb physical vertices uniformly. The *cross-writhe* W_b counts forward minus backward arcs in this random order, counting only arcs between distinct named founder fibers, all pointing as in the founder. Internal fiber orientations are irrelevant. This is a marked observer, not ordinary unmarked writhe on the whole inflated tournament.

**Theorem.** If the founder is regular (S1=0), and ±λ_l i are its nonzero eigenvalue pairs, λ_l>0, then
```
W_b/b →_d W,    E exp(itW) = ∏_l (λ_l t)/sinh(λ_l t).
```
Equivalently W is a sum of independent symmetric logistic variables with respective scales λ_l/π. Its variance is Σ λ_l²/3, fourth cumulant 2Σ λ_l⁴/15. Consequently its excess kurtosis is exactly (6/5) Σλ_l⁴/(Σλ_l²)²; a normalized spectral participation statistic appears in a random signed-order observer. The entire limit determines the positive skew spectrum via its Taylor coefficients but no more. For two cospectral regular founders the limit is identical even when Hamilton counts differ.

## Proof

Assign each physical vertex independent uniform U_{ai}∈[0,1] and sort. Then
```
W_b=Σ_{a<b'} S_ab' Σ_{i,j≤b} sign(U_b'j − U_ai).
```
Here b' is a founder index, b the inflation size. For independent uniforms u,v, write sign(v−u)=g(u)−g(v)+h(v−u), g(u)=1−2u, h(d)=sign(d)−2d for −1<d<1. The periodic version of h is the centered sawtooth 1−2d for 0<d<1, with mean zero. The linear part sums to b Σ_a (S1)_a Σ_i g(U_ai), identically zero for regular founders. For nonregular founders this is the exact first projection, of variance b³||S1||²/3, dominant over the degenerate residual's order b².

In L² of the circle,
```
h(d)=(2/π)Σ_{j≥1} sin(2πjd)/j.
```
Let Z_{a,j}=b^(-1/2)Σ_i exp(2πijU_ai), and K=−iS, Hermitian with real eigenvalues ±λ_l and zeros. The first J frequencies of W_b/b are
```
Σ_{j=1}^J Z_j* K Z_j /(πj).
```
For each fixed J, multivariate central limit theorem gives independent limiting Z_j vectors of standard complex Gaussian coordinates (real and imaginary independent of variance 1/2). Orthogonality of integer trigonometric modes gives all their covariance entries, and the fibers are independently sampled. This independence is a limit assertion for the finite block sums, not independence of all physical pair signs.

To pass J→∞ uniformly in b, use the h-tail kernel. It has zero conditional mean in either argument, so any distinct unordered physical edges, including ones sharing one endpoint, have zero covariance for that tail. With binom(k,2)b² cross pairs, the variance of the normalized omitted tail is exactly binom(k,2)·(2/π²)Σ_{j>J}1/j², tending to zero. The limiting Gaussian quadratic series converges in L² for the same summable variance reason. Finite-frequency convergence plus uniform L² truncation proves the asserted distributional limit.

Diagonalize K by a fixed unitary. Complex Gaussian rotational invariance makes each squared modulus an independent Exp(1). A paired term for eigenvalues ±λ at frequency j has characteristic factor 1/(1+(tλ/(πj))²). Multiplying all modes and using the classical product sinh z/z=∏_{j≥1}(1+z²/(π²j²)) gives the formula. Expanding log(z/sinh z) at zero yields the variance and fourth cumulant. Since every even log-Taylor coefficient is nonzero (equivalently expand the infinite product and use ζ(2m)>0), equality of laws gives every Σ λ_l^(2m); Newton identities or the finite positive power-sum moment problem recover the multiset of nonzero λ_l. This reconstructs spectrum, not the physical labels or all directed motifs.

## Explicit 3→5 transition

For the cyclic triangle the only positive λ is √3, so W_b/b tends to one logistic variable of variance 1. For the symmetric cyclic five-tournament the two positive eigenvalues have squares 5+2√5 and 5−2√5 (diagonalize the circulant on fifth roots of unity). The limit splits into two independent logistic components, total variance 10/3, excess kurtosis (6/5)*(90/100)=27/25. For an odd-order doubly regular Paley founder, all (k−1)/2 positive λ are equal to √k, giving excess kurtosis 12/[5(k−1)]. This exact signed-observer transition is from one skew mode to a dominant plus a weak second mode, not a derivation of Chan–Pak or a classification of Hamilton heights.

Archive lenses:
- [Overlapping writhe panels and mixed quadratic marks](https://github.com/eliottcassidy2000/math/commit/74cd288084797a583a34c85cf92d1bf4800c4063): their ensembles randomize orientations; the present proof randomizes order for a fixed founder instead.
- [S62c Paley/interval spectral asymmetry](https://github.com/eliottcassidy2000/math/commit/9c4c304f52a8743f15b529ef99f5555f9f4c8588): equal spectrum weights minimize the logistic excess kurtosis, while concentrated weights increase it; no Hamilton extremum follows.
- [Strong-core Euler spectral product](https://github.com/eliottcassidy2000/math/commit/0bd8f4a740c3c30f6a8241411fd7043a0595dc91): the new product is a characteristic function sampling actual named cross contacts, not a closed-walk determinant.

Compare [the cospectral nine-founder theta difference](https://github.com/eliottcassidy2000/each-problem/commit/2ff4d2eec1b111475a4c071e7b262d6456a12e3a); spectral equivalence persists in this limiting writhe law, but does not annihilate its named sixth-order Hamilton correction.
