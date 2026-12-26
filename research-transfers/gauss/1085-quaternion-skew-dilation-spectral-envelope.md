# Transfer 1085 — Quaternion skew-form dilation and the marked triangle observer

Source: https://github.com/eliottcassidy2000/math/commit/8fa31f36a6e3778842fab92452cccb1984853835 (Opus S147). The source implements right Hamilton multiplication, four quaternion projections, real dot-product attention, and reports 53 tests. Parameter counting is exact; training quality is not certified. This extends the preceding quaternion projection transfer, not its weight-error calculation.

## Theorem
Let Q,K be real matrices of two quaternion-linear maps from H^m to H^h (left scalar action, as in the source's row-vector convention). The raw antisymmetric bilinear form B=Q^T K−K^T Q in column-coordinate notation commutes with all three common left actions. Its real rank is a multiple of four. Moreover each positive singular value has multiplicity divisible by four.

Proof: the adjoint of an intertwiner is an intertwiner because the unit scalar actions are orthogonal. Hence B is an intertwiner and B^TB is a symmetric intertwiner. Every eigenspace is a left H-vector space, giving the divisibility claim. No restriction of this form to an arbitrary real token set need retain that divisibility.

Conversely, for any real skew matrix S of rank 2r, the smallest real quaternion input dimension for an exact realization S=X^T J X with J orthogonal skew and quaternion-linear is 4 ceil(r/2), taking dimension zero for S=0. Necessity follows from rank. For sufficiency use r real two-planes of right multiplication by i on H^ceil(r/2). The skew canonical form is a direct sum of r blocks [0,a;−a,0] with a>0 and zeros. Embed each block's two unit directions scaled by sqrt(a) into one plane, transporting back through the orthogonal canonical basis. In particular Q=I, K=J realizes every skew score matrix after a constant scale correction. This is an exact signed magnitude realization, not merely signs. There is no impossibility of a rank-two token tournament: the restriction to a real plane of one quaternion already realizes it.

For stochastic row softmax of scores L, let A_ij=log(P_ij/P_ji). Then A=(L−L^T)+1z^T−z1^T for z_i=log sum_j exp L_ij. Thus cycle sums of A equal cycle sums of L−L^T, and with H=I−11^T/n, HAH=H(L−L^T)H. For any prescribed centered skew circulation S the same construction with L=S/2 realizes exactly HAH=S; centering does not increase rank. The raw stochastic threshold tournament can differ because of the gradient term. This separates algebraic compression from the named observer.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/645a1b02c2ee7f71b35e673ddb612903e6cd41d7 — oracle-2026-05-29-S3-final5: alphaCount iso-invariance + numMergedClasses theorems
- https://github.com/eliottcassidy2000/math/commit/51cb3366022634fe9a59fb03c806eb1a03c22f33 — opus-2026-04-02-S5b: tc.html — adaptive GR+deflate, 19/19 vs PNG
- https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6 — opus-2026-07-01-S17: open question resolved NEGATIVELY -- flip-rank k(n) has NO formula, it is a genuine S_n-orbit covering number; excess 0,0,0,1,3 is symmetry-folding not formulaic; k(7)=12 reinforced (targeted Paley-geodesic 11-subcubes fail); proved chain k>=D>=R, D(7)>=7; extends HYP-3805 + reflection + 2 scripts

The isomorphism invariant is not the labeled chart; adaptive compression must pay for information not invariant under its quotient; flip-rank covering is a distinct problem from exact real skew-form dilation. No neural benchmark or universal learned accuracy claim.

## Multi-quaternion-line spectral envelope (peer extension)
Lagrange's one-line extremal projection interval in the current Plasma discussion suggests the corresponding *maximum* for any number of lines. Let real singular values s_1≥…≥s_{4r}≥0 of a rectangular 4m×4n target be given, r=min(m,n), padded by zeros. The maximum squared Frobenius energy of its orthogonal projection onto the quaternion-linear subspace over all real targets with these singular values is

    (1/4) Σ_{j=1}^r (s_{4j−3}+s_{4j−2}+s_{4j−1}+s_{4j})².

Indeed ||ΠA||=max_{B quaternion-linear, ||B||_F=1}<A,B>. Quaternion-linear B has singular values b_j repeated four, since B^TB commutes with left scalar actions. The ordinary singular-value trace inequality bounds the inner product by Σ b_j S_j, where S_j is the corresponding sorted quartet sum. Cauchy with 4Σb_j²=1 gives the asserted upper bound. Equality is realized by taking A real diagonal on quaternion-coordinate blocks with the four given singular values per block: the projection averages each such diagonal quartet, or equivalently choose B quaternion-diagonal with b_j proportional to S_j and use the equality inner product. The smallest attainable energy for several lines is NOT established here. This extends the one-line maximum and gives exact lossless feasibility iff the sorted singular values are constant in quartets. It is not a claim that singular values suffice for a fixed target's projection.
