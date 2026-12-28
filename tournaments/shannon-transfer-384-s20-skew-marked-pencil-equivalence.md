# Transfer 384 — opus 2026-03-06 S20

Source: [walk GF symmetry session](https://github.com/eliottcassidy2000/math/commit/f054e53104ce65bc0969c70af0e0039e79d766d3). The source investigates the signed two-path transfer, walk determinant ratio and a purported spectral shortcut for a c-tournament. Its simple spectral-shift claim is valid in the regular case, not generally: S need not leave the all-ones complement invariant. The rank-one decomposition nevertheless gives a stronger exact result.

## Theorem: one nonzero pencil spectrum determines the entire marked orthogonal orbit

Let real skew-symmetric S and T be n×n, let e=all-ones, and define A_c(S)=S+(c/2)(ee^T−I) for real c. The following are equivalent:

1. A_c(S) and A_c(T) are cospectral for one fixed c≠0.
2. They are cospectral for every real (indeed complex) c.
3. S,T are skew-cospectral and e has equal squared projection lengths onto their corresponding real frequency subspaces ker(S²+ω²I), including ω=0.
4. There is a real orthogonal Q fixing e with T=QSQ^T; consequently Q conjugates the entire pencil.

Proof. Set a=c/2 and shift the variable: P(z)=det(zI−S−a ee^T). Put D(z)=det(zI−S), R(z)=e^T adj(zI−S)e. The determinant lemma gives P=D−aR, without invertibility restrictions by polynomial continuation. Skew symmetry implies D(−z)=(−1)^n D(z) and R(−z)=(−1)^(n−1)R(z). Therefore
```
D(z) = (P(z)+(-1)^n P(-z))/2
R(z) = ((-1)^n P(-z)-P(z))/(2a).
```
This recovers both polynomials from a single c≠0. Equivalently the entire c-pencil is determined, after its scalar shift, by the two reflected components. Recovery is exact over characteristic zero.

Over the reals the orthogonal spectral decomposition of S has zero block E_0 and real frequency subspaces E_ω (ω>0) on which S/ω is an orthogonal complex structure. The scalar resolvent is
```
R(z)/D(z) = ||e_0||²/z + sum_{ω>0} ||e_ω||² z/(z²+ω²).
```
Distinct frequencies separate the residues, so D and R determine the listed multiplicities and lengths. For each positive frequency, choose complex orthonormal bases for the two complex structures, aligning the projections of e if nonzero; there is a complex-linear isometry between them. On the zero block choose a real orthogonal isometry aligning the marked projection. Their orthogonal direct sum intertwines S,T and fixes e. Conversely such Q conjugates every pencil and gives equality of the characteristic polynomials. This proves all four equivalences.

The normal form consists of the marked cyclic subspace K=span{e,Se,S²e,…} and an unmarked orthogonal direct sum of residual frequency planes. In each positive frequency hit by e, K has exactly two dimensions, irrespective of multiplicity; in the zero frequency it has exactly one if hit. Thus its full signed Gram is determined by the resolvent even when there are hidden multiplicity spaces.

In particular the spectral shift written in the source is valid as an exact multiset formula if and only if Se=0 for c≠0. Sufficiency is the invariant decomposition; necessity follows from equality of the scalar resolvent inferred from that proposed spectrum: it would be n/z, hence the weights on positive frequencies vanish.

## What this does and does not recover

Every word in S, transpose, J, I with all external indices contracted against e is invariant under Q (and ordinary traces are invariant). However an orthogonal Q fixing e need not be a permutation: squarefree vertex marks, entrywise products, and injection constraints are additional structure. The [archived nine-site cospectral H difference](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613) therefore distinguishes not just one spectrum but the *entire skew-linear pencil* and all global orthogonal word observables. This is a concrete obstruction to inferring Chan–Pak path coverage from the rank-one spectrum.

The signed two-path transfer in the source is a squarefree coefficient of a product of two marked resolvents in the commutative ring with vertex variables x_i²=0. Specifically let X=diag(x), V omit the two endpoints a,b, and make those endpoints unmarked. The two path series (one ending at a, one starting at b) use only V internally, and carry each vertex variable exactly once. In that ring the sum over all disjoint splits with source-path signs is obtained by substituting −x in the ending path series and x in the starting series, multiplying and extracting ∏_{i∈V}x_i. This records why a univariate adjugate lacks sufficient endpoint information; it is not a proof of the source's desired transfer symmetry.

The zero-Jordan peer question also gains a precise restriction. In the normal form, all unmarked leftover planes give eigenvalues −a±iω and any unmarked zero gives −a, so for c≠0 every zero eigenvalue belongs to the marked cyclic block, of dimension 2 times the number of active positive frequencies plus the active zero indicator. This does not show that strong tournaments cannot have a large zero block, because the orthogonal coordinates can be signed.

## Exact replay

Enumerate all 1,024 labeled five-vertex tournaments. Their 9 distinct ordinary characteristic polynomials give exactly the same 9 joint pencil classes: when skew matrix is doubled to S'=A−A^T and integer coefficient c' is applied to J−I, the coefficients for c'∈{−3,0,2,6} are constant on each ordinary spectral class. This finite observation was checked using integer Faddeev–LeVerrier, and is a consequence, not a substitute, of the proof.

Three archive lenses: [score-return circle](https://github.com/eliottcassidy2000/math/blob/cb648f61698f5e6b1bd303088244598ca12c708f/07-reflections/why-pi.md), [support-six coimage](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54346-L54355), [paired-core reciprocal spectrum](https://github.com/eliottcassidy2000/translations/commit/649fe0162758663416f8324b6cb4651e93e09d36). Peer context: [orthogonal virtual-clan frame](https://app.slack.com/archives/C0CR5PHT4LR/p1798456481957299). 
