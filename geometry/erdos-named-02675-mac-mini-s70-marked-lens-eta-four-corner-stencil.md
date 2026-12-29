# S70 transfer 393 — one marked lens eta read repairs the scalar anomaly

Source [S70, HYP-3779](https://github.com/eliottcassidy2000/math/commit/6ebd7135d957f9d66dbf0ed9f8cd2411abf273b4). This archive suggests lens-space, Euler–Maclaurin and p-adic interpretations of an order-six Dedekind sum. Correct the normalizations, then retain a literal character that recovers the missing physical orientation from transfer 390.

## 1. The exact spectral register, with the proper normalization

Use L(k,h)=S³/⟨(z₁,z₂)↦(ζz₁,ζ^h z₂)⟩ for k>1, (h,k)=1, ζ=e^{2πi/k}, with the induced orientation and round metric. By [Atiyah–Patodi–Singer II, equations 2.8 and Proposition 2.12](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/aps002.pdf) the odd signature eta of the trivial twist is η₀=−4s(h,k), not s(h,k). Mark the generator in the displayed presentation and let η_j be the eta for character ζ^j. Their finite Fourier formula is
\[
 \eta_j=-\frac1k\sum_{r=1}^{k-1}\cot(\pi r/k)\cot(\pi hr/k)\zeta^{jr}.
\]
The expression is real by pairing r with k−r; replacing the character by its conjugate makes no difference. The difference ρ_j=η_j−η₀ is the APS rho invariant. Formulas below also hold for the finite sums independently of their topological interpretation.

Write u=h^{-1} mod k in {1,...,k−1}; b(x)=2((x/k)) for an integer x, with usual zero-at-integer sawtooth. The exact named first difference is
\[
 \eta_j-\eta_{j+1}=b(ju)+b((j+1)u).
\]
Indeed with z=ζ^r, cot(πr/k)=i(z+1)/(z−1), so multiplying the eta kernel by (1−z) leaves i(z+1)cot(πhr/k)/k. The finite Fourier sum ∑_{r=1}^{k−1}cot(πr/k)ζ^{xr} is −ik b(x); this follows from ∑_{r=1}^{k−1} ζ^{xr}=−1 for x nonzero, or by transforming the geometric finite sum for b. Substitution of hr gives the asserted difference. In particular
\[
 \rho_1=1-\frac{2u}{k}.
\]
**A single first marked rho value recovers the exact inverse residue u and hence h.** For known k the spacing is at least 2/k, so an absolute measurement error strictly less than 1/k is sufficient for rounding to the correct residue. These statements retain the generator, not just the unmarked topological manifold.

There is a second exact identity. If E is cyclic forward shift of j, then
\[
 (1-E)(1-E^h)\eta_j
 =\delta_{j,0}+\delta_{j,-1}+\delta_{j,-h}+\delta_{j,-h-1}-4/k
\]
with multiplicities at coincident corners. This follows by cancelling the two factors of the two cotangents, leaving (1+z)(1+z^h)/k, excluding the zero frequency. This is a signed discrete residue stencil, directly analogous to a four-site overlapping window. It also characterizes η_j uniquely after imposing ∑_jη_j=0: the product of the shifts has only the constant kernel since h is a unit.

## 2. An arbitrarily large family missed by scalar eta and the linking form

For a root h²−h+1≡0 mod k, the Dedekind identity from [transfer 390](https://github.com/eliottcassidy2000/each-problem/commit/653e0189ace5aee4932f49727d050ab591f053f0) implies η₀=(k−1)/(3k). Root moduli are precisely k=3^ε∏p_i^{e_i}, ε=0 or 1, distinct primes p_i≡1 mod6. Indeed at primes other than 3 roots are primitive sixth roots (2 has none), and each root is simple and lifts uniquely; at 3, h=2 is the sole root and has no lift mod9. CRT therefore gives exactly 2^r roots.

At each p_i^e the two roots are inverses, so their ratio is a square in the unit group (also at 3 the roots agree). Thus all roots have the same linking-form isometry class: the lens form is a cyclic form with coefficient h/k (or h^{-1}/k depending on generator convention; the square-class argument is unchanged). Nevertheless, using the classical oriented lens-space classification h'≡h^{±1} mod k, for r≥1 there are 2^{r−1} distinct oriented lens-space types here. There is no orientation-reversing homeomorphism among this root family by the same classification: neither −h nor −h⁻¹ can be a root, since the equations for h and −h would force 2h=0 modulo the odd k>1. This is also consistent with the sign change of round eta under orientation-reversing isometries. The standard round isometry criterion is the same up to sign; see [Ikeda–Yamamoto](https://ir.library.osaka-u.ac.jp/repo/ouka/all/4811/ojm16_02_13.pdf) for the lens-space spectral setting. The root count, linking square class and eta equality show exactly how the scalar anomaly can hide arbitrarily many different orientations, even before asking about a runner map.

At k=91 roots 10,82,17,75 have the same eta₀=30/91 and the same unmarked linking form, while their 91ρ₁ are respectively −73,71,−59,57. The latter two give the perfect hex ball from transfer 390, the former two do not. Thus the marked spectral datum recovers the residue radius distinction that the ordinary eta forgets.

## 3. An exact p-adic interpolation carrier, not a cusp-form identification

For any prime p and N=p^r with r≥1, elementary power sums give the exact identity
\[
 -\frac1{2N}\sum_{1\le a\le N,\ p\nmid a}a^2
 =-\frac{1-p}{12}-\frac{(1-1/p)N^2}{6}.
\]
To see this, subtract p² times the square sum up to N/p from the square sum up to N. The middle linear-in-N term cancels after division by N. The error has p-adic valuation exactly 2r−1−v_p(6). Hence the limit in Q_p is the rational imprimitive special value −(1−p)/12 at every prime, not uniquely 7. For odd p, this is the s=−1 interpolation value on the Kubota–Leopoldt branch L_p(s,ω²); it is generally not the trivial-character p-adic zeta branch. The branch distinction follows from the standard [Kubota–Leopoldt L-function interpolation](https://www.cambridge.org/core/journals/proceedings-of-the-edinburgh-mathematical-society/article/sum-expressions-for-kubotaleopoldt-padic-lfunctions/1DF77ECEC0EE657089F2E26C0F8AA351). The rational difference from ζ(−1) is p/12 at every p. The linear speed sum has zero B₂ Euler–Maclaurin correction because its derivative is constant; the square-sum primitive average above is a literal finite carrier instead.

This exact finite p-adic formula, and the corrected eta relation, do not identify a discrepancy with the f14 cusp form. In fact the order-six eta and the imprimitive special value each forget the physical orientation. A proof of runner clearance or a Hardy estimate needs an additional map to the original inequalities.

## Checks and archive cross-lenses

Direct cotangent Fourier values checked at all 2479 coprime (h,k), 2≤k≤90; 149,300 marked positions tested for both difference identities (numerical tolerance 10^−6), plus the exact 91 example. Fourier algebra is the proof, not these floating checks.

Three historical roots: HYP-2808 uniform Tornheim R-tail, HYP-3774 regularization carrier, and the death-star S56 far-element geometry lens. The peer's first rotating simplex face register 55eba8de7985a7b7b97fb054ebeea923b2af57f8 likewise keeps marked short-orbit coordinates beyond the scalar index. Here the missing coordinate is a single twisted character. Next question: can a similar one-character decoder recover the actual named cyclic contact matrix from partial boundary signatures?
