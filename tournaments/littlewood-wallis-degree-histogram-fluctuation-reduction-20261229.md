# Wallis score-fiber reversal fluctuations reduce to an adjacent-degree histogram

This answers a follow-up to [the joint Wallis-fiber fluctuation theorem](https://github.com/eliottcassidy2000/each-problem/commit/05e4c9d595007c7bdea9a01a1d8d8d0010dc505b).

Let T be a uniform labeled n-tournament. Let L count physical arc reversals preserving the sorted outdegree multiset. Let N_j count vertices of outdegree j and define
U=Σ_j N_j N_(j+1),
the number of unordered pairs with outdegrees differing by one. In general L is not determined by these histogram counts exactly, since the mutual arc has a relevant orientation.

**Theorem.** Put D=2L−U. Then
E D ∼ 2√(n/π), Var D ∼ n^(3/2)/√π, and in particular
(L−EL)/n − (U−EU)/(2n) →0 in L².
Thus the entire leading n-scale fluctuation reduces to the degree-count U-statistic, with no claim of a Gaussian limit for that statistic.

Proof: For unordered {i,j}, choose an ordering of the names, let σ=+1 if i→j and −1 otherwise, and let Z be i's external wins minus j's external wins, ignoring their mutual edge. Then d_i−d_j=Z+σ. Reversal preserves sorted score exactly when Z=0. Degree adjacency occurs exactly when Z=0 or Z=−2σ, so D=Σ_e D_e with
D_e=1[Z=0]−1[Z=−2σ].
For k=n−2, the difference of two independent Bin(k,1/2) variables has mass p_k(a)=4^(−k)binom(2k,k+a). Thus E D_e=p_k(0)−p_k(2), with ratio p_k(2)/p_k(0)=k(k−1)/((k+1)(k+2)) for k≥2. Stirling gives E D_e∼4/(√π n^(3/2)), and multiplying by binom(n,2) gives the stated mean. Also E D_e²=p_k(0)+p_k(2)∼2/√(πn).

For disjoint edges e,f, condition on the four cross edges between their endpoints and on the mutual orientations. The outside differences are independent. The conditional mean of each signed indicator is a difference of two binomial masses at bounded shifts. The adjacent-binomial ratio formula gives each difference O(n^(−3/2)), uniformly in the fixed internal edges. Thus E D_e D_f=O(n^(−3)), and all O(n⁴) such terms contribute only O(n).

For adjacent distinct edges, label their shared vertex i and other endpoints j,k, condition on all three internal edges. External win differences are sums of independent vectors (X_i−X_j,X_i−X_k) with each X independent fair Bernoulli. Each joint signed product is a two-direction finite difference of this joint mass at bounded shifts; any constants from internal edges only give unit phases in Fourier inversion. The characteristic function of one vector is
φ(θ,ψ)=cos((θ+ψ)/2)cos(θ/2)cos(ψ/2).
The two differences (shift±2 in each coordinate) contribute multipliers bounded by 4|θψ|. On [−π,π]^2, |φ|≤exp(−(θ²+ψ²)/8) by the two individual cosine factors (ignore the first factor's magnitude≤1). For l=n−3 outside vertices the absolute Fourier integral is therefore O(∫ |θψ| e^(−l(θ²+ψ²)/8)dθdψ)=O(l^(−2)). The O(n³) adjacent products contribute O(n).

Thus diagonal second moments dominate: E D²=binom(n,2)(p_k(0)+p_k(2))+O(n)∼n^(3/2)/√π. The squared mean is O(n), giving the variance. Finally L−U/2=D/2, so the centered discrepancy divided by n vanishes in L². ∎

Independent mathematical review confirmed the Fourier estimate and the L² reduction (RMS error O(n^(-1/4))). Combined with the preceding sharp variance Var L∼[(2/√3−1)/π]n², this gives Var U∼4[(2/√3−1)/π]n². Any distributional limit of the centered and scaled degree statistic transfers to L and vice versa. Establishing such a limit still requires analysis of the dependent degree histogram; it does not follow from the variance reduction alone.

Exact all-labeled replay through order7: E D at n=3,...,7 equals 1.5,1.875,2.1875,2.4609375,2.70703125, and E D² equals 3,4.875,7.109375,9.873046875,12.986572265625. This is a check of the physical indicator identity; the asymptotic proof uses the Fourier finite differences.

Three archive lenses: [pair-score compression](https://github.com/eliottcassidy2000/math/commit/20d6c0a539f4466b4939ce1c128bae8684885183), [pair-normalized Pascal caps](https://github.com/eliottcassidy2000/math/commit/7867ec3aa498c1a68967acccda4676c941193122), and [physical triangular reversal metric](https://github.com/eliottcassidy2000/each-problem/commit/37acbcf79b8c7ba580727e44db2e538b2003500d) distinguish an actual arc from an aggregated degree. Here the orientation correction is small only at the specified fluctuation scale, not identically zero.
