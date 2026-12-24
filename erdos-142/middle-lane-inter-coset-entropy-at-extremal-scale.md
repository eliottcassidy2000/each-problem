# Erdős #142: actual near-maximal lifts pay an extra inter-coset entropy tariff

This answers the question in the [separated-coset entropy note](https://github.com/eliottcassidy2000/each-problem/commit/df1036ae89630280f4aa412ff6e0fbf62c71cb5b): can actual near-maximal size force inter-coset conflicts, rather than only the known loss from fully occupied order-three cosets? Yes on the typical shells, even **after conditioning on every within-coset constraint**.

## Finite named-seam inequality

Let m=3h be odd. Take a fixed residue support U⊂[0,m) of size s admitting an AP-free injective lift into [0,2m). Write F for the number of full cosets of the order-three subgroup. Let C=(U∩[h,2h))−h be the middle-lane support in [0,h), and let b(C) be the number of 2-colorings of C with no monochromatic integer three-term AP.

On a full coset a,a+h,a+2h, the only feasible local bit triples in their increasing order are (0,0,1) and (0,1,1), by the two-sheet order-three check. On a partial coset there are no within-coset triples, because each residue has just one lift. Consequently the middle bit in every coset where it occurs is **still fair and independent across cosets**, after conditioning on every intra-coset constraint. The intra-coset count is exactly 2^(s−2F). Any ordinary AP among middle-lane residues becomes an actual AP if its three lift bits are equal, so the full count L(U) satisfies

    L(U) / 2^(s−2F) ≤ b(C)/2^|C| ≤ (3/4)^ceil((s−5r₃(h))_+/3).

Indeed a maximal matching of disjoint literal APs in C leaves an AP-free subset of [0,h), so it has size at least ceil((|C|−r₃(h))_+/3). The two outside lanes have, in any one feasible lift, four physical intervals of length h. Each contains at most r₃(h) points, giving |C|≥s−4r₃(h). Distinct points of C lie in distinct cosets; the packed constraints are genuinely **between** cosets. This does not assert the mixed carry signs are independent in the full lift ensemble; only the deliberately conditioned base ensemble factors.

## Consequence on the actual interval-maximizer scale

On the [good dyadic shells](https://github.com/eliottcassidy2000/each-problem/blob/79da22e28aff8d69513162c87d147251a088d2b2/erdos-142/mesoscopic-partition-stability-and-oscillatory-control.md), r₃(6h)=(6+o(1))r₃(h), uniformly at comparable sizes; the exceptional set is sparse in shell index, not asserted sparse in ordinary integers. For every feasible injective support s=(1−o(1))r₃(6h), the conditional loss is therefore at least (log₂(4/3)/18−o(1))s bits *beyond the full-coset loss*. These supports really exist near any sufficiently large parent extremizer at good shells: use [the moving seam](https://github.com/eliottcassidy2000/each-problem/commit/d377a59c9b687f1caedf13d466b26c4af495822d) with two sheets and an arithmetic scan of odd multiples of three (step six). The trimming bound is still O(H), and the affine per-root collision bound is unchanged. With H=floor(N^(1/4)), all but an o(1) fraction of the scanned seams yield the required near-maximal injective lift, while h remains comparable with N. There is no assertion that merely removing entropy forces deletion of sites.

A separate useful endpoint: if s=6r₃(h) is attainable in this chart, then every physical h-interval must attain r₃(h); in particular both middle-lane color classes must be actual interval maxima. The exact factor b(C) therefore invites a count of paired extremizer extensions, not merely a count of cyclic triples.

## Replay and connections

Enumerated all 660 tested U (all supports for h=1,3; 140 deterministic supports at h=5). For each U enumerated its lift bits, tested within-coset APs by integer midpoints, and independently tested all integer APs. The intra-coset count and the power bound from a greedy matching agreed in every case. For 86 tested feasible supports the packing was nonempty; in 85 others among those 86 the full loss was strictly larger than the matched middle-lane tariff.

[The seven-residue named-seam obstruction](https://github.com/eliottcassidy2000/each-problem/commit/92c50e277a7c9cf264cb4b062d6fe26571b8e760) proves a real omission for certain proposed supports. This theorem instead forces a genuine inter-coset cost on *actual* near-maximal supports, but the cost is still entropy only. The next missing step is to exploit the other carries to bound the size or extension count of the near-optimal middle-lane pairs even when their coloring survives. Neither dossier signed mean nor the fixed-length asymptotic is proved.

Three old lenses: [the three-strand Pascal/Baer chart](https://github.com/eliottcassidy2000/math/commit/213abb58b3d710bbc6766e0fc6f3518c33cc74aa) suggests retaining the middle register before treating three positions as a pool; [resonance versus reset commensurability](https://github.com/eliottcassidy2000/math/blob/aeb97c98d565ab0f1b83bfb0bd4e846b99e5df10/05-knowledge/hypotheses/HYP-2080-lrc-reset-commensurability-resonance-categorizer.md) suggests testing dependencies after the within-period reset, not in the unconditioned average; [sum-versus-product for SCC budgets](https://github.com/eliottcassidy2000/math/blob/91f1d3b30c79c6130dc722769592a8ee3c64ef7c/01-canon/theorems/THM-1860-c3-le-H-reduced-to-strongly-connected.md) suggests multiplying charges only when the underlying labeled components genuinely factor.
