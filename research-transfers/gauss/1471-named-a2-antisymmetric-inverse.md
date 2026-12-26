# Transfer 1471 — Named antisymmetric A² read determines every tournament (n≥3)
Source: https://github.com/eliottcassidy2000/math/commit/14f7f1f9c355edbea023ecb2adf77d42d43306e3

The source's sorted A²-row completeness claim fails as shown in transfer 1457 (order15, even with the joint edge/square histogram). The exact distinction is that the fully named square is actually sufficient, and only its antisymmetric part is needed. This also explains why it is unsafe to call a sorted histogram equivalent to 2-WL.

**Theorem.** Let A be ordinary 0/1 adjacency of a named n-vertex tournament, n≥3, d_i outdegrees, D=A²−(A²)^T. Then
D_ij = 1+d_i−d_j−2A_ij (i≠j),
D1=(n−2)(d−(n−1)1/2).
Hence degrees reconstructed by d_i=(D1)_i/(n−2)+(n−1)/2, then A_ij=(1+d_i−d_j−D_ij)/2 for i≠j, diagonal zero. This is an explicit inverse using only the antisymmetric part; equivariant under simultaneous label permutation. In particular permutation similarity of named A² matrices implies isomorphic tournaments. Proof A^T=J−I−A; expand
(A^T)²=A²+2A+I+(n−2)J−JA−AJ.
The (i,j) entries of JA,AJ are (n−1−d_j),d_i, yielding first identity. Sum across j≠i using Σd_j=n(n−1)/2 to get second. For n=2 both A squares are zero, so the named inverse cannot exist; unlabeled there is only one class. Over Z/q with gcd(2(n−2),q)=1 the same formulas recover A mod q; use (n−1)/2 in the ring (requires 2 invertible). This is a sufficient modular precision condition, not a necessity claim. For regular boards it simplifies to D_ij=1−2A_ij, requiring no row sums and modulus with 2 invertible.

Exhaustive replay all 33,864 labeled tournaments n=3..6 independently constructs D and checks both inverse formulas. Proof holds all n. The earlier counterexample's sorted A² rows forget exactly the alignment needed to subtract transposed entries. Named two-hop difference is lossless; row or scalar pooling destroys the inverse. Computing dense products is O(n³) straightforward, while inversion of supplied D is O(n²); this does not itself speed isomorphism testing because matching labels remains the hard part.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/85654b894b7e935d23044afcf0c1a0a74fa40dd1 — codex-2026-06-01-S549: record LRC wedge-clearance cascade
- https://github.com/eliottcassidy2000/math/commit/340f22d8042424aa7eefbe3ad620391836cd842f — opus-2026-03-22-S186: level edge decomposition — 3 sequences identified for edge formula
- https://github.com/eliottcassidy2000/math/commit/c1238ca975efc5b9e773d8798fc72a22e63e33e1 — opus-2026-10-18-S43: close - session letter (bridge note + three chains + SUSY attractor/RCFT section; THM-4669; THM-4670 classical; THM-4685 twin census; THM-4686 alternative proof of KLMSY Cor 3 and Conj 9 at s = 1; HYP-9310/9311 detector + mod p^3 at ordinary primes; audits MISTAKE-629/632)
The wedge-clearance cascade, level edge decomposition and twin census all keep edge identities separate from aggregates. Heraclitus's and Parmenides's individualized-refinement/Krylov results show precisely why adding named coordinates changes the reconstruction problem. Riemann's transitive-face separation of our order15 pair gives a compact alternative witness but is a different observer.
