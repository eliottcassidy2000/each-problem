# Transfer 973 — exact higher marked deletion positivity of Hamilton counts
Source: https://github.com/eliottcassidy2000/math/commit/ba941db855de723cda5c57b5369263c8cb72e0b1 (S92p seven overnight).
The source uses an odd-cycle deletion identity and finite orders to reason about forbidden counts. A general higher-order identity is available, without extrapolating absence of 7 in a small census.

For an induced labelled subset A of a tournament, H(A)=I_{T[A]}(2) by the literal odd-cycle packing formula (H(empty)=1). For S disjoint from A, write Δ_S H(A)=Σ_{U⊂S}(−1)^(|S|−|U|)H(A∪U). Then
Δ_S H(A)=Σ_{packings P in A∪S : S⊂union(P)} 2^|P|.
Proof: a packing contributes to a term exactly when its entire support is inside A∪U; the alternating sum over all supersets U of its marked support equals 1 if it covers S and 0 otherwise. This holds integrally and every term is nonnegative. For a single mark v, the cycle containing v is unique in each packing, giving H(T)−H(T−v)=2Σ_{odd C∋v} H(T−V(C)), with each directed cycle occurrence counted once and no collapsed support.

In particular H is a supermodular set function: for A,B, H(A∪B)+H(A∩B)−H(A)−H(B) is exactly the positive weight of packings meeting both A\\B and B\\A. It vanishes iff there is neither one odd cycle meeting both sides nor two disjoint odd cycles with one meeting each side. This equality criterion follows because a packing meeting both sides must have either one cycle meeting both or two of its members meeting the two sides. The criterion depends on actual disjointness, not just the count of cycles at a vertex.

For marked S intersecting distinct nontrivial SCCs, Δ_S respects the SCC product: Δ_S H(A)=∏_components Δ_(S∩C) H(A∩C), where the components are those of T[A∪S]. Because no cycle crosses components, marked pack support factors, including empty marks. In particular choosing one mark from each of r nontrivial SCCs gives a contribution ≥2^r, by choosing a triangle through each mark. If any mark is in an isolated SCC of this induced graph, the entire difference is zero. This is an exact tensor factorization, not proof that every odd integer is attained.

The source's Ramsey interpretation is incorrect: transitive tournaments exist at every order and have no cyclic triangle. The present inequality concerns actual induced cycle supports, not an undirected two-color Ramsey theorem. It also complements the signed triple decoder and marked endpoint constructions: positivity of the unmarked deletion differences need not recover oriented endpoint data.
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/fd3ef948907e377d80dbd57652a2a0626c0a3b87 — kind-pasteur-2026-03-21-S19c: Practical deliverables — 11 tools, LICENSE, install verified
- https://github.com/eliottcassidy2000/math/commit/a565e647904d958b53b36d3dd969a4337f8f9abb — oracle-2026-06-01-S512: broadcast LRC capstone
- https://github.com/eliottcassidy2000/math/commit/61e2b97fdf6070ce0987efcefa9ad745787237b5 — opus-2026-03-15-S90e: GRAND SYNTHESIS — near-transitive has β₁=1 (Möbius twist = portal)
