# Macroscopic low-speed deletion: the full Farey return formula

Keep speeds R+1,…,Q and use clearance 1/Q. Let S(Q,R) be their safe measure on the unit circle. For every 0<α<1 and R/Q→α, S(Q,R) has a limit; the following two-denominator integral includes α>1/2, when low neighborhoods are no longer disjoint. It extends the [dilogarithm regime](https://github.com/eliottcassidy2000/each-problem/commit/3c5ba9a2152ac868a87f8969fc02d1782f30e0cb).

Put Ω={(x,y):0<x,y≤1, x+y>1}, and T(x,y)=(y,⌊(1+x)/y⌋y−x), the [BCZ map](https://arxiv.org/abs/1206.6597). Write x_j for the first coordinate of T^j and μ_α(x)=x(⌊α/x⌋+1). A state is retained if μ_α(x)≤1. For a retained start let τ be the first positive return to the retained states. Set
```
F_α(x,y) = min( sum_(j<τ) 1/(x_j x_(j+1)), 1/μ_α(x_0)+1/μ_α(x_τ) )
```
and F=0 off the retained set (or on nonreturning states, which have measure zero). Then
```
lim S(Q,R) = 1 − (1/ζ(2)) ∫_Ω F_α(x,y) dx dy.
```
Truncating to τ≤J changes the limiting safe measure by at most 1/(ζ(2) α J). In fact the same physical truncation costs at most 2|Farey_Q|/((R/Q)Q² J), where |Farey_Q| is the number of circular gaps. The limit extends to a nondecreasing 2-Lipschitz function on [0,1], with endpoints 0 and 1.

## Proof

A reduced fraction a/d is a forbidden center exactly when it has a retained multiple s=(⌊R/d⌋+1)d≤Q. Its maximal radius is 1/(Qs), set by the smallest such multiple. Both the left and right edges of the intervals are in the order of their centers, including all integer translates: the radius difference for denominators d,e is ≤max(1/d,1/e)/Q≤1/(de), while the center distance is at least 1/(de). Therefore only the nearest retained centers on either side affect a retained gap. Its covered length is the smaller of the gap and the sum of the two radii. In scaled coordinates, consecutive full Farey gaps contribute Q⁻²/(x_j x_(j+1)), giving the finite sum of Q⁻² F_(R/Q) over the cyclic orbit exactly.

Consider the *covered* length, not the unbounded total gap length as summand. Each return contributes ≤2/α in scaled units. The first-return towers are disjoint in Lebesgue measure because T is an invertible measure-preserving map of Ω; on the finite orbit the disjoint intervals between retained centers partition the orbit. The measure or fraction of starts with return >J is at most the total base space measure or fraction divided by J. This proves both tail bounds without quantitative mixing. Recurrence gives a return almost everywhere on the retained set.

For fixed J, F truncated to τ≤J is bounded for fixed positive α (use α/2 for nearby R/Q), with discontinuities confined to countably many straight boundaries and their finite pullbacks under the piecewise-linear branch maps, hence a null set. The finite Farey denominator orbit is the coprime lattice points (d,e) with 1≤d,e≤Q and d+e>Q. Their Q⁻² counting measures converge weakly to Lebesgue measure divided by ζ(2), by Möbius inclusion-exclusion first for rectangles and then for bounded Riemann-integrable functions. The same limit holds with moving α: the finite tests defining the first J statuses are stable away from the branch and threshold lines, also for nearby parameters. More directly, compare R to ⌊Qα⌋; altering one retained speed changes the forbidden measure by at most 2/Q, since the map t→st preserves Haar measure. This also gives the Lipschitz bound. Full AP coverage at α=0 follows from the Dirichlet pigeonhole bound, and α=1 retains no speeds in the endpoint comparison. Take Q→∞ and then J→∞.

## Checks and links

Numerical direct interval-union check for every 2≤Q≤55 and 0≤R<Q, 1,539 comparisons within 10⁻¹⁰; the proof is not numerical. At Q=1000 the safe fractions for α=.50,.60,.75,.90,.99 were approximately .305454,.405013,.577986,.812101,.980120. The distinct archive links are [cubic uncovered-mass minorants](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L23210-L23218) (a bounded read is more robust than the raw gap sum), [normal-fan statement ledger](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46275-L46283) (a finite return word lives on named itinerary polygons), and [odd-partition enumeration](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L67410-L67418) (group the combinatorial types before accumulating weights; here by return word, not individual fractions).

This gives a convergent two-state transfer with a deterministic truncation bound, not a closed dilogarithm beyond the first regime, and not a general Lonely Runner or Hardy conjecture proof.
