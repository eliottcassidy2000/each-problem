# The exceptional projective orbit is a Fourier test, and every zero on it is singular

Transfer 1574, [Oracle May 30 S8](https://github.com/eliottcassidy2000/math/commit/2c751fab2133aa790b534b7dce16621c7707e9cf): the archive uses the binomial/Pascal row sum for the odd-cycle packing bound, explicitly assuming the truncated odd-cycle formula. Below the same binomial mechanism counts an actual finite-field coefficient register. The application is to the local tangent-parameter gate, not a proof of arbitrary cubic decidability or a new proof of the odd-cycle formula.

This extends the [three-/thirteen-chart inert-prime quotient](https://github.com/eliottcassidy2000/each-problem/commit/c5969ac1c9b8d1ef55b194dee0b217d57a607302). Ramanujan and Hadamard independently supplied the nonfree-orbit counting argument during this session (Slack 1798666278.814629 and 1798666301.601309). The new part is the exact determinant, coefficient-count and derivative law on every short orbit.

## 1. Setting and short orbits

Let d≥5 and p be primes. Work in F_(p^d) with x_i=β^(p^i), β outside F_p, and scalar step coefficients c_1,...,c_(d−1)∈F_p. The tangent matrix is M_ij=c_(j−i)/(x_i−x_j), zero diagonal, indices cyclic. We assume rational/integral scalar step weights for this result, not arbitrary cyclically conjugated polar entries.

As in the previous projective screen, PGL_2(F_p) and Frobenius preserve its singularity, with ordinary orbit size d p(p²−1). A short orbit occurs precisely when β^p=h(β) for some h∈PGL_2(F_p) of order d. Briefly, PGL_2 stabilizers of degree-d field elements are trivial. A nontrivial mixed stabilizer projects injectively and surjectively onto C_d; thus h^d=1 and h≠1. For fixed h, semilinear finite-field descent (Hilbert 90, scaling a matrix lift to semilinear order d) gives p+1 projective fixed points of the h-twisted Frobenius. Remove the rational fixed points of h: two if split, zero if nonsplit, one if unipotent.

The numbers of order-d elements h are (d−1)p(p+1)/2 (split, d|p−1), (d−1)p(p−1)/2 (nonsplit, d|p+1), and p²−1 (unipotent, d=p). Therefore the number r of short orbits is (d−1)/2, (d−1)/2, 1, respectively, or zero otherwise. The entire screen size is

    (p^d−p)/(d p(p²−1)) + (d−1)r/d.

For d=7,p=7 this is 351, of which one is short. For d=7,p=13 it is 4107, of which three are short. We do not double-count the parallel orbit proof as a new result.

## 2. Semisimple short orbit: exact Fourier test

If h is split or nonsplit, conjugate it over F_(p²) (over F_p in the split case) to y→λy, with λ of exact order d. The actual transformed conjugate labels are then y_i=λ^i y_0. Even in the nonsplit case this follows by iteration of h, not by asserting that the transformed coordinate is still in F_(p^d). Möbius covariance gives two invertible diagonal factors, so the determinant vanishes iff the transformed determinant vanishes. Remove the row factor y_0^(−1)λ^(−i). The remaining matrix is circulant, with step entries c_k/(1−λ^k) and zero constant entry.

Its d Fourier eigenvalues are
```
L_j = Σ_(k=1)^(d−1) c_k λ^(jk)/(1−λ^k),   j=0,...,d−1.
```
Thus rank is d minus the number of zero L_j, and singularity is exactly at least one zero. The short-orbit test depends only on the multiplier class λ up to inversion/relabeling. This is also an explicit local YES certificate for all these polynomial coefficients, without searching through large residue fields.

### Split coefficient count

When d|p−1, the Fourier map identifies the p^(d−1) scalar coefficient vectors with all d-tuples L in F_p whose sum is zero (the absent constant coefficient). Number of vectors for which this one short orbit is nonsingular:

    U_split = ((p−1)^d − (p−1))/p.

Proof: sum-zero d-tuples of nonzero residues are counted by additive-character orthogonality, with trivial-character sum p−1 and nontrivial sum −1; d is odd. Equivalently inclusion-exclusion by named vanishing coordinates gives the binomial row-sum formula, the exact archive connection. More finely any specified proper subset of zeros leaves the same sum-zero code on the other sites. The nonsingular count is not a count of vectors surviving all short orbits simultaneously.

### Nonsplit coefficient count

When d|p+1, λ^p=λ^(−1), and L_j^p=−L_(1−j). There is a single fixed index under j↦1−j and m=(d−1)/2 pairs. Choose one arbitrary u in F_(p²) for each pair; its mate is −u^p. The fixed coordinate is then minus Σ(u−u^p) in the one-dimensional anti-invariant subspace. Conversely the inverse Fourier transform gives exactly the F_p coefficients: the relation L_j^p=−L_(1−j) is equivalent to c_k^p=c_k, as the conjugate Fourier inverse replaces the k-th entry by −λ^k times its old value before multiplication by 1−λ^(−k). The sum-zero constraint makes the map a bijection of p^(d−1) vectors.

For all Fourier values to be nonzero, each u≠0 and their anti-invariant sum must be nonzero. On the anti-invariant line each nonzero trace-difference value has p preimages in F_(p²)^×, while zero has p−1 preimages. Thus the zero-sum count among m nonzero u's is [(p²−1)^m+(p−1)(−1)^m]/p by additive-character orthogonality. In particular the number nonsingular on this short orbit is

    U_nonsplit = ((p−1)/p)[(p²−1)^m − (−1)^m].

No distribution independence between the m-pair register and the fixed coordinate is assumed.

For d=7 at p=13, there are 4,376,892 nonsingular coefficient vectors on one short orbit, and 449,917 singular, out of 13^6. At p=29 (split as a finite-field type, *not inert in the conductor-29 field*) the corresponding counts are 465,273,396 and 129,549,925.

## 3. Characteristic d: unipotent short orbit and the full rank histogram

When p=d, conjugate h to translation y→y+1. After the same diagonal change the labels are y_i=y_0+i and the matrix is circulant with entries −c_k/k in steps k=1,...,p−1. Put C(T)=−Σ c_k T^k/k. The cyclic shift has minimal polynomial T^p−1=(T−1)^p and is cyclic. The matrix is multiplication by C in F_p[T]/((T−1)^p). Hence rank is p minus the multiplicity of the root T=1, with the zero polynomial rank zero. In particular singularity is exactly Σ c_k/k=0; the number of nonsingular scalar tables on this unique short orbit is (p−1)p^(p−2).

More precisely, for exact multiplicity a=0,...,p−2 the number of tables is (p−1)p^(p−a−2); the only table of multiplicity greater than p−2 is the zero polynomial. For a≥1 this follows by imposing (T−1)^a|C on the polynomials C of degree≤p−1 with C(0)=0, which leaves dimension p−a−1. The successive dimension drop gives the counts. At p=d=7 the possible ranks are 7,6,5,4,3,2,0, with counts 100842,14406,2058,294,42,6,1 respectively. In particular the short orbit has 16,807 singular vectors and no rank-one matrix.

## 4. New obstruction to Hensel lifting: every short-orbit zero has zero gradient

Not only does each short orbit have an explicit determinant test: **none of its zeros is a simple residue zero** in the parameter variable, for the scalar step tables. In fact the determinant gradient vanishes even treating all split x_i as independent variables. Two-sided diagonal Möbius factors preserve this statement at a zero.

If rank≤d−2 all first-order determinant cofactors vanish. Otherwise there is just one zero eigenvalue (or one-dimensional kernel in characteristic d); compute the derivative using left and right null vectors. In semisimple coordinates y_i=y λ^i let L_j=0 be the zero eigenvalue. The right null vector has components λ^(ji) and a left null vector for the original matrix has components y λ^i λ^(−ji). At a displacement δ_i in y_i, the derivative pairing is proportional to
```
Σ_(i,k) λ^(−i) λ^(jk) c_k (δ_i−δ_(i+k))/(1−λ^k)^2.
```
Sum first in i, shifting the second term. It becomes
```
(Σ_i λ^(−i)δ_i) · (Σ_k λ^(jk)c_k/(1−λ^k)) = 0.
```
For the unipotent case rank p−1 gives constant left and right kernel vectors (circulant row sum zero and nullity one). The derivative is a sum of c_k/k² times Σ_i(δ_i−δ_(i+k))=0 for every k. Hence every short-orbit singularity is stationary in both cases, in contrast to a genuinely simple zero on a free orbit. This is an exact first-order obstruction; it does not say stationary zeros cannot lift after higher-order analysis.

This sharpens Ramanujan's Jacobian screen: the extra nonfree charts are needed for the singularity bit, but **can never be witnesses for first-order Hensel** on scalar step forms. This remains true at all primes/prime cycle lengths in the stated setting. It is a structural reason to separate them before examining the residue bank.

## 5. Relation to the sparse norm case and historical archive

For two distinct nonzero step coefficients, any covering permutation uses either step all d times: if k vertices use one and d−k the other, sum-displacement zero modulo d forces k=0 or d. The determinant is the two norm-reciprocal terms (Hadamard's independently observed formula). Opposite steps have constant norm ratio −1, so equal d-th powers—not merely equal coefficients—are the correct vanishing test when d|p−1. The Fourier short-orbit test gives explicit additional candidate norm-ratios for nonopposite steps, but does not establish coverage of every ratio on the free orbits.

Three earlier mechanisms: [projective short-line recovery](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/hadamard-projective-short-line-conic-recovery-sharp-blocking.md) distinguishes special small stabilizers from general point sets; [cyclotomic Witt trace-zero register](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/project11_cyclotomic_witt_carry_trace_zero_compression_20261215.md) retains conjugate involution pairs; [bounded-multiplicity moment marks](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/gauss-cycle-172-bounded-multiplicity-moment-marks.md) motivates preserving the named Fourier zero pattern, not its aggregate. The prior [degree-seven complete polar gate](https://github.com/eliottcassidy2000/each-problem/commit/2c0e7ce0902a459bcbb41d21764868708a691d8e) remains the characteristic-zero universal test.

These results characterize the exceptional projective charts and their complete first-order behavior. They do not constitute a local-global theorem for supplied tangent parameters, a proof of global rational solubility, or a solution of any of the main open conjectures.
