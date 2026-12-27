# Transfer 941 — Exact score/kurtosis orthogonality and the first joint correction

Source [Kind-Pasteur S14](https://github.com/eliottcassidy2000/math/commit/33588653d5511c9e8bc1a3caf54e27a6273622b6). It proposes a two-parameter predictor H from score regularity and fourth spectral moment. Its empirical near-zero unconditioned correlation with kurtosis is actually exact at all orders, and the first centered interaction has a nonzero exact value.

Let T be a uniform labeled tournament on n≥4, S its ±1 skew adjacency, s=S1, and
```
Y=H/(n!/2^(n−1)),
A=||s||²−n(n−1),
B=tr(S⁴)−n(n−1)(2n−3).
```
These use signed score rather than unscaled ordinary outdegree. The displayed centering constants give E A=E B=0.

## 1. Spectral regression has zero additive coefficient, exactly

Under diagonal sign switching S→DSD, every fixed Hamilton vertex order admits precisely two of the 2^n sign choices that make all its arcs point along the order (solve successive sign products along that spanning path). Hence E_switch Y=1 for every switching orbit, not just in the uniform average. All spectral invariants are switch-invariant. Therefore for every function F of the full skew spectrum, E[Y F]=E F, whenever finite. In particular Cov(Y,B)=0. Under switching, E_switch A=0 by cancellation of all nonconstant two-sign monomials. Thus Cov(A,B)=0 as well.

The optimal additive linear regression on 1,A,B is precisely
```
Y_hat=1−A/[n(n−1)].
```
Proof: A is the sum of signed two-edge wedges, of coefficient magnitude 2, so Var A=2n(n−1)(n−2). The corresponding coefficients of Y have magnitude 2/[n(n−1)] and opposite sign, so E[Y A]=−2(n−2). This gives the displayed coefficient. No extra linear term in B improves it. A high empirical absolute correlation is not the same as explained variance: exact labeled census at n=7 gives relative Var(Y)=262/1008 and score-projection R²=120/131≈.91603, not .96. At n=5,6 the score-projection R² are 18/19 and 12/13. Conditional or interactive predictors can nevertheless see a different effect from an additive predictor.

## 2. Conditional variance reveals the missing second register

The switching expansion of A is
```
A(DSD)=−2Σ_(i<j)(S²)_ij d_i d_j.
```
These distinct sign characters are orthogonal, hence the exact conditional variance is
```
E_switch A² = 2[tr(S⁴)−n(n−1)²]
             = 2[B+n(n−1)(n−2)].
```
Thus the spectral moment does not move the conditional mean of the signed score energy, but exactly fixes its conditional second moment. Averages over switching orbits therefore hide real heteroscedasticity. This is stronger than observing uncorrelated scalar quantities.

For completeness, B is the sum of 8 times each undirected simple four-cycle's cyclic sign product, with either direction giving the same sign. The other length-four closed walks involve repeated edges and contribute the constant n(n−1)(2n−3). The distinct cycle monomials are orthogonal, giving E B²=64·3 binom(n,4)=8(n)_4. Consequently E[A² B]=2E B²=16(n)_4. Also E[A B²]=0 by the same orbit conditional mean argument.

## 3. A concrete nonzero interaction after projecting out the score term

Define the centered interaction
```
F=A·[B−8(n−3)].
```
It is orthogonal to 1,A,B: E AB=0, E[A²B]/E[A²]=8(n−3), and E[AB²]=0. Yet its exact Hamilton moment is
```
E[Y F] = 32(n−4).
```
In particular for every n≥5 the interaction makes a genuine additional least-squares improvement. This is not a deterministic two-parameter reconstruction of individual H.

Proof via literal Walsh monomials. Use oriented wedge product S_ab S_bc (independent of reversing the path). A contributes coefficient −2 per undirected wedge; B contributes +8 per geometrically oriented undirected four-cycle. A Hamilton Walsh coefficient for a single simple even-length path of ℓ edges is 2/(n)_ℓ times its oriented sign product, since its two traversals can be treated as one block in each permutation. For any edge set containing a cycle the Hamilton coefficient vanishes, since a Hamilton path cannot include that edge set.

When multiplying a wedge and four-cycle, the only possible matching terms in the Hamilton expansion are:
1. Two shared edges: the wedge is a consecutive subpath of the cycle, leaving its complementary two-edge path. Orientation sign is positive. There are four wedges per cycle. Contribution −16·2/(n)_2·4·3 binom(n,4)=−16(n−2)(n−3).
2. One shared edge and one outside edge incident at its endpoint: deleting the shared edge and adding that outside edge yields a four-edge path on five vertices. Orientation sign is negative because the added edge is traversed oppositely. There are 8(n−4) such wedges per cycle. Contribution +16·2/(n)_4·8(n−4)·3 binom(n,4)=32(n−4).
3. Zero shared edges leave a cycle and cannot contribute. Other one-edge overlaps have a repeated site or branching, not a path.

Therefore E[YAB]=−16(n−2)(n−3)+32(n−4). Subtracting 8(n−3)E[YA] cancels the entire two-edge term and leaves the displayed four-edge moment. This is an explicit named interaction, rather than a fitted residual coefficient.

Exact labeled replay at n=4,5,6 (64+1024+32768=33,856 boards):
```
n   E[YA]  E[YAB]  E[A²]  E[A²B]  E[YF]
4    −4      −32      48      384      0
5    −6      −64     120     1920     32
6    −8     −128     240     5760     64
```
All runs also checked E[YA] and E[YB] against the formulas using exact Hamilton subset counts and integer signed-matrix squares. These are unconditional labeled moments; no sampling of regular boards or noisy empirical regression was used.

## 4. Archive guardrails

The [preceding all-order commutant and quartic result](https://github.com/eliottcassidy2000/each-problem/commit/49a868c7758102ad3b968a6225887a030cca869e) refutes the source's minimizer iff H-maximizer principle at n=9 beyond its circulant sample. The new result explains why a spectral term can be informative via interaction even though its global linear coefficient is exactly zero. The Cartan commutator itself detects score spread, not Hamilton count; for antisymmetric S,T, [S,T] is antisymmetric, and [skew,symmetric] is symmetric. This is a closure statement in the matrix algebra, not a gauge explanation of prediction accuracy.

Archive lenses: [Hamiltonian Walsh needle stalk](https://github.com/eliottcassidy2000/math/blob/42aae93ff73d3df000d972123bb689e5d9921935/01-canon/theorems/THM-848-hamiltonian-path-walsh-needle-stalk.md), [switch-refreshed Hamilton gap](https://github.com/eliottcassidy2000/math/blob/42aae93ff73d3df000d972123bb689e5d9921935/05-knowledge/results/hadamard_switch_refreshed_hamilton_exact_gap_from_176_20261211.md), and [signed C4 Gram moment](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/01-canon/theorems/THM-2501-switching-fourth-moment-signed-c4-and-gram-energy.md). Weil's [exact switch-boundary energy](https://github.com/eliottcassidy2000/each-problem/commit/87443b3a989f943e020d5e359f0fe9c536315b8e) complements the single-path coefficient here by keeping an entire boundary sector. The mixed-moment identity is an exact observable interaction; it does not settle H extremality or any open prime conjecture.
