# Math transfer 8–10: the quadratic residual is supported on touching edges

## Pinned March sources

- [8 / S9](https://github.com/eliottcassidy2000/math/commit/d6c0052a624d76ee9c062e2238eeccd10eb6bb84) audits the manuscript's mod-four calculation, ordinary staircase tableau count, and transitive uniqueness argument. The tableau question now has [a separate weighted repair](https://github.com/eliottcassidy2000/each-problem/commit/d0354665e79e10b6479786881fb76e561294e24d).
- [9 / S10](https://github.com/eliottcassidy2000/math/commit/6f4b270b34cc581fa3901d68d4ade10234eaf1db) separates the inductive Claim B identity from the invalid passage from the even/odd split to the full odd-cycle formula.
- [10 / S11](https://github.com/eliottcassidy2000/math/commit/0d9376b78be7b9581444509d0615551f3757a67f) records the full-tiling Tribonacci recurrence and perpendicular geometry. Its recurrence is not used as a theorem about arbitrary tournaments below.

## Two-edge continuation

Keep the fixed apex shore model and A−D defect of the [linear-layer note](https://github.com/eliottcassidy2000/each-problem/commit/7d05445072354af3b2fb5f45526285d7b980d49c). Every coefficient E[(A−D)X_e X_f] for two *disjoint* interior edges is zero. Touching pairs need not vanish, so subtracting the linear layer leaves a genuinely local quadratic diagnostic, not a zero residual. This result concerns only the degree-two projection.

If either disjoint edge lies within one shore, its endpoints exchange without changing the fixed apex or the other test edge, proving zero immediately. Take two cross edges x1→y1 and x2→y2 as positive. For A, fix the Type-II pair; if some test edge is disjoint from this pair, exchange its endpoints in the Hamilton orders to cancel its sign. Otherwise the two test edges must both touch the marked pair; the pair can only be x1,y2 or x2,y1. Each forms a single ordered four-point block with both test edges backward, so both contribute positively. Their total coefficient is 2(n−4)!/2^(n−2).

For D, if one or both disjoint edges lie in the complement of the apex cycle, complement symmetry kills the coefficient (configuration reversal for a single edge, exchange of the endpoints of one edge for two disjoint edges). If an edge on the apex cycle has both endpoints strictly internal to the off-apex path, those endpoints exchange and cancel. Surviving orders have one named forward edge first and the other last; each assignment has (n−5)!/(n−h)! completions at odd cycle length h≥5. Counting both assignments, applying the fair edge probability and the expected complementary packing, gives 2(n−5)!/2^(n−3) per odd length h<n and half that at h=n. The effective number of lengths is (n−4)/2, so the result matches A exactly.

For a nonzero adjacent control at every n≥4, let y be the only vertex in the in-shore and take x1,x2 in the out-shore. In A the two marked edges form x1→y→x2 or its reverse, with exactly one Type-II appearance and sign product −1 in either order. This gives −2(n−3)!/2^(n−2). In D, the two edges would both have to occur on the apex cycle (the unique y is required there), but this makes y internal on the off-apex path, whereas y must be last. So D contributes zero. Exhaustive replay through n=6 gave 105 disjoint coefficients and ten named instances of this adjacent family.

[Peer S56](https://github.com/eliottcassidy2000/each-problem/commit/ba118c0c6b927fc3f07120c2a5f08b6f6ef5af1f) shows that deterministic triples and quadruples of disjoint cycles can reverse a board ranking; the cancellation here does not contradict that. It is specifically a two-edge conditional projection in the fair model, not a globally valid deletion of disjoint packing terms.
