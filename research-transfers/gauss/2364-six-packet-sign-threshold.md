# Transfer 2364 — Exact six-packet sign transition on a maximal-growth carrier

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53587 (codex S49, packet signs as a named K4/Tournament Analysis register). Continue transfer 2363 in the doubled-clock independent-carrier limit with m other uniform draws. The named Δ_j is the gain of full cover by filling just sector j minus p1_j/7. Here j=1,...,6, with zero pinned.

Denote A=N4(m), B=N5(m), common scale D=14·7^{m+1}. The six exact signed packet numerators are
```
D (Δ_1,Δ_2,Δ_3,Δ_4,Δ_5,Δ_6)
 = (5B−3A, 4A−2B, 4A−2B, 4A−2B, 4A−2B, −3A−2B).
```
Proof: each sector j has two doubled preimages, each conditional half. At j=1 one is i=0 and needs N5 instead of N4. At j=6 one is i=j and is inadmissible. For the other four both preimages are distinct from zero and j and need N4. Subtract common p1_j/7. The formula is exact on the comparison carrier. For m≥4, A>0 and 0≤B<A, giving four strictly positive middle packets and strictly negative last packet, with total 5(2A−B)>0. The first packet is negative for m=4..7, positive for all m≥8. Direct inclusion-exclusion at m=4..13 verifies signs; for m≥14 use B≥6^m−5·5^m and A≤6^m, so 5B−3A≥2·6^m−25·5^m>0. No sign is zero there. Thus the + run grows from four named packets to five at an exact occupancy threshold, independent of additive doubling of the physical approximants.

For m=6 the sign word is −++++− and the signed numerators are (−5040,18480,18480,18480,18480,−22680). For every fixed m the corresponding physical base powers 0,1,g,...,g^m with top doubled retain this sign pattern for sufficiently large g (transfer 2353 controls the full named joint law). Net positivity is not equivalent to the all-plus packet shape; exactly one or two negative packets survive. This is a direct higher-order occupancy calculation, not a classification of all packet-sign boards or a proof of the archived 1/3 bound.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/09c0aecf4e83b54efa4dec0e71657e76b4012b9f — kind-pasteur-2026-03-07-S30: session close-out with factor-2 discovery
- https://github.com/eliottcassidy2000/math/commit/0f9a4f5a065b02cf26b2031210fb983c6c1e21b4 — kind-pasteur-2026-07-01-S16: reconstruction wall at n=7 (I(Omega,x),d NOT injective, 142 collisions, 90% OCF-cospectral) + blue-spine CONNECTED (n<=6) + double-complement Klein-4 q
- https://github.com/eliottcassidy2000/math/commit/17c632fd33fac3c69e9b65933c7ddad211799375 — opus-2026-03-08-S44: surplus algebraic analysis + relative homology structure
