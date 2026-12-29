# Delannoy diagonal-step law: independent Bernoulli factorization and uniform spread (S29)

Transfer 1420, [pinned unified HTML paper S29](https://github.com/eliottcassidy2000/math/commit/7b79ab1c5848fad9d3bba9c6572318fa19d6360d). Part I supplies the master Cayley coefficients and the marked diagonal identity. We extend that identity to the entire diagonal-step distribution, independently of tournament homology or maximization claims in other sections.

For nonnegative k,m, let D_{k,m}(z) enumerate paths from (0,0) to (k,m) with horizontal, vertical and diagonal positive unit steps, weighting each diagonal by z. The usual step-word generating series is
`Σ D_{k,m}(z)x^k y^m = 1/(1−x−y−zxy).`
Factor the denominator as (1−x)(1−y)−(1+z)xy and expand geometrically. Extracting coefficients gives the polynomial identity
`D_{k,m}(z)=Σ_{j=0}^{min(k,m)} binom(k,j)binom(m,j)(1+z)^j.`
Equivalently the z^d coefficient is the multinomial (k+m−d)!/[(k−d)!(m−d)!d!]. This gives the entire marked diagonal law, including the archive's D'_{k,m}(1)=k g_k(m), where g_k(m) are its Cayley coefficients. Every higher factorial moment is recovered by differentiation:
`E[(L)_r] = [Σ_j (j)_r binom(k,j)binom(m,j)2^(j−r)] / D_{k,m}(1)`,
where L is the number of diagonal steps in a uniformly chosen path.

## 1. Two exact random representations

First sample J with probability proportional to binom(k,j)binom(m,j)2^j. Given J=j, take L~Bin(j,1/2). Direct coefficient comparison yields the exact law of L. Hence E L=E J/2 and Var L=(E J+Var J)/4.

There is a second, independent-summand representation. Assume 1≤k≤m without loss of generality, and define F(w)=Σ_j binom(k,j)binom(m,j)w^j. Consider the polynomial
`P(x)=[2^k k! (1+x)^(m−k)]^(-1) · (d/dx)^k [(x−1)^k(x+1)^m].`
Leibniz's formula yields
`P(x)=((1+x)/2)^k F((x−1)/(x+1)).`
Its degree is exactly k. Integrating by parts k times, P is orthogonal to every polynomial of degree <k on [−1,1] with positive interior weight (1+x)^(m−k): the derivatives of the bracketed product up to order k−1 vanish at each endpoint. If P had fewer than k distinct interior sign changes, multiplication by the polynomial whose roots are precisely those sign-change points would give a nonzero polynomial of constant sign after multiplication by P, contradicting this orthogonality. Hence P has k simple roots in (−1,1). Their images under (x−1)/(x+1) are strictly negative, and exhaust the k roots of F.

Since D(z)=F(1+z), its roots are −ρ_i with ρ_i>1. Factoring and evaluating at z=1 gives the probability generating function
`D(z)/D(1)=∏_{i=1}^k [ (1−p_i)+p_i z ],  p_i=1/(1+ρ_i)∈(0,1/2).`
Therefore the uniform path's diagonal count is distributed *exactly* as a sum of k independent Bernoulli variables (not necessarily identically distributed). This is the usual real-root orthogonal-polynomial mechanism, established here directly through elementary Rodrigues and integration by parts rather than an appeal to unverified numerical roots. Independent reviewer checked all steps, including the anti-concentration calculation.

## 2. A uniform variance and anti-concentration law

For j≥k/2, compare J's weight at j with its weight at k−j. The first binomial factor is symmetric; since j+(k−j)=k≤m, the second binomial at j is at least that at k−j by unimodality and symmetry. Also 2^j≥2^(k−j). Thus E J≥k/2 and E L≥k/4. Each independent Bernoulli parameter is below 1/2, so
`k/8 ≤ (E L)/2 ≤ Var L = Σ p_i(1−p_i) ≤ E L ≤ k/2.`
The variance diverges whenever min(k,m)→∞ irrespective of aspect ratio. The standardized sum is asymptotically normal by the Lindeberg criterion for independent bounded summands (each centered term is at most one, so for every fixed ε the Lindeberg terms vanish once εσ>1). This conclusion is distributional, not an assertion of equality to a Gaussian for finite k.

There is also an exact independent-summand concentration estimate. With σ²=Var L and characteristic function φ, the Bernoulli factors satisfy |φ(t)|≤exp(−2σ² sin²(t/2)). For −π≤t≤π we have sin(|t|/2)≥|t|/π. Fourier inversion for integer-valued L therefore bounds each atom by
`P(L=d) ≤ (1/(2π))∫ exp(−2σ²t²/π²)dt over R = √(π/8)/σ ≤ √(π/k).`
This is a robust named read: no individual diagonal-count bin carries more than O(k^−1/2) mass as the shorter side grows. It does not imply any analogous independence for tournament tilings or prime differences, which would require separate proof.

## 3. Archive scope and cross-links

The archive's Delannoy marked-diagonal formula is the first derivative of this entire law, rather than an isolated arithmetic coincidence. Rodrigues's orthogonality gives a stronger positivity and root constraint than a formal generating-function expansion alone. The path-variable distribution is analogous to the named winding read in the carousel and to the explicit two-coordinate branch budget in the Paeth–MED staircase. The archive's stronger claims about global homology, maximizers, and image-speed comparisons are not established by this Delannoy identity. In particular S26's corrected truncation, S28's rank-increase counterexample, and S22's unit dependence remain separate.
