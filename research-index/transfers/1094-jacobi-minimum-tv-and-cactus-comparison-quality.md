# Pass 1094 — Exact negative-rung norm and an honest comparison-quality predictor

Source [Kind-Pasteur March 22 S20bm](https://github.com/eliottcassidy2000/math/commit/ebcf4a319bfd6455af6001f325c793055c83aa6e), index 830/raw 831. The source proposes an effective size obtained from the number of compared pairs, and an effective base obtained from binary channel entropy. Neither is sufficient to predict the score decoder's accuracy: topology and a specified statistical channel matter. For example 20 teams with 10% of games gives (1+sqrt(153))/2≈6.68, not the source prose's 4.8. A binary symmetric channel of correctness 0.9 has capacity 1−h₂(0.1)≈0.531 bits and effective alphabet 2^capacity≈1.445; this capacity statement does not imply a universal score reconstruction tariff. The final examples in the source do not even use the adjusted base when evaluating f.

## 1. A literal predictor on every incomplete cactus schedule

Let G be a known undirected comparison graph, n vertices, m edges, independent fair true edge orientations, independent symmetric flips with correctness p≥1/2. Observe **only the named outdegrees of the noisy orientations**, not individual noisy edges. If G is a cactus, with simple cycle lengths l_1,…,l_c, then for noiseless observations:
- The exact score fiber size is 2^K, where K is the number of coherently directed cycles in the observed orientation.
- K is a sum of independent Bernoulli(2^(1−l_i)) variables. Thus conditional entropy in bits, averaged over scores, is sum 2^(1−l_i).
- The minimum expected number of erroneous decoded observed edges is E=sum l_i 2^(−l_i).
- The optimal probability of reconstructing every observed edge correctly is prod (1−2^(−l_i)).

Proof: two orientations with identical named scores differ on a balanced directed subgraph of the first, decomposable into directed simple cycles. In a cactus these are precisely the disjoint-edge cyclic blocks; any coherent cycle can be reversed independently, and no other edges differ. Conditional uniformity follows from the uniform prior. For coherent cycles both directions are equally likely, each of their l_i edges has error 1/2, and the full exact reconstruction probability is 2^(-K). Average over independent blocks.

For noisy comparisons the noisy orientation remains uniform. Conditional on a noisy edge bit Y and score vector Z, the true bit X has law of an independent symmetric reversal of Y. In particular Pr(X=1|Z)=(1−p)+(2p−1)Pr(Y=1|Z). Hence the **exact** minimum expected true-edge error is
```
m(1−p)+(2p−1) Σ_i l_i 2^(−l_i).
```
Unobserved pairs are independent of Z; if predicting the whole tournament add (binom(n,2)−m)/2 to that error. This separates structural ambiguity from channel noise, with no entropy interpolation.

Same n, m and even degree sequence can have different performance: bouquet of C3 and C5 vs bouquet of two C4, each n=7,m=8, degrees (4,2,2,2,2,2,2). Their ambiguity entropies are 5/16 vs 1/4 bits, optimal noiseless expected errors 17/32 vs 1/2, all-edge recovery probabilities 217/256 vs 225/256. Such examples extend: fix c cycles and a total edge budget m≥3c. Among connected cacti with such parameters, expected error E is maximized by c triangles with remaining edges as bridges; minimized by using every edge in a cycle and balancing lengths as equally as possible. Indeed l·2^(−l) decreases for integers l≥3 and has positive second difference (l−2)/2^(l+2) in the forward convention; moving an edge from a longer to shorter cycle decreases the sum whenever lengths differ by ≥2. Both endpoints realized by bouquets plus bridges; their n is necessarily m−c+1. For any fixed p>1/2 this gives an exact structural accuracy interval instead of a universal effective-n scalar. It is a cactus result, not a ranking guarantee under general latent utility priors or a tournament Hamilton theorem.

Exact enumeration: 45 bouquet schedules (one cycle l=3..10 with 0..2 root bridges; two cycles 3≤l≤r≤6 with 0..1 bridges; three triangles), 44,552 orientations. Group by named score tuple; store fiber count and number of 1-bits for each edge. Sum min(ones,zeros) over edges and fibers, sum count·log₂(count) over fibers and count distinct score vectors. The three resulting quantities normalized by 2^m match the formulas exactly.

## 2. Complete the previous Gamma-level problem, all negative rungs and all degrees

Continue [pass 1093](https://github.com/eliottcassidy2000/each-problem/commit/b3b8d83b99c3ed167536fdae251091feb2cd9980). Put 1<n<3/2, a=n−3/2, s=2a+1=2(n−1)∈(0,1), and f=f(n)=Γ(a)/(√πΓ(a+1/2))<0. Write V_m for its minimum-TV measure on [0,1] matching moments through degree m. The exact result is
```
V_m(n) = −f(n) [2 m!/(s)_m − 1],       m≥0.
```
At n=1 this extends to V_m(1)=2m (m≥1), V_0=0. In particular the leading constant for the exponent 3−2n=1−s is −2 f(n) Γ(s). This supplies an explicit finite extremizer as well as the limiting norm. It is consistent with the ground-rung DCT and beta-equilibrium approaches from Klein, Euler, Hadamard, Ramanujan and Lagrange in today's discussion (ground-rung reference: [Lagrange proof](https://github.com/eliottcassidy2000/math/blob/b063297315bfa94b80800555ce737bc5f6e565fa/research/cayley-dickson-ground-rung-exact-signed-moment-budget.md)).

### Gaussian quadrature and an attaining polynomial

Use the finite-part formula L(p)=fp(0)+∫((p(t)−p(0))/t)ν(dt), ν(dt)=t^a(1−t)^(-1/2)dt/π. Change t=1−u² and extend evenly to (−1,1); then ν corresponds to μ(du)=(1−u²)^a du/π. Let J_m be the symmetric Jacobi polynomial of degree m for this measure, normalized J_m(1)=1. Its m simple internal zeros u_i and positive Gaussian weights w_i integrate polynomials through degree 2m−1. To recall why: divide by J_m; orthogonality kills the quotient and interpolate the remainder at the roots, with positive weights obtained by integrating each squared Lagrange basis polynomial. The zeros are simple and internal by the usual sign-change argument: otherwise multiply the factors for the internal sign-changing roots to contradict orthogonality.

For p degree at most m, the quotient [p(1−u²)−p(0)]/(1−u²) has degree at most 2m−2, and therefore
```
L(p) = (f−W)p(0) + Σ_i [w_i/(1−u_i²)] p(1−u_i²),
W=Σ_i w_i/(1−u_i²).
```
This is already a signed atomic receipt with TV W+(W−f)=2W−f. It is optimal because it has a matching polynomial p_m(t)=2 J_m(sqrt(1−t))²−1 of degree m, p_m(0)=1, p_m(1−u_i²)=−1, and |p_m|≤1. For completeness, the Jacobi equation is (1−u²)J''−(2a+2)uJ'+λJ=0, λ=m(m+2a+1)>0. This follows from the Rodrigues formula below or integration by parts in the self-adjoint differential equation. The quantity J²+(1−u²)J'²/λ has derivative (4a+2)uJ'²/λ≥0 for u≥0, so |J(u)|≤J(1)=1, and parity covers u<0. When a>−1/2 this is strict at internal points except that J=0 can occur; indeed the energy strictly increases on any interval of positive length in (0,1). Consequently the only possible support of an optimal signed measure is exactly 0 and the transformed zeros, and the weights are unique by a Vandermonde system on distinct sites. The m=0 case has the single mass f at 0. For a=−1/2 the same quadrature bound and polynomial still attain equality (J_m is Chebyshev); the extra possible extremal sites are forced to zero by the full moment equations, as peers showed.

### Evaluate W without numerical zeros

Since 1−J_m(u)² vanishes at the two endpoints, Gaussian exactness gives
```
W=∫ (1−J_m(u)²)/(1−u²) μ(du)
 =∫ (1−J_m(u)²)/(1−u) μ(du)
 =∫ (1−J_m(u))/(1−u) μ(du).
```
The second equality uses evenness; the third uses orthogonality against (J_m−1)/(1−u), degree m−1. Substitute z=(1−u)/2. For a>0, Rodrigues gives the normalized polynomial P_m(z)=J_m(1−2z):
```
P_m(z)= [z^(−a)(1−z)^(−a)/(a+1)_m] (d/dz)^m [z^(m+a)(1−z)^(m+a)].
```
Then m integrations by parts, with endpoint terms zero, show
```
∫_0^1 P_m(z) z^(a−1)(1−z)^a dz
 = m! B(a,m+a+1)/(a+1)_m
 = B(a,a+1) m!/(2a+1)_m.
```
The difference 1−P_m removes the endpoint singularity, so this identity for the *difference integral* continues to a>−1/2, including negative a. It follows that
```
W=(4^a/π) B(a,a+1)[1−m!/(2a+1)_m]
 = f(n)[1−m!/(s)_m],
```
where Gamma duplication gives the last step. The minimum norm 2W−f is exactly the displayed formula. At a=−1/2 take the continuous limit (for m≥1, f(n)≈−2(n−1), (s)_m≈s(m−1)!). Stirling now gives V_m/m^(1−s)→−2fΓ(s). The finite solution is stronger than the limiting beta energy; both agree by Gamma identities after converting the exponent notations (the beta-energy exponent is 1−s).

Exact replay: for n=1+2^(−k), k=2,..,8 and degree m=1,..,24 (168 cases), generate J by its differential equation, with top coefficient 1 and lower coefficients via
`c_j=−(j+2)(j+1)c_(j+2)/(m(m+s)−j(j+s))`, then normalize by sum of coefficients. Square and replace u² by 1−t. Evaluate L(p_m)/f with exact rational normalized moments (a)_j/(a+1/2)_j, using binomial finite differences for powers of 1−t. Every value equals 2m!/(s)_m−1. No numerical Gamma evaluations or root-finding used.

Three further archive lenses:
- [Hadamard's modular score cactus saturation and theta defect](https://github.com/eliottcassidy2000/math/blob/dfab5d0e7517e9d3114f5345c1d9ddc934cd612d/research/hadamard-modular-score-cactus-saturation-and-theta-defect.md) determines maximum fiber, not the new average decoder risk.
- [Named anti-converse score-erasure unbalanced cactus](https://github.com/eliottcassidy2000/math/blob/dfab5d0e7517e9d3114f5345c1d9ddc934cd612d/research/named-anticonverse-score-erasure-unbalanced-cactus-sharp-budget.md) illustrates why recovering named comparisons requires the actual carrier rather than scalar rank.
- [THM-3065 reciprocal beta contiguous Hankel wall](https://github.com/eliottcassidy2000/math/blob/dfab5d0e7517e9d3114f5345c1d9ddc934cd612d/01-canon/theorems/THM-3065-reciprocal-beta-gap-contiguous-hankel-wall.md) suggests lifting moment signs to a positive Gram/quadature structure; the new exact TV formula uses an extremal polynomial, not just a determinant.

No universal effective-n diagnostic, fractional tournament, or global open-conjecture proof follows. Next: quantify the exact risk on the first noncactus theta family; for the finite-part measure, recover asymptotic distribution of transformed Gaussian nodes with their optimal signed masses.
