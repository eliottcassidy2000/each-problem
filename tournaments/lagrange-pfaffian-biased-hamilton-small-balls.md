# Full Hamilton small balls under Pfaffian-square bias via vertex switching

On even n label the vertices, let S be skew sign adjacency, H the directed Hamilton path count and μ=n!/2^(n−1). Start with the independent fair orientations and put D=Pf(S)²/(n−1)!!. Write E_D for expectation under this density.

**Theorem.** For both the D-biased and the uniform law, uniformly over intervals I (including singletons),

    Pr(√n (H/μ−1) ∈ I) ≤ C (length(I) + n^(−1/2)).

In particular each atom is O(n^(−1/2)). The statistic also converges to N(0,2) under D-bias. This improves the exponent in the [uniform small-ball argument](https://github.com/eliottcassidy2000/each-problem/commit/72256416d880fb0f7d946b86868d50d639925dac) while avoiding independent edge replacement under the new measure. It is not a local limit theorem or a spectrum-attainment result.

## 1. The tilt is cheap on low degrees

By [matching-cycle orthogonality](https://github.com/eliottcassidy2000/each-problem/commit/57105c72783d0261b70983afabd54066d5ee4f63) the density has mean one and only even-cycle-union supports; in particular E_D H=μ. At v used vertices and c cycles the magnitude is 2^c (n−v−1)!!/(n−1)!!. The sum over labelled cycle unions on v specified vertices with weight 4^c, divided by v!, is the coefficient of

    exp(Σ_{j≥2} x^(2j)/j) = exp(−x²)/(1−x²).

Indeed an unoriented cycle has 2j rotations and two traversal directions. The coefficient is ≤1 by the alternating exponential series. The squared L² norm of the v-level projection is thus at most

    (n)_v [(n−v−1)!!/(n−1)!!]² = ∏_{j=0}^{v/2−1} (n−2j)/(n−2j−1).

For fixed v this is bounded, and even at v=n it is ≤n/2+1 by 2i/(2i−1)≤(i+1)/i. Hence ||D||₂=O(n), whereas every bounded-degree projection costs O(1). Throughout, unmarked norms use uniform signs. For any fixed-degree polynomial Y,

    E_D |Y|² ≤ C_deg ||Y||₄² ≤ C'_deg ||Y||₂²,

by projection against Y² and [Boolean hypercontractivity](https://github.com/eliottcassidy2000/each-problem/commit/58eb56a47e4cf24179ec3d42488d941621dab588). We also use E_D Y ≤ C_deg E Y for nonnegative fixed-degree Y: projection gives C||Y||₂, and interpolation between 1 and 4 plus hypercontractivity gives ||Y||₂≤C'||Y||₁.

Write W=√n(H/μ−1)=Q+R with Q=√n P₂ the leading Walsh part. The [even-block estimate](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) gives ||P_{2k}||₂≤(4/n)^(k/2)/√(k!), odd levels zero. Therefore

    Σ_{k≥2} √k ||√n P_{2k}||_{2,D} = O(n^(−1/2)).

Indeed use bounded-degree comparison at k=2, and for k≥3 use ||P_{2k}||_{2,D} ≤ O(√n) 3^k ||P_{2k}||₂ by the global bound and hypercontractivity. The resulting series starts at order n·n^(−3/2). No orthogonality across degrees under the tilt is assumed.

## 2. Re-randomize the vertices, not the edges

Independently of S draw iid fair vertex signs ε. Replacing S by diag(ε) S diag(ε) preserves both laws. Evaluate W,Q,R on this switched board. The score identity gives

    Q=Σ_{i<j} a_ij ε_i ε_j,    a_ij=2√n (S²)_ij/[n(n−1)].

Let A=(a_ij) be symmetric with zero diagonal, L_i=(Aε)_i, s_i²=Σ_j a_ij². The following estimates hold in either law:

    E |tr A²−4| = O(n^(−1)),    E tr A⁴ = O(1/n),
    E Σ_i s_i⁴ ≤ E tr A⁴.

For the first, under the uniform law each off-diagonal (S²)_ij has second moment n−2. Thus E tr A²=4(n−2)/(n−1). Its fluctuation is a sum over four distinct vertices with multiplicity ≤8 per undirected cycle (the equal-intermediate terms are constant), scaled by O(n^−3). Orthogonality gives variance O(n^−2); transfer its centered square by the fixed-degree comparison. For the second, A is a constant times S²+(n−1)I with constant O(n^−3/2). Under the uniform law E tr S⁸=O(n⁵): surviving closed walks use at most four edges and five vertices. The eigenvalue inequality (x+y)⁴≤8(x⁴+y⁴) and the nonnegative fixed-degree comparison finish the bound. The last inequality just keeps the diagonal of A² in its squared Frobenius norm.

Flip one uniformly chosen vertex sign. Primes denote the new variables; ΔY=Y−Y'. This pair is exchangeable and, given S,ε,

    E[ΔQ | S,ε]=λQ,  λ=4/n,
    E[(ΔQ)² | S,ε]/(2λ)=Σ_i L_i²/2 = V.

The conditional-on-S variance of V is at most tr A⁴/2 by expanding εᵀA²ε. Consequently E|V−2|=O(n^−1/2) and ||ΔQ||₂=O(n^−1/2) in the working law. A forest of 2k edges has at most 2k odd vertices (each component has even positive length in the Hamilton expansion). Hence its switching polynomial has degree ≤2k. For any polynomial of switching degree d a random sign flip costs at most √(4d/n) times its L² norm, by Walsh orthogonality in ε. Apply this separately to each level and use §1:

    ||R||₂=O(n^−1/2),    ||ΔR||₂=O(n^−1).

Here and below these norms include both board and switching randomness in the working law.

## 3. A signed jump bound

We need

    E |E[ΔQ |ΔQ| | S,ε]| = O(n^−3/2),

where the inner expression means the conditional expectation of the product of ΔQ and its absolute value. It equals (4/n) Σ_i ε_i g(L_i), with g(t)=t|t|. For fixed S the second moment of this sum without 4/n is O(Σ_i s_i⁴). Diagonal terms use E L_i⁴≤3s_i⁴. For i≠j first freeze all signs except ε_i,ε_j. Writing L_i=b_i+a_ij ε_j and L_j=b_j+a_ij ε_i, the cross expectation is the product of the two half-differences of g at b_i±a_ij and b_j±a_ij. Each is bounded by 2|a_ij|(|b|+|a_ij|). Cauchy–Schwarz over the frozen signs bounds the cross term by C a_ij² s_i s_j, whose sum is O(Σ_i s_i⁴). This proves the claim. Replacing ΔQ by ΔW costs O(n^−3/2) in L¹ by §2 and |g(x)−g(y)|≤(|x|+|y|)|x−y|.

## 4. Test the interval directly

Let f be the integral of 1_I, shifted to have sup norm ≤length(I). By exchangeability,

    E[Q f(W)] = E[ΔQ (f(W)−f(W'))]/(2λ).

Replace ΔQ by ΔW on the right at error O(n^−1/2) using the Lipschitz bound and §2. The resulting numerator is (ΔW)² times the average of 1_I along the segment. Replacing this average by 1_I(W) costs at most the sum over the two endpoint cuts of

    E[(ΔW)² |h(W)−h(W')|],

before division by 2λ, where h is the appropriate increasing half-line indicator (choose strict or weak to handle exact atoms). This is exactly 2 E[g(ΔW) h(W)] by monotonicity and exchangeability. Each is O(n^−3/2) by §3. Another Cauchy–Schwarz comparison permits reverting (ΔW)² to (ΔQ)². Thus

    E[Q f(W)] = E[V 1_I(W)] + O(n^−1/2)
               = 2 Pr(W∈I) + O(n^−1/2).

Since E|Q|=O(1), this proves the interval claim. For the normal limit use the same identity with f(x)=exp(itx), fixed real t. Taylor error after division is O_t(n^−1/2) since E|ΔQ|³≤(8/n)Σ_i O(E s_i³)=O(n^−3/2) and the mixed replacement costs above apply (equivalently expand from W with displacement ΔQ first and charge the remaining ΔR by Lipschitz continuity). Hence E[W exp(itW)]=2it E exp(itW)+o(1), locally uniformly in t. Integration of the characteristic-function differential equation with value 1 at zero gives exp(−t²), as required.

The signed jump estimate is essential: charging every crossing by its absolute probability before averaging would lose the square-root scale. No uniform control conditional on a single fixed switching orbit is asserted.
