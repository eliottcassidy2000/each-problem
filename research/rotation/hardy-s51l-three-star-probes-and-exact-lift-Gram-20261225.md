# Three star sums are already enough for three hidden harmonic lifts

Source [Opus S51l](https://github.com/eliottcassidy2000/math/commit/5c0950213cc47eb2920c9ce0219c975d557667ea) computes numerical Gram entries with arbitrary SVD signs. Normalize each H1 generator to +1 on its directed live triangles. Then all tournament-oriented edge coordinates of each lifted m_v are nonnegative and the Gram has no ambiguous SVD sign.

For three marked positive-H1 children, define the integer *star probe* s_{uv}=Σ_{e incident with u} m_{v,e}/2. This is exactly the number of live triangles through u in T−v, since each such triangle has two edges incident with u. Thus the diagonal is zero and every off-diagonal entry is strictly positive, because the live component meets all vertices of the deletion. The three-by-three read restricted to the same three roots has determinant

    det S = s12 s23 s31 + s13 s21 s32 >0.

For two roots its determinant is −s12 s21≠0; for one root use any other vertex's star. Therefore for b=2,3 **the b star sums at the marked roots recover the entire real lift-span coordinates** by a positive determinant, using far fewer queries than the full edge bank. This is a constructive refinement of the earlier sign argument. It requires no assumption on parent H1; it is a lower-rank certificate, not a proof that a fourth child is impossible.

## Exact Gram and read determinant census on three-bad parents
Order the three roots by their transitive order and use the scaled integer m_v from the harmonic count formula. The exact Gram matrices and multiplicities are:
{"5":{"[[8,5,1],[5,8,5],[1,5,8]]":120},"6":{"[[20,12,2],[12,20,12],[2,12,15]]":720,"[[25,12,13],[12,15,12],[13,12,20]]":1440,"[[15,12,2],[12,20,12],[2,12,20]]":720,"[[20,12,13],[12,15,12],[13,12,25]]":1440}}.
At n5 the unique matrix has det154, and unit-length normalization gives determinant 77/256. At n6 the two matrices up to reversing root order have determinants 1456 (1440 boards) and 2229 (2880 boards); unit-column determinants respectively 1456/6000 and 2229/7500. This separates the two six-site geometric types without arbitrary numerical signs.

The three-star count matrices (here listed with deletion root as row, i.e. transpose of the read) and determinant counts are:
{"5":{"4:[[0,1,2],[1,0,1],[2,1,0]]":120},"6":{"20:[[0,2,4],[2,0,2],[3,1,0]]":720,"12:[[0,3,3],[1,0,1],[2,2,0]]":1440,"20:[[0,1,3],[2,0,2],[4,2,0]]":720,"12:[[0,2,2],[1,0,1],[3,3,0]]":1440}}.
At five sites the star read determinant is 4. At six sites its determinant is either 20 or 12. Thus although these three star probes separate the real lift coordinates, they are not automatically a unit integral decoder. This is different from the ambient-edge saturation in [S51f](https://github.com/eliottcassidy2000/each-problem/commit/2380bc596c9e43afd55808e73b81f4275e1b519b) and the cycle-pairing index in [S51k](https://github.com/eliottcassidy2000/each-problem/commit/451907bd6aa08e2ed2d24a441fbb7c85eabb63e5).

All 120 five-site and 4320 six-site three-bad parents were enumerated with lexicographic arc masks and child live-component counts. Gram entries are ordinary dot products of integer arc multisets; no SVD sign selection or rounding. This relates to the [two-register H2 reduction](https://github.com/eliottcassidy2000/each-problem/commit/e57c7f92ec60c0be42089e2233ddfd93d84bdac1): a smaller named read can be injective on a specified subspace without resolving the full homology question.

A future four-star relation requires sign-balanced terms and vanishing specific named arc reads, as shown in S51d. The 3×3 positive determinant does not extend to an arbitrary 4×4 positive-off-diagonal matrix; the parent H1-zero geometry must supply additional constraints.
