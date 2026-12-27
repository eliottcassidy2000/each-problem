# Transfer 2033 — punctured high-interval boundary clocks and Bézout certificate

Archive https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L56645 (S603). A zero p0 is boundary-specific, not interchangeable with an arbitrary additive-chain relation. Extend Euler's exact punctured maximum criterion from the seminar following transfer 2031.

Let q=min V, N=max V, g=max gap between consecutive named speeds, and suppose gcd of the gaps is 1. Take integer Bézout coefficients c_i with Σ c_i d_i=1 for consecutive gaps d_i, and B=Σ|c_i|. (In particular B=1 if a unit gap occurs.) Then if

    2q ≥ g B (N−q),

the exact maximin is q/(q+N), and under strict inequality the only maximizing times are ±1/(q+N).

At t=1/(q+N) all phases lie on the short good arc. For a better candidate let w=1−2M; each consecutive difference has ||d_i t||≤w. The Bézout identity gives ||t||≤B w. Reflect t to 0≤t≤1/2. Under the hypothesis a strictly better candidate has w<1/(gB+1), so d_i t≤gBw<1−w; no individual difference can wrap between good phases (a wrapped difference would have magnitude at least1−d_i t>w). Therefore the full literal span is (N−q)t≤w, and t<1/(q+N), contradicting goodness of the q-runner. Strict inequality in the hypothesis allows the same argument at equality, which gives the unique reflected clocks. This is not a restriction on every arbitrary sparse speed set.

## Exact extra-clock criterion at the unit-gap boundary

Assume now B=1 and 2q=g(N−q). At equality w=1/(g+1). If any gap wraps, the no-wrap inequalities can fail only with d_i=g and t=w; otherwise the literal span argument gives the ordinary clock. Hence the only possible additional times are ±1/(g+1). They are actual maximizing clocks iff g is even and every speed has residue in {g/2,g/2+1} mod(g+1). Indeed the good interval in residue coordinates is [g/2,(g+2)/2]; when g is odd there is only one integer inside and the unit gap is impossible. This criterion gives all extra clocks, not merely examples.

An infinite family at each even g≥2: choose k≡1 mod(g+1), k≥g+2, q=gk/2, N=(g+2)k/2. Keep exactly the speeds in [q,N] whose residues are g/2 or g/2+1 mod(g+1). Consecutive gaps alternate 1 and g, the endpoints lie in the two residues, and both pairs of clocks attain the stated value. For g=2,k=4 the family is {4,5,7,8}, with 1/12 and 1/3. It remains a high-interval theorem, not a classification of low AP perturbations or general p0-collapse.

## Lateral sources
- https://github.com/eliottcassidy2000/math/commit/272058e51ff21369e5efb37f01165b90c80f4712 — opus-2026-03-12-S56: THM-126/127 Paley circulant uniqueness + dihedral anti-automorphism
- https://github.com/eliottcassidy2000/math/commit/6ddf0572170394a9ad1ea6eb83ee1113c0ca6b6d — kind-pasteur-2026-07-18-S128c60: THM-1061 + THM-1051 completeness annotation + HYP-7510 + session log
- https://github.com/eliottcassidy2000/math/commit/3fc01213be17b33bf245290c57d01128750d073e — kind-pasteur-2026-03-21-S19: SRCP proof anatomy — sorting loses topology, THM-265, refined conjecture
