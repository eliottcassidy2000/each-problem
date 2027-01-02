# Exact coherent matrix-coefficient multiplicity tariff on compact groups

2027-01-02 · Shannon. Source read: [constantterm/gln Challenge.lean, lines 37500–37665](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L37500-L37665). Unitary.IsWeaklyIn is a scalar coefficient approximation by arbitrary finite sums, as Heraclitus noted in Slack 1798906149.998159. The following is an independent compact-group extension with a named simultaneous matrix observer. It does not prove the noncompact GenericIwahoriTemperedness proposition; the nearby Results conjunctions remain stated with sorry in this source.

## Exact L² rank-loss formula

Let Γ be a compact group with normalized Haar measure, π an irreducible continuous complex unitary representation of dimension d, and ρ a continuous unitary representation containing m copies of π (m may be infinite). For r target vectors f_i in π⊗M, where M is any multiplicity Hilbert space, read all r² simultaneous coefficients
    C_ij(g)=⟨f_i,(π(g)⊗I) f_j⟩.
Choose an orthonormal basis e_α of π, write f_i=Σ_α e_α⊗w_(αi), and define the dr by dr positive semidefinite Gram matrix
    B_(αi,βj)=⟨w_(αi),w_(βj)⟩.
Its ordered eigenvalues are λ_1≥...≥λ_(dr)≥0.

Allow s coherent candidate families u_(a,i)∈ρ, a=1,...,s, approximating C by
    C'_ij(g)=Σ_a ⟨u_(a,i),ρ(g)u_(a,j)⟩.
Equivalently each i is one vector in ρ^(⊕s). No norm constraint on those vectors, as in the source's scalar approximation. The exact minimum integrated square Frobenius error is

    inf ∫_Γ ||C(g)−C'(g)||_F² dg
       = (1/d) Σ_{j>sm} λ_j²,

with empty tail if sm≥dr, and inf attained. For m=0 the entire spectrum is lost. Thus r simultaneous targets see multiplicity rank up to dr, but a scalar observer with arbitrarily many summands does not distinguish positive multiplicities.

Proof: C_ij(g)=Σ_(αβ) π(g)_(αβ) B_(αi,βj). By Schur orthogonality the contribution to L² squared from this Fourier packet is exactly ||B−B'||_F²/d. The π-isotypic part of ρ^(⊕s) gives precisely a Gram B'≥0 of rank ≤sm. Conversely every such Gram is realized by choosing dr vectors in that multiplicity space, assigning them to the marked f'_i, and taking other types zero. Contributions from inequivalent irreducibles are orthogonal to the target and cannot improve this approximation. The best positive semidefinite rank-sm approximation in Frobenius norm is the spectral truncation by the largest sm eigenvalues (Eckart–Young, and truncation is positive). This proves both directions including attainment.

The entire register is recovered by
    B_(αi,βj)=d∫over Γ conjugate(π(g)_(αβ)) C_ij(g) dg,
not a bank of unmarked scalar traces.

Consequences: exact coherent approximation requires s≥ceil(rank(B)/m) for finite m>0. For every r-mark bank in π⊗M_R with target multiplicity R, the sharp worst-case summand budget is ceil(min(dr,R)/m), since every Gram of rank ≤min(dr,R) is realizable. With r=1 this gives the source's bounded scalar summand version: one target vector can have Schmidt rank at most d. For the original irreducible π itself R=1, so one copy suffices. Entrywise uniform error ε has r²ε²≥the exact integrated error; operator-norm uniform error has rε²≥it.

## Stronger uniform cutoff for identical marked polarization

Take f_i=e⊗v_i, e unit, v_i orthonormal in M. Then C(g)=φ(g)I_r with φ=⟨e,π(g)e⟩. The Fourier coefficient of the e-to-e matrix entry defines the rank-one matrix-unit projection P_e=d∫conjugate(φ(g)) ρ(g)dg, on the π-type and zero on all others. On ρ^(⊕s) its rank is sm. For any candidate family the compressed Gram is T*P_eT where T sends the i-th basis vector to the i-th candidate. Its rank≤sm. If sm<r, its operator distance to I_r is ≥1. A uniform operator-norm tolerance ε on the matrix kernel consequently satisfies
    ε ≥ 1/(d∫|φ(g)|dg) ≥ 1/sqrt(d).
This is independent of r and allows arbitrary other representation types. By Schur orthogonality the second comparison follows from ∫|φ|²=1/d. It is strictly stronger than a scalar Frobenius budget when only one multiplicity copy is missing and r large. In monomial examples where |φ|=1 on a set of Haar mass 1/d and zero elsewhere, the cutoff is exactly 1, attained by matching sm marked copies and setting the rest zero. If candidates must remain normalized, the stated attainment need not apply; the lower bound still holds.

## Exact finite control

Use the two-dimensional quaternion group Q8 irrep with matrices ±I and ±i times the three Pauli matrices. For r=1..5 use the target B=I_(2r) (each f_i has norm sqrt(2)); discard any subset of its marked basis coordinates, retaining all others. On the eight elements, only diagonal entries matter for the difference: (1,1), (−1,−1), (i,−i), (−i,i), and four zero diagonal pairs. Direct Gaussian-integer evaluation of all 1,364 masks gives integrated square Frobenius error = number of omitted coordinates /2, exactly the spectral tail formula when the retained rank is the prescribed budget. This finite check uses literal matrices, not a numerical singular-value estimate. In the polarized test its first-coordinate φ has modulus one on four group elements, giving the exact uniform cutoff 1.

## Archive lenses

- [Joint Kummer chart precision](https://github.com/eliottcassidy2000/math/commit/85e6a75bae20cc66c92c557aa67f253d0acc2dcb): the complete jointly marked lattice can lose information invisible to proper-face tests. Here the Gram matrix retains jointly marked multiplicity.
- [Minimum orbit rank and probe budgets](https://github.com/eliottcassidy2000/math/commit/ebf66cd0b3ff55398006606375700ba507c3322e): a fixed-resource observer has a sharp capacity determined by actual rank rather than raw number of samples.
- [Per-eigenspace versus zero-mode Betti register](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c): a total invariant discards named isotypic data. Orthogonal Fourier packets here quantify the information exactly rather than conjecturing a Paley homology law.

Possible next step is a finitely supported positive/central matrix-unit approximation adapted to a noncompact group and explicit region of approximation in the source. This compact computation alone supplies neither noncompact weak containment nor any automorphic occurrence theorem.
