# Exact leading ANF support of the first nonconstant Hamilton-count bit

Archive [mac-mini June 11 S1](https://github.com/eliottcassidy2000/math/commit/3c3a18ed2781b76446a3ef83ba88103252eec476), actual [THM-478](https://github.com/eliottcassidy2000/math/blob/3c3a18ed2781b76446a3ef83ba88103252eec476/01-canon/theorems/THM-478-digit-one-degree-law.md) read. Its upper degree bound was proved, equality conjectured in HYP-2406. We close equality for all n≥4 and identify and count EVERY top monomial, not only one witness.

Use a labeled vertex order 0,1,...,n−1 and fix consecutive arcs i→i+1 to give a Hamilton spine. Every other unordered pair contributes one independent Boolean orientation bit. This is the archive's tiling chart with M=binom(n−1,2) free bits. Write H(T) for directed Hamilton path count, d_1 for its second binary digit (least significant digit d_0=1), and m the largest odd integer ≤n, D=m−1. We use the published modulo-four refinement of Rédei as stated in [Grinberg–Stanley, The Redei–Berge symmetric function of a directed graph](https://arxiv.org/abs/2307.05569), and in actual source THM-478: d_1 is the parity of the number of nontrivial odd directed cycles. The new result is the degree and support theorem below.

**Theorem.** For n≥4 the degree of d_1 in the Boolean algebraic normal form is exactly D=2 floor((n−1)/2). Its homogeneous degree-D part consists of the monomials
  ∏_{e∈P} x_e
where P runs over all UNDIRECTED simple paths of length D on m distinct labeled vertices whose edges avoid the fixed consecutive spine edges. Every such monomial has coefficient exactly 1; all other degree-D monomials have coefficient zero. For n=3 the chart has one variable and d_1 has degree1.

Proof. Group a directed odd cycle of length ℓ with its reversed orientation, treating its underlying undirected cyclic order once. If all its edges are free, after possible affine complements of variables its combined indicator mod2 is ∏ z_e+∏ (1+z_e). Its top ℓ term cancels and every degree ℓ−1 term corresponding to omission of one edge has coefficient1. If exactly one edge is fixed to a spine orientation, only one of the two orientations is compatible; its indicator is a product of affine free bits, with top ℓ−1 term coefficient1. With two or more fixed edges, degree≤ℓ−2 or both directions vanish. Thus only cycles of length m contribute at degree D. In each contributing case the selected edges form a simple free-edge path of length m−1; its unique completion to an undirected m-cycle is to connect its two endpoints. Conversely take any such path. Its completed cycle has either all edges free (so it appears once as an omitted-edge term at top degree) or exactly the closing edge fixed (so it appears once as the highest term of the compatible orientation). Uniqueness prohibits any cancellation from another cycle. Affine complements do not affect these leading coefficients. This establishes the exact support, and also supplies the degree upper bound.

For m≥5 the explicit ordering 0,2,4,...,m−1,1,3,...,m−2 is such a path: steps within each parity bank have gap2 and the bridge from m−1 to 1 has gap m−2≥3. If n is even, simply use the first m=n−1 sites. For n4 use path (2,0,3). Hence at least one leading coefficient exists for every n≥4. For n3 the only free edge closes the triangle or not, giving H=3 or1, so degree1. QED.

A consequence is the sharp Reed–Muller flat threshold in this chart: every (D+1)-dimensional affine flat has XOR of d_1 zero, but a D-flat with XOR one exists (choose the coordinate flat corresponding to one of these explicit path monomials, setting other bits zero). Therefore the universal codimension/degree bound cannot be lowered by one. This concerns the first nonconstant digit, not subsequent digit degrees or joint H residue attainability.

## Exact leading-support count

Let A_{k,c} count k chosen edges of the forbidden spine P_n in exactly c nonempty consecutive runs. For k≥1,
  A_{k,c}=binom(k−1,c−1) binom(n−k,c),
and A_{0,0}=1. The first factor composes k edges into run lengths, the second spaces the runs among n−1 edge slots with at least one gap between consecutive runs. Other pairs receive coefficient zero.

The number L_n of leading monomials is then
  L_n = (1/2) Σ_{k,c} (−1)^k A_{k,c} binom(n−k−c,m−k−c) 2^c (m−k)!,
with k from0 to m−1, c from0 to k, invalid binomial values interpreted as zero. Indeed use inclusion–exclusion on forbidden adjacent pairs appearing consecutively in an ordered m-vertex path. A selected set of k edges in c runs forces k+c named vertices; choose the remaining m−k−c from the others. Each run must be an uninterrupted block in one of its two orientations; contracting gives m−k blocks or singletons, whose order is arbitrary, hence 2^c(m−k)!. Summing removes every forbidden adjacency. Finally divide by two for reversal of each undirected path, because distinct vertices make reversal fixed-point-free. This is exact for n≥4.

Exact leading-support counts n4..15:
2,7,62,323,3374,23811,293270,2648395,37719230,415641779,6731645414,87601592187.
Independent subset path-DP on the complement of P_n agrees with the inclusion–exclusion formula at every one of these orders. The DP counts ordered simple paths of exactly m vertices by (visited mask, last vertex), extends only along pairs with |i−j|>1, sums and halves. Independent reviewer also rederived the top-support proof and formula. This resolves HYP-2406 with named support, not merely numerical equality through larger n.

**Scope and links.** No higher-digit ANF or forbidden Hamilton-height theorem follows from the leading support count alone. Three archive lenses: [literal Hamilton-order adjacency](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [flip-rank criticality](https://github.com/eliottcassidy2000/math/commit/2fb49f36b6b176316215a00c54f43a447d417e76), [shared-support projection](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). The leading bit is a literal path-support polynomial of the complement of the fixed spine; it can retain named adjacency even though the scalar count is modulo four.

Transfer receipt pass2185 index1921/raw1922, reviewed proof https://github.com/eliottcassidy2000/proven-conjectures/commit/8883b76d9fa94a4f23a230663c4812370d1c4102. Atlas deferred.
