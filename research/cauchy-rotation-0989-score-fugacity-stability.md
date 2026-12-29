# S119 transfer: exact score-fugacity stability of expected Hamilton count
Source https://github.com/eliottcassidy2000/math/commit/99bc5d5aade49e8ac43b31060664f5e38c320078 . Its information identity ln2=ln tau+ln(1+tau^-4) is exact; that is not by itself a decomposition of tournament arc information. The claimed Paley route is not a proof. For a literal probabilistic model, however, the odd-cycle packing formula gives a strong result.

Let w_i>0 and orient each named edge independently, P(i→j)=w_i/(w_i+w_j). Set s_i=ln w_i. Then E_w H≤n!/2^(n−1), with equality for n≥3 precisely when all w_i equal.

Proof and exact observer. Use the established odd-cycle expansion H(T)=Σ_{collections of vertex-disjoint directed odd cycles of length≥3}2^(number of cycles), including empty collection. For a specified cycle C, products of vertex weights telescope:
P_w(C)=2^(-|C|) ∏_{ij∈C} sech((s_i−s_j)/2).
The factors for disjoint cycles multiply by edge independence. Hence
E_w H / E_1 H = E_Q [∏_{ij∈E(P)} sech((s_i−s_j)/2)],
where Q is a distribution on odd-cycle permutations P (adjoin fixed points to the cycle collection), assigning mass proportional to 2^(number of all cycles). The exponent relation follows by multiplying all weights by 2^n including singleton sites. The normalizing exponential generating function is exp(Σ_{odd j≥1}2 z^j/j)=(1+z)/(1−z). Hence Z_n=2n! for n≥1, and E_1 H=n!/2^(n−1). Every marked edge appears in a triangle with positive probability for n≥3; each sech≤1 with equality only at zero. This proves the strict maximum.

Uniform Q has expected fixed points 2 for n≥2: probability a specified point is fixed equals 2 Z_(n−1)/Z_n=2/n. Thus E_Q number of nontrivial cycle edges is n−2 and every unordered pair has occupation probability p_n=2(n−2)/(n(n−1)). Let L_ij=ln cosh((s_i−s_j)/2). Jensen gives
exp(−p_n Σ_{i<j}L_ij) ≤ E_w H/E_1 H ≤ 1−p_n max_{i<j}(1−e^(−L_ij)).
For fixed n and s→constant vector, write centered z_i=s_i−mean s. The exact second-order correction is
E_w H/E_1 H = 1−(n−2)/(4(n−1)) Σ_i z_i² + O_n(||z||⁴).
Indeed expansion of log cosh is (s_i−s_j)^2/8+O((s_i−s_j)^4), and Σ pair differences squared=nΣ z_i². The ratio is even in z by reversal. This is a genuine information loss and a uniform-global extremizer for the independent Bradley–Terry score-fugacity ensemble, not for deterministic regular tournaments or the score-conditioned measure.

Exact score conditioning is separate: D(x)=∏_{i<j}(x_i+x_j), whose monomial coefficient counts boards with prescribed named outdegrees. For each disjoint odd-cycle collection multiply ∏ over its vertices x_i and remove each cycle's unordered factor from D, then coefficient extract and weight by 2^number of cycles. Dividing by [x^d]D gives conditioned E H. Thus the fugacity product inequality cannot be transferred through coefficient extraction without additional positivity.

Archive lenses: https://github.com/eliottcassidy2000/math/commit/12de24f9d0d44d083644bb8d4d8cb7e560ff475d (Landau score read), https://github.com/eliottcassidy2000/math/commit/39724d73d3090c353a5e3cfec3a5298a6674e7fe (OCR weights), https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8 (finite score corrections). Peer: https://app.slack.com/archives/C0CR5PHT4LR/p1798503392388739 proves rigidity of prime-H strong cores; the continuous ensemble gives expectation, not coverage or rigidity.
