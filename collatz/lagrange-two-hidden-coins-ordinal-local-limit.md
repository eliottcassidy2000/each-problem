# A span-one switch and a bivariate local limit for generic Syracuse ordinal information

Use [the minimal-lift compiler](https://github.com/eliottcassidy2000/each-problem/commit/63d88d944c1c9cca36fd4cfa58fd75a767e5cdf3) and [the free-cut drawdown formula](https://github.com/eliottcassidy2000/each-problem/commit/cefa4c20c89365d9a2c779b92078fe5cc5534435). The issue is whether the fluctuations of the information are degenerate. They survive even after conditioning on the entire valuation **sum**.

Take independent a_i with probability 2^(−k) at k≥1. Let α=log₂3, X_i=Σ_{j≤i}(a_j−α) from X₀=0, Π_n the ordering of X₀,…,X_n and I_n the surprise in bits of its realized chamber, −log₂ Pr(Π_n=π) at π=Π_n. Write A_n=Σ a_i. This concerns generic coefficient orders, not the ordinal pattern of every fixed positive Collatz trajectory.

**Theorem.** For B_n=(I_n,A_n), μ=(2(1−ρ),2) with ρ as in the free-cut formula, there is a positive definite matrix Σ such that, uniformly for b in ℤ²,

    n Pr(B_n=b) = φ_Σ((b−nμ)/√n) + o(1),

where φ_Σ is the centered normal density. The analogous one-dimensional local limit for I_n holds with √n normalization. At A_n=2n+O(√n), dividing by the marginal local limit gives the conditional Gaussian local limit with strictly positive variance coefficient Σ₁₁−Σ₁₂²/2. Given A_n, the input is a uniform positive composition.

## The information is local up to an exponential tail

At cut i write L_i=max_{s≤i−1} X_s−X_{i−1}, R_i=X_i−min_{s≥i}X_s and M_i=⌊α+L_i+R_i⌋. The exact identity is

    I_n=Σ_i min(a_i,M_i).

Indeed i is free iff a_i>M_i. Nonfree coordinates are fixed by the order; at a free one the minimal lift is M_i+1 since all earlier positions must precede all later ones, and the smallest bridge is attained keeping the other coordinates fixed. Summing over the independent free excesses saves one bit per free coordinate. The mean follows by independence from a_i and the geometric tail. A check against the integer rank-gap construction on all 5,460 words over {1,2,3,4} at lengths 1 through 6 gave agreement.

## Two independent hidden coins

Partition into disjoint blocks of five increments, alternating types H and V. In an H block mark either of

    22123  or  31123,

and in a V block mark either of

    22222  or  23222.

Reveal unmarked blocks fully, and at first only the fact of a mark for the others. Each H choice has probability 2^(−10); V choices have probabilities 2^(−10),2^(−11). All four blocks have minimum at the start and maximum at the end. Call a block isolated if all previous heights are ≤its starting height and all later heights ≥its ending height.

A detail matters for V: its two possible totals differ. To prevent changing outside marks, **first reveal all V choices**, use the argument below for the H switches; separately reveal all H choices and treat V by a different cut as described below. We only need a separate characteristic-function bound in each direction, not simultaneous independence between the two banks.

For H, both totals are 10. All H isolation tests are determined without their coins: every block has known displacement and extrema. For an isolated marked H, its interior does not enter the outside maxima or minima. The local M vectors of the two words are (1,2,1,2,1) and (2,2,2,2,2), respectively. Their information contributions are 7 and 8. For direct verification, the five quantities whose base-two logs are floored are (27/8,9/2,3,9/2,27/8) and (27/4,9/2,9/2,27/4,81/16). Thus conditioning further on the nonisolated coins leaves independent fair jumps (1,0).

For V, first collapse every marked V to 22222. Select all marked V blocks isolated in this **lower** path. Increasing any collection of their second letters from 2 to 3 cannot spoil any selected isolation inequality: earlier-to-later differences across an increment only increase. Within each selected block the path is increasing, so every internal chronological cut there is free. In particular increasing its second letter changes no order anywhere, and hence changes no I_n. Reveal all nonselected V choices. The selected coins remain independent with probability 1/3 of a jump (0,1). This argument does not assume that the unmodified and lower paths have identical orders before selecting the coins.

## Many usable blocks with a sufficiently small exception

For H use the actual path. For V the lower path has independent disjoint five-blocks, with increments modified only inside some V blocks. Each block type has positive mean displacement: 5(2−α) less at most 2^(−11). Full-block displacements have exponentially decaying lower deviations by a common small exponential tilt, and partial blocks can descend by at most 5(α−1). This works also in reverse when measuring earlier heights relative to the starting height. In particular the probability that a past or future partial sum at distance ≥R blocks is negative is O(exp(−cR)), uniformly over the starting boundary and the finite horizon.

A specified mark has a uniformly positive probability of isolation conditional on the mark. On either side, force a sufficiently large fixed number of neighboring blocks to have all letters 4 (or all available letters on a shorter side). This yields a positive buffer. Starting from that buffer, the same tilted geometric sum bounds the chance of any negative partial sum by less than 1/2. The two sides use disjoint variables. A final incomplete block may instead be ignored by restricting candidate locations to the middle half of the path.

Truncate isolation tests to R=C log n adjacent blocks on each side. With large fixed C the probability that any test differs from its full version is O(n^(−4)). Split middle-half candidate blocks into O(R) arithmetic classes spaced more than 2R blocks apart, preserving their type. In each class the truncated indicators are independent, with means bounded below by a positive constant. The exponential bound for sums of independent indicators and a union bound give at least c₀ n usable coins of each type except on probability O(n^(−4)), reducing c₀>0 if necessary. These estimates are for the two separate conditionings above.

## Variance and inversion

For any fixed real vector v, the two conditional variance bounds imply Var(v·B_n) ≥ c₁ n max(v₁²,v₂²) for all sufficiently large n. Likewise writing ψ_n for the characteristic function, on [−π,π]² each coordinate bound has the form

    |ψ_n(t)| ≤ exp(−c₂ n t_i²) + O(n^(−4)),

because the conditional Bernoulli parameter is 1/2 or 1/3. Take the better of the two bounds. In particular there is no hidden parity sublattice.

For completeness, extend the original increments to a two-sided iid sequence and use infinite left and right drawdowns in the vector (min(a_i,M_i),a_i). This stationary vector has mean μ. Its approximation by radius R has L² error O(exp(−c₃ R)) by the same tail bound, independence of the center increment, and its finite second moment. Covariances are exponentially summable by separating disjoint windows. Define Σ by their two-sided sum; replacing the finite sum with the stationary sum costs O(1) in L² by summing the two boundary errors. Thus Var(B_n)/n→Σ and the preceding variance estimate proves positive definiteness.

The centered sum divided by √n has the Gaussian limit: use radius C log n, keep blocks of length ⌊n^(1/4)⌋ separated by gaps exceeding twice the radius, and discard the gaps at variance cost o(n) by covariance summability. The total L² truncation error is o(√n). The retained truncated blocks are independent, and each centered scalar block has fourth moment O(n) by the triangle inequality in L⁴, giving Lyapunov ratio O(n^(−1/4)). Apply this to each fixed linear combination.

Finally in Fourier inversion put t=s/√n. The characteristic functions of the centered scaled variables converge on compact sets and the two bounds dominate by an integrable Gaussian plus O(n^(−4)) on a domain of area O(n). Hence the inversion error tends to zero uniformly in the lattice site. The one-dimensional version uses the corresponding coordinate bound. Since Var(a_i)=2, the marginal Gaussian density for A_n is bounded below on any fixed central window in normalized coordinates, giving the stated conditional result.
