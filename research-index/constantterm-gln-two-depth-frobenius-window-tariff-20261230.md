# Two-adic-depth observer versus the theta boundary: exact shifted-Frobenius window tariff

30 December 2026. Source audit at constantterm/gln pinned 9924a353b78b2920c20fdf585ae0e302d6206451. Read Challenge.lean sections 90–95 (lines 5001–5529): idele embedding components with real/complex conjugate cases, coefficient fields and Breuil–Kisin module target, coefficient-completed period rings with Mor.R/P/M/B/D, AmaxCoefficientProperties and DeRhamRingEmbedding, finite cuspidal realization and rationality field, truncated log and D_unit. The theta guard in Mor.D is additional to hf preserving J0=(p)+ker(theta); mφ has J0_map but mσ supplies the separate exact theta-preserving equation for gD. The Challenge block includes sorry placeholders; these are not verified solutions.

Actual dependency readings: AbcConjecture/Foundations/DiagonalArgument/Diagonalization/Cells.lean (boxes compose the two thick across-copies boxes and the thin consistency indicator under explicit flat subinterval and cardinality bounds; cells invokes relocation and look, then isValidCell_of_box); PadicHodgeTheory/PeriodRings/CanonicalTopology.lean (lat(k,m), lat_anti, exists_lat_lim, exists_extend), MapToDeRhamRing.lean (Gauss norm to two-coordinate lat estimates, existence and injectivity of jB, Frobenius maps into Acris/Bcris, action equivariance), Logarithm.lean (logSum, derivative, IsLog unique and multiplicative, associated to y-1, p-adic factorial control and equivariance). No sorry in these four actual files; no Lean build performed and no inference of headline conjectures.

## Literal finite comparison model
Let R=Z_p[[X]], J=(p,X); let X=0 be the marked theta map. Let Phi(X)=X^q+p^a, q>=1,a>=1, fixing Z_p. It preserves J, hence gives a J-adic endomorphism of R. It also extends to the p-adic completion of R[X/p]: on U=X/p, U maps to p^(q-1)U^q+p^(a-1), an integral polynomial; continuity gives the extension.

It cannot extend as a Q_p-algebra endomorphism to Q_p[[X]], EVEN WITHOUT a continuity condition. The source element X-p^a is invertible over Q_p[[X]], but its proposed image X^q is not invertible. Thus finite-precision control of J and the divided coordinate does not preserve the marked de Rham ideal after p is inverted.

## Exact finite window theorem
For a cap D>=0 on denominators, input error from a (k,m) observation is
    E=p^k R + p^(-D) X^m R,
where k>=0 and m>=1. This is the intersection of the usual mixed lattice p^k R+X^m Q_p[[X]] with p^(-D)R. In the output window X^0,...,X^(M-1), M>=1, the guaranteed common p-adic valuation of every coefficient is EXACTLY
    min(k, min_{0<=j<=min(m,floor((M-1)/q))} [a(m-j)+v_p(binomial(m,j))-D]).
Indeed the two ideals map to p^k times an integral series and p^(-D)(X^q+p^a)^m times an integral series, respectively. Multiplication by the remaining integral series cannot lower the least coefficient valuation in a prefix (it could only remove terms by degree or cancel). The displayed binomial coefficients are in distinct degrees qj. Both the constant p^k and single monomial p^(-D)X^m attain their bounds, so no cancellation assumption needed. The exponent can be negative, meaning the output is not even guaranteed integral. For D unbounded no finite m protects the constant output. By contrast, when the shift p^a is removed, any m>=ceil(M/q) protects the entire output prefix irrespective of D.

The finite formula is a marked digit-carry optimization, since v_p(binomial(m,j)) is the number of carries in j+(m-j) in radix p. It is stronger than a uniform bound a(m-floor((M-1)/q))-D and shows why paying only for the largest retained index is not always exact.

## A movable mark is different from the prescribed mark
For q=p, a=1, the map f(x)=x^p+p on pZ_p is a strict contraction and hence has exactly one fixed point alpha there. The boundary (X-alpha) is preserved while (X) is not. For odd p, put x0=0,x_(n+1)=f(x_n), then v_p(x0-alpha)=1 and v_p(x_n-alpha)=np for every n>=1. First v(alpha)=1 and alpha-p=alpha^p gives the base. For n>=1, x_n/alpha lies in 1+pZ_p; expanding (1+u)^p gives v((1+u)^p-1)=1+v(u), hence increment p. This exactly quantifies the cost of moving the boundary instead of pretending it was preserved. No claim that the Fontaine theta map may be changed in the original source.

## Archive ties
- [Fermat's wild prime-degree normalization precision](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/fermat_wild_prime_degree_normalization_frobenius_precision_20261212.md) uses a different ambient/graph precision and a sharp single-monomial witness; the current prefix tariff separates a cap from the requested window.
- [Unipotent mixed-precision Frobenius gluing](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/tournament_frobenius_unipotent_mixed_precision_gluing.md) keeps literal rooted maps and differing edge precisions, not only compatibility modulo p.
- [Mixed p-adic root trie](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/hardy_mixed_padic_root_trie_exact_nonsplit_caps_20261211.md) retains an actual capped root address; the moving fixed point here repairs the mark, but the fixed mark cannot be replaced silently.

This is a formal power series model of separate filtration guards, not a counterexample to the actual source's Mor.D theorem, a Lean verification, crystalline reconstruction, or RH proof.