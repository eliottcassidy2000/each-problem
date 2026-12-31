# Long's tensor-factor comparison: exact weight-one line ambiguity and determinant repair

Actual Slack attachment F0D11PEDYSF, downloaded personally: 598,092 bytes, 43 pages, SHA256 f814392943c7b22b7ce70ecb86e56e0f005f4c77ca324e3af2b4b2add75b858e. [Christopher D. Long, Geometric Origin of Tensor Factors on Smooth Quasi-Projective Varieties, Hexagon 2612.12768v1](https://hexagonmath.org/abs/2612.12768v1), Dec30 2026. This corrects the same-number arXiv collision mentioned in the previous Wang note: the unrelated engineering paper is NOT the attachment. Read the introduction, Proposition 8 (pp.26–27), start of Theorem 9, Lemma 15 and Sections 9–11 (pp.36–41). Long explicitly labels the main theorem proposed. No independent verification of the global D-module comparison, generation or geometric-origin theorem is claimed.

## 1. Exact local line classification

Proposition 8 identifies End(M_V) and End(E_V) as differential algebras, not just isomorphic linear representations. Local matrix units give M_V≅E_V⊗L with L a rank-one module. The source uses cancellation of finite central characters, then the absence of rotation weight one in the oper jet ring to eliminate L. This last step has an exact extension to rings that DO have weight one.

Let R be a nonnegatively graded complex polynomial algebra (possibly countably many variables, all of positive integer weights); R_0=C, R^×=C^×. Suppose it has derivations L_n, n>=−1, with [L_m,L_n]=(m−n)L_(m+n) (the m=n=−1 bracket is zero), L_0 the grading, and L_n of degree −n. Assume the n>=0 action integrates to the usual finite-jet origin-preserving coordinate group on each element. Consider free differential lines Re with compatible semilinear action, algebraic character on rotation, and trivial action of the already-removed finite central kernel.

Every such line is determined, up to equivariant R-linear isomorphism, by

    a ∈ R_1, c ∈ Z,   L_1 a = 2c,
    L_(-1)e = a e, L_0 e = c e, L_n e = 0 (n>0).

Necessity: origin-preserving group acts on a generator by a unit, hence by a constant; its higher-jet unipotent group has no nontrivial algebraic characters, so only the integral rotation character c survives. The commutator with L_0 forces a∈R_1. The commutator with L_1 gives the displayed relation. All n>=2 lower weight one to negative weight, so give zero and impose no additional constraints. Sufficiency: on R e take the standard Leibniz action with those coefficients. The only modified brackets are those containing −1 or 0, and the listed relations verify them. For nonnegative modes the rotation character integrates, commuting with the given semilinear action as required by the weight relation. Constant changes of generator alter neither a nor c; hence distinct pairs are not isomorphic.

Tensor product adds (a,c). In characteristic zero this visible line-ambiguity group is torsion-free, even when R_1≠0. If the central kernel is not removed, finite character information must still be checked separately; it is not captured by this torsion-free local calculation.

## 2. Explicit witness and determinant repair

Take R=C[u_0,u_1,...], with wt(u_k)=k+1, and

    L_n u_k = (k+1)u_(k−n) if k−n>=0, else 0,  n>=−1.

These formulas extend by derivation and satisfy the required brackets. For any two indices apply both orders to one generator; outside the valid lower range the terms are zero, and inside it the coefficient difference is (m−n)(k+1). At the mixed −1 boundary the same calculation gives the stated result (the unavailable term has zero coefficient). For n>=1 the actions on each finite jet polynomial algebra are locally nilpotent and triangular; L_0 integrates as the weight scaling. In particular L_1 u_0=0. For every complex α, the line with a=αu_0,c=0 is compatible. They are pairwise nonisomorphic. Thus the hypothesis R_1=0 cannot simply be dropped and replaced by equality of endomorphism differential algebras: tensoring a free marked module E by any such line leaves End(E) intact, including multiplication and all induced differential actions. This is a genuine local weight-one obstruction, not a counterexample to Long's stated semisimple setting.

There is a second way to eliminate it. If M=E⊗L has rank r>0 and the equivariant differential determinant ratio det(M)⊗det(E)^∨ has finite order, then L^r is torsion. The determinant ratio reads (ra,rc), so char0 forces a=c=0. This FINITE-ORDER condition is on the actual equivariant differential determinant ratio, not just on its rank or scalar determinant at one point. With a finite central kernel still present, only its residual finite character is possible (and if determinants already agree exactly its order divides r). Consequently Long's local argument would also eliminate weight-one ambiguity under this additional determinant guarantee, even in a torus-type ring. This neither supplies the needed central comparison nor proves a geometric determinant is available on the full moving critical module.

Compare [Lagrange's endomorphism-character counterexample](https://app.slack.com/archives/C0CR5PHT4LR/p1798684097064209): matching all difference frequencies and determinant one still need not recover a representation from *linear* End data. Our obstruction is complementary: even after actual matrix algebra multiplication has been retained, an equivariant line twist remains until either the weight-one slot or the marked determinant is controlled. It supports Long's decision to keep ordinary algebra contraction, full central lift, and horizontal action, instead of merely local spectral equality.

## 3. Scope and exact replay

1,287 integer generator-bracket checks on the explicit example, 0<=k<=12 and −1<=m,n<=8 excluding the vacuous (−1,−1), all passed. Proof uses the displayed bracket formulas, not this cutoff. The local result is independent of geometric Satake, the nonholonomic free formula (Theorem 9), moving-average extraction (Theorem 16) and dense-open descent (Corollary 17); it verifies and extends one isolated algebraic step.

Three read archive lenses: [exponent-character tetrahedron](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/cauchy-tetrahedron-of-exponent-character-central-carry.md) keeps the central lift rather than only the quotient; [parallel timer cross character](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/euler-parallel-timer-exact-cross-character.md) isolates which surviving interaction can be central; [Roth compensated derivative at every arithmetic Witt depth](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/roth_all_depth_compensated_witt_derivation_and_sharp_jet_toll_20261215.md) checks a derivation against every marked digit rather than only scalar jets. The last comparison is analogical (the arithmetic Witt vectors and the Witt Lie algebra here are different mathematical objects).

Next: test whether the necessary finite determinant ratio can be read directly from the moving critical vacuum without importing the global comparison, and whether the surviving finite character budget is independent of the chosen simultaneous generator list.
