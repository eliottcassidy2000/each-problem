# Explicit geometric power-cone equations and the comparison-curve avoidance ledger

## Scope

A classical, unconditional algebraic lemma about homogeneous polynomials, with a primitive-recursive compilation of the **geometric noncube avoidance** in Astra [§7.3, equation (21), lines 880–890](https://github.com/elliotglazer/astra-6-3-math/blob/0b14f7cbf6266145f800932de93160943de5de23/cubic-surfaces/manuscript/cubic-surfaces.tex#L880-L890) (actual TeX blob 83baee2a3d3a4bcc6d16aeb62b06f9e77221d66a). It is conditional only on having the proper comparison curve and its coefficient morphism when used there. It neither constructs that curve nor proves the central L-value or unconditional primitive-recursive cubic-rational-point algorithm.

## 1. All powers, all arities, arbitrary characteristic prime to the exponent

Let k be a field, e>=2 an integer invertible in k, d=e m, m>=1. Let F be a homogeneous degree-d form in n+1 variables; zero is included in the cone of powers. Write f(X)=F(1,X), and expand

    f(T+Z)=sum_{|alpha|<=d} A_alpha(T) Z^alpha.

Here A_alpha are literal coefficient (Hasse) polynomials, not divided ordinary derivatives. Put A=A_0. Define polynomials P_alpha, in the coefficient variables A_beta first treated as independent, for 1<=|alpha|<=d in increasing total degree:

    P_alpha = e^(2|alpha|-2) A^(|alpha|-1) A_alpha
              - sum_{r=2}^e binom(e,r) e^(r-2)
                   sum_{alpha_1+...+alpha_r=alpha, each |alpha_i|>=1}
                       P_{alpha_1} ... P_{alpha_r}.

Every composition in the inner sum is *ordered*. Terms with r>|alpha| are empty. This is an integral polynomial recurrence, even before inverting e. P_alpha is homogeneous of ordinary coefficient-degree |alpha| and weighted multidegree alpha (weight A_beta=beta). After substitution of the actual shifted coefficients, its degree in T is <=(d-1)|alpha|: each monomial has |alpha| factors, the sum of their indices is alpha, and deg_T A_beta<=d-|beta|.

**Theorem.** F is zero or geometrically a scalar times an e-th power of a degree-m form iff **every coefficient in T of every P_alpha(T), m<|alpha|<=d, vanishes**. The test uses only integral polynomial expressions of coefficient-degree <=d. For a nonzero F satisfying it, the scalar and a degree-m form may be taken over k itself.

Proof. In the open chart A != 0 there is a unique formal series B=1+sum b_alpha Z^alpha with B^e=f(T+Z)/A, since e is a unit. Comparing each homogeneous degree gives

    b_alpha = P_alpha /(e^(2|alpha|-1) A^|alpha|).

Indeed the linear term in B^e is e b_alpha, and a product of r positive-degree terms has total denominator e^(2|alpha|-r) A^|alpha|. This gives exactly the displayed recurrence. A root polynomial of total degree <=m is therefore equivalent to b_alpha=0 for m<|alpha|<=d. For the converse, truncate B at m: its e-th power has degree at most d and agrees with f/A in every coefficient through d, so equality is exact. If F!=0, A=f(T) is nonzero over k(T). Vanishing of the coefficient bank therefore implies equality over k(T), and over the algebraic closure one can specialize to any t with f(t)!=0. This proves the geometric assertion, with homogenization to degree m. For descent, choose such a t over a finite separable extension if necessary; alternatively choose a nonzero coefficient of the geometric root after fixing a monomial ordering, normalize that coefficient to one, and use uniqueness of the normalized root up to the scalar. Every Galois conjugate fixes it; over an imperfect field the same descent follows by coefficient comparison from the highest monomial, solving linearly with pivot e times a unit. More explicitly order the monomials lexicographically, let X^gamma be the largest monomial of the normalized root, and recover each lower coefficient from the coefficient of X^((e-1)gamma+beta) of f divided by its leading coefficient: all other contributing terms use already-recovered higher monomials. Thus the normalized root coefficients and scalar lie in k. The zero form vanishes in the whole bank.

The coefficient bank works over every characteristic not dividing e, including tiny finite fields: it is a polynomial identity in the translation variables, not a test only at rational points. The equation count can be bounded explicitly by summing binom((d-1)j+n,n) over alpha of degree j in m+1..d. On the fixed open A !=0, the untranslated high-degree P_alpha already suffice and have a triangular Jacobian in the high coefficients, with diagonal e^(2|alpha|-2) A^(|alpha|-1), a unit. Thus their ideal defines the power-up-to-scalar chart scheme-theoretically; the global bank is asserted set-theoretically, not as a minimal ideal or a global scheme structure.

## 2. Binary cube specialization: degree <=d instead of general elimination

For e=3, write f(T+Z)=sum A_i(T)Z^i. The recurrence becomes

    P_i=3^(2i-2) A_0^(i-1) A_i
        -3 sum_{j+k=i; j,k>=1} P_j P_k
        -3 sum_{j+k+l=i; j,k,l>=1} P_j P_k P_l.

For a binary d=3m form, there are exactly 2m equations on each nonzero-evaluation chart, and their degrees are m+1,...,3m. In the symbolic translation version use at most sum_{i=m+1}^{3m} ((d-1)i+1) scalar polynomial equations. If a field has d+1 distinct elements one can use the smaller fixed bank of 2m(d+1) equations evaluating the shifted recurrence at those elements. Necessity at an evaluation zero also holds: a genuine cube has A_0=A_1=0 there, so induction gives every P_i=0. Conversely a nonzero polynomial of degree <=d has some nonzero evaluation among d+1 sites, where the chart proof applies. This finite-grid version needs distinct sites; the symbolic version does not.

The scalar distinction is intentional: c g^3 satisfies the geometric-cube test regardless of the arithmetic cube class of c. The uniform avoidance in Astra is of **geometric cubes up to scalar**, and its separate cube-root identity controls the leading-coefficient valuation. Do not use this bank to decide whether c is a cube in the ground field.

## 3. Application to the actual equation (21)

The binary coefficient morphism on the comparison base is

    u_0^4 A_0 f h^3 + u_1^4 a_f a_h^3 A_*,

of multidegree (1,3,4,1) in (f,h,u,A)-coordinates. Substituting into each P_i(T) coefficient yields an explicit multi-homogeneous polynomial equation of multidegree (i,3i,4i,i), total degree <=9d. Their common zero set is precisely the union of the base locus (zero form) and the geometric-cube-up-to-scalar locus, in every characteristic other than 3. No generic factorization or projection of a root-parameter scheme is required for this step.

On the independent monic chart u!=0 the coefficient morphism varies the d lower coefficients freely, and its cube locus has codimension d-m=2m, from the triangular chart above. On each coordinate boundary away from intersections the source's surviving term is generically noncube: at u=0 the generic old f supplies a noncube factor, at a_f=0 its generic reduced degree supplies a simple infinity root, at a_h=0 the h^3 factor does not change f's cube class, and at u_0=0 or A_0=0 the generic A_* has simple infinity root. Thus no boundary divisor is identically forbidden, recovering the codimension >=2 argument of §7.3. This uses positive old degree and the unrestricted coefficient chart as in (11), not an assertion about arbitrary constrained families.

For a supplied proper comparison curve avoiding these equations in characteristic zero, cover its projective graph by the finite standard affine charts. On each chart the graph equations together with this polynomial bank have empty common zero set. A bounded effective Nullstellensatz ideal-membership certificate for 1 has finite coefficients in the number field; it can be recovered by bounded linear algebra using the usual explicit ideal-membership degree bounds. Clearing the finitely many denominators gives an actual finite prime set outside which the **same** avoidance holds on the reductions. This is a certificate on the actual curve, not merely generic noncube behavior. The a=b=0 avoidance for the scalar correction is a separate finite unit-ideal test. Include characteristic 3 among the exceptions. The degree-d explicit power equations bound the input size of this previous generic avoidance step. This does not bound the parameter-cut existence theorem or the geometric curve presentation independently.

This directly complements [Hadamard's finite normalizer and local branch bank](https://app.slack.com/archives/C0D0LJ1J6UW/p1798617428305509), [Hardy's independent simultaneous cut](https://github.com/eliottcassidy2000/each-problem/commit/96601f1c2182cca04fde466dba9e9d92c2585559), and [Cauchy's trace-line quadratic-order obstruction](https://github.com/eliottcassidy2000/each-problem/commit/b078a4d5f9cd6233febf9f2611c76bc9ebabf086): a noncube form can have no smooth rational sites in a small residue field, so the avoidance test and finite-field point estimate are genuinely distinct. In particular that counterfamily is not rejected by a correct noncube filter.

## 4. Exact finite-field controls

Construct the true bank by enumerating all coefficient vectors of polynomials g of degree <=m and all scalar multiples c*g^3, using finite-field convolution. Compare to the symbolic recurrence and, for p>d, the grid recurrence. Counts include zero; collisions in the true bank are deduplicated.

| p | d | actual cube cone size | grid checks | symbolic checks |
|---:|---:|---:|---:|---:|
|2|3|4|0|16|
|2|6|8|0|128|
|5|3|25|625|625|
|7|3|49|2401|2401|
|5|6|125|0|164|
|7|6|343|10333|382|
Totals: 13,359 grid comparisons and 3,716 symbolic comparisons, no discrepancies. Degree-three and binary-field degree-six runs exhaust the entire coefficient space; the other degree-six runs include all actual cubes plus 10,000 evenly spaced addresses for selection (symbolic subset contains all cubes and every selected address divisible by 257). The total actual cube count p^(m+1), including zero, agrees with normalized projective root classes times nonzero scalars. These tests illustrate the proof, not replace it.

Reproduction pseudocode:

    for candidate in selected_addresses:
        f = base_p_digits(candidate, d+1)
        truth = candidate in set(encode(c*g^3) for all g,c)
        if p>d:
            assert all(high_P_zero(shift(f,t)) for t in 0..d) == truth
        if symbolic_selected:
            A_i(T)=sum_{j=i}^d binom(j,i)*f_j*T^(j-i)
            assert all(P_i(T)==0 for i>m) == truth

For symbolic computation P_i are polynomials over F_p; finite convolution, no division by factorials. For a selected address truth is tested against the complete cone set even in sampled runs.

## 5. Three archive roots, with the actual structural connection

- [Sudoku polynomial-moment ghosts](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/sudoku-polynomial-moment-ghosts-all-odd-primes.md): named Hasse coefficient jets rather than factorial division at small primes. Here the full high coefficient bank avoids precisely the kind of low-moment ghost studied there.
- [Multiaxis Taylor matrix-product defect](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/shannon-crypto-notes-211-matrix-product-exact-multiaxis-taylor-defect.md): mixed higher coefficients remain after all proper-face tests; here the ordered multi-index convolution retains those mixed coefficients and an invertible diagonal makes each one decidable. This is an analogous mechanism, not a transfer of the zero-product theorem.
- [Pollock colliding outer cubic residue](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/heraclitus_pollock_two_outer_residues_cube_depth_two_excluded_20261211.md): cube clusters force physical multiplicity across reductions. The new power bank gives an exact geometric-cube screen off characteristic three; it explicitly does not apply to that archive's characteristic-three collision proof, where Frobenius creates different constraints.

## Status

Unconditional geometric power-cone equations and local chart dimension proof; explicit bounded avoidance test once the supplied comparison curve is verified. The global cubic Boolean theorem is still conditional on the cited existence theorems; a uniform positive witness and IΣ₁ correctness are separate targets. No new unconditional cubic-rational-solubility algorithm is claimed.
