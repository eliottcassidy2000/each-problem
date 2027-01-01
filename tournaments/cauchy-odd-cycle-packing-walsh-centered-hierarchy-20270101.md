# Odd-cycle packing Walsh hierarchy: raw coefficients start at degree two, centered ones at 2k

Source [kind-pasteur June 15 S6, HYP-2532](https://github.com/eliottcassidy2000/math/commit/20ab07f3609750172fb72e08fd04f08bdc016d66) conjectures a degree-2k onset for α_k. This is false for the raw count; it is exactly right for a physically centered packing observable.

Work on the full unbiased labeled tournament arc cube, writing x_vi=+1 if v beats i, −1 otherwise, x_iv=−x_vi. An undirected named simple odd cycle C of length ℓ has two directed realizations. Let I_C be the indicator that it is directed in either orientation. If edges are signed along a consecutive orientation of C,
  I_C=2^(1−ℓ) Σ_{F⊆E(C), |F| even} ∏_{e∈F}x_e.
Indeed expand the products for the two possible orientations. In particular E I_C=2^(1−ℓ). Let α_k(n) be the number of packings of k vertex-disjoint directed odd cycles, counted without ordering. This is Σ_P ∏_{C∈P} I_C over named undirected odd-cycle support packings P. Put M_j(N)=E α_j(N), with M_0(N)=1 and M_j(N)=0 for N<3j.

## Exact degree-two projection

For a named same-end wedge x_vi x_vj, a term contributes iff the two edges occur on one packed cycle. A cycle containing both traverses one edge inward and the other outward at v, giving coefficient −2^(1−ℓ). The number of ℓ-cycles containing this particular wedge is (n−3)_(ℓ−3): direct the path i-v-j, then arrange the remaining ℓ−3 vertices in order until returning to i. The other packed cycles lie on the complementary n−ℓ sites; their average count is M_(k−1)(n−ℓ). Hence set
  C_(n,k)=Σ_{odd ℓ≥3, ℓ≤n} (n−3)_(ℓ−3)·2^(1−ℓ)·M_(k−1)(n−ℓ).
The wedge coefficient is exactly −C_(n,k). Coefficients on disjoint edges vanish by relabeling that swaps the endpoints of one edge and fixes the other (the statistic is label-invariant and that monomial changes sign). Thus, with centered score s_v=Σ_{i≠v} x_vi, the complete degree-two projection is
  [α_k]_2 = −C_(n,k) Σ_v Σ_{i<j, i,j≠v} x_vi x_vj
           = −C_(n,k)/2 · (Σ_v s_v²−n(n−1)).
For every k≥1 and n≥3k, C_(n,k)>0 already from ℓ=3, so every nonzero raw packing count has genuine degree-two fluctuation; the proposed raw 2k onset fails for k≥2. All coefficients on odd degrees vanish by converse parity as in the source. Its level-two Walsh energy is exactly 3 binom(n,3) C_(n,k)², since the same-end wedges are distinct orthonormal characters.

## The correct centered partition hierarchy

Define J_C=I_C−E I_C, and B_j(n)=Σ_{P:|P|=j}∏_{C∈P}J_C. Each J_C has support only on nonempty even subsets of that cycle's edges, so the product of j disjoint cycles has degree at least 2j. B_j is nonzero on level 2j whenever n≥3j: choose j pairwise vertex-disjoint named wedges (3j sites). A contributing packing must place each wedge's two adjacent edges together on one cycle, because separate cycles have disjoint vertices. To reach total degree 2j with j centered factors, each cycle contains exactly one wedge. All such contributions have the same sign (−1)^j in the outward-at-center convention; the j triangles on the wedges give a nonzero term. Hence B_j has exactly the claimed lowest degree.

The raw count expands with named support-size weights, not just k:
  α_k(n)=Σ_{j=0}^k Σ_{P:|P|=j} [∏_{C∈P}J_C] · M_(k−j)(n−Σ_{C∈P}|C|).
Proof: expand each raw product into centered and constant choices, group by the centered subpacking P, and sum the constant weights of the remaining packing over the complementary sites. This identity isolates the precise physical weights required to turn the raw hierarchy into a centered one. For all-triangle packings the support sum is 3j and the expansion simplifies to a scalar triangular transform by j alone; for arbitrary odd cycles it cannot generally discard their lengths.

This distinguishes genuine degree from converse parity, preserving the earlier [odd-cycle gas kernel](https://github.com/eliottcassidy2000/each-problem/commit/762be32396e024cc77f9bca55eb586ab746984be) and the [Walsh score fluctuation](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) as separate geometric/data registers. It does not identify the raw α_k with its centered component or imply independence of higher Walsh fluctuations.
