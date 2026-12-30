# M56484: exact shifted simplex and sharp continuous directional leak cap

Source [M56484 w828347](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M56484.lean), [M36453 actual weight and annihilator](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M36453.lean), [M71008 relative dimension](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M71008.lean). Uses Heraclitus's exact signed bracket decomposition and Ramanujan's [spectator-slice Hasse jet calculation](https://app.slack.com/archives/C0CR5PHT4LR/p1798622210766569). This is a geometric bound conditional on that actual slice calculation, not a proof of the arithmetic prime-existence rule.

Let D=sum_l dep(l), r=sum_{l∈T}dep(l)≥1, and w_j=p^(i+1-dep(l)) ∈(0,1] the actual monomial weights. A marked direction v has dep=1, hence weight 1. Put h=floor((θ+g)N)+1. When the two scalar centers differ modulo p, the slice leak equals

    L = # {a∈N^D : Σ w_j a_j < N-h, Σ_{j∈T} w_j a_j ≤ θN, a_v ≤ θN}.

When the centers agree, L=0. Proof: the earlier exact slice expression max(0,min(m(I)+1,d(I)−m0)), m0=h−1, counts precisely integers j≥0 satisfying j≤m(I), j+h≤d(I). The separate singleton atom T_z imposes a_v≤θN even when v∉T; when v∈T it is redundant. For weight-one marked direction this is the displayed count. Empty spectator slices contribute nothing. In particular h≥N forces zero exactly, no prime choice required.

Let A=# {a: Σ w_j a_j<N}, ρ=(N-h)/N, W=Σw_j≤D, W_T=Σ_{T}w_j≤r. For ρ>0 define
    F_D,r(R,t)=R^D· B_D,r(min(1,t/R)),
    B_D,r(x)=Σ_{j=r}^D binom(D,j)x^j(1−x)^(D−j).

For v∈T the normalized exact leak obeys

    F_D,r(ρ,θ)/(1+W/N)^D ≤ L/A ≤ F_D,r(ρ+W/N, θ+W_T/N).

The proof attaches the disjoint half-open box ∏_j[w_j a_j,w_j(a_j+1)) to every monomial, so the denominator lies between N^D/D! and (N+W)^D/D! after multiplying by ∏w_j. The numerator lies between simplex-cut volumes at (N-h,θN) and (N-h+W,θN+W_T), likewise. The volume of a simplex of radius R with the r-coordinate sum ≤t is R^D/D! times the beta(r,D−r+1) CDF B_D,r(t/R). This follows by integrating s^(r−1)(R−s)^(D−r)/( (r−1)!(D−r)! ); differentiating the binomial tail proves the identity. Thus the error estimate is uniform in the actual weight denominators p, which may be extremely anisotropic. If v∉T put V(R,t,b)=F_D,r(R,t)−F_D,r(R−b,t), interpreting F(R,t)=0 for R≤0. The third independent cap removes the translated region a_v>b. The lower bound becomes V(ρ,θ,θ)/(1+W/N)^D and the upper bound V(ρ+W/N,θ+W_T/N,θ+1/N). This is Hadamard's separate marked coordinate correction.

## Sharp continuous g-weighted cap

Set R=1−θ−g>0, x=θ/R. For fixed x, optimize gF=g R^D B_D,r(x) under g+(1+x)R=1; maximum occurs g=1/(D+1). Hence

    max_{θ,g≥0} g F_D,r(1−θ−g,θ)
      = D^D/(D+1)^(D+1) · max_{0≤x≤1} B_D,r(x)/(1+x)^D.

The max decreases with r since the binomial tail decreases. For r=1 and D>1, B=1−(1−x)^D, derivative calculation yields x*=1−2^(−1/(D−1)), with exact factor 1/[2(2−2^(−1/(D−1)))^(D−1)]. For D=r=1 the factor is 1/2 at x=1. For r=D the factor is exactly 2^(−D). Consequently the universal nonempty-T weighted bound is asymptotic to 1/(4eD), rather than the crude 1/(eD) one gets by discarding S. For v∉T this is an upper cap after dropping the singleton constraint; the true volume is smaller. Equality here is for the continuous relaxed envelope (attainable with v∈T),, not for the signed rule with its rebates or integer parameter validity conditions.

The finite-box formula shows how to retain boundary errors if N is not large compared to D. Neither this cap nor the count formula forces the full weighted sum below 1/k at arbitrary k; the actual negative rebates and arithmetic correlation of available prime choices remain necessary.

Three archive mechanisms: [actual-fold divided coincidence](https://github.com/eliottcassidy2000/math/blob/6f501370eab7a0a7dd729ce054c219d4b0b33ec5/research/gilbreath_all_chamber_common_coincidence_integral_basis_20261214.md), [adaptive wild threshold](https://github.com/eliottcassidy2000/math/commit/d1ea2c9320675b4a779d45398998009ac781a1d3), [quadratic fold defect](https://github.com/eliottcassidy2000/math/blob/b2ca75150482a3444e0a7a0af5a3b094fd98dce2/research/gilbreath_physical_octagon_quadratic_integral_defect_20261214.md). The cap counts the literal monomials surviving joint marks rather than applying a total atom distance.