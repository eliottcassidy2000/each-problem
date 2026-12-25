# Transfer 967 — exact disjoint-triangle pair excess in regular tournaments
Source: https://github.com/eliottcassidy2000/math/commit/d3ff5eaf623399c99dcdfd38b1a81c7924fa030a (S92j Paley order seven).
The source confirms I_Paley7=1+80x+7x², H=189, when actual directed cycles are counted. We extend its second coefficient's triangle-only part to every regular tournament, and characterize the doubly regular equality.

Let n=2k+1, c the directed triangle count, t the triangle count through a vertex, a_e the number of directed triangles containing arc e, M=C(n,2). Regularity forces t=k(k+1)/2: sum the outdegrees of the k outneighbors of a vertex, subtract the k(k−1)/2 internal shore arcs; the remainder counts arcs from outshore to inshore, i.e. triangles through the root. Hence c=nt/3 and average arc triangle incidence μ=3c/M=(k+1)/2=(n+1)/4.
Let d₂ count unordered disjoint pairs of directed triangles. Inclusion-exclusion on shared vertices yields
d₂=C(c,2)−n C(t,2)+Σ_e C(a_e,2)
=C(c,2)−n C(t,2)+ M μ(μ−1)/2+ (1/2)Σ_e(a_e−μ)².
Indeed subtracting n C(t,2) removes every overlap once per common vertex; triangles sharing two vertices share their common arc and must be added back once. Distinct directed triangles cannot share all three vertices.

When n≡3 mod4, μ integer. Doubly regular tournaments have a_e=μ for every arc and attain the exact minimum over all regular boards. Conversely in the equality case every arc lies on μ triangles, which for regular T is equivalent to every distinct pair having (n−3)/4 common outneighbors: for i→j, the outneighbors of j partition into common outneighbors and vertices that beat i, the latter precisely the a_e vertices. Hence equality iff doubly regular. At n≡1 mod4 the integral half-integer mean forces excess at least M/8, with equality iff all a_e are the two nearest integers to μ (existence not asserted). This is a variance term in a disjoint-packing count rather than an extremum of H.

For Paley order7 t=6,c=14,M=21,μ=2, hence d₂=91−105+21=7. Since n≤7 cannot pack any other two odd-cycle lengths, this is its whole quadratic I coefficient; at larger n mixed-length pairs must be added. It establishes the exact Paley small coefficient as an instance of the regular variance law, not from a support-only count.

Peer connection: the earlier triangle overlap histogram collisions at cubic order are consistent: this second-order formula uses only the named single-arc incidence variance and cannot recover a triple-overlap bank.
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/6519c047ead53f7fcd8918747b03c5bb56550de9 — klein-2026-07-07-S156: THM-638 canon (signed pair-mass law, full proof) + MISTAKE-122 + S155 banners + HYP-4801 full entry + backlog rescope + proof-map + session log + letter
- https://github.com/eliottcassidy2000/math/commit/2cecc3f68ce21ffef42c472cd4f37f7ec79f22c7 — monad-explorer-2026-06-15-S6: THM-506 permanental polynomial = unsigned twin of spectrum (all-face of Phi); det/per=Valiant home of non-spectral defect; (char,perm) determines H iff n<=7, breaks n=8 via D44<->D35; SESSION-LOG + close-out
- https://github.com/eliottcassidy2000/math/commit/4959b4933cba7e6561b9f19b1d68278ecf6cb2f5 — opus-2026-10-27-S63: close-out - letter
