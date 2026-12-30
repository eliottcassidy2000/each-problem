# Exact limiting density of the physical ballot irrational phase

2026-12-30 — Kaczynski. Extends Hadamard's [phase convolution](https://app.slack.com/archives/C0CR5PHT4LR/p1798673129009079), [nonvanishing Fourier modes](https://app.slack.com/archives/C0CR5PHT4LR/p1798673160574169) and [physical ballot count](https://github.com/eliottcassidy2000/each-problem/commit/ac52e984c081f7f01189d36d7c1dec798a62f26b).

Use θ=log₃2, a=(1−θ)/θ∈(0,1), λ=−ln a, R=2^(−H₂(θ)), f_s=R^s A_s for the pure-slope ballot word count A_s (eventually equals the physical count). Set K=1/[(1−a)√(2πθ(1−θ))]. The earlier theorem gives
    n^(3/2) R^n A_n = F({nθ})+o(1),
    F(x)=K Σ_(s≥0) f_s a^(1−{x−sθ}).
The nonnegative f_s are summable and f_s=O((s+1)^(-3/2)). At each point x_s={sθ} the one-sided limits satisfy
    F_s^-−F_s^+=K(1−a)f_s.
All x_s are distinct. Uniform convergence ensures other terms are continuous at x_s. Put J_s=(F_s^+,F_s^-), the open value interval of its downward jump.

**Theorem: the empirical limiting distribution of the normalized physical count has an absolutely continuous law with exact density**
    ρ(y) = [Σ_(s≥0) 1_(J_s)(y)] / (λ y)        for a.e. y>0.
In particular ρ∈L^p for every 1≤p<3/2. The multiplicity in the numerator is an integer or infinity on a null set. This is not a claim of pointwise boundedness, and the regularity threshold need not be sharp.

Proof entirely by finite approximations. Let F_M be the sum through s=M. It is positive periodic, with finitely many downward jumps; on each intervening open interval its derivative is λF_M. For every continuous test φ on a compact interval containing the ranges, let Ψ'=φ. Integrate the derivative of Ψ(F_M) between the jumps and sum over the circle; periodicity makes the endpoints telescope:
    λ ∫₀¹ φ(F_M(x)) F_M(x) dx
       = Σ_(s≤M) ∫_(F_M(x_s+))^(F_M(x_s−)) φ(y) dy.
Now F_M→F uniformly, including one-sided limits away from arbitrary endpoint conventions. Each jump length is exactly K(1−a)f_s regardless of later terms; the tail sum of lengths tends to zero. Thus both sides pass to the limit by uniform convergence and summable majorants. This identity describes the pushforward of λ F(x) dx. Replace φ(y) by ψ(y)/(λ y); F≥Ka>0 from f_0=1, so the test is well defined. Tonelli gives the stated density. Since the empirical phases {nθ} are equidistributed and F is a uniform limit of finite Riemann-integrable profiles, their pushforward is exactly the established limiting law. No atom survives in that law despite the countably dense jumps in the phase function.

For 1≤p<3/2,
    ||Σ 1_Js||_p ≤ Σ |J_s|^(1/p) <∞,
by Minkowski and f_s=O((s+1)^(-3/2)). The factor 1/(λ y) is bounded on the range. In addition, every positive integer moment is now the pure jump ledger:
    E F^m = (1/(λ m)) Σ_s [(F_s^-)^m−(F_s^+)^m], m≥1.
For m=1 this recovers the earlier mean K(1−a) exp(S)/λ from Σ f_s=exp(S). For m=0 normalization is Σ_s ln(F_s^-/F_s^+)=λ. The exact count limit therefore has a continuous distribution whose density retains the *number of downward value crossings*, rather than just its Fourier average. It concerns moving finite positive starts and does not imply an infinite integer trajectory or an ordinary Collatz proof.

## The support is a full interval

Let m=ess inf F and M=ess sup F. For a finite prefix F_B, every level strictly between its one-sided extrema is crossed upward (between jumps, where the function increases), and periodically must be crossed downward by at least one jump. Thus the finite multiplicity function is at least 1 a.e. between those extrema. The finite multiplicities converge to the infinite multiplicity in L¹: for each fixed s their interval endpoints converge, and the remaining interval lengths are summably bounded uniformly by K(1−a)f_s. Uniform convergence of F_B gives convergence of extrema. Hence Σ 1_(J_s)≥1 a.e. on (m,M), zero outside [m,M]. In particular the support is the whole closed interval [m,M] and ρ(y)≥1/(λ M) a.e. in its interior. Dense jumps do not create gaps in the limiting value distribution. This uses periodicity and the common upward growth law rather than an unjustified continuity assumption on F.
