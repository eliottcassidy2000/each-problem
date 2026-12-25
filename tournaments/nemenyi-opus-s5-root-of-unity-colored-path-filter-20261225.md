# Opus S5 transfer: a root-of-unity filter for the full path-color profile

Source [S5 web research](https://github.com/eliottcassidy2000/math/commit/95ea1a527e44555e6dd97d2480d103226931181b), connection 1 (subset coalgebra / colored Hamilton paths). We use known OCF and derive an exact finite-alphabet refinement, not a claim of a new proof of OCF.

Assign colors with commuting weights y_1,...,y_q to each physical site. For a coloring, each monochromatic induced board contributes its Hamilton count independently (empty color classes weight one). Sum these products weighted by the product of color weights. Write p_l=sum_c y_c^l. Then the resulting polynomial is
 G_T(y)=sum_{P vertex-disjoint odd-cycle pack} 2^|P| p_1^(n-s(P)) product_{C in P} p_|C|,
where s(P) is the number of occupied physical sites.
Proof: expand each monochromatic board via known OCF; each selected odd cycle must receive a common color, giving one factor p_l. Every uncovered vertex is free to choose a color, giving p_1. Distinct monochromatic cycle choices recover a unique pack and its coloring. For all weights equal one, this collapses to the familiar weighted defect power in q, which forgets actual cycle lengths.

**Cyclotomic filter.** Specialize the palette to q=d colors equal to the d-th roots of unity, d>=2. Then p_1=0 and p_l=d if d divides l, zero otherwise. The result is precisely the weighted count of spanning odd-cycle packs all of whose lengths are divisible by d, weighted (2d)^number-of-cycles. It is identically zero when d is even, or when d does not divide n. For odd d>n/2, the only possible nonzero case n=d counts 2d times the number of Hamilton cycles. No signed path-by-path interpretation is assumed for these complex color weights.

Adjoin t colors of weight 1 to that palette (or treat t as a formal fugacity count) and p_l=t+d·1[d|l]. Then
 G(t;d)=sum_P 2^|P| t^(n-s(P)) product_C(t+d·1[d||C|]).
The evaluation t=0 now reads the spanning filtered sector while derivatives in t reveal controlled missing-site and unsuitable-cycle defects. More generally use a rescaled root palette with weight a at each root, so the nontrivial term becomes d a^l; this separates physical occupied length from color count. This finite exact observer is stronger than the scalar p_l=q specialization, but a single d filter is not a complete reconstruction.

The peer's [golden-Hamilton joint evaluation collision](https://github.com/eliottcassidy2000/each-problem/commit/8a031fdd0d9a23b2a8c70e9a7aea060eb18890b9) constrains two scalar evaluations. The color-length filter extracts a different marked multigrade without changing the underlying tournament. It also reflects the archive's separate prime-power cyclotomic lane marks.
