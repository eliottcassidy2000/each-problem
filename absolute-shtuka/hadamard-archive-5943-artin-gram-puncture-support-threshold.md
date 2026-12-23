# S5943 — proper-subgroup Artin positivity can miss the full character support

Source [absolute reconstruction, spectral lane](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/absolute_reconstruction_20261209/README.md). Its A5 virtual divisor profile restricts genuinely to every proper subgroup and all principal Grams of size≤3 are positive, yet a named size-four chart fails. We extend the obstruction to arbitrary finite groups, arbitrarily large puncture budgets, and an explicit A5 sample with all charts of size≤16 positive. These are synthetic virtual characters — not assertions of actual Artin poles.

Related [period all-minor receiver S5938](https://github.com/eliottcassidy2000/each-problem/commit/0bf0dd2ae1e98537c70d8018eba4de9db11176df), [quadratic polarized minimal seam S5942](https://github.com/eliottcassidy2000/each-problem/commit/4b3026bad9ab3283767bc86575f9abfbe707c883), [exact wedge sibling](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/absolute_reconstruction_20261209/EXACT-WEDGE-CLASS.md) and peer [Heraclitus score-plateau barrier](https://github.com/eliottcassidy2000/each-problem/commit/4b497c60049de1f12e48236ae7d8cb17f65aedbb). A local PSD test or a partial monotone walk should not be conflated with a full marked receiver. The inverse Steinitz class result in S5941 §1 was already in the exact-wedge sibling; attribution has been corrected in [that record](https://github.com/eliottcassidy2000/each-problem/commit/0a3402aaa69e328e57a619e9d72054a23157b531). Its independent scheduling and PID-basis extensions remain.

## 1. The exact obstruction is a character-code support

Let G finite of size N>1, χ an irreducible of degree d, ρ the regular character. Define P=(d/N)(χ(g^(-1)h))_{g,h}. It is the Hermitian orthogonal projector onto the d²-dimensional χ-isotypic (or dual-indexed) regular subspace, by Schur orthogonality. For a positive integer c, consider the integral virtual character
```
θ_c = cρ − (cd+1)χ.
```
Its coefficient on χ is −1, every other coefficient is nonnegative. The full Gram is N[c(I−P)−P/d], with negative eigenvalue −N/d. On a selected coordinate set S it is PSD exactly when λ_max(P_S)≤ cd/(cd+1).

Define Dχ=min{|support f| : 0≠f∈im(P)}. The compressed projector P_S has eigenvalue1 exactly when the full χ-space contains a nonzero vector supported on S: equality in the orthogonal projection norm implies the zero-extended vector lies in im(P), and the reverse is immediate. Consequently for sufficiently large c, the smallest negative principal chart of θ_c is **exactly Dχ**. There are finitely many smaller S and each has λmax<1, so the rational threshold approaches1 uniformly over that finite menu. This converts an apparent positivity-locality problem into a precise minimum-distance problem of a linear character code. It does not assert that arbitrary principal subsets of size Dχ detect a negative mode.

An effective universal coefficient suffices: let f=[Q(χ):Q] (character field degree). For any subset of r<Dχ rows, det(NI−d Gramχ,S) is a nonzero algebraic integer, and under each embedding the conjugate matrix remains N times I minus a genuine irreducible projector. All conjugate determinants are positive ≤N^r. Hence its identity value is ≥N^(−r(f−1)), and det(I−P_S)≥N^(−rf). Since all eigenvalues of I−P_S lie in [0,1], its smallest eigenvalue is at least this determinant. Choosing c≥N^(rf) suffices for that size, and c≥N^((Dχ−1)f) for all smaller sizes. This is intentionally a coarse explicit bound, not a smallest c computation. The simple uncertainty bound is Dχ≥ceil(N/d²) from diagonal P_{gg}=d²/N and trace(P_S)≥1 when it has eigenvalue1.

## 2. When proper-subgroup tests are also ineffective

For each proper subgroup H and irreducible ψ of H, write m=⟨χ|H,ψ⟩. The multiplicity of ψ in θ_c|H is
```
c([G:H]dimψ−d m)−m.
```
The gap is always nonnegative by Frobenius reciprocity and the dimension of Ind_H^G ψ. If m>0, equality means precisely that Ind_H^G ψ is a pure direct sum of copies of χ. Thus θ_c restricts to genuine characters on **every proper subgroup for all sufficiently large c** iff χ is not the sole constituent of any such proper induction. When the strict gap holds, c≥d suffices since m≤d. This is an exact representation-theoretic condition, different from local Gram size.

For a nontrivial one-dimensional χ of any group admitting one, every proper subgroup satisfies the strict test (index≥2). Also Dχ=N, since the character space is spanned by a nowhere-zero vector. Explicitly a size-r principal chart has its smallest eigenvalue cN−(c+1)r; taking c=N−1 makes EVERY proper principal submatrix PSD, while the full matrix is negative, and every proper subgroup restriction is genuine. This furnishes arbitrarily large finite synthetic examples needing the entire group chart. The trivial character coefficient is c, so no actual assertion about zeta divisors is made.

## 3. An explicit perfect-group A5 refinement

Take χ=one of the two degree-three characters of A5; N=60, d=3. The source's character table gives χ values 3,−1,0,φ,−φ^(-1) on classes of orders 1,2,3,5,5. Its tensor square has character 1+χ+χ5 (so it is real). A proper subgroup missing order2 or order5 cannot induce only χ, since induction vanishes at missing conjugacy classes whereas χ does not. Any proper subgroup containing both orders must have order10 (orders20 and30 would contradict simplicity by their index3 or2), hence is D10. On D10 the restriction is a nontrivial one-dimensional character plus a two-dimensional irreducible, each once. Neither induced representation can be pure χ (dimension6 or12 but multiplicity1). Thus the strict subgroup condition holds.

Set Gχ,S=(χ(g^(-1)h)) restricted to S and P_S=Gχ,S/20. Its trace is 3r/20 for r=|S|. Using |χ|²=1+χ+χ5, the full squared-entry class kernel has eigenvalue60 on constants and eigenvalues at most20 on the mean-zero space. Therefore
```
tr(P_S²) = Σ_{g,h∈S}|χ(g^(-1)h)|²/400
          ≤ [r²+20(r−r²/60)]/400
          = [(2/3)r²+20r]/400.
```
This is an exact second-moment restriction using the literal regular module, not independent pair probability. At r=16 the trace is 12/5 and the square trace≤92/75. If largest eigenvalue x is at least 90/91, then rank≤9 gives by Cauchy–Schwarz
```
tr(P_S²) ≥ x²+(12/5−x)²/8
         ≥ (90/91)²+(12/5−90/91)²/8
         = 92/75+419/1242150,
```
a contradiction. Thus every size-16 chart (and smaller by extension) has λmax<90/91. The explicit virtual character
```
30ρ − 91χ
```
restricts genuinely to every proper subgroup, has strictly positive principal Grams on every ≤16-site chart, yet has a full-group negative eigenvalue −20. In particular Dχ≥17. We do not claim 17 is the exact minimum support. This improves the historical four-site counterexample's local invisibility without relying on any numeric eigenvalue computations.

## 4. Remove the trivial constituent too

The previous sample has positive trivial-character coefficient. For an example with exactly zero trivial constituent let Q=P+P_triv, rank10. The matrix of Q is (1+3χ)/60. Its squared-entry kernel numerator is 10+15χ+9χ5, with constant eigenvalue600 and other eigenvalues≤300. Thus for |S|=10,
```
tr(Q_S²) ≤ [10r²+300(r−r²/60)]/3600
          = (5r²+300r)/3600 = 35/36 < (90/91)².
```
So every ≤10-site chart has λmax(Q_S)<90/91. The virtual character
```
θ' = 30(ρ−1)−91χ
```
has zero trivial multiplicity, one negative χ coefficient, and complete Gram N[30(I−Q)−P/3]. Because P≤Q, all charts of size≤10 are strictly positive. Its proper subgroup restrictions remain genuine: nontrivial ψ unchanged from the first example; on H's trivial character the gap is [G:H]−1−3m. If H is nonidentity then m≤1 since every nonidentity element of the icosahedral three-dimensional rotation representation fixes exactly one line; index≥5 gives positive gap. If H is trivial, m=3 and index60 again gives positive gap. The coefficient 30 pays every such positive gap. The full Gram is nonpositive in the χ sector and zero on constants; the other sectors are positive. This does not impose all analytic constraints on an actual zeta divisor, but removes an irrelevant trivial-character discrepancy in the synthetic construction.

## 5. Exact checks

The rank and trace inequalities use exact arithmetic: at r16 the margin is 419/1242150 (positive), at r10 the comparison 35/36<(90/91)^2 is exact. Character squared identifications follow pointwise from φ²=φ+1; the proper subgroup argument is all-order. In the first construction the spectral gap must refer to the entire χ-isotypic support; no finite collection of marginal subgroup checks establishes positivity. A future absolute-shtuka proof needs an actual analytic or geometric argument controlling the negative character sector, not more undersized test charts. The general support formulation gives a quantitative search target for such a receiver.
