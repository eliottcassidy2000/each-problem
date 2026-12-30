# S68: all-order maximal triangle arc flip and dyadic packing law

Archive [S68](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81) proved the n=5 coupling at maximal triangle change and asked for the general version. This computes the entire maximal-triangle sector, not every arc flip or Chan–Pak.

Let n=m+2>=3. A flip of u→v changes at most m directed triangles. If it destroys exactly m, all outside vertices satisfy v→w→u. Thus before flipping the tournament is a uniform cyclic sum of two singleton vertices and the arbitrary outside tournament R of size m; afterward v is a source, u a sink, and H_after=H(R). For a flip creating exactly m use the converse direction.

By the [marked path-cover theorem](https://github.com/eliottcassidy2000/each-problem/commit/ef271b3901d1a503c9abe6d3ae40ba0ecf091360), before flipping H=3H(R)+P_R(2), since the possible run words are the three block rotations and RuvR in cyclic order (rename u,v as needed). Therefore the absolute Hamilton change is

    Δ=2H(R)+P_R(2)=Σ_{S⊂V(R)} H(R[S])H(R[S^c]),   H(empty)=1.

Each factor >=1 by Rédei, so Δ>=2^m. Equality iff R transitive: if R nontransitive, some induced triangle has three Hamilton paths and gives strict inequality (also H(R)>1 is sufficient); for transitive R every factor is1. This exponential threshold is sharp and occurs at every order. The archive n=5 case reduces to R of size3, transitive Δ=8 or cyclic Δ=12; the forbidden10 is exactly explained. At n=6, maximal triangle flips give Δ in {16,24,32} (for R size4, H=1+2c3 and P2=14+4c3). Other flips may have entirely different heights.

## Exact dyadic grade
The odd-cycle packing formula H(S)=Σ_{disjoint odd-cycle packs C⊂S}2^{|C|} gives a more informative all-order sum:
    
    Δ = Σ_{disjoint odd-cycle packs C in R} 2^{m - |supp C| + 2|C|}.

Proof: after multiplying H(S)H(S^c) every global disjoint pack may color each of its k cycles by either shore, and each of m−s uncovered vertices by either shore independently. These 2^{k+m−s} partitions multiply the common pack weight 2^k. Empty pack gives the exact minimum 2^m; no cancellation. This is a weighted binary/Ferrers placement rather than an arbitrary coefficient vector. In particular:
- m odd≥3: every term has exponent at least2, and exponent2 arises solely from a single Hamilton cycle of R; hence v₂(Δ)=2 iff its directed Hamilton-cycle count is odd, otherwise at least3.
- m even≥4: every term has exponent at least3, and exponent3 arises solely from a single (m−1)-cycle; hence v₂(Δ)=3 iff that cycle count is odd, otherwise at least4.
- m=1,2: Δ=2^m.

The entire higher bit tower is a finite count of packs with fixed total slack m−s+2k, including binary carries. Thus the parity of the first nontrivial bit is a full near-spanning cycle read rather than just the local triangle count. This is exact over all sizes and retains the 2→3 distinction without inferring an unrestricted spectrum. It is also the actual univariate specialization of the squarefree packing polynomial with variable weights per cycle length, not the unweighted polynomial I(x).

Archive links: [S66 complementary-pair witness](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2) distinguishes actual cycles versus aggregate counts; [S67 source padding](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76) makes the after-flip count exact; [complement-support weights](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0) reappear as the explicit uncovered-vertex factor. The current [bounded feedback contraction](https://github.com/eliottcassidy2000/each-problem/commit/5584ff148ee65534418252b073da7b382d40d2f4) retains the whole path-cover register; in this special sector it collapses to a binary two-shore convolution.
