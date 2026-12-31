# Exact dyadic ladder debt is an ordinary clipping quasipolynomial

Source [oracle S19 session log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59565-L59575), actual [script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc_n16_adelic_product_s19.py) and [output](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/lrc_n16_adelic_product_s19.out). Its apparent Gap*Debt conservation on d=2,4,8,16 comes from exact clipping of a fixed finite union of intervals, not from an established adelic product formula.

Fix threshold 1/16; B_s=[1,15]\{s}. For d≥2 the 15-speed set V_{d,s}={1}∪d B_s is primitive. If F_s⊂[0,1] is the closed good set for B_s at this fixed threshold, the physical good set is precisely
[1/16,15/16] ∩ {t: dt mod1∈F_s}.
Each component of F_s is a closed interval or point. Let E_s be the distinct endpoints (an isolated point counts once), and g_s the longest component length. Since 0 is bad the components do not wrap. For d≥3 the interval [d/16,15d/16] contains a full integer period, so the longest component of V is exactly g_s/d. At d=2 the two partial periods [.125,1] and [0,.875] together contain a full copy of each component, because every component is shorter than .75 (even one remaining speed gives length at most .875/2 unless the sole speed were 1, which is not the case). Thus the longest component remains g_s/d for all d≥2.

Exact base interval merge on common denominator L=16·lcm(1,...,15)=5765760 gives the following 16g_s, in skip order 1..15:
1/2,13/60,1/6,11/104,1/10,3/44,1/14,8/45,2/11,12/91,1/6,4/35,1/10,2/33,1/14.
The unique smallest is s=14. Thus the source's best-ladder search has one optimizer for *every* d≥2, not merely powers of two.

For s=14 the base E (numerators over L) is
360360,408408,415800,1081080,1225224,1241240,1801800,2042040,2063880,2522520,3243240,3701880,3723720,3963960,4524520,4540536,4684680,5349960,5357352,5405400.
All speed-1 cut endpoints that are good are already lifts of these endpoints: d/16 mod1 is bad for even d (including d≡0) because a remaining speed divides its reduced denominator, and for odd d it is a unit fraction with at least one remaining binding inverse sign (odd, never the excluded 14). Consequently every unprotected endpoint in the actual source's sense is a lifted base endpoint, counted exactly once. For x∈E the admitted integer j satisfy d/16≤j+x≤15d/16; hence
D(d)=Σ_(x∈E)[⌊15d/16−x⌋−⌈d/16−x⌉+1].
Write d=16m+r, 0≤r<16. Each floor-ceil count increases by 14m; the exact debt is
D(d)=280m+c_r,
c_r=(0,20,34,54,68,88,102,122,140,160,178,194,212,228,246,262).
The maximum gap ratio is 2/(33d), so the product is 2D(d)/(33d). In particular for dyadic d=2,4 this is 34/33, for d≥8 dyadic it is 35/33 (including all d divisible by16). The general all-integer formula tends to 35/33 with exact bounded periodic error, not a field absolute-value product theorem. It gives the entire ladder and does not rule out global bad corners. The source's initial segment itself has zero product despite positive debt.

## A distinct rigorous 2-adic statement

The Cayley formal group F(X,Y)=(X+Y)/(1+XY) has [2](X)=2X/(1+X²), hence reduction mod 2 has [2]=0, infinite height. The term supersingular should not be understood as elliptic formal group height two. Indeed in characteristic two, the invertible change X→X/(1+X) directly gives the additive formal group. Over Q₂, arctanh is the logarithm; on 2Z₂ it is an isometric analytic bijection because its linear coefficient is 1 and higher odd terms have odd denominators, strictly increasing valuation. More explicitly for integer m≠0 and 0≠x∈2Z₂,
v₂([m]_F x)=v₂(x)+v₂(m).
This follows from the isometric logarithm, or LTE applied to (1+x)^m±(1−x)^m. Thus the *integral* finite-depth valuation is ordinary additive, despite the infinite-height reduction. This does not identify the real interval gap with any p-adic absolute value. The genuine bridge would need an arithmetic bound valid for all primitive speed sets, and neither the exact clipping formula nor formal logarithm supplies that bound.

Archive lenses: [Cayley rapidity](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872), [forced odd residues](https://github.com/eliottcassidy2000/math/blob/2f711fc193f96613801500444d56a62334d45535/05-knowledge/results/lrc14_forced_odd_residues_t17_derivation_opus_S73.out), [adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51). Compare Littlewood's residue-preserving lifts: here it is the *physical* cut of a repeated good set, not a finite residue-only sample, that determines the exact correction.
