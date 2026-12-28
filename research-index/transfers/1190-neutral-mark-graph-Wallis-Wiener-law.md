# Transfer 1190 — multivariate Wallis law for score-neutral marked graphs; the first tree correction is the Wiener index

Source [Opus S196 Pochhammer merger](https://github.com/eliottcassidy2000/math/commit/c852b9fb7b006907191b440d1cea24d80f9a1db0). The ten forms of the Wallis return probability are legitimate, but this is a **one-arc score-preserving probability**, not the relative amount of information in the score register. In particular H(S)≤n log₂ n compared with M=binom(n,2) independent orientation bits. Here is a genuine marked-graph generalization of the Wallis/Pochhammer value, with a graph distance correction.

## I. Full finite mark graph law

Let F be a fixed simple graph with k marked vertices, connected component sizes h₁,...,h_c (isolated vertices allowed), and e marked edges. Give a uniform random labeled n-tournament, n≥k. Ask whether EVERY marked edge is score-neutral in the original board (reversing that single edge preserves the sorted score histogram). This does **not** mean that a sequence of such reversals is neutral at later times.

For any given orientation of F, neutrality requires the tail's degree to be exactly 1 larger than the head's. Equivalently there is an integral height η_v on each component satisfying η_tail−η_head=1 on every oriented edge. Fix root height zero per component. Such orientations are in bijection with integer unit-difference graph height functions modulo one additive constant per component. Write g(F) for their number / 2^e. In particular g=0 if F contains an odd cycle, and g>0 for every bipartite F; if F is a forest then g=1.

Condition on the entire k-vertex tournament U on the marked sites. For each compatible orientation, write t_v for its internal outdegree and b_v=η_v−t_v. The remaining N=n−k external contacts of each marked vertex have independent Bin(N,1/2) counts (different marked vertices never use the same external edge bit). Let p_N be its mass function, extended by zero. The exact conditional event probability is

  ∏_{components C} Σ_{j∈Z} ∏_{v∈C} p_N(j+b_v).

Incompatible orientations give zero. Average this finite expression over the 2^binom(k,2) internal orientations for the exact answer at each n. For a single edge k=2 and compatible orientation, both offsets agree; summing p_N² gives the usual central binomial Wallis law.

## II. Leading asymptotic and first correction

For compatible internal U write V_C=Σ_{v∈C}(b_v−mean_C b)^2. For each fixed graph with g(F)>0, put r=k−c. Then as n→∞,

```
Pr(all F neutral) =
 g(F) · (2/π)^(r/2) · [∏ h_i^(-1/2)] · n^(-r/2)
 · {1 + B_F/n + o(1/n)},

B_F = (rk/2) − Σ_i (h_i−1)²/(4h_i)
                − 2 E[Σ_C V_C | compatible U].
```

Proof of expansion: for fixed h, offsets b_j, set y=j−N/2+mean b and δ_v=b_v−mean b. Stirling near the binomial center gives
```
log p_N(N/2+z) =
 (1/2)log(2/(πN)) −2z²/N −1/(4N) +2z²/N² −(4/3)z⁴/N³
 + higher order.
```
In the product Σδ_v=0, hence the quadratic contributes −2Σδ²/N in addition to −2hy²/N. After rescaling y=√N u, the order-1/N terms in the other three displayed contributions are −h/4, +2hu², −4hu⁴/3. The continuous Gaussian with density proportional to exp(−2hu²) has moments E u²=1/(4h), E u⁴=3/(16h²), so their integral gives −(h−1)²/(4h). The Gaussian sum factor is √(πN/(2h)); a shift of the lattice by the bounded mean offset has no polynomial-order effect (Gaussian summation via Poisson, also for its polynomial moments). Thus the component sum equals
```
(2/π)^( (h−1)/2 ) h^(-1/2) N^(−(h−1)/2)
· [1−(2Σδ²+(h−1)²/(4h))/N+o(1/N)].
```
For rigor, restrict initially to |u|≤C√log N with C large depending on the fixed component size, apply Stirling with uniform remainder O(N^(-2)poly(|u|)) for each centered offset binomial, and Taylor-expand the bounded offsets (remaining O(N^(-3/2)poly(|u|))). Gaussian tails outside that window are o(N^(-1)) relative to the leading term for sufficiently large C by the binomial tail bound. This justifies termwise Gaussian averaging. The number of internal orientations is fixed, so multiply over components and average; replacing N by n−k produces rk/(2n).

This is a rank exponent r/2, not an independent factor per marked edge. A single cycle loses one independent score constraint even though every edge still imposes a signed height relation.

## III. Tree shape first enters through the Wiener index

For a tree F of size h, let W(F)=Σ_{u<v} dist_F(u,v), its Wiener index. The first correction simplifies **exactly**:
```
B_F = 2(h−1) − 2 W(F)/h − (h−1)²/(4h).
```
For a forest the coefficient is the sum of this expression for its components. In particular as n grows, joint neutrality for disconnected marked trees factorizes to first correction order (not necessarily the next order).

Proof: in a tree every orientation is compatible. Root heights are sums of independent signs on edges. On a cut of the tree formed by deleting a marked edge, with sides a and h−a, that edge's coefficient in the centered height vector is the centered cut indicator w with norm² a(h−a)/h. Orient the incidence coordinate b in the same direction, so <w,b>=1 and ||b||²=2. The same edge sign contributes b/2 to the centered internal score. Its contribution to expected centered squared offset is therefore ||w−b/2||²=a(h−a)/h−1/2. Each unmarked internal edge contributes 1/2 variance to the squared centered score. Unmarked edges to marked vertices in other components contribute (k−h)(h−1)/4, since there are h(k−h) such contacts, each with 1/4 variance times the squared norm 1−1/h of a centered coordinate. All these sign contributions are independent in a forest. Sum a(h−a)=W(F) by counting which edge cuts separate each unordered vertex pair. Thus
```
E V_C = W(F_C)/h +(h−1)(h−4)/4 +(k−h)(h−1)/4.
```
Substituting into II cancels the cross-component k-h term against the n−k shift and gives the stated formula.

For four marked vertices, the path and star have identical leading probability (2/π)^(3/2)/(2n^(3/2)), but their next coefficients are 7/16 and 15/16 respectively, a literal difference of 1/(2n) in their normalized probabilities. More generally the star and path minimize and maximize the Wiener sum among trees, respectively; therefore the best and worst first-order marks are distinct even though their rank exponents agree. This is unrelated to arbitrary composition of tournament H paths.

## IV. An exact cycle connection to Pochhammer and K_{3,3}

A marked even cycle of length 2a admits exactly binom(2a,a) compatible orientations (balanced signs around the traversal), so g=(1/2)_a/a!, independently of the external binomial Wallis factor. A marked odd cycle is impossible. The *same Pochhammer* now occurs as an orientation constraint rather than a return probability of two endpoint scores.

For K_{a,b}, at least one shore's heights must be constant: if both shores had variation, same-shore height differences are even and their extrema would force a cross difference greater than one. Normalize the constant shore to zero; the other shore can independently choose ±1 at each vertex. The cases both constant are counted twice. Hence
`g(K_{a,b}) = (2^a+2^b−2)/2^(ab)`.
In particular g(K_{3,3})=7/256, whereas K5 cannot occur as an all-neutral mark graph. The neutral graph is bipartite by score parity and its dependence is strong: a four-cycle has probability Θ(n^(-3/2)), rather than Θ(n^(-2)) under an independent-edge model calibrated to f(n). This is a genuine four-contact correction, not a proof based on numerical coincidences.

## Replay

Exhaustive full tournament enumeration through six for edge, path3, two disjoint edges, star4, path4, square, triangle, K33: each exact finite conditional sum was compared with the actual degree test on every orientation, no mismatch. Numerical consistency of the coefficient at n=50,200,1000 (K33 to 200). Columns mark | g | rank | exact first coefficient | last n | n*(normalized probability−1):
```
edge | 1 | 1 | 0.875 | 1000 | 0.8761344213077393
path3 | 1 | 2 | 1 | 1000 | 1.0011499421282988
two edges | 1 | 2 | 1.75 | 1000 | 1.752533064383499
star4 | 1 | 3 | 0.9375 | 1000 | 0.9375319979729735
path4 | 1 | 3 | 0.4375 | 1000 | 0.43956606595996206
square | 0.375 | 3 | 2.7708333333333335 | 1000 | 2.776173312028174
triangle | 0 | 3 | 0 | 1000 | 
K33 | 0.02734375 | 5 | 3.9583333333333446 | 200 | 3.9910446550166956
```
The numbers in the last column are optional finite replays, not the proof. K33 and some marks at very small n have zero actual probability even when their height-compatible orientations exist; the offset terms correctly handle this.

Three archive lenses:
- [S339 Hamming-cube Wallis geometry](https://github.com/eliottcassidy2000/math/commit/ad9da35518212929a802ccf09144ea8f90ef8b91) motivates distinguishing a literal return from a Euclidean analogy.
- [Ternary affine-tree distance frontier](https://github.com/eliottcassidy2000/math/commit/c1407ba325236dad57cdd5c061f180a7675574f1) likewise reads tree cuts before scalar distance; the new actual Wiener sum appears in the score-neutral tree correction.
- [Residual score entropy audit S314](https://github.com/eliottcassidy2000/math/commit/dde84d83b0896240ea2f27e256a5337d67670816) highlights why a probability of a neutral edit is not an information compression rate.
- [Transfer 1189 nearly regular connectivity](https://github.com/eliottcassidy2000/each-problem/commit/bb14c3a264697c977e0b9da2124abee1f867ba73) and the three-level frozen-board work [Lagrange's exact isolated-size classification](https://github.com/eliottcassidy2000/math/commit/1a5661b3fab6140ca60815067ba243ef37b4bfca) connect actual permitted edges to the degree landscape, rather than treating them as independent. The present law concerns uniformly random labeled boards, not all configurations of a fixed score fiber.

Next test: the n^(-2) relative correction for disconnected trees measures the first shared outside-contact dependence. It could separate K_{3,3} and other cycle motifs or sharpen rare neutral-degree fluctuations. No Fibers-as-information claim or open global proof follows.
