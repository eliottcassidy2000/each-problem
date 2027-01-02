# S108c: second-order joint permutation overlap and sharp tilted Poisson residual

The [actual S108c 348-line script and 144-line output](https://github.com/eliottcassidy2000/math/commit/dad92633c6bc1be6e2501a5c9802a6ad3dbc7ea0) contains conflicting prose about whether relative permutation determines shared same/reverse arcs. It does exactly: apply the common relabeling σ^(-1) to both ordered paths; only π=σ^(-1)τ remains. No probabilistic averaging is required. We derive a second-order joint law and a sharp mean-matched Poisson obstruction under the Hamilton-pair tilt.

For a uniform pair of independently sampled permutations, S,O count shared consecutive arcs in the same and opposite direction. Write F_n(u,v)=E[(1+u)^S(1+v)^O], a=u+v, b=uv. Extending the [first-order signed run formula](https://github.com/eliottcassidy2000/each-problem/commit/886dcbc8e882b92cbbb5019275b18bda31f67e80), uniformly on every compact complex (u,v) set,
    F_n(u,v)=e^a [1−(a+2b)/n+(3ab+2b+2b²)/n²]+O(n^−3).

Proof: choose j of the n−1 fixed consecutive-value adjacencies, contract each run. If c runs have lengths ℓ_i≥1 summing to j, the contribution is
    binom(n−j,c)/(n)_j × Σ_(ℓ_1+...+ℓ_c=j) ∏(u^ℓ_i+v^ℓ_i).
The coefficient factor counts the placements of the c runs and the permutations of the remaining n−j blocks. Put w_i=u^i+v^i. The c=j term (all isolated) has prefactor
    j!^−1[1−j²/n+j²(j−1)²/(2n²)+O(poly(j)/n³)]
and weight a^j. The c=j−1 term (exactly one length-two run) has prefactor
    [(j−1)!n]^−1[1−(j−1)²/n+O(poly(j)/n²)]
and weight (j−1)w_2 a^(j−2). The c=j−2 term has leading prefactor [(j−2)!n²]^−1 and weight (j−2)w_3 a^(j−3)+binom(j−2,2)w_2² a^(j−4), omitting terms with impossible counts. Summing these exponential series gives first correction −a²−a+w_2, second correction
    a⁴/2+2a³+a² − w_2(a²+3a+1) + w_3 + w_2²/2.
Use w_2=a²−2b, w_3=a³−3ab to get the displayed simplification.

Uniform remainder: on |u|,|v|≤K (increase K≥1 if needed), each selected support weight is at most (2K)^j, and total binom(n−1,j)/(n)_j≤1/j!, so j>n^(1/10) has faster-than-polynomial tail. For j≤n^(1/10), the product prefactors above admit the stated polynomial remainders by finite Taylor expansion of log(1−x) with uniform remainder. For d=j−c≥3,
    binom(n−j,c) binom(j−1,c−1)/(n)_j ≤ 2(j²/n)^d/(d! j!)
because n^j/(n)_j≤2, binom(j−1,d)≤j^d/d!, and j!/c!≤j^d. Their sum is O(j^6/n³)×(2K)^j/j!, summable. This proves local uniformity (including derivative control by Cauchy's formula).

## Hamilton-pair tilt

For fixed q>0, put the probability proportional to q^S on relative permutations having O=0. Its S-PGF is F_n(qz−1,−1)/F_n(q−1,−1). In the theorem the first correction is qz and the second is −(qz)²+3qz−2. Hence
    E_q z^S = e^{q(z−1)} [1+q(z−1)/n+
        (z−1)(3q−q²(z+2))/n²]+O(n^−3).
For q=2 this is precisely the law of two planted compatible Hamilton permutations under weighting by their joint realization probabilities (the H²-biased tournament marginal). For q=1 it is uniform relative permutation conditioned compatible. For fixed q the mean is q+q/n+(3q−3q²)/n²+O(n^−3); the variance minus the mean is −3q²/n²+O(n^−3).

Especially at q=2, let λ_n=2+2/n−6/n² (or the actual mean, which differs by O(n^−3)). The signed PGF gap from Poisson(λ_n) has second-order term −6(z−1)² e^{2(z−1)}/n². Cauchy estimates on |z|=2 turn the uniform remainder into an ℓ¹ coefficient remainder O(n^−3). For Poisson weights p_s=e^−2 2^s/s!, coefficients of (z−1)²e^{2(z−1)} are p_s(s−1)(s−4)/4, negative only at s=2,3, where they are −e^−2 and −(2/3)e^−2, respectively. Their total sum is zero. Consequently the exact first total-variation correction, even after matching the mean, is
    TV(Law_2(S), Pois(E_2 S)) = 10e^−2/n² + O(n^−3).
This identifies a genuinely non-Poisson residual rather than mistaking independent arcs for independent permutation adjacencies.

Independent finite replay: 46,233 relative permutations across n=1,...,8 (including all n5), checking the run-composition polynomial at four integer (u,v) pairs (1,−1),(2,0),(1,2),(−1,−1) at each order (32 exact evaluations). All pass. At (u,v)=(1,−1), the theorem correctly cancels the n^−2 term in the true mean-normalized second moment, a useful cross-check. The false archived grand energy formula does not follow. This is a theorem about the random pair overlap, not deterministic target Hamilton-count coverage.
