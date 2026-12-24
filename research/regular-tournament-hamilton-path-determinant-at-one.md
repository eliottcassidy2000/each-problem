# The regular Walsh determinant can be evaluated at one

The [fixed-degree formula](https://github.com/eliottcassidy2000/each-problem/commit/5a5bcf3d50a59a9bad6d59107196af7f113a7582) left open its use at t=1. Divoux and Wang's [public preprint, Proposition 5.1 and §10](https://arxiv.org/html/2610.23755v1#S5.Prop1) supplies a different bridge. Its Theorem 1.4 already gives the extremal path constant cosh(1)/cos(1); that is a literature result, not a new claim here. Below is the regular specialization, with the same determinant as the independent Walsh approach, uniformly on the full real interval −1<=t<=1. This is a deduction using their asymptotic, not an independent audit of their whole paper.

Let S be the sign matrix, S1=0, and set F_n(t)=(1/n!) sum_pi prod_(i<n) (1+tS_(pi_i,pi_(i+1))). Write ±iσ_j for the paired eigenvalues of S/n, listing any extra zero pairs and leaving one zero aside. Then
`F_n(t)=(1+o(1)) prod_j [(1+t²σ_j²)/(1−t²σ_j²)]`,
uniformly in regular tournaments and t in this interval.

## Exact apex and determinant calculation

On n+1 sites use the nonnegative doubly stochastic matrix Q with zero apex loop, all apex edges 1/n, and lower block (11^T−I+tS)/n. Proposition 5.1 applies to B=Q−J_(n+1). On the original sum-zero subspace, B acts as (tS−I)/n. On the apex contrast it acts by −1/n and on the full constant it is zero. In particular B is normal; its operator norm is at most sqrt(1/2+1/n²) because 2 sum_j σ_j²=(n−1)/n. The entries of Q are O(1/(n+1)) uniformly. These are fixed-constant hypotheses of the proposition, including at t=1.

The exact weighted count is cyc(Q)=n^(−n−1) n! F_n(t), since each path closes once through the apex and there are n+1 edge weights. Therefore Proposition 5.1 gives
`(1+1/n)^(n+1) F_n(t)=(1+o(1)) det(I−B)/sqrt(det(I−B^TB)).`
Write a=1+1/n. Each paired mode contributes `(a²+t²σ_j²)/(1−1/n²−t²σ_j²)`. The apex contributes `a/sqrt(1−1/n²)`. Divide by a^(n+1). Updating a paired numerator to `a²(1+t²σ_j²)` costs O(σ_j²/n) in logarithm; the paired denominator adjustment costs O(1/n²). Sum using sum σ_j²<=1/2. The remaining scalar is 1+O(1/n). This proves the transfer. Each claimed uniformity also follows by applying the proposition to an arbitrary sequence of regular boards and parameters in the interval.

At t=1 this settles the missing *evaluation* step for the regular class. In particular if the normalized operator norm tends to zero, then log F_n(1)=2 sum σ_j²+o(1)→1, so every such regular quasirandom sequence, including Paley, has H/EH→e. For cyclic interval tournaments the appendix of the same paper evaluates the associated determinant and gives cosh(1)/cos(1). Using the independent uniform fixed-degree result, the *signed* omitted Walsh tail at t=1 tends to zero in the iterated limit: the determinant series has nonnegative coefficients and a uniformly bounded value at any fixed 1<r<sqrt(2), by the same sum-of-squares and operator bounds. This does not bound the sum of absolute values of the actual Walsh coefficients at a point, nor erase finite cospectral theta effects.

Three historical lenses: [OCR class weighting](https://github.com/eliottcassidy2000/math/commit/39724d73d3090c353a5e3cfec3a5298a6674e7fe) separates a bulk formula from the right sampling measure; [rhombic covering optimization](https://github.com/eliottcassidy2000/math/commit/1ad66d3662d542cf186220f3eb5be5fdbad944e9) warns that optimizing a geometry does not make it a model of the original observable; [parity-split resonance](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2227-from-klein-2026-07-14-klein-s298-pushed-thm-744-pas.md) uses a named decomposition before taking a limit, as the apex contrast does here.
