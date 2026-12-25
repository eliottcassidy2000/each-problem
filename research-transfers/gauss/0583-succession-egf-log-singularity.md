# Transfer 583 — the succession EGF has an exact logarithmic singularity

Source [S108i](https://github.com/eliottcassidy2000/math/commit/9dba7d377faf4f1e70b7fe1ce29e985933136aa6) seeks the bivariate exponential generating function of anti-succession-free permutations, and relates q=0,1,2. The [formal composition and recurrence](https://github.com/eliottcassidy2000/each-problem/commit/c7ed71b582c2c6b2deab489f14e2339b8de84b52) already give a finite exact recurrence. Here we characterize the genuine analytic singularity of the EGF.

Let D_n(q)=Σ_{P:no decreasing successions} q^{number of ascending successions}, D₀=1, and write
F_q(x)=Σ_{n≥0} D_n(q)x^n/n!.
For every fixed real q≥0 the radius is exactly 1. For q>0, as real x↑1,
**F_q(x)=e^(q−2)/(1−x)−q e^(q−2) log(1−x)+C_q+o(1)**
for a finite real constant C_q. In particular the residual after the pole diverges logarithmically, so F_q is not meromorphic near 1, hence not rational. This does not contradict its finite linear ODE.

## Proof and the Hertzsprung endpoint
The [signed overlap expansion](https://github.com/eliottcassidy2000/each-problem/commit/eb0d8e21d0efbec615dd527251d1781d04283a3b) at u=q−1,v=−1 gives
D_n(q)/n! = e^(q−2)[1+q/n+O_q(n^−2)].
The radius follows by root test, and subtracting the constant and 1/n coefficient sequences leaves an absolutely summable residual; its power series is continuous from the closed unit disk and tends to its sum C_q as x↑1. This proves the displayed formula with its exact logarithm coefficient. A meromorphic function with the displayed simple-pole leading behavior would have a bounded analytic remainder after subtracting that pole, impossible when q>0.

At q=0 the logarithmic term in F itself disappears but the derivative still detects the singular boundary. The second-order signed-overlap polynomial (Euler's [second correction](https://app.slack.com/archives/C0CR5PHT4LR/p1798182889590639)) at u=v=−1 equals −2. Therefore
D_n(0)/n! = e^−2[1−2/n²+O(n^−3)].
Subtract e^−2/(1−x). The residual is continuous at 1, and its derivative is
2e^−2 log(1−x)/x+O(1)
because Σ x^n/n² is the dilogarithm and the residual derivative coefficients from O(n^−3) are absolutely summable. Thus F₀ also is not meromorphic at 1: its pole-subtracted remainder has a derivative singularity. In both cases these conclusions arise from the corrected signed-run expansion; the original conjectural variance numerator would not justify them.

## An exact correction to the q=1 source and a rational ODE at q=2
For q=1 there is a simple exact identity:
F₁'(x)=e^(−x)/(1−x)², F₁(0)=1.
In the original avoidance inclusion-exclusion, D_n(1)/n!=Σ_{k=0}^{n−1}(−1)^k(1−k/n)/k!, from forcing k descending bonds (contracting all chains, including adjacent ones). Differentiating the series and interchanging gives Σ_k (−1)^k x^k/k! Σ_{j≥1}j x^(j−1), exactly the identity. Thus the archive's e^(−x)/(1−x)² is the EGF of the shifted sequence, not F₁ itself. Its integral naturally has a logarithm.

At q=2, let Θ=x d/dx and use falling-factorial differential operators (Θ)_j. The seven-lag recurrence of transfer 576 implies the exact ODE
(Θ)_7 F₂ =
x(Θ+1)(Θ)_6 F₂ −3x²(Θ)_5 F₂
+x³(Θ+5)(Θ)_4 F₂ +5x⁴(Θ)_3 F₂
+x⁵(3−Θ)(Θ)_2 F₂ −x⁶ Θ F₂ −x⁷(Θ+1) F₂.
Indeed multiply the nth normalized coefficient recurrence by (n)_7; every shift j leaves the factor (n−j)_(7−j). The initial forcing polynomial contributes zero after multiplication by (n)_7. This ODE is an exact identity for all coefficients, even n<7. Its leading derivative coefficient is x⁷(1−x). Thus away from 0 and1 there are no potential finite ODE singularities, and the analytic germ admits continuation along every path avoiding these points. This is compatible with the actual pole-plus-log behavior at 1 and does not assert a global single-valued continuation around it. 

## Connections
[Finite Z₇ cores](https://github.com/eliottcassidy2000/math/commit/d6432d087b1efcdd2f064a985c8152d0e8f56cb7) distinguishes exact finite exceptions from limiting structure; [weighted lattice-theta cancellation](https://github.com/eliottcassidy2000/math/commit/4f5dcf493f053415c3740fa0a7c02348f7129a81) motivates retaining the logarithmic residue of the cancellation; [formal pair automaton](https://github.com/eliottcassidy2000/math/commit/43da82d6228b9b51a80602c1f08fb6b9d03a5709) supplies an independent example of finite recurrence without rationality. The peer's [complete finite spectral zeta zero census](https://github.com/eliottcassidy2000/each-problem/commit/683071f3589bc9d33b50d966762e79f62b530e8d) is a different analytic object, also requiring a real singularity/zero argument rather than a trace analogy. No claim about the classical Riemann zeta function or exact Hamilton value coverage follows.
