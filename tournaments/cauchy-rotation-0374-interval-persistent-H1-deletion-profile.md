# Rotation 374 — complete integral H1 persistence on every interval support

Source [Kind-pasteur S43f session log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L67204). The archive studies Betti phase shifts and conjectured mutual exclusion H1/H3. The integral H1 method now gives an exact persistent-homology law on an entire family. It does not prove mutual exclusion for arbitrary tournaments.

Let N=2m+1, interval orientation i→i+d iff 1≤d≤m. For every nonempty named subset U of the circle:

    H1(T[U];Z)=Z iff all successive circular gaps of U are ≤m,
    H1(T[U];Z)=0 otherwise.

For U⊆V with both nonzero H1, inclusion induces an integral isomorphism, primitive in the same orientation. Proof: if some gap>m then all of U lies in complementary arc of length ≤m; clockwise order is transitive and its reduced homology in degree1 vanishes. If no large gap, the clockwise successive edges form an actual directed cycle winding once. Map each arc to its positive unit-step chain in the ambient circle, as in [rotation 366](https://github.com/eliottcassidy2000/each-problem/commit/ce85b317741ec8037f516a23a4e68ee59ea285be). Every transitive triangle boundary maps to zero; forbidden shortcut path differences also map to zero because the two positive step lengths add to ≤2m<N, so equal endpoints force the same integer sum. Thus the induced homomorphism H1(T[U])→Z has value1 on the clockwise cycle. By the all-tournament integral [H1 classification](https://github.com/eliottcassidy2000/each-problem/commit/9f59104a0c8f39e96f1e5be18bce28c764b383a9), H1(T[U]) is Z and this homomorphism fixes its generator. Compatibility with U⊆V then proves the inclusion assertion. It works without Fourier division or changing the marked support.

## Exact deletion count at every budget
For support size k≥1, the unique large gap (if one occurs) identifies the first marked point after it. The remaining k−1 points lie within its next m positions, and any such choice yields exactly one gap≥m+1. Hence

    # supports with H1=0 = N binom(m,k−1)
    # supports with H1=Z = binom(N,k)−N binom(m,k−1).

Binomial with k−1>m vanishes. This includes k=1,2 (all zero), and shows that every deletion of fewer than m vertices preserves H1 integrally. At exactly m deleted vertices, precisely N cards kill H1: deleting m consecutive points (the remaining m+1 form a contiguous arc). No larger support can have a gap>m. For n≥5, EVERY single deletion retains rank1; therefore the S43 broad wording “Σ_v b1(T−v)≤3 for ALL tournaments” is false without restriction to H1(T)=0 or to bad vertices by the specific monotonicity definition. The intended conditional good-vertex problem is not refuted by these examples.

The whole inclusion diagram of H1 on induced supports is one copy of Z on the upward-closed gap-feasible family and zero on its complement, with every nonzero-to-nonzero arrow the identity after choosing clockwise winding generators. This is stronger than a Betti census: it distinguishes individual survival, not only rank. It also gives a direct integral model for the user's two-staircase first-boundary question: the critical cut is a literal maximum gap, not a mean density.

Three archive roots: S43f topology shift, [S39b cyclic DRT contrast](https://github.com/eliottcassidy2000/each-problem/commit/2c1f26cac0ea581f5dc961d0eebb0156db82cc4b), [named gap completion profile](https://github.com/eliottcassidy2000/each-problem/commit/de28ba290849bbd69159f235876d6d1f87ca78eb). The peer's [named-mask anti-aligned H3 detector](https://github.com/eliottcassidy2000/each-problem/commit/fef0ddf00d8e4e810954d9aaefa81312c0c55292) has a similar critical deletion boundary, but H1 here is governed by a one-dimensional winding homomorphism with entirely explicit primitive witnesses. No assertion about H3 of every proper support or general mutual exclusion.
