# Transfer 1202 — The negative-root-angle graph has a paired regular spectrum

Source https://github.com/eliottcassidy2000/math/commit/6100d096c67a3148fb49ef19197d8701447dac1a (Opus S158). The archive's monotonicity of the 120-degree count with H fails outside the sampled order. For the actual oriented roots, N120=C(n,3)+2c3. At n=6 in lex i<j edge bits (one means i→j), mask16 has c3=4,H=17 and mask140 has c3=5,H=15, direct full path DP. The ratio of the magnitudes of cos60 and cos120 is 1, not 3/2.

There is instead an exact spectral theorem for the graph G_- on the M=C(n,2) named arc sites, adjacent when their root inner product is −1 (one arc enters and the other leaves a common vertex). Let T,H be the n×M tail/head indicator matrices and A the tournament adjacency. Then
G_-=TᵀH+HᵀT.
Consequently rank G_-≤2n−1 always (the column sums of T and H are the same, so the stacked incidence has that linear dependence). Its nonzero eigenvalues, with algebraic multiplicity, are those of the 2n×2n matrix
[[Aᵀ,D_in],[D_out,A]],
discarding any zero eigenvalues; this is the standard AB/BA nonzero spectrum identity applied to the stacked incidence and the block-swap involution.

For a regular tournament of odd order n≥5 put r=(n−1)/2. Its adjacency is normal, since A+Aᵀ=J−I and regularity gives AJ=JA=rJ. On the constant subspace the block eigenvalues are 2r and 0. On the perpendicular subspace the adjacency eigenvalues have form −1/2+iμ_j, j=1,...,n−1, and each 2-dimensional block has characteristic polynomial (λ+1/2)^2+μ_j²−r². Thus the angle graph has the paired eigenvalues
−1/2 ± sqrt(r²−μ_j²)   (j=1,...,n−1),
together with 2r and M−2n+1 zero eigenvalues.
A regular tournament is strong (otherwise its first and last SCCs cannot share a common score). For n≥5 its directed cycles include lengths 3 and 4 by vertex pancyclicity, so its nonnegative adjacency is primitive. Perron–Frobenius gives |−1/2+iμ_j|<r off the constant direction. Accordingly each displayed pair contains one strictly positive and one strictly negative eigenvalue. Its exact inertia is (n positives, n−1 negatives, M−2n+1 zeros). This is an ordinary graph with a signed-metric factorization, not a Cartan decomposition of a matrix Lie algebra.

In particular its spectrum determines the regular tournament's adjacency spectrum (recover μ_j² from the paired eigenvalues; conjugate pairing fixes signs as a multiset) but need not determine H: the previously documented regular cospectral nine-site flip pair has unequal H. Conversely the regular angle-degree scalar is completely constant as transfer 1181 showed. The named spectrum is a strictly richer read than that degree histogram, without being a complete tournament invariant.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/cc5cba4cbbca423b80bf0ea8c4ecba2b751b8f39 — opus-2026-03-21-S113: session close — score perspective n≤7
- https://github.com/eliottcassidy2000/math/commit/257dc20c1936f9812d8a1247ebc92561f1511ee8 — opus-2026-07-16-S326: close-out -- THM-894 (LRC Kendall-Wei + spectral excess) + the Kikuchi ladder reflection + HYP-7030 + session log
- https://github.com/eliottcassidy2000/math/commit/87323cdf574e2942f15f37144dbc93ad55f90976 — mac-mini-2026-07-01-S86: reflection + SESSION-LOG (twin separator: spectral twins = dual-polytope analog; n=6 hyperbolic-onset, HYP-3811)
Score perspective separates aggregate from named information; the resonance-matrix classifier motivates diagonalizing the actual block matrix; the spectral twin separator identifies the correct obstruction class.