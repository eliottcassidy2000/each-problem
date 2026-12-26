# Erdős #142: exact deletion tariff for separated mixed-radix carry seams

2026-12-26. A follow-up to the [plateau height fence](https://github.com/eliottcassidy2000/each-problem/commit/83d2085bd3a3469046a5650cd6284453130fd74a). One need not abandon an unsafe mixed-radix product altogether: this gives an exact minimum physical deletion count against a specified family of its carry progressions. It is a lower bound for repairing the *entire* product, not a claim about arbitrary near-maximizers or either signed mean.

## Exact named-family tariff

Write A_0,…,A_(d−1) for digit alphabets with cardinalities R_i and injective mixed-radix encoding. Select non-touching seams I⊂{0,…,d−2}: no two chosen seams use the same digit. At seam i suppose the physical two-digit subproduct contains p_i vertex-disjoint nontrivial three-term APs (the path through each triple is retained). On other digits add arbitrary **constant** values to each triple to obtain actual APs of the full product. Put N=∏R_i. The minimum number of points whose deletion hits every progression in this named lifted family is exactly
```
(N/3) [1 − ∏_(i∈I)(1 − 3p_i/(R_i R_(i+1)))].
```
This is integral even though the formula uses fractions.

**Proof.** Within a selected pair alphabet, partition into its p_i named triples plus isolated singleton states; every unselected digit is also a union of singleton states. Take the Cartesian product of these partitions. A component with h active triples is a ternary cube of dimension h: the named APs in it are precisely its axis lines. The h=0 components have no constraints. If h≥1, the 3^(h−1) parallel lines in any one chosen direction are pairwise disjoint, so at least 3^(h−1) deletions are necessary. This is attained simultaneously in every direction by deleting the points whose sum of local labels in Z/3 is zero. Thus exactly one third of the points in each active component must be deleted. Independence of the pair coordinates counts the inactive points, giving the formula. In particular two active pairs impose one-third deletion on their common 3×3 block, not the five-ninths obtained by independently applying two one-third repairs.

## Consequence for actual maximum parents on a complete plateau

Let r₃ be constant on [s,e] and n∈[s,e) be integer. Take all A_i maximum in length n and translate each to have minimum zero. If a chosen radix M_i satisfies diam(A_i)<M_i<e, then adjoining M_i to A_i forces M_i=2b−a from two sites in A_i. Hence lower digit defect a+0−2b=−M_i is realized. Reflection of the outward endpoint insertion argument gives upper digit defect +1 because n<e; equivalently apply the right endpoint argument to the reflected upper alphabet. The two defects cancel after multiplication by M_i. The resulting triple is nonconstant because the lower digits are nonconstant, and injectivity makes its three encoded points distinct.

Take p_i=1 on each such chosen seam. For base n all seams are unsafe, so using alternate seams gives, with R=r₃(n), at least
```
(R^d/3) [1 − (1−3/R²)^floor(d/2)]
```
omissions from the literal maximum-parent product, regardless of how the repair is correlated across digits. For fixed d this is of order R^(d−2); for d/R²→∞ the required fraction is at least 1/3−o(1). The latter regime has *growing* dimension, not the requested fixed-power comparison. If more disjoint pair witnesses become available, substitute their actual p_i. For varying alphabet sizes the best certificate of this form is a weighted matching on the line of adjacent digit pairs, with weights −log(1−3p_i/(R_i R_(i+1))) (a saturated seam gives exact one third by itself). Extra carry edges, including those crossing overlapping seams, can only increase the needed repair.

The [cheap/carry-rich seam energy argument](https://github.com/eliottcassidy2000/each-problem/commit/2ccf83d2861492584f93acf4d5405aea5edf018d) looks for many *literal disjoint* witnesses in actual parents. This exact tensor tariff specifies how much disjointness is sufficient: a fixed-dimensional relative loss needs some p_i comparable to R_i R_(i+1), whereas one compulsory witness per seam alone supplies only a vanishing fraction.

### Archive lenses
- [Joint versus directional Sperner crown cuts](https://github.com/eliottcassidy2000/math/commit/85a315a78b2fd1f85310252af5bd32cbbc2033aa) suggest checking how named witness requirements interact rather than multiplying per-bank prices.
- [Raster row-budget allocations](https://github.com/eliottcassidy2000/math/commit/833792fa1be6eb3fae67c2f12644eea3dda83028) distinguish a feasible shared allocation from counting individually optimal row reads; the single mod-three coloring is the common allocation here.
- [Petersen signed-cover seam classes](https://github.com/eliottcassidy2000/math/commit/31983b85d9de5317e0065d9f9c2445d7b07627c8) illustrate why retaining the seam's local identity can detect a constraint invisible to a scalar count. Here identifying disjoint pair coordinates, not just the number of compulsory carries, is what permits exact factorization.

No unrestricted asymptotic or signed mean follows.
