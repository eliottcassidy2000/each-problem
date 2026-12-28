# Transfer 2540 — exact Bonferroni slack as two named event banks

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50523. The generic bridge proves Bonferroni and D<=p0. The associated lower bound loses two distinct types of positive mass. Denote dense event D, anchored sector cover C (D subset C), safe event G, and rho=mu(G\D). Then exactly
rho = mu(G)-mu(C) + mu(C\D) + mu(D\G).
Proof: mu(G\D)=mu(G)-mu(D)+mu(D\G), and mu(D)=mu(C)-mu(C\D). In particular the Bonferroni and dense-cover slacks are disjoint as *events* (one lies outside D, the other inside D), and both are nonnegative. This is an equality, not a new estimate on the two terms. It remains valid with C replaced by intersection of any number of shifted cover tests.

There is a computable uniform **positive slack** for the anchored progression E={0,1,...,q-1}: from transfer 2536, C\D contains right-hand collars [a/q,a/q+1/(q(q-1))) off endpoints for each unit a, so rho>=mu(G)-mu(C)+phi(q)/(q(q-1)). This remains an honest improvement even if none of those collars belongs to G, because the additional Bonferroni term accounts for D outside G. At q=7 this recovers at least 1/7 as excess over the crude cover bound. Since D is a null set on any q distinct integer offsets (q gaps summing to 1, dense forces equally spaced; one fixed nonzero difference hits a finite grid), rho=mu(G) there, and the whole cover penalty cancels. For fewer than q phases D empty. For larger offset sets the exact slack identity motivates measuring C\D using named configurations rather than presuming it is zero or only ties.

Adding offsets preserves C but may destroy the strict gap; the progression-collar lower bound is not monotone in E. To reuse such a collar for a larger shape one must explicitly exhibit an empty interval of length >1/q. This is why the equality proof preserves D itself.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/5c256b0e44e698bd8914f0549fa1bd4a85b3158a — Exact constant index distinguishes a true slack from a renamed lower bound.
- https://github.com/eliottcassidy2000/math/commit/9169dd44d11a36b3f855f13d0488cd2a28d1f0e0 — Named endpoint parity in the Fourier master table separates two overlap mechanisms.
- https://github.com/eliottcassidy2000/math/commit/ab63289a5d32ecfafe8dc95c79e5f62548c4e473 — H=21 exclusion is a genuine obstruction, not mere failure of one sufficient certificate.
Peer Lagrange's conditioned extreme-score calculation separates shared internal bits from independent external scores. Here exact event slack similarly has two identified sources, not an assumed independence model.
