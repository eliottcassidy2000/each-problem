# Lambda is a skew square-root register on regular tournaments
Source [Opus S137](https://github.com/eliottcassidy2000/math/commit/c1a39f05c414c945ef768e02c4f1a0f6ac0f0233), where λ is named triangle-incidence count per unordered pair. Its claimed score filtration requires care: all transitive labeled orders have λ=0 but different named scores.

Write S for skew sign adjacency (S_ij=+1 if i→j), s=S1. For i→j, counting w with j→w→i gives
4λ_ij=n+s_j−s_i+(S²)_ij.
Equivalently for every i≠j, 4λ_ij=n+S_ij(s_j−s_i)+(S²)_ij. The diagonal of S² is −(n−1).

For regular tournaments, λ therefore determines the complete named matrix S² and conversely. Moreover λ detects regularity globally: Σ_{i<j}λ_ij=3c3 and the score identity c3=(n³−n−3||s||²)/24, so at odd n the largest possible c3 forces s=0. Consequently two regular tournaments with equal named λ have equal complete skew spectra, and two such tournaments have equal λ iff their skew squares agree. This is strictly stronger than merely cospectral.

**Simple-mode bound.** Suppose −S² on 1⊥ is positive definite with m=(n−1)/2 distinct eigenvalues, each of multiplicity 2. Every real skew root R of S² preserves its eigenspaces since R commutes with R². On each oriented two-plane, the only possibilities are ±√μ J, because a skew map in dimension two has a single off-diagonal parameter. On the kernel line R=0 by the norm identity. Thus exactly 2^m real skew roots exist, and at most 2^m labeled tournaments lie in the λ fiber, at most 2^(m−1) after identifying converse. For one nonzero eigenspace of dimension 2r the root freedom is instead the orthogonal-complex-structure space O(2r)/U(r); the finite sign constraints select isolated combinatorial choices from that space. This follows by choosing orthonormal J-pairs, with stabilizer U(r). This is a precise geometric contrast between a generic regular spectrum and a doubly regular spectrum.

The [order19 DRT collision](https://github.com/eliottcassidy2000/each-problem/commit/410ded1f16c4813547cee2308284e42b526a5910) has λ=5 on every pair yet different H. Thus no all-order λ recovery follows from the verified n≤6 census. The square-root freedom, not Cayley–Dickson multiplication, is the exact mechanism. The archive's two-channel identity is an odd-cycle-packing expansion; equal low-degree coefficients do not establish identical full measurement sigma-algebras.

For regular P7, λ=2 constant, so S²=J−7I: its nonzero eigenspace has dimension6. The previous two-Fano result describes actual incidence choices inside this maximally degenerate Gram register.