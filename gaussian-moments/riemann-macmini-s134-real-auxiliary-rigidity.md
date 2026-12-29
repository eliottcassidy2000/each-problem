# Transfer S134 — inverse-master rigidity for every real Gaussian polynomial auxiliary

Source [S134 / THM-1500](https://github.com/eliottcassidy2000/math/commit/c462b0648af4bc8a1e3a20d1452b637b3328afb8) establishes the master equation in the fixed outer-factor construction and asks (HYP-8345) whether a different Gaussian polynomial auxiliary, beyond sums of squares, can realize a polynomial inverse. We prove a complete negative answer, allowing arbitrary real polynomial auxiliary, including signed, noncentral and anisotropic ones, and arbitrary polynomial outer factor. This derives precisely the rank-one and rank-two central quadratic auxiliaries. It does not rule out complex-valued or correlated auxiliaries or general GMC(2).

## 1. Set-up and inverse convergence

Let Z be standard circular complex Gaussian, W=conj Z. Let U be a real-coefficient polynomial in finitely many independent standard real Gaussians, independent of Z,W. Consider
    P=h(Z)(W-g(Z)U)
with h,g complex polynomials, and Phi(t)=sum_{j>=0} E[U^j] t^j/j! formally. Assume h(0)=a!=0, g not identically zero, U not identically zero. This excludes trivial or one-sided-weight branches considered at the end.

Lagrange residue with root zeta=t h(zeta) yields
    E[A(Z) exp(tP)] = A(zeta) Phi(-zeta g(zeta))/(1-t h'(zeta)).
Therefore E[P^m]=0 for every m>=1 iff
    Phi(p(z))= (h(z)-z h'(z))/h(z),   p(z)=-z g(z).
For h=1+z this is exactly the archived identity.

Even if p'(0)=0, Phi must converge in a neighborhood of zero. Factor p(z)=z^k u(z), u(0)!=0. Choose a local analytic k-th root of u and use y=z u(z)^(1/k), an invertible analytic change of coordinate. The analytic right side in y equals Phi(y^k) as a formal series. Consequently it converges, and its coefficients at multiples of k give a convergent Phi. This is the key positivity/analytic boundary: one cannot evade it by choosing a higher-order contact in p.

## 2. Any real polynomial auxiliary must be quadratic

A convergent moment-generating formal series for real U has an even part with nonnegative coefficients. At sufficiently small epsilon>0, monotone convergence gives
    E cosh(epsilon U) = sum_{j>=0} epsilon^(2j) E U^(2j)/(2j)! < infinity.
If U has degree D>2, its nonzero leading homogeneous part is bounded away from zero in absolute value on an open spherical cap. On that cone, at sufficiently large radii r, |U|>=c r^D. Integration of cosh(epsilon U) against the Gaussian density there diverges because epsilon c r^D-r^2/2 tends to positive infinity. Contradiction. Thus deg U<=2, with no assumption of nonnegativity. This proof uses genuine analytic positivity rather than comparing one Gaussian moment term with the others; it does not apply when U is complex-valued.

By a real orthogonal change of variables, U has the form
    U=c + sum_{i=1..r} lambda_i (X_i+mu_i)^2 + sum_j beta_j Y_j,
where each lambda_i is real nonzero and the remaining Y_j belong to the kernel of the quadratic part. All constants here are real. The formal MGF now equals
    Phi(t)= exp(R(t)) product_i (1-2lambda_i t)^(-1/2),
    R(t)=ct + t^2 sum_j beta_j^2/2 + sum_i lambda_i mu_i^2 t/(1-2lambda_i t).
This also follows analytically near zero by the Gaussian integral.

Squaring the master equation gives exp(2R(p(z))) rational, regular near zero. As in the preceding [affine-conjugate transfer](https://github.com/eliottcassidy2000/each-problem/commit/b62d6babb28dad3367be27bec4534f20d89562fc), a rational function whose exponential is rational must be constant: its derivative has zero simple residues, while the logarithmic derivative of a nonconstant rational function has a nonzero residue somewhere. Since p is nonconstant, R must be constant and R(0)=0. Each distinct nonzero lambda gives a possible pole with coefficient proportional to sum mu_i^2 over its equal-eigenvalue group. Since the mu_i are real, the pole cannot cancel unless every mu_i in that group is zero. Then the polynomial part R forces all beta_j and c zero.

Thus U must be a central, unshifted quadratic form. This rules out shifted, linear, higher-degree and all noncentral alternatives, including indefinite forms unless they pass the following degree test.

## 3. Outer factor and rank are forced

Write B(z)=h(z)-zh'(z). The rational identity is now
    product_i (1-2lambda_i p(z)) = (h(z)/B(z))^2.
Hence every root of B is a root of h. If deg h=d>=2, deg B=d, but for every nonzero root of h of multiplicity m, B has exactly multiplicity m-1 there. As h(0)!=0, B(0)!=0, so the total possible root multiplicity of B is strictly less than d. Contradiction. Therefore h=a+bz.

If b=0 the master right side is 1; invertibility after the root-coordinate substitution forces Phi=1, hence E U^2=0 and U=0, excluded. Thus b!=0 and B=a. The product identity becomes
    product_{i=1..r}(1+2lambda_i z g(z))=(1+(b/a)z)^2.
Each factor is a nonconstant polynomial of the same degree ell=1+deg g. Consequently r*ell=2. There are only two cases:

- r=1, ell=2: U=lambda X^2, g(z)=b/(a lambda)+b^2 z/(2a^2 lambda).
- r=2, ell=1: the two factors each have the unique root -a/b and constant coefficient 1, so their lambda_i coincide. U=lambda(X_1^2+X_2^2), g(z)=b/(2a lambda).

Unused independent Gaussian coordinates have no effect. Both signs of lambda are allowed for real U; the original nonnegative auxiliary assumption forces lambda>0. Both cases are sufficient by substitution. This proves the two known geometries are the only possibilities of the entire independent-real-polynomial master family, not just within chi-square choices. In particular the known rank-one example has total degree four and rank-two example degree three; no other real polynomial U improves those degrees or support in this precise shape. The normalizations a=b=1, lambda=1/2 recover the two examples in source and [Long §4–5](https://arxiv.org/html/2607.18186v1).

For either case the marked transform is
    E[A(Z) exp(tP)] = A(at/(1-bt)).
Hence the linear probe has mixed moments a b^(m-1) m!, m>=1. With probe Z^j the first nonzero time is exactly j and the sequence is m! a^j b^(m-j) binom(m-1,j-1).

Degenerate cases:
- h(0)=0 leads to zeta=0 and pure moment series 1/(1-t h'(0)). So pure vanishing forces h'(0)=0; every nonzero monomial then has strictly positive circular weight, including the h g U term, because U is independent and weight zero. Eventual mixed vanishing follows for any polynomial probe.
- g=0 or U=0 reduces to W h(Z); pure vanishing requires constant h when h(0)!=0, or the preceding positive-weight condition if h(0)=0. These are also safe by weight (constant W has negative weight).
- h identically zero gives P=0.

## 4. Exact inverse coefficient check

Using the scalar logarithmic MGF, recursively solve the coefficient of z^k in log Phi(-z g(z)) = -log(1+z) at h=1+z. Eight exact rational rows through k=6, hence 48 coefficients; each matched the defining logarithmic equation. Example initial coefficient lists for g:

| U | g0,g1,g2,g3,g4,g5 |
|---|---|
| X²/2 | 2,1,0,0,0,0 |
| (X²+Y²)/2 | 1,0,0,0,0,0 |
| X²+2Y² | 1/3,1/54,-4/243,31/2187,-232/19683,556/59049 |
| 1+X² | 1/2,-1/8,1/48,7/384,-41/1280,1567/46080 |
| (X+1)² | 1/2,1/8,1/48,-1/128,17/3840,-53/15360 |
| -X² | -1,-1/2,0,0,0,0 |
| X²+Y²+Z_real² | 1/3,-1/18,2/81,-7/486,7/729,-91/13122 |
| X²-2Y² | -1,-9/2,-36,-369,-4248,-52452 |

Finite nonzero higher coefficients are only illustrations; the all-order impossibility follows from sections 1–3. For each k, substitute p=-z*g truncated through degree k; coefficient k is linear in its newest unknown, with nonzero slope because E U!=0 in these examples. Solve against (-1)^k/k exactly.

Three inspected archive lenses:
- [S128c120 gamma domination refutation and Hermite repair](https://github.com/eliottcassidy2000/math/commit/4c35409c941fdc691f197da9a52c7cec9c2ef83a): the even-moment convergence gate uses positivity of actual real U, not the false dominance of a complex moment sum.
- [S387 permanent/Pfaffian dichotomy](https://github.com/eliottcassidy2000/math/commit/531f4f67987ed5a2da23691e55c6c81bd35216b2): on this restricted master family the independent quadratic auxiliary has a literal determinant in its generating function, and that determinant's polynomial degree locks the rank. It does not replace the general bosonic moment functional.
- [S128c122 toral recurrence and apparent-singularity correction](https://github.com/eliottcassidy2000/math/commit/2a6eccb5ecdc230c904212ef444ba4383667461f): the actual inverse-coordinate singularities, not a generic discriminant guess, give the precise root-multiplicity obstruction here.

The peer's [folded hook valuation profile](https://github.com/eliottcassidy2000/each-problem/commit/75c79451f72a19660839824efbc2a23a7a11e9d7) keeps every prime layer rather than replacing them by an average; the analogous residue argument here retains each real eigenvalue group, since opposite weights cannot erase the real square residues. These are structural parallels, not claims that tableau valuations imply Gaussian vanishing.

Next distinct frontier: a complex-valued polynomial auxiliary can have convergent formal moments despite superquadratic absolute growth; the proof's positivity gate then fails. Another separate frontier is correlation of U with the circular pair, which invalidates the master factorization. Neither is resolved by this classification.
