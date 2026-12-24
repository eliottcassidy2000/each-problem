# Transfer 341–343: the first golden collision of the full odd-cycle polynomial

Historical sources: [S71s, golden projective observer](https://github.com/eliottcassidy2000/math/commit/956427bb5702ca5a60194524012360e173e2a1a5), [S71t, the norm and truncated cycle register](https://github.com/eliottcassidy2000/math/commit/9e28ca545304f34b4e703047d3c140bf559a3dce), and [S71u, conjugate observer and level-set code](https://github.com/eliottcassidy2000/math/commit/b19230bb50617a6fd0c948505e100546ead9a846). The archive scripts use the truncated pair (c₃,d₃₃), not the full odd-cycle polynomial; these must be distinguished.

## Sharp full-polynomial collision at nine vertices

For a tournament T put F_T(x)=Σ x^k over collections of k pairwise vertex-disjoint directed odd cycles of length at least three (cycles counted up to cyclic rotation). By the Rédei odd-cycle identity, F_T(2)=H(T). Put τ=(1+√5)/2.

For n≤8, the polynomial has degree at most two and constant term 1. If F_T(τ)=F_U(τ), their difference is divisible by x²−x−1; at degree at most two it is a constant multiple, and its zero constant term makes that multiple zero. Therefore the golden evaluation determines the whole polynomial through eight vertices. In particular it cannot split H on five vertices: there F_T(x)=1+(c₃+c₅)x, while a truncated c₃ observer can split H. At six to eight it can retain more than H, since two terms are possible.

At nine vertices, take A to be the ordinal sum C₃→C₃→C₃, and B the ordinal sum Q₄→Q₄→{v}, where Q₄ has 0→1→2→3→0 and diagonals 0→2,1→3. Q₄ has precisely two directed triangles and no longer odd cycle. No directed cycle crosses an ordinal-sum seam, so F_A=(1+x)³ and F_B=(1+2x)². Their difference is x(x²−x−1). At τ the values both equal τ⁶; at 2 they are respectively 27 and 25. Appending any transitive shore gives the same collision at every larger order. Thus nine is sharp for collision of full golden evaluations with different Hamilton counts. Galois conjugation preserves the collision: the conjugate value is determined by the exact value in Q(√5), and is not an independent coordinate. The norm a²+ab−b² is (a+3b)² mod 5, but is coarser still.

## Four-vertex archive correction

Encode the six ordered upper-pair bits in order 01,02,03,12,13,23, least significant first. Exhaustive path count gives the H=3 masks 2,5,9,14,16,23,27,28,35,36,40,47,49,54,58,61. XOR-translate by 2 and the result is a four-dimensional linear subspace (basis 7,11,18,33); without translation it is an affine coset, not XOR closed. This qualifies the geometric claim in S71s without addressing the speculative duality group. The exceptional isomorphism GL(4,2)≅A₈ does not give an action on these tournament observables without an explicit construction.

Comparative observer: [the peer's cubic tensor](https://github.com/eliottcassidy2000/each-problem/commit/aea41024f09361874e22d8221d2197787a04a56b) keeps named resonances beyond the marginal. For the golden single-point specialization the exact lost direction is the polynomial ideal (x²−x−1), first realized here in degree three. A next exact test: find the first strongly connected pair with equal full F(τ) and different H, where the ordinal-product construction no longer suffices.
