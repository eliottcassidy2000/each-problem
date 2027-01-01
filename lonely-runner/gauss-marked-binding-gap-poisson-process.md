# Marked gap Poisson process at a successful signed mutual-runner clock

2027-01-01. Extension of [the local cubic-drift cluster law](https://github.com/eliottcassidy2000/each-problem/commit/735480d62ff94dece1b393b1085e3e1b6f6d1f2a). This is an unconditional theorem in the translated-Haar local model, not a global Farey-cluster independence theorem.

Condition on a uniformly random m=n−1 phase tuple admitting signed clearance 1/n, with independent raw velocities uniform[0,1]. Except for conditional probability o(1), use its unique signing up to global reversal, choosing the global orientation by an independent fair coin. Read gaps in the actual cyclic order. Let s_i be the excess of the i-th signed gap above 1/n and V_i the signed velocities in that order, D_i=V_(i+1)−V_i.

**Theorem.** The point process Σ_i δ_(n³ s_i,D_i) converges on bounded excess intervals to a Poisson point process on [0,∞)×[-2,2] with intensity ds·(2−|D|)dD/4. More generally retain both adjacent signed velocities as marks; their limiting mark distribution is the product of two independent uniform[-1,1] variables. For the first forward (or backward) boundary of the local feasible interval:
- the scaled lifetime is Exp(rate 1/3);
- it is independent of the absolute velocity difference U at the binding gap, whose density is 3u(2−u)/4 for 0≤u≤2, mean 1;
- the two endpoint marks are independent;
- with probability 3/4 the two adjacent runners at a binding gap have opposite signs (the mark distribution weights by the velocity difference).
These are exact limiting marked statements, beyond the unmarked life-length law.

## Proof

As in the preceding local law, the conditional typical signing can be replaced, with o(1) error in probability, by a uniformly prescribed sign vector conditioned on its success. The cyclic order is independent of the normalized simplex gap excess and signed velocities. Thus V_i are iid uniform[-1,1], and s_i=(1/n) E_i/(Σ_j E_j), where the E_i are iid Exp(1) independent of the velocities.

First replace n³s_i by nE_i. Their ratio is n/Σ E_j→1 in probability. On every bounded excess range the rare-event count is tight (the expected number of i with nE_i≤A is at most m A/n). This random near-identity scaling leaves the point-process limit unchanged.

For a finite collection of disjoint bounded rectangles in excess and adjacent-velocity mark space, take mixed factorial moments of the counts. For an ordered k-tuple of distinct gap indices with no cyclic adjacency, the involved E_i and the pairs (V_i,V_(i+1)) are independent, and each probability factors as (Lebesgue excess length/n+O(n^-2)) times the corresponding mark probability. There are m^k+O_k(m^{k−1}) such tuples, producing independent Poisson factorial moments. The O_k(m^{k−1}) tuples with adjacency have total probability O_k(n^-k) per tuple because the E_i remain independent and the mark constraint has probability at most 1. Their contribution vanishes. These finite-dimensional mixed factorial moments determine the marked Poisson process. Push-forward by (v,w)↦w−v gives the triangular difference density.

For a forward boundary, only marks d<0 matter and the scaled hitting time is t=s/(-d). The change of variables s=t(-d) turns the intensity into dt·(-d)ρ(d)dd, ρ(d)=(2−|d|)/4. Its time marginal is dt/3. Backward boundaries use d>0, a disjoint Poisson region; hence the earliest points on each side are independent, with exponential time marginal and independent normalized size-biased marks. Since ∫_0^2 u(2−u)/4 du=1/3 and ∫_0^2 u²(2−u)/4 du=1/3, the displayed density and expected U follow.

For the opposite-sign flag, before weighting, two iid symmetric uniforms have opposite signs with probability 1/2, with conditional mean absolute difference 1; same signs give mean 1/3. Hence the size-biased opposite-sign mass is (1/2)/(2/3)=3/4. By symmetry the restriction to positive or negative differences does not alter this proportion. To pass from compact-excess point-process convergence to the first finite lifetime, note that |D|≤2, so any hit by scaled time A must have excess ≤2A; then let A→∞ using the established exponential survival law.

This identifies the actual active constraint mark: a gap's velocity difference is not an unbiased draw from the two-runner velocity law. A future global Farey process could attach these marks to the head point, but independence of different clusters remains a separate theorem.

Archive lenses: [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), [adaptive prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51).
