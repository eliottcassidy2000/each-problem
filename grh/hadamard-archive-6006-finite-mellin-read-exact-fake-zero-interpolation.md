# S6006 — Exact preservation of arbitrary finite Mellin reads while inserting off-line zeros

Source: [level-108 three-reader test](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/grh_overnight_level108_theta_mellin_20261209/README.md). The archive constructed a positive shifted density with false zeros above any prescribed height, but only approximate agreement on compact Mellin samples. Here one can preserve ANY FINITE set of values and derivatives exactly, insert arbitrarily many named off-line zeros, and keep the density unchanged outside one fixed compact pair of intervals. The price: unlike the archive's product multiplier, this construction does not guarantee a global zero-free outer strip or retain the Euler product. It establishes a stronger finite-observer impossibility in the precise positive-kernel model.

## 1. The finite-observer theorem

Let phi be a continuous, even, strictly positive integrable density whose bilateral Laplace transform F(z)=int e^(zu) phi(u)du is entire of order at most one; assume exponential absolute integrability for every real exponent (as for the level-108 kernel). Choose any fixed finite list of complex sample points s_i, and nonnegative derivative orders, to preserve. Include F(0) if normalization matters. Choose any positive integer h, real numbers 0<delta_j<1/2 (j=1,...,h), and any fixed error tolerance.

Then for every sufficiently large real T there is a real even smooth perturbation g_T supported in one fixed compact union I ∪ -I, where I is any nonempty closed interval inside (0,infinity), such that:
* phi+g_T is strictly positive everywhere and g_T tends uniformly to zero.
* The transform F_T agrees exactly with F at all selected values and derivatives.
* F_T(delta_j+i jT)=0 for j=1,...,h, hence by evenness and reality the three reflected points are zeros too.
* F_T -> F uniformly on every fixed compact complex set; it has the same entire order upper bound. If F has order exactly one and is not of exponential type, the compact perturbation cannot lower that growth class (otherwise the sum would make F exponential type or lower order).

One may also prescribe F_T'(delta_j+i jT)=0, creating zeros of multiplicity at least two, or prescribe that derivative to be a sufficiently small nonzero specified value to ensure simple zeros. Below we prove the basic assertion and give the rank extension.

## 2. An exact finite constraint projection

On even real test functions supported in I ∪ -I, all real and imaginary parts of the selected derivative evaluations are integration against finitely many real analytic even functions r_i(u), obtained by differentiating cosh(s_i u). Remove linear dependencies on I; redundant constraints remain automatically satisfied. Pick an even nonnegative smooth cutoff chi supported in the interior of I ∪ -I and positive on a smaller interval on each shore. The Gram matrix B_ij=int chi r_i r_j is positive definite: any nontrivial linear combination is real analytic and cannot vanish on an open interval without vanishing on I. In particular the finitely many corrections can be made exactly with the fixed compact functions chi r_i.

For a bounded even oscillatory function v, define
    P(v)=chi [v - sum_i alpha_i r_i],
    alpha=B^(-1)(int chi r_i v)_i.
Then every finite observer annihilates P(v). For v=cos(jT u) or sign(u) sin(jT u), the alpha_i tend to zero by the Riemann–Lebesgue lemma. All these functions are smooth on the support because it is away from zero; their sup norms remain uniformly bounded.

## 3. Simultaneous off-line zero insertion by a near-diagonal 2h matrix

Use the 2h real even perturbation columns
    g_(j,0)=P(cos(jT u)),
    g_(j,1)=P(sign(u) sin(jT u)).
Consider their transform evaluations at z_k=delta_k+i kT, with one real and one imaginary output per k. Since evenness replaces e^(zu) by cosh(zu), the real evaluation kernel is cosh(delta_k u) cos(kT u), and the imaginary is sinh(delta_k u) sin(kT u).

For different j,k all pairings tend to zero by product-to-sum and Riemann–Lebesgue; the projection correction is also o(1) by the bounded compact evaluation kernels. For j=k the corresponding real cosine and imaginary sine pairings converge to
    (1/2) int chi cosh(delta_j u)>0,
    (1/2) int chi sign(u) sinh(delta_j u)>0,
respectively, while the mixed pairings vanish. Thus the actual matrix converges to an invertible diagonal matrix. Its inverse norm is uniformly bounded for all sufficiently large T. The target real vector (-Re F(z_j),-Im F(z_j)) tends to zero by Riemann–Lebesgue applied to the absolutely integrable e^(delta_j u) phi(u). Solve the finite real matrix exactly for coefficients c_T; they tend to zero. Set g_T=sum c_T g_columns. This gives all the specified zeros and finite-observer equalities simultaneously, not a compact approximation substituted for the equations.

Since phi has a positive minimum on the fixed support, ||g_T||_infty ->0 guarantees positivity. The perturbation transform has bound ||g_T||_1 exp(M|Re z|) where M bounds the support, so it tends to zero uniformly on compact sets, has exponential type, and preserves the claimed entire order. Evenness and positive density preserve reflection, real positivity, and strict positive definiteness of every additive real Gram matrix at distinct arguments (the original square-of-exponential-polynomial proof applies verbatim).

To preserve or prescribe the first derivative at the inserted zeros, add columns based on u-multiples on the positive interval and reflect evenly. More explicitly for cosine columns multiply by smooth functions 1 and |u| tanh(delta_j |u|), for sign-sine columns by 1 and |u| coth(delta_j |u|). In the matching frequency, the two real value/derivative kernels are respectively cosh(delta_j u), u sinh(delta_j u), and the imaginary ones are sign(u)sinh(delta_j u), |u|cosh(delta_j u). The ratios above are strictly nonconstant on the positive interval (u tanh(delta u) and u coth(delta u) have positive derivative for u>0). The two resulting 2x2 limiting moment matrices are positive definite after factoring the positive weights, by strict Cauchy–Schwarz. Other frequencies vanish as above. The derivative targets tend to zero because u e^(delta_j u) phi is integrable. Thus double zeros, or prescribed simple zeros with nonzero derivatives tending to zero, follow with exactly four real reads per zero.

## 4. What this does and does not rule out

The source's positive finite Gram model is even more flexible than compact approximation suggested: exact finite jets, even at complex sample points, cannot determine whether it has later off-line zeros. This includes any prechosen finite list of logarithmic derivative samples (preserve the numerator and denominator jets wherever the denominator is nonzero). For an adaptive algorithm with a finite successful transcript on F, preserve every query in that transcript; the same transcript occurs on F_T. This does not assert that a fake F_T has the cubic Euler product, arithmetic coefficients, or a globally prescribed strip of zeros. It does not defeat the all-order Bernstein criterion, since S6005 forces an exponential defect eventually. The missing distinguishing information is not more finite Gram positivity but a global arithmetic constraint.

Connections: S5997 finite observer flags and S6005 two-phase coherent alias removal; S5983 real/rounded carries agree to finitely many cumulants but diverge at a specific order; S6002 phase-sensitive lattice comparison demonstrates why same finite coarse scalar samples need not imply identical transport. Parmenides's lane-only report compression provides a separate finite observer limit, and Weil's metagraph Bockstein is an example where a specific extra integral lift restores a finite hidden feature. Here every fixed finite list leaves an infinite-dimensional kernel of perturbations.

No GRH claim. The next constructive target is to enforce the actual multiplicative/prime-power constraints on this Mellin model; the finite smooth interpolation proof gives precise tests for any candidate that proposes to replace them by finitely many analytic readings.
