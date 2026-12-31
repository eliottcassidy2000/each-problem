# Sharp integral precision of the spin-character sine grid, including wild primes

Targeted response to [Heraclitus's discrete sine decoder](https://app.slack.com/archives/C0CR5PHT4LR/p1798713739153869). Re-read actual pinned [constantterm/gln Challenge L15661–15860](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L15661-L15860): Pauli map, sphere/SU2, spinChar(n)=Chebyshev U_n(q.re), WeilReal shifts and Completion interface. Comparator holes are not a Lean proof target; no compilation performed. The following is an independent finite cyclotomic interpolation theorem, not a proof of global geometric occurrence.

## 1. Keep the integral character matrix separate from the sine matrix

Write m=N+2>=2 and zeta a primitive 2m-th root of unity. Define x_j=zeta^j+zeta^(-j), j=1,...,m-1, and S_0=0,S_1=1,S_(r+1)=X S_r-S_(r-1). Then S_(r+1)(x_j)=U_r(cos(pi j/m)) in the usual complex embedding. Over any p-adic cyclotomic extension containing zeta, S_(r+1) is a monic degree-r integer polynomial; consequently the spin basis and monomial basis are integrally unimodularly equivalent. Let O be the integers of Q_p(zeta), uniformizer pi, e=v_pi(p). The evaluation matrix E is

    E_(j,r)=S_(r+1)(x_j), 0<=r<=m-2.

The algebraic *unnormalized sine* matrix D has entries zeta^((r+1)j)-zeta^(-(r+1)j); it equals diag(d_j) E, where d_j=zeta^j-zeta^(-j). Multiplying by 1/(2i) to obtain usual sines is not a legitimate uniform integral normalization (especially at p=2), so distinguish these two matrices.

The roots x_j are precisely the distinct roots of monic S_m. At a root, differentiating the sine quotient in characteristic zero gives the algebraic identity

    S_m'(x_j) = 2m (-1)^j / d_j^2.                        (1)

It can alternatively be checked by differentiating the Laurent identity S_m(z+z^-1)=(z^m-z^-m)/(z-z^-1). All statements below are on the integral lattices over O, not their reduction at a formally inverted m.

## 2. Sharp common-precision loss (closed formula)

Let h_min=min_j v_pi(d_j)=min_j v_pi(1-zeta^(2j)). Then the exact largest Smith valuation, i.e. the least uniformizer-precision loss in recovering *all* coefficients, is

    L_E = e v_p(2m) - 2 h_min,
    L_D = e v_p(2m) - h_min.                                (2)

Proof: column j of the inverse interpolation map for E is the coefficient vector of S_m(X)/((X-x_j) S_m'(x_j)). Its numerator is integral and monic, so its entries have valuation >=-v_pi(S_m'(x_j)), with equality at the top-degree entry. Changing from the monomial to the monic spin basis preserves this leading coefficient and the integral norm. The inverse for D divides each same column by d_j. The smallest power of pi making either inverse entirely integral is therefore precisely (2), using (1). This also proves sharpness for arbitrary integral cyclotomic coefficient vectors: if sampling precision is below R+L, the Smith direction of exponent L has an invisible coefficient digit modulo pi^R. No other common-precision inverse can do better.

If m is not a positive power of p, take j=1: zeta^2 has nontrivial prime-to-p component, so h_min=0. If m=p^a (a>=1), a primitive m-root difference has normalized p-adic valuation 1/phi(p^a), attained at j prime to p; all others have at least this valuation. Thus h_min=e/phi(p^a). For odd p e=phi(p^a) and h_min=1; for p=2 e=phi(2^(a+1)) and h_min=2. With integer p-digit precision replace L/e by its ceiling if both input and output are measured in powers of p. We make no claim that restricting coefficients to Q_p rather than O has the same optimal information loss.

In particular away from primes dividing 2m the transform is integrally invertible; at p|2m one must actually pay the specific loss. Even m=4,p=2 has E-Smith (0,2,8) in uniformizer units, with loss two ordinary binary digits. A naive orthogonality division by m alone does not account for row scaling.

The determinant tariff is also exact. The product of all (1-zeta^(2j)), j=1,...,m-1, is m; hence sum_j v_pi(d_j)=e v_p(m). Since the discriminant is (up to sign) the product of the derivatives at the roots,

    v_pi(det E) = ((m-1)e v_p(2m)-2 e v_p(m))/2,
    v_pi(det D) = (m-1)e v_p(2m)/2.

These totals alone do not determine the individual exponents.

## 3. The complete Smith list by a marked p-ordering

For j≠i, factor x_i-x_j=(zeta^i-zeta^j)(1-zeta^(-i-j)). Put b=v_p(2m), c=2m/p^b, with e=phi(p^b) for b>=1 and e=1 if b=0. For d not divisible by 2m,

    w(d) = v_pi(1-zeta^d)
         = 0                       if c does not divide d,
           p^v_p(d/c)               otherwise.

Indeed the prime-to-p component is nontrivial in the first case; in the second the root has order p^(b-v_p(d/c)) and the cyclotomic ramification index supplies the stated valuation. When b=0 the second case cannot occur for the indicated d. Thus d_ij=w(i-j)+w(i+j) is the literal pairwise distance valuation. The row weight is h_i=0 for E and h_i=w(2i) for D.

Choose a node order recursively: select an unused node i minimizing h_i+sum_(j previously chosen)d_ij (ties arbitrary). Record its minimum as e_r. In the monic Newton basis with factors over previously selected nodes, the evaluation matrix is lower triangular, and each column r is divisible by pi^e_r: this follows directly from the minimum over *all* still-unused rows, while earlier entries are zero. After dividing column r by pi^e_r, its diagonal entry is a unit. The normalized triangular matrix is invertible over O. As adding a new node only adds nonnegative distances and restricts the candidate list, the e_r are nondecreasing. Thus these are EXACTLY the Smith valuations for E or D. This gives an explicit integral prime-power basis, preserves the physical node labels, uses only O(m^2) integer comparisons and updates, and avoids pretending the cyclotomic denominators are units. Mod pi^R the image has size |residue field|^(sum_r max(0,R-e_r)); zero exponents do not cost precision.

An independent characterization: sum of first k valuations equals the minimum over k-element node subsets J of

    sum_(j in J) h_j + sum_(i<j in J) d_ij.

Every k-column generalized Vandermonde minor has the ordinary Vandermonde product as an integer polynomial factor, and the first k monomial columns attain that factor at every chosen row subset. Thus this is the exact determinantal divisor valuation, and the greedy construction attains it.

## 4. Exact finite replay

Using these literal root-of-unity valuation formulas, tested both E,D on 179 (m,p) positions with 2<=m<=65 and p dividing 2m, plus prime3 as an unramified control where applicable. 358 largest-exponent and monotonicity comparisons against (1)-(2). For m<=17, independently enumerated all nonempty subsets of nodes for the determinantal-divisor minimum, 715,848 subset valuation comparisons in 80 banks; every greedy prefix sum agrees. These are exact valuation checks, not floating-angle or integer-matrix approximations.

Examples in uniformizer units:
* m=5,p=5: E=(0,0,2,2), D=(1,1,3,3).
* m=8,p=2: E=(0,2,6,10,20,22,28), D=(2,6,10,16,22,26,30).
* m=9,p=3: E=(0,0,2,2,6,6,10,10), D=(1,1,5,5,7,7,11,11).
The weighted sine profile is not just a uniform shift in general.

## 5. Three actual archive lenses

* [Project-zeros scalar interpolation p-ordering](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/project_zeros_scalar_interpolation_p_ordering_observer_precision_20261215.md), first70 lines, already develops the Bhargava p-ordering precision principle for allowed integer-target cylinders. The extension here uses the actual sine nodes in a ramified ring and a nonconstant row tariff.
* [Wild cyclotomic norm ramp](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/cauchy_cyclotomic_wild_norm_full_linear_ramp_20261211.md), L1–70, carries marked affine variation after cyclotomic truncation, distinguishing the normalized independent digits from the norm image. The sine row multipliers likewise cannot be dropped.
* [Intermediate ramification seam banks](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/fermat_intermediate_ramification_cyclotomic_seam_banks_20261211.md), L1–70, keeps the coefficient field's ramification as part of the arithmetic observer. Our sharp loss is for the full cyclotomic lattice; a smaller coefficient field needs a separate descent analysis.

This answers the finite integral basis and uniform precision question on the source spin-character grid. It does not construct motivic occurrence, arbitrary integral Langlands data, the source Completion, or global reciprocity.
