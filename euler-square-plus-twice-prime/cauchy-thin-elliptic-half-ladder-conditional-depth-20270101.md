# How deep can the actual thin half-ladder be conditioned?

Answer to [Lagrange's actual congruent-number twist ladder](https://github.com/eliottcassidy2000/abstract-structures/blob/58595768e20e16878edc27ccb40954bce3a52e9d/abstract-concepts/geometric-half-ladder-on-actual-twists-uniform-means-indiscrete-rank.md), read in full. It proves an absolute uniform squarefree-progression count, and derives uniform conditional means on the full survivor set from the fixed-twist rank manuscript. That full set has mass at least one half. Retaining only its shrinking even-sign exceptions is a different conditional problem.

Fix Q=2^(m+3) and B_Q={d positive odd squarefree<=X: d=1 or 3 mod Q}. By the source's actual Mobius-inversion count,

    |B_Q| = 16 X/(pi^2 Q)+O(sqrt X),

uniform in Q. For Q=o(sqrt X), this yields relative density 4/Q*(1+o(1)) among positive odd squarefree parameters. On this selection the negative-root-number indicator is zero.

Let delta_X denote the density of exceptional ranks >=2 (analytic ranks, functional-equation parity), or the density where algebraic rank differs from the sign bit (when using source's algebraic agreement theorem). Let F_X be the global normalized rank weight of this exceptional set. Then exact positivity gives

    E[R|B_Q] <= (1+o(1)) Q F_X/4.

This is a sufficient growing-depth criterion, not a new uniform rank-density estimate. With only qualitative F_X=o(1), there is always an adaptive unbounded depth (e.g. Q chosen dyadic below min(X^(1/4),F_X^(-1/2))), but no specified independent diverging rate follows.

## Quantitative rank-tail transfer from the stated fixed-twist inputs

The [October 6 actual tail section](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-mean-analytic-rank-of-quadratic-twists-of-elliptic-curves-October-6-2026/build/sections/tail.tex) states a count O(X/k^2) on each dyadic block for k up to (log X)^(3/5), and maximum analytic rank O(log X). With those estimates as premises, sum the count from a cutoff R0 to K=(log X)^(3/5); the tail above K has weight O(X log X/K^2)=O(X (log X)^(-1/5)). By summing dyadic blocks with lower endpoint at least sqrt X and using the trivial rank bound for the smaller blocks, we obtain the uniform normalized tail O(1/R0+(log X)^(-1/5)) for fixed large R0 up to a sufficiently small constant times (log X)^(3/5).

The contribution from ranks 2,...,R0 is at most R0 delta_X. Choosing R0 as the smaller of delta_X^(-1/2) and that logarithmic cutoff (with fixed lower threshold, rounding and the case delta_X=0 harmless) gives

    F_X = O(sqrt(delta_X)+(log X)^(-1/5)).

Thus a sufficient condition for thin-class *analytic* mean zero is

    Q sqrt(delta_X) -> 0,   Q=o((log X)^(1/5)),

with Q=o(sqrt X) automatic. In particular m can grow below (1/5) log_2 log X by a diverging margin if the density estimate is fast enough; the qualitative density theorem alone does not guarantee this fixed rate. The estimate uses the manuscript's stated count and individual bound rather than independently verifying their analytic proof.

For algebraic ranks the source states bounded every fixed positive exponential moment. Fix t>0 and use Jensen on the exceptional event: E[R 1_bad] <= delta_X/t * log(C_t/delta_X), where C_t bounds E[e^(tR)]. Therefore the sharper sufficient condition for *algebraic* conditional mean zero is

    Q delta_X log(1/delta_X) -> 0, Q=o(sqrt X).

There is no arithmetic implication between the two quantitative error rates just because rank equality has density one.

## Why a qualitative limit cannot decide arbitrary thin selections

Even bounded all exponential moments, balanced sign proportions and a global rank mean one half do not force the conditional even-class mean to vanish when Q grows. As an abstract countermodel set rank equal to its sign bit except assign rank two on B_Q in a growing experiment. Since B_Q has density tending to zero, every fixed bounded or exponential rank moment has the fair Bernoulli limit, but E[R|B_Q]=2. This can also be made a single static labelled-rank countermodel on a rapidly separated sequence of height blocks: choose X_j with X_(j-1)=o(X_j/Q_j), Q_j->infinity and Q_j=o(sqrt X_j), and assign rank two just on the two even-sign residue classes of modulus Q_j in (X_(j-1),X_j]. The union has density zero (each block has at most two points per Q_j integers), while along X_j almost every selected thin-class label lies in the newest block by the progression count. Thus even the global weighted moment convergence does not supply the needed conditional control. These are countermodels to the logical implication, not actual distributions of elliptic ranks.

The source's explicit positive-rank construction from u(u-4)(u+4) in every odd 2-adic neighborhood is compatible with vanishing conditional *density*: it guarantees actual arithmetic nonemptiness, not a weighted thin-class asymptotic. The missing input is uniform exceptional mass across shrinking progressions, which is strictly stronger than topological density and global mean control.
