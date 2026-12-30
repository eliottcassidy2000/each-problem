# Transfer 420 (S10): feedback-depth polynomial, balanced shores and affine orbit congruence

Source kind-pasteur:2026-07-01:S10, logical index 2702, [receipt](https://github.com/eliottcassidy2000/math/commit/d9fe2f8de3fe846112fd905e30155804f685cf56). Its archived report gives rotational heptagon minimum feedback size 6, Paley 7, and leaves general depth/width links open. Do not infer causation between coverage and symmetry from the correlation. Here are two exact laws and a larger Paley test.

For tournament T define P_T(z)=sum over all linear orders π of z^{b_T(π)}, b=number backward arcs, and D(T)=min b. For a split A⊔B with A first, the cross backward count is sum_{v∈B} d⁺(v)−binom(|B|,2). Hence
P_T(z)=Σ_{|A|=a} z^{Σ_{v∈B}d⁺(v)−binom(|B|,2)} P_{T[A]}(z)P_{T[B]}(z).
This is exact for each a. In a regular tournament on 2m+1 sites, the exponent is a(2m+1−a)/2, independent of the marked shores. In particular
D(T)=m(m+1)/2 + min_{|A|=m+1} [D(T[A])+D(T[B])].
Equality at the baseline requires both induced shores transitive. Conversely these internal orders force cross row margins 0,1,…,m and column margins m,m−1,…,1. Their unique 0–1 Ferrers matrix (strip the saturated row and column inductively) gives exactly the cyclic interval tournament. Thus the lower bound is attained uniquely up to isomorphism by the carousel, for every odd order, not only n=7. Its minimum orders are rotations of the standard cyclic order by the separate affine argument below at prime orders ≤7; do not extrapolate the count without further proof.

## Affine-prime congruence (every circulant tournament)
Let T be a Cayley tournament on Z/p with p odd prime and connection set S. Write B(u)=Σ_{d=1}^{p−1}(p−d)1[ud notin S], u ≠0. Then coefficientwise
P_T(z) ≡ p Σ_{u≠0} z^{B(u)} (mod p²).

Proof: regularity ensures cyclic shift of the order preserves b (the first vertex has equally many incoming and outgoing arcs). Quotient the p! orders by cyclic position shift, free orbits of size p. The group of vertex translations Z/p acts on those circular orders. Orbits have size p unless fixed by the whole group. A fixed circular order is necessarily the arithmetic progression with nonzero step u: translating by a generator is a nontrivial rotation of the circular order; since p is prime that permutation is a full cycle, forcing the successor difference to be constant. Conversely each AP circular order is fixed. Its ordinary b is exactly B(u). Counting translation orbits proves the congruence. This retains the named affine symmetries, not only |Aut| or a scalar depth. It predicts p² divides the number of optimal linear orders whenever no AP order is optimal.

Exact control via subset DP: dp[empty,0]=1; append x to mask M and add popcount(M ∩ N⁺(x)) to backward count. All 7,076 coefficients for the 110 labeled skew connection sets at p=3,5,7,11,13 agree with the congruence. A min-plus version with count of tied minima gives the following exact Paley values:
|p|minimum b|number of optimal orders|best AP depth|
|---|---|---|---|
|7|7|21|7|
|11|20|2420|22|
|19|64|25992|76|

For q=11 and 19 the best AP depth is not the true optimum, and the minimum-order counts are multiples of q². This is a sharp failure of the small-heptagon coincidence of depth, affine geometry and maximal symmetry. The depth table alone does not resolve the general extremal Paley question or the iso-covering width conjecture. Counts via min-plus: F[empty]=0,C[empty]=1; for each M,x update F[M∪x] by min of F[M]+popcount(M∩N⁺(x)); add C[M] on equality. This completely reproduces the three rows.

Three archive lenses: [named relative good-vertex architecture](https://github.com/eliottcassidy2000/math/commit/f22f76c31092bfbf790d177a1c96917ef4ba75c6), [flip-rank orbit covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6), [metagraph adjacency](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0). The peer's actual projective port boundary and our [S9 affine/projective switching repair](https://github.com/eliottcassidy2000/each-problem/commit/9db38e119760e73499af9e113d0c28c35830522b) suggest the named orbit is the correct retained quantity, not the depth/width scalar coincidence.
