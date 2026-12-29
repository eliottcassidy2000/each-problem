# Two- and three-spoke totals detect the scalar kernel

Use [the paired-cycle spoke kernel](https://github.com/eliottcassidy2000/each-problem/commit/8f251da4b390f63add8ec2acd06ffe33fb8b4d1b): it has one forced eigenvalue 1, and its other q=n−1 eigenvalues u_i lie in (0,1). Put P_r=Σ_{|S|=r} Pr(S is included), the sum of the r-spoke principal minors. Write s_r=e_r(u). Then P₂=s₁+s₂ and P₃=s₂+s₃.

Fit a scalar residual eigenvalue t using only P₂, i.e. qt+binom(q,2)t²=P₂. Let P₃*=binom(q,2)t²+binom(q,3)t³ be the third total predicted by that fit. Then P₃*≥P₃, with equality iff all the residual eigenvalues equal t. This tests scalar-spoke exchangeability within the paired-cycle model using two totals, without resolving triangle signs or measuring any single-spoke inclusion.

Indeed write μ=s₁/q and V=Σ(u_i−μ)². With g(z)=qz+binom(q,2)z² one has g(μ)−g(t)=V/2, so μ≥t, and s₂*=binom(q,2)t² exceeds s₂ by q(μ−t). By the elementary symmetric mean inequality, s₃≤binom(q,3)(s₂/binom(q,2))^(3/2); the right hand side is zero for q=2. Thus subtracting the increasing function h(s)=s+binom(q,3)(s/binom(q,2))^(3/2) at s₂* and s₂ yields the assertion, with strictness if V>0.

## Uniform paired-rail gap

The two cycle Green operators have residual eigenvalues at least 1/4, so each u_i≥1/3. Thus h'(s)≥1+(q−2)/6 throughout the comparison interval; also g'(z)≤q² on [0,1]. Consequently P₃*−P₃≥(q+4)V/(12q)≥V/12.

In fact V≥(7/57)² n/48 for n≥24, uniformly in the matching. On the first rail the nonzero frequencies at distance at most floor(n/12) from zero give at least n/12 Green eigenvalues ≥2+√3. On that subspace M=G_A+G_B≥(2+√3+1/4)I≥(15/4)I, hence at least n/12 of the u_i are ≥15/19. For each rail the frequencies at distance ≥n/6 span codimension at most n/3 in the residual space and have Green eigenvalues ≤1. Their two subspaces intersect in dimension at least q−2n/3≥n/4, on which the M Rayleigh quotient is ≤2. Hence at least n/4 of the u_i are ≤2/3. The pair formula qV=Σ_{i<j}(u_i−u_j)² gives the claim. In particular the scalar-fit gap in average triple inclusion is at least (7/57)² n/[576 binom(n,3)].

This is a deficit against the uniquely fitted scalar kernel, not a bound on the range of individual triple inclusions, and arbitrary exchangeable non-determinantal laws are not ruled out by this test. By the linked rigidity theorem the equality cases among paired rails are exactly the prism and Petersen decomposition.
