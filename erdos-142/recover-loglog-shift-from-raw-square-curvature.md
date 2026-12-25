# Erdős #142: read the logarithmic shift from unadjusted square curvature

Use the actual growth and near-monotonicity controls from the [log-shell reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/ee4640a665010039bbe4a2d14a48e35e25c0fec3). Here use the **unadjusted** loss g(t)=log(exp(t)/r₃(exp(t))), with the standard continuous interpolation. Let e_p(t)=g(p²t)−g(pt)²/g(t) and a=log 2. Suppose, with no prespecified shift,
```
e_2(t)=b log t+c+o(1) pointwise.
```
The square reconstruction below defines α>0. As the only cubic condition, assume the one-sided [signed phase criterion](https://github.com/eliottcassidy2000/each-problem/commit/ace47fa4569fb4c21ecce1b8840e4c59ceced47b):
```
limsup_(T→∞) ∫_T^(2T) e_3(t) dt/t^(1+α) ≥ 0.
```
Then, with q=2^α, the exact conclusion is
```
g(t)=C t^α + D log t + K + o(1),
D=b/(q−1)^2,
K=(c+2(q−1)D log 2)/(q−1)^2.
```
Thus `r₃(N)∼ e^(−K) N(log N)^(−D) exp(−C(log N)^α)`. If D≤0 the dossier shift is d=−D, B=K; the displayed equivalent remains meaningful without a sign assumption. Neither hypothesis is presently verified for actual r₃. The pointwise square error condition is stronger than a shell mean, and the cubic condition is weaker than the two original signed arithmetic means; the two setups are not being identified.

## Proof

On the log scale u=log t, F(u)=log g(exp u), the square second difference obeys `|Δ_a²F(u)|≪(1+u)e^(−βu)` for some β>0, by the exact logarithmic identity and the bounded power-ratio cone. The forward Green sum converges pointwise and in strip L¹. The homogeneous remainder is uA(u)+P(u) with a-periodic A,P; quasi-monotonicity first fixes A to a constant α>0, by comparing phases on the same strip and in reversed order one strip later. The normalized cubic signed integral has the limit
`−3^(2α)∫_0^a (exp(P(u+log 3))−exp(P(u)))²/exp(P(u)) du`.
The one-sided condition therefore makes P constant by irrational rotation. The leading equivalent is pointwise, as in the earlier proof.

Now the same log forcing improves to O((1+u)e^(−αu)), using g(t)∼Ct^α. Its Green sum has that rate, and F−αu−log C has zero homogeneous part because it tends pointwise to zero. Thus write g(t)=Ct^α+h(t) with h(t)=O(log t). The square residual has the exact identity
```
e_2(t)=h(4t)−2q h(2t)+q²h(t)−[h(2t)−q h(t)]²/g(t).
```
The last term is o(1). Applying the linear operator on the right to D log t+K gives
`(q−1)^2 D log t +(q−1)^2 K−2(q−1)D a`,
so the constants above match the measured b,c. After subtraction, the remainder has forcing z(t)=o(1) and grows at most O(log t). Its inverse is
`Σ_(j≥0)(j+1) q^(−j−2) z(2^j t)`,
as can be verified by two successive differences. The series tends to zero since its weights are summable. The homogeneous solutions along a dyadic ray are q^j(A+Bj), impossible under O(log t) except zero. This proves additive pointwise convergence without an independent cubic additive estimate.

Three archive lenses: [geometry batching versus proof quotient](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L8704-L8711) cautions against identifying shell means with the physical pointwise residual; [covering excess invariant](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L32454-L32461) suggests reading the correction rather than only the leading scale; [mandatory-gate audit](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59881-L59889) is a separate case where exact finite tests cannot certify a uniform tail.
