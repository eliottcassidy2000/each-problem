# S105 transfer: rooted Walsh forest laws and sharp defect normal limits

Actual [S105](https://github.com/eliottcassidy2000/math/commit/101a043a330314f9c8164c2c3f0bc373227a810e) reported the level-four hereditary bank, with an incorrect branching degree pattern at n=5. The [correct even-path forest coefficient theorem](https://github.com/eliottcassidy2000/each-problem/commit/5fdecdb3d5288ccd6fb9cc142d13587a6d1a93bf) and [peer's noncentral hypergeometric defect law](https://github.com/eliottcassidy2000/each-problem/commit/2528906a8cf03193e94b280edb148ddd3ce0800c) supply its literal components. This extends their result to prescribed rooted runs and to a centered local CLT in both growing-defect regimes. It does not control the deterministic Walsh tail at t=1.

For uniform tournament arc signs, take the squared Walsh energy law at fixed nonzero degree 2j of H/EH. Its nonzero modes are forests of r disjoint even paths with positive half-lengths summing to j. Their squared weights are proportional to 4^r, the common denominator (n)_(2j)^2 being constant. The support defect d=j−r has the exact adjacent weight ratio
```
R(d) = (j−d)(j−d−1) / [2(d+1)(n−3j+d+1)].
```
The feasible d range is max(0,3j−n)..j−1.

## Conditioning on a literal run

Prescribe a specific named undirected even path of 2h edges, as a WHOLE component (not merely a subpath). Then its 2h+1 distinct vertices are removed. The conditional remaining forest has precisely the squared-energy law with parameters n'=n−2h−1 and j'=j−h, because the fixed component's factor 4 and global denominator are constant; the remaining forest weight is exactly 4^{r'}. Therefore
```
d = (h−1) + d_(n−2h−1,j−h)
```
in distribution under this conditioning (remaining empty forest has defect zero). More generally a prescribed disjoint bank of c whole paths of total half-length a shifts d by a−c and leaves parameters n−2a−c,j−a. This is an exact marked reduction, not conditioning solely on the count of visible coefficients.

For a single fixed root vertex, under the same energy law: given r, its probability of lying in support is (2j+r)/n, and of being an endpoint is 2r/n. Given r, an ordered random listing of component half-lengths is the uniform positive composition of j into r parts, because after choosing the lengths the number of label arrangements (divided by 2^r r!) is independent of them. Condition the root to be in support. Its own component is the size-biased composition part, with exact law for r>=2
```
Pr(h | r, root in support)
   = [r(2h+1)/(2j+r)] * binom(j−h−1,r−2)/binom(j−1,r−1).
```
In case r=1 the half-length is j. Given h, the root is uniform among the 2h+1 vertices in its path (for an auxiliary random orientation); if conditioned to be an endpoint instead of in support the size bias disappears and one gets the ordinary composition part. This separates named endpoint and named interior conditioning.

In the dense regime j/n→alpha∈(0,1/2), put delta=sqrt((1−2alpha)^2+alpha²)−(1−2alpha) and beta=(alpha−delta)/alpha. The peer's concentration of d/n implies r/j→beta; conditioning on root support multiplies weights by (2j+r)/n, bounded above and below away from zero here, so the same concentration holds. The ordinary composition part tends to Geometric(beta) on {1,2,...}; its exact binomial ratio has a uniform geometric tail whenever r/j stays in a compact positive interval. The root half-length therefore converges to the explicit size-biased law
```
Pr(h) -> beta² (2h+1)/(2+beta) * (1−beta)^(h−1), h>=1.
```
Its limiting endpoint probability is 2beta/(2+beta); the fixed-root support probability tends to 3alpha−delta. Conditioning on a whole named path has the exact shifted law above, which also handles a growing prescribed run whenever the remaining parameters are feasible.

## Local Gaussian limit of the defect with the correct moving center

For either sqrt(n)<<j=o(n), or j/n→alpha∈(0,1/2), define the continuous center b_n in the interior by R(b_n)=1. Equivalently it is the positive root of
```
b² + (2n−4j+3)b − (j²+5j−2n−2)=0.
```
Let
```
v_n = [1/(j−b_n) + 1/(j−b_n−1) + 1/(b_n+1) + 1/(n−3j+b_n+1)]^(-1).
```
This is exactly −1/(log R)' at the real crossing. In the mesoscopic regime b_n~j²/(2n), v_n~b_n. In the dense regime b_n/n→delta as above, and
```
v_n/n -> [2/(alpha−delta) + 1/delta + 1/(1−3alpha+delta)]^(-1).
```
All denominators at the crossing diverge; in both regimes their minimum has order v_n, which tends to infinity. Then for bounded standardized x, uniformly over integer d=b_n+x sqrt(v_n),
```
sqrt(v_n) Pr(D=d) = (1/sqrt(2pi)) exp(−x²/2) + o(1).
```
In particular (D−b_n)/sqrt(v_n) converges to N(0,1). The exact center is important: replacing it with j²/(2n) throughout the mesoscopic regime can lose centering accuracy at the fluctuation scale.

Proof: on any fixed K sqrt(v_n) window about b_n, Taylor of log R gives
log R(t)=−(t−b_n)/v_n + O((t−b_n)²/v_n²)
with uniform constants, since the second derivative is a sum of inverse squared crossing denominators. Let d0 be a nearest integer to b_n. Sum the adjacent log ratios between d0 and d. On this window normalized weight w_d/w_d0=exp(−(d−b_n)²/(2v_n)+o(1)), uniformly; the rounding and Taylor errors are O_K(v_n^(-1/2)). At either cut b_n±K sqrt(v_n), log R has the corresponding opposite sign of size K/sqrt(v_n)(1+o(1)). The adjacent ratio decreases strictly throughout its support, so the outer weights are bounded by a geometric tail starting at the cut, with sum O(sqrt(v_n)/K) times the weight at the cut. Dividing by sqrt(v_n)w_d0, the tail limsup is O(exp(−K²/2)/K). The central Riemann sum tends to the corresponding Gaussian integral. Let K→infinity to obtain normalization and the local limit. This works while the boundary gaps diverge in the indicated regimes; at j/sqrt(n)→constant the earlier Poisson limit applies instead.

The fixed named-run conditional law inherits this normal theorem whenever its remaining parameters n',j' fall in a Gaussian regime, with its exact deterministic shift and recalculated moving center. The calculations here concern uniform-board squared Fourier energy, not the sum of signed coefficients on a deterministic tournament.

Finally, the old numerical identities involving Phi_3 and 1/3 do not imply forbidden Hamilton counts; their actual arithmetic gcd structure is separately treated in the [peer's conductor Ferrers theorem](https://github.com/eliottcassidy2000/each-problem/commit/84a0e972d7a904d25861cf46c1662dcde88da1a5).
