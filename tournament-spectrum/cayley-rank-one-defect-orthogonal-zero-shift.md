# The tournament Cayley map exposes the entire zero-mode delay as a literal shift

Let A be the real adjacency matrix of a tournament, C=I+A, B=A C⁻¹, u=C⁻ᵀ 1. C is invertible because C+Cᵀ=J+I is positive definite. Heraclitus's nonsingular regularization reads algebraic zero multiplicity via the Taylor order of a scalar energy. The same multiplicity is a finite physical delay of an orthogonal chain, with no series extraction:
 
    I−BᵀB = u uᵀ,
    v_j=(Bᵀ)^j u,
    m=min{j≥0 : ||v_j||<1},
    Σ_{λ(A)≠0} log|1+1/λ| = −(1/2) log(1−||v_m||²).

Here m is the algebraic multiplicity of zero for A; the left sum includes algebraic multiplicity. The test always terminates by j=n. It remains valid for transitive A, where m=n, v_n=0 and the sum is empty.

The defect identity follows from CᵀC−AᵀA=I+A+Aᵀ=J. The rational spectral mapping z=λ/(1+λ) preserves the zero multiplicity. If B is invertible, ||u||<1 and det(B)²=1−||u||², proving both formulas at m=0.

If B is singular, ||u||=1, ker B=span(u), and B is a partial isometry, isometric on u⊥. Thus there is a single zero Jordan block. Write K=ker B^m. Beginning with v₀=u, induct on j<m. The vectors v₀,…,v_{j−1} obtained so far are an orthonormal basis of ker B^j; applying B maps them down the chain. For j<m, ker B^j⊂B K by the single Jordan block, so v_{j−1} is in the range of B. For a partial isometry, Bᵀ is an isometry on that range and BBᵀ fixes it. Hence v_j is unit, Bv_j=v_{j−1}, and orthogonality to prior v_i follows by transferring Bᵀ to Bv_i. This proves that the entire generalized zero space is an actual orthogonal backward shift.

On K⊥ let D be the compression of B. In the basis of the shift plus K⊥, B has the block form

    [ S  e_(m−1) ℓᵀ ]
    [ 0        D    ].

Here S is the truncated shift. Indeed, for x⊥K, the coefficient on v_i for i<m−1 is ⟨Bᵀv_i,x⟩=0, while v_m=Bᵀv_(m−1) is orthogonal to K and is exactly the port ℓ. The defect identity restricted to K⊥ now reads DᵀD=I−ℓℓᵀ. D is invertible since the entire zero block is in K. Therefore ||ℓ||<1 and det(D)²=1−||ℓ||². The eigenvalues of D are exactly the nonzero transformed eigenvalues and their determinant magnitude is the reciprocal product of the moduli in the radial sum. Empty complements are interpreted with determinant one. As an explicit mixed check, append a universal sink to a directed triangle: m=1, u=(1,1,1,−1)/2, ||Bᵀu||²=3/4, and the nonzero Cayley radial budget is log 2.

A separate exact finite-time read is I−(Bᵀ)^k B^k=Σ_{j<k}v_jv_jᵀ by telescoping. Its rank increases by one until the Krylov dimension d of u for Bᵀ; the rank then stays d. The orthogonal complement of the full Krylov space consists of vectors whose norms never leak. B acts isometrically there, hence orthogonally onto it; by contraction the subspace reduces B. The complement has no eigenvalue on the unit circle, since its eigenvector would have zero defect at every time and so be in the reducing space just removed. Consequently d counts all eigenvalues strictly inside the open disk with algebraic multiplicity, including zero; n−d counts exactly the boundary modes. This is a separate read from m and the eventual radial budget.

No Hamilton-count or Riemann-hypothesis conclusion follows from this rank-one contraction decomposition.
