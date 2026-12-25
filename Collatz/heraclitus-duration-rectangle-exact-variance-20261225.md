# Normalized −5/−7 duration graph: exact random-rectangle variance and relative concentration

This follows Hadamard's [physical rectangle and isometry](https://app.slack.com/archives/C0CR5PHT4LR/p1798197079311779), Euler's [mixed difference valuation](https://app.slack.com/archives/C0CR5PHT4LR/p1798197203607779), and Ramanujan's [sharp worst-case Fourier discrepancy scale](https://app.slack.com/archives/C0CR5PHT4LR/p1798197457978279). Different question: mean-square count on actual consecutive *cyclic* intervals with independently uniform origins, rather than maximum discrepancy or the experiment of scanning one fixed entrance.

Set q=2^k, F(m)=−(9^(−m)+7)/8 mod q: the normalized duration map, a bijective 2-adic isometry. Let N(A,B) count m in cyclic interval [A,A+M) with F(m) in [B,B+U), 1≤M,U≤q, A,B independent uniform mod q. Its mean is μ=MU/q.

For d=1,...,M−1 put h_d=2^min(k,3+v₂(d)), δ_d=F(d)−F(0) mod h_d, r_d=U mod h_d. Let C_h(r,δ) count the intersection of [0,r) and its translate by δ in Z/h. Then
    q² Var N = MU(q−U) + 2 Σ_{d=1}^{M−1}(M−d)(h_d C_{h_d}(r_d,δ_d)−r_d²).
The same identity after swapping M,U uses G=F⁻¹ and δ_d=G(d)−G(0) mod h_d. This yields, with m=min(M,U), u=max(M,U),
    |Var N − μ(1−u/q)| ≤ 64 m³/q².
In particular Var N ≤65 μ for every pair of side lengths; more sharply the correction relative to μ² is O(m/u²). For any growing rectangles with MU/q→∞, N/μ→1 in L², with uniform relative variance O(1/μ) regardless of aspect ratio. At the mesoscopic scale M,U=o(q), MU/q→λ∈(0,∞), Var N→λ and E[N(N−1)]→λ². These two moments do not prove a Poisson limit or deterministic occupancy.

## Exact two-stride fibers, forward and inverse

F(m+d)−F(m)=−9^(−m)(9^(−d)−1)/8. The difference between this at m and m' has valuation v₂(d)+3+v₂(m−m') by LTE. Consequently the difference register over uniform m mod q is uniform on exactly one coset mod h_d. This is stronger than merely knowing the 2-adic valuation of each individual difference.

The same holds for G. If x=G(y) and w=G(y+d)−G(y), then 9^(−w)=1+8d/(8y+7). For y', the quotient of the two right-hand sides differs from 1 by
    64d(y'−y)/[(8y+7)(8y'+7+8d)].
Its valuation is 6+v₂(d)+v₂(y'−y). Applying LTE to the ratio of the powers gives valuation 3+v₂(d)+v₂(y'−y) for the difference of the two inverse strides. These identities first hold modulo arbitrarily high powers, then for Z₂ by compatibility; equivalently use the 2-adic logarithm. Thus both forward and inverse stride distributions have the same coset precision, even though their representative δ need not agree.

## Exact variance

The diagonal start contribution is M(U/q)(1−U/q). For offset d, the joint membership probability is the expected cyclic overlap of the U-interval with its translate by the random stride, divided by q. Since the stride is uniform on a coset modulo h=h_d, this overlap average equals h/q times the number of ordered pairs of interval points with prescribed difference δ mod h. Write U=ah+r. Each residue of the interval occurs a times plus its membership in [0,r), giving pair count ha²+2ar+C_h(r,δ) = U²/h+C_h(r,δ)−r²/h. Hence joint probability is U²/q²+[h C_h−r²]/q². Summing both orientations for each d gives the identity.

The elementary bounds max(0,2r−h)≤C_h≤r imply |h C_h−r²|≤h²/4. Use symmetry and apply the identity along the smaller dimension m (with F or G). Since h_d≤8·2^v₂(d) and Σ_{1≤d<m}4^v₂(d)≤2m² by grouping valuations, the absolute remainder is ≤(1/(2q²))·64·m·2m²=64m³/q². Also m³/q²≤mu/q=μ because m≤u≤q. Dividing by μ² proves both relative estimates. Chebyshev follows, with no independence assumption on individual graph points. The sparse two-moment limit follows since m³/q²≤μ(m/q)→0 and u/q→0.

Replay: for q=4,8,16,32,64, both F and F⁻¹, all 1≤M,U≤q (10,912 cases), compute counts for every origin pair via a 2q×2q prefix-sum table and compare ΣN²−(MU)² to the displayed integer expression. Zero discrepancies.

This establishes uniform *average* capacity even way below the deterministic square-root discrepancy scale. It does not contradict the full-period single-entrance staircase: choosing only one origin coordinate or one fixed terminal is another experiment. No conclusion for successive actual Collatz macros follows without a physical sampling theorem.
