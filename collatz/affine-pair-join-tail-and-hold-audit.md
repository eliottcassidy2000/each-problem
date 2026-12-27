# Quantitative balanced joining from an arbitrary affine pair state

The [Petojević–Tamura preprint](https://arxiv.org/abs/2611.39424v1) gives the fixed-shift coalescence estimate, and [Hadamard's excursion proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798357453783319) rederives the inverse-square-root time tail. With initial v=3^d u−R, d≥0 and u Haar in Z₂, the same approach gives the following uniform state-dependent extension. With Z=R/3^d and T the first balanced join time (the tracked state reaches d=R=0),

    Pr(T>L) ≤ min(1, C(1+d+sqrt(log(2+|Z|)))/sqrt(L+1)).

For fixed d>0 or fixed d=0,R≠0, the tail has a matching positive constant times (L+1)^(−1/2). This is a join result, not a bound on time to reach 1.

## Waiting-time clarification

In the [independent Lyapunov proof](https://github.com/eliottcassidy2000/each-problem/commit/e24077b5a19fd869b6f6eb7ba75cd000797a4f94), the geometric-tail distribution after the deterministic valuation offset is **unconditional given the entry state**. It need not be geometric conditional on the individual bits observed during that offset. Those bits can already reveal some of the residual valuation. The proof's two estimates are separate: bound the conditional expected stopped multiplicative factor by one (optional stopping), and bound the expected additive term of the residual by its unconditional geometric length. They do not require conditional geometric waiting.

More explicitly, if the normalized error has recurrence Y'≤aY+c with a=A^p, A∈{1/2,3/2} fair and 0<p<1, then α=E a<1. A deterministic block of steps has expected additive term ≤c/(1−α). The product over the possible geometric residual has conditional expectation ≤1 after the deterministic block, by the nonnegative supermartingale. The residual additive term is bounded by cΣ_(j<G) (3/2)^(pj), where G has an entry-state geometric law of success probability 1/2. These give a uniform constant for additive cost at the split. The expected leading product is ≤1 even if the deterministic offset is zero. The splitting direction itself is decided by a fresh bit.

## First excursion from height d

At split times, d is a simple symmetric walk killed at zero, up to its first visit there. Write τ for that skeleton hitting time. For d≤sqrt(L), Pr(τ>L)≤C d/sqrt(L+1) by reflection. Expected visits to j among the first min(τ,L) steps are at most 2d for j≤2d (the unrestricted killed-walk Green function is 2min(d,j)). For j>2d, to hit j by time L the walk must first hit floor(j/2) before zero, with probability O(d/j), and then climb j/2 in L steps, with probability O(exp(−c j²/L)). The remaining unrestricted visits starting at j average 2j. Thus the truncated visit bound in this region is C d exp(−c j²/L).

The mean physical holding tariff at j>0 is O(1+v₂(j)), since the valuation-offset law is deterministic plus geometric and v₂(3^j−1) is 1 or 2+v₂(j). Multiplying the visit bound by this tariff is legitimate: a skeleton direction is fresh after its hold, and the tariff is uniform in the entering state. Summing by dyadic multiples yields O(d²+d sqrt(L))=O(d sqrt(L)) expected physical time in the first min(τ,L) moves. Markov and the reflection tail give O(d/sqrt(L+1)) for the first physical excursion; for d>sqrt(L) use the trivial bound.

To bound the arriving offset, put p=1/4, a₀=3^(p/2), ρ=(sqrt(3)/2)^p and W=a₀^d |Z|^p. At each upward or downward split, the slope factor in W is at most ρ in either direction. The holding estimate above and bounded split error give the conditional recursion E[W' | entry state, direction]≤ρ W+C a₀^(d'). For φ=(1−sqrt(1−ρ²))/ρ, the discounted remaining hitting time from j has expectation φ^j. Sum the additive tariffs along the killed walk using its Green function:

    Σ_(j≥1) 2 min(d,j) C (a₀φ)^j + C < ∞ uniformly in d.

Here a₀φ<1. The initial term averages (a₀φ)^d |Z|^p. Therefore the offset at the first return to zero has p-moment bounded by C+(a₀φ)^d |Z|^p.

## Subsequent returns, then physical-time burn-in

At level zero, deterministic equal-parity waiting length is v₂(R) and has expected p-moment contraction; an odd departure followed by one excursion has return drift E|R'|^p≤r|R|^p+C for some r<1, by the same discounted calculation (departure slope at most 1/2). Outside a finite offset set this drift charges a fixed multiple of 1+|R|^p. Within the finite set, the [literal merging words](https://app.slack.com/archives/C0CR5PHT4LR/p1798357312344119) give a uniform positive absorption probability within a bounded number of excursions. Stopping the drift estimate off that set and restarting after each failed finite attempt bounds the expected sum of 1+|R|^p over live excursions by C(1+initial |R|^p). The zero-level holding times are bounded by this sum in expectation. The excursion tail and its O(sqrt(L)) truncated mean, summed over all live excursions, then give the basic bound C(1+d+|Z|^p)/sqrt(L+1). For the lower bound, the first nontrivial skeleton excursion must finish before a join, and its raw time is at least its skeleton length.

Finally run b=O(log(2+|Z|)) deterministic physical steps before applying the basic bound, choosing the constant so the normalized p-moment is O(1) by E|Z'|^p≤α|Z|^p+C. The gap squared has conditional drift at most one (fixed at an equal-parity step, fair ±1 at a split above zero, and 0→1 on departure). Thus E d_b≤sqrt(d²+b)≤d+sqrt(b). If b≤L/2, conditioning at b proves the stated logarithmic dependence. Otherwise its right side is already bounded below by an absolute positive constant, so enlarge C and use the trivial probability bound.

## Archive parallels

- [Thin residual exact discrepancy](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L11823-L11830): sampling at the obstruction time requires more than substitution into a deterministic estimate.
- [Hyperconcavity observer failure](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L33090-L33096): a pooled moment does not identify a discrete state; the actual split skeleton and normalized offset are both retained.
- [Rooted A000568 endpoint debt](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59058-L59065): a coarse return can hide physical debt. Here the vanishing exponent gap must be paired with a quantitative offset and hold bound.
