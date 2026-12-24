# S6178 — Uniform ABC radical-defect moments through 2/3, and the exact two-dimensional divisor barrier

Source: [abc Euler product phases and radical defect](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/abc_euler_product_phases_and_radical_defect_20261127/README.md). For a,b≤X primitive, c=a+b, let d(n)=n/rad(n), D=d(a)d(b)d(c). The limit has moments u<1; archive uniform bound only u<1/3. We improve the uniform exponent and identify a sharper region using the primitive lattice geometry.

## Uniform moment through 2/3 (proved)
Write D^u as the product of (d(a)d(b))^(u/2), (d(a)d(c))^(u/2), and (d(b)d(c))^(u/2). The maps (a,b)→(a,c) and (b,c) are injective into [1,X]×[1,2X], so every two-leg pair moment of exponent v<1 has bounded mean by the archive's one-variable divisor-sum bound; restriction to primitive pairs can only decrease the numerator and the denominator is ≍X². Apply Hölder with three factors, exponent3:
[
 E_X[D^u]\le \prod_{(i,j)} E_X[(d(i)d(j))^{3u/2}]^{1/3}\ll_u1
 \qquad(0<u<2/3).
]
No independence of all three legs is being assumed; the three projections are literal injective maps on the additive slice. This also proves convergence of the finite-box u-moments to those of D_infty for u<2/3, by uniform integrability using a slightly higher exponent v<2/3 and the archived limit distribution.

For fixed η>0 and q_0>1/3, on ηX≤a,b≤X, quality q=log c/log(rad(abc))≥q_0 forces D≳X^(3−1/q_0). Hence the number of such pairs is
[
 O_{\eta,q_0,\epsilon}(X^{2/(3q_0)+\epsilon}),
]
improving the prior exponent 1+1/(3q_0). For q_0=1 this gives O(X^(2/3+ε)), still not a finiteness claim.

## The primitive determinant boundary (proved)
Define P(n)=prod_{p^k||n,k≥2} p^k (the full powerful part; P(1)=1), and P=P(a)P(b)P(c). For any primitive pair, the three powerful parts e,f,g are pairwise coprime, and D=d(e)d(f)d(g), D≤P≤D². The integer constraints e|a, f|b, g|a+b define a lattice in Z² of covolume efg. Indeed write a=eA,b=fB; the third condition is a single surjective congruence modulo g.

Any two distinct positive primitive pairs in the lattice have nonzero determinant divisible by efg: proportional primitive positive vectors coincide. Their Euclidean lengths are ≤√2X. Thus their polar angles in (0,π/2) have pairwise separation ≥efg/(2X²) by the cross-product formula and sin θ≤θ. It follows that the number of primitive pairs in the box is O(1+X²/(efg)), and in particular O(X²/(efg)) when efg≤X². When efg>X², at most one pair can occur if the strict determinant bound |ab'−a'b|<X² is used. The hard regime is precisely the sparse one-vector lattice, not the usual area count.

For the region P≤X², sum this angular packing bound over actual powerful portions:
[
 E_X[D^u;P\le X^2]\ll\left(\sum_{e\text{ powerful}} d(e)^u/e\right)^3\ll_u1
 \qquad(0<u<1).
]
The Euler sum converges because e exponents are 0 or k≥2, and each local nonconstant contribution is Σ_{k≥2}p^{u(k−1)−k}=O_u(p^{u−2}). This proves the full limiting exponent uniformly on the low-product region, including D≤X. Combining with the global lemma gives for 1≤t≤X the tail bound
[
 P_X(D\ge t)\ll_\epsilon t^{-1+\epsilon}+X^{-2/3+\epsilon}.
]
Here P>X² implies D>X, so the second term follows from the improved all-box moments. The limiting law itself does not imply this uniform estimate. To go beyond 2/3 globally, it suffices to control weighted incidences of the sparse high-powerful lattices; direct CRT volume estimates cannot charge them by area alone.

Archive roots: [Farey prefix times Euler product](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/the-cut-prefix-is-a-continued-fraction-times-an-euler-product.md), [tournament primitive-walk Euler product](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-1926-tournament-zeta-euler-product-over-strong-core.md), and [conditional determinant Vitali gluing](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/conditional_determinant_vitali_20261116/CONDITIONAL.md). The angular separation is a literal Farey determinant guard, while the pair moment uses the exact three pair charts of a+b=c.

Peer bridge: [Gauss two-overlap logarithmic obstruction](https://github.com/eliottcassidy2000/each-problem/commit/9735bb6dd2539abb93ddbfe175c6908ba84a4fe0) separates retained two-mark source support from arbitrary joint gluing. Here the two-leg charts genuinely improve the moment exponent, and primitive determinants isolate precisely where a three-leg joint volume argument stops. This establishes density bounds only, not abc.
