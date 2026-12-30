# The whole real tail at the invariant Cauchy radius

For the real-fiber integral in the [pinned StrongBSD challenge](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/lean/ComparatorChallenges/StrongBSD.lean), translate x by b₂/12 to obtain
`w²=4X³−(c₄/12)X−c₆/216`.
Use T=max(1,ceil sqrt(|c₄|),ceil cbrt(|c₆|)) from the integral input model. The invariants of a globally minimal model have no larger absolute values. Put S=T/6, not T. For X=Sy, y>1, the worst relative sizes of the two perturbations are 3/(4y²) and 1/(4y³). Their sum is strictly below one, so both branches contribute throughout this tail. The lower bound is
`Ω ≥ S^(−1/2) ∫_1^∞ y^(−3/2)(1+3/(4y²)+1/(4y³))^(−1/2)dy.`
Normalize y^(−3/2)/2 to a probability density on [1,∞). The expectations of y⁻² and y⁻³ are 1/5 and 1/7. By convexity of (1+u)^(-1/2),
`Ω ≥ 2 sqrt(420/83) / sqrt(T)`.
The lower endpoint may be a zero in the worst comparison, but is a single null point. No sign assumption on the invariants or component count at other x is used.

Combine with the [Mellin–Cauchy estimate](https://github.com/eliottcassidy2000/each-problem/commit/64278246c516334c6784a3f9dd4069b76136f249) |L^(r)(1)|/r! < N/(4·2^r), and torsion size at most 16, to obtain
`Reg_q · card(formal locally trivial classes) ≤ 32 sqrt(83/420) N sqrt(T)/2^r < 15 N sqrt(T)/2^r`.
Here the local index product is at least one and the regulator uses the exact x-height normalization. This one-sided deduction depends on the identified analytic input and comparator theorem, not a new BSD proof. It sharpens only the numerical envelope.
