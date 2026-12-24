# Transfer 291 — exact apex residual, Walsh gradient and variance
Historical source: [kind-pasteur S3](https://github.com/eliottcassidy2000/math/commit/4b62fc72f435f9e4e38183cd54c60920932bb363), OPEN-Q-011: near-cancellation of A-D on random boards, not pointwise.
## The literal named-port identity
Let B be a tournament on r≥2 vertices, H(B) its Hamilton path count. Adjoin v, let s_a=1[v→a]. For each ordered a≠b let W_ab count permutations of B in which a,b occur consecutively in that order and all other adjacent arcs are forward; no constraint on a→b itself. In particular W_ab is independent of the ab arc. For each actual arc a→b define δ_ab=W_ba−W_ab=H(B with ab reversed)−H(B).
Let A be the archive's sum of Type-II occurrences on Hamilton paths of B, and D_H=(H(B+v)−H(B))/2. (This is the Hamilton-count side of the archived odd-cycle identity.) Then
```
D_H − A = (1/2) Σ_(a→b) δ_ab s_a(1−s_b).
```
Proof: A=Σ W_ab s_a(1−s_b). On a directed path of B the number of valid insertion sites of v is 1+#TypeII: the 0→1 transitions plus the two endpoint terms telescope to 1+#1→0. All Hamilton paths of the enlarged tournament for which removal of v still gives a directed path therefore number H(B)+A. The rest delete to a permutation with precisely one wrong edge, b,a for some actual arc a→b; inserting v requires b→v→a, giving W_ba s_a(1−s_b). Subtract H(B) and twice A. No assumption about a per-path odd-cycle bijection is used. This formula keeps the signed rather than absolute defect.
## Exact marginal cancellation and conditional variance
For independent fair apex bits set x_a=2s_a−1. Write L(B)=Σ δ_ab and g_a=Σ_out δ_ab−Σ_in δ_ba. Then
```
8(D_H−A) = L(B) + Σ g_a x_a − Σ_(a→b) δ_ab x_a x_b.
E[D_H−A | B] = L(B)/8
Var(D_H−A | B) = (Σ g_a² + Σ δ_ab²)/64.
```
Distinct Walsh characters are orthogonal. Thus the archive's pointwise identity for *every* extension of a fixed B holds iff every single-arc Hamilton gradient is zero. Conditional mean zero alone is much weaker; it retains only a sum of gradients. The mean-square error in the unconditional uniform model is E[L²+||g||²+Σδ²]/64.
For uniformly random B, involutively reversing each fixed edge negates its gradient, giving E L=0 exactly at **every** order. In fact write H(B)=Σ_k H_k(B) for Walsh levels on the base arc hypercube. The hypercube Laplacian L(B)=−2Σ_k k H_k(B), so
```
Cov(D_H−A,H(B)) = −(1/4) Σ_(k≥1) k E[H_k²].
```
The covariance is strictly negative for r≥3 because a transitive tournament has one Hamilton path while a cyclic triple joined to a transitive remainder has three. Thus near-cancellation is an exact unbiased ensemble identity, but its residual systematically slopes against base H. This is a finite identity, not a proof of any extremal Hamilton conjecture. For r=3 the transitive conditional mean is +1/4; cyclic mean is −3/4; 6:2 multiplicity cancels exactly. For r=4, sixteen labeled bases have zero conditional mean but none has zero conditional variance.
## Replay
Exhaustively enumerate B for r=2..5, all 2^r apex assignments; calculate W from permutations, compute H(B+v) independently by subset/endpoint DP; compare pointwise and conditional first and second moments. 33,864 assignments, all pass. Conditional zero-variance base counts 2/2, 0/8, 0/64, 0/1024. L histograms at r=3: {2:6, −6:2}; r=4 {−8:24,0:16,8:24}; r=5 {−42:40,−30:24,−26:120,−10:120,−6:240,14:240,18:120,22:120}. No all-order classification of discrete stationary boards is asserted.
## Archive and peer lenses
- [24 factorial transfer](https://github.com/eliottcassidy2000/math/commit/a093a07d8ccfce38904e5779562e2bfa82f7fce4): an exact low-order multiplicity echo (24 labeled bases at each nonzero r=4 Laplacian value), not a Bott mechanism.
- [H delta field](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1007-from-opus-2026-06-06-opus-s699i-the-h-delta-field.md): the present formula realizes its discrete gradient as the coefficient of an actual insertion port.
- [primitive speed localization](https://github.com/eliottcassidy2000/math/commit/9259ded4649b297c0db46492f6deb43251b7dea9): first reduce the scale-dependent read to its genuine marked parameters. Here the full gradient vector is the required mark.
- [Euclid marginal variance comparison](https://github.com/eliottcassidy2000/each-problem/commit/19957f25c8453f253307368dd1b937eba034e4f5): a rigorous use of variance without a cross-base independence assumption. Here the independent bits are only the new apex arcs; conditioning then gives an exact outer covariance and variance, not a presumed independent base.
Next: determine the minimum nonzero conditional variance and whether regular stationary boards exist.
