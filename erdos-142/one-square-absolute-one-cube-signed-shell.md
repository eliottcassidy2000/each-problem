# Erdős #142: the cubic log-shell read can be one-sided and signed

Use the same actual-interval growth and quasi-monotonicity hypotheses as in the [log-shell reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/ee4640a665010039bbe4a2d14a48e35e25c0fec3). Write g(t)=f(exp t), with f from the pinned [dossier question](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5), and e_p(t)=g(p²t)−g(pt)²/g(t). Suppose only the square absolute shell mean tends to zero:
`T^(-1) ∫_T^(2T) |e_2(t)| dt → 0`.
The earlier square half of the proof gives α>0 and a log-2 periodic profile A, bounded above and away from zero, such that
`g(exp u) / exp(αu) − A(u) → 0`
in L¹ on each fixed-width late strip. In particular α is determined by the square read alone. The single additional hypothesis
`limsup_(T→∞) ∫_T^(2T) e_3(t) dt / t^(1+α) ≥ 0`
now implies g(t)~Ct^α pointwise and the additive shell-mean convergence to C t^α. This condition is signed, only one-sided, and needs only one sequence of shells. It does not assert either input for actual progression-free maxima or pointwise additive accuracy.

## Square reconstruction and the signed-square identity

In the prior argument F(u)=log g(exp u)=uα+P(u)+H(u), with P periodic of period a=log 2 and the L¹ Green error H on late strips tending to zero. Quasi-monotonicity used along the full-measure set of phases implies e^(αu)A(u) is nondecreasing modulo a null set for A=e^P. The approximate monotonicity of g also bounds g(exp u)/e^(αu) above and away from zero uniformly for large u: bracket the current phase by the occurrences of one good phase in the preceding and following strips, where H tends to zero. This supplies the bounds allowing exponentiation in strip L¹ and continuous substitution of the phase approximation into any expression below with a denominator.

Let b=log 3. The actual signed cubic shell read has a limit, independent of the starting phase:
`lim ∫_T^(2T) e_3(t) dt / t^(1+α)
= 3^(2α) ∫_0^a [A(u+2b)−A(u+b)^2/A(u)]du
= −3^(2α) ∫_0^a [A(u+b)−A(u)]²/A(u) du.`
For the second equality expand the square and use period-invariant integrals of A, including the first and second shifts. In particular the limit cannot be positive; if it is nonnegative along any sequence, A is invariant a.e. under the irrational rotation b/a and therefore constant. The auxiliary quadratic identity leaves no cancellation to estimate in this normalized signed read.

The pointwise leading equivalent follows from the same bracketing and strip-L¹ argument as before. For the additive shell-mean upgrade only the absolute square hypothesis is consumed: now g~Ct^α, the square forcing has strip L¹ o(exp(−αu)), and the forward Green series reconstructs F−αu−log C at that strength with zero homogeneous remainder.

## Quantitative distinction and a bad single phase

The nondecreasing representative of e^(αu)A(u) also shows that A is of bounded variation on its circle. For any K≥1 let d_K=min_(1≤k≤K)|exp(2πikb/a)−1|. Parseval and the O_A(1/|k|) Fourier coefficient bound give
`||A−mean A||₂² ≪_A D/d_K² + 1/K,`
where D is the nonnegative integral in the signed-square identity. In contrast, one sample phase with the wrong weight need not detect rigidity. Set A(u)=1+ε cos(2πu/a) and g(t)=t^α A(log t) for sufficiently small ε>0, with 0<α<1/2. This scalar g is increasing and has zero square forcing. The *ordinary* signed shell mean divided by T^α has a nonconstant first-order sinusoid in log T, plus O(ε²), since the multiplier (exp(2π i b/a)−1)² and the integral ∫_0^a exp((1+α+2π i/a)v)dv are nonzero. Thus it changes signs and vanishes on a multiplicative subsequence without forcing A constant. The scale normalization and the log-shell measure in the signed-square identity are essential to its simple conclusion.

Three archive lenses: [primitive covering needs multi-killers](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L14395-L14405) distinguishes one phase measurement from a global obstruction; [commensurate pair floor versus drifting floor](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L30011-L30020) suggests retaining the shift before averaging; [Clebsch parity frame](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49308-L49316) is a separate instance of a quadratic measurement recovering a hidden nonconstant part.
