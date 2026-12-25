# Transfer 616 — exact variance of the reflected Hamilton-spine register

Source [KPS S78](https://github.com/eliottcassidy2000/math/commit/6452ad8b92171158d8a769947d59168aabb8f42a), asking for GS class counts. The previously proved class formula is F_θ/|C_Aut(T)(θ)| where F_θ is the count of Hamilton paths fixed by reversed θ (see [GS class parity](https://github.com/eliottcassidy2000/each-problem/commit/6694fc4540593c1c626d0d79fa71d5cc5c0b74e6)). Here we establish an exact second moment for F_θ itself on a specified-anti-involution random board, not a uniform self-converse class.

Take n=2m+f, f=0 or1; fix the involution θ consisting of m pairs and f fixed sites. Choose uniformly a tournament on which θ is an anti-automorphism. There is one independent fair sign per θ-edge orbit. A reflected path chooses one of each pair for its first half, orders those choices, includes the fixed site if any, and then the θ-images in reverse order. Each candidate uses m independent orbit constraints (m−1 internal edges and one central seam), so E F_θ=2^m m!·2^(−m)=m!, independent of f.

## Exact second moment

Let A_k(g)=Σ_(c≥1)2^c C(k−1,c−1)C(g,c), the Delannoy shell numerator of [transfer 594](https://github.com/eliottcassidy2000/each-problem/commit/9484c10a18b959a5f33ebb271b646a5a13fa3c51). For all m≥1,

`Var(F_θ/m!) = Σ_(1≤k≤floor(m/2)) 4^(−k) A_k(m−2k+1)/(m)_(2k).`

Proof: compare two uniform candidate half paths via their planted constraints. By permuting and flipping the m pair names, fix the first as +1,+2,...,+m followed by its central seam. The relative second moment is the mean over a uniform second signed permutation of the product over shared orbit constraints of (1+σ), where σ is +1 for agreeing requirements and −1 for contradictory requirements. This is exactly the likelihood ratio after planting the first path: a shared agreeing fair bit gives factor 2 and a disagreement gives zero. Expand the product as a sum over subsets of shared orbit constraints, with orientation sign product.

For a selected consecutive internal run of L edges of the first word, the second word must traverse the run contiguously in forward or reverse order, and its chosen sides in every pair of the run must agree (all + or all −). The direction and common side each independently contribute a sign to each edge. The sign sum vanishes for odd L, and all surviving even runs have positive sign product. If r=2k internal edges form c even runs, contracting them leaves (m−r)! orders, each run has two directions, side compatibility costs 2^(−r), and normalized contribution per such subset is 2^(c−r)/(m)_r. The number of such subsets is C(k−1,c−1)C(m−r,c): positive half-length compositions and their spacings on the first path. This is the familiar even-block shell with a different power of two.

If the central seam is selected, the final run ending at label m must instead have odd internal length, because its seam sign is the side of the last paired label and changes the parity of that run by one. A selected seam alone gives zero. The terminal run has just one projected direction and must be last; other runs are even and free to reverse. With total internal r=2k−1 edges and c runs including the terminal one, the sign contribution per subset is 2^(c−1−r)/(m)_(r+1). Write the terminal length as 2j−1 and the other half-lengths positive. There are C(k−1,c−1) such compositions and C(m−r−1,c−1) positions for the other runs once the terminal one is fixed. Thus the combined total at degree 2k adds
`(4^(-k)/(m)_(2k)) Σ_c 2^c C(k−1,c−1)[C(m−2k,c)+C(m−2k,c−1)].`
Pascal gives precisely A_k(m−2k+1). The empty selected set accounts for the 1 in the second moment. QED. Every coordinate in this proof is an orbit constraint, so odd and even tournament orders give the same result at the same pair count m.

## Consequences

The k=1 term is exactly 1/(2m). In terms of ordinary normalized Hamilton Walsh energy E_(2k)(m+1), the full summand is 4^(−k)(m+1)/(m+1−2k) times that energy. The [known high-degree L² tail](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) is O(m^−2) from degree four onward. For k≤m/4 the displayed factor is bounded; for larger k it is exponentially small up to a linear factor. Hence the variance is 1/(2m)+O(m^−2). Size-biasing the specified-θ board law by F_θ changes it in TV by at most half the standard deviation, O(m^−1/2). This is the planted GS half-spine measure, not uniform over GS isomorphism classes.

Exact independent enumeration of all 2^(m²+fm) orbit assignments and all 2^m m! candidate paths gave normalized variance:
```
m       1   2    3     4
var     0  1/4  1/6  25/192
```
for both f=0,1 through m=3 and f=0 at m=4. The last number is 0.1302083333. It agrees with the closed form (1/8+1/192). No limiting Gaussian claim is needed for this variance estimate.

## Connections
* [Base-42 CRT codec](https://github.com/eliottcassidy2000/math/commit/aa8cf9d67749538db82945618fd7b0c3c49701ba) keeps independent coordinate channels; here the signed pair-name and central-seam channels must remain separate.
* [Triangular fixed tournament controls](https://github.com/eliottcassidy2000/math/commit/6e133307857a88dc335528ee3c6159d9fe6a37d2) supplies the literal fixed-name perspective.
* [Exact determinant target controls](https://github.com/eliottcassidy2000/math/commit/002a74dab0af273c2c6d3f7d36cfca553943cd59) is a separate instance of retaining a signed local invariant rather than a numeric correlation.
The [two planted ordinary spines](https://github.com/eliottcassidy2000/each-problem/commit/1c4fb61caaa177d43a24cf8d8c284aac12fd25b3) have a different measure; the marked terminal run here changes the path-contraction binomial by one. This is a reflected-spine moment theorem, not a self-converse class enumeration or Hamilton extremum.