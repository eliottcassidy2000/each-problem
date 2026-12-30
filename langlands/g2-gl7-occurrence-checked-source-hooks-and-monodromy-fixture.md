# GL7 occurrence: exact checked hooks and G2 monodromy fixture

The [MIT verification report](https://math.mit.edu/~drew/gln/) as updated Dec 30 15:40 UTC records six passes and two size-limited no-verdicts, no rejection. It explicitly distinguishes statement meaning from proof validity. Checked constantterm/gln commit 2e2c0bfdd88e. This is a literal source audit, not another kernel replay.

The clean GL7 occurrence route runs through [Results.words](https://github.com/constantterm/gln/blob/2e2c0bfdd88e/Challenge.lean#L37621) (LocalCorrespondence.LLC and Model.AutomorphicFormDictionary) and the first conjunct of [Results.automorphic_to_galois](https://github.com/constantterm/gln/blob/2e2c0bfdd88e/Challenge.lean#L37672), which supplies Model.AdicReciprocity. The respective automorphic and cuspidal fields (23721–23730) produce matching isobaric ψ and a cuspidal Rep for irreducible geometric rho. Geometric (23677) asks continuity, finite ramification and the period-ring span predicate FontaineMazurTheory.IsDeRham (2775). Matching (23713) compares full eigenvalue multisets cofinitely, using inverse arithmetic Frobenius (23683); HasFrobeniusEigenvalues (9400) requires unramified local parameter and degree −1 eigenvalues. G2 reciprocal spectra remove inversion ambiguity, not arbitrary norm twists.

Rep (8638) is an irreducible quotient of stable submodules of actual adelic functions. Cuspidal (8648) requires W=⊥ and vanishing constant terms (8626). SmFin (8611) and IsAut (8621) specify finite level, archimedean smoothness/compact finiteness, rational invariance, center finiteness and growth. HasSatakeParameters (8661) explicitly includes sqrt(q)^(i(n−i)) elementary symmetric normalization.

The specific Model.Forms (23585) inside Model.AutomorphicFormDictionary (23653) supplies the bijection with Cusp k and the OneRepresentation comparison (23579) of Satake and local parameters. Cusp (682) is a submodule in a second explicit adelic model with IsCusp (678) using Haar fundamental domain and cuspidal condition. Carries (23569) includes an actual topological adelic comparison (6221), finite-vector model, and field transport. The local factors field matches Euler factors. The remaining semantic audit is to identify these explicit models, the period-ring predicate and unramified local normalization with their intended classical equivalents; neither the public Challenge holes nor the accepted solution export alone settles that task. Under this identification the G2 determinant gives trivial central character and unitarity; the [short analytic reduction](https://github.com/eliottcassidy2000/each-problem/commit/3c7999777410584efb9e1ee3f8c05f29dcc0d3ab) applies without independent GL35 occurrence.

For trivial finite inertia the [G2 nilpotent table](https://armj.math.stonybrook.edu/html-articles/Files-2015-2024/23-52/index.html) gives the five V7 partitions. Independent exact exterior-cube weight replay:
```
V7            Λ³V7                 (aV,aΛ³V)
1^7           1^35                 (0,0)
2^2 1^3       3^3 2^8 1^10         (2,14)
3 2^2         5 4^2 3^4 2^4 1^2    (4,22)
3^2 1         5^3 3^5 1^5          (4,22)
7             13 9 7 5 1           (6,30)
```
Form weights b−1,b−3,...,1−b for each block b, sum across all 35 distinct triple positions, and peel successive SL2 strings from the largest weight. The two conductor 22 cases have different even-block profiles. This supplements the [sharp WD ratio seven](https://github.com/eliottcassidy2000/each-problem/commit/6d227c60bea3a1399d9145d33022e1cdfd51cdf6); it is not a general mixed finite-inertia classification.
