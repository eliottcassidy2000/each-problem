# Exact independent-Bernoulli count law for interval-cycle collections (S192 extension)

Source [S192 interval-cycle matching](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session192_surprising_approaches_20261105/interval_cycles/PROOF.md) gives Z_k(z)=P_k M(z/2−1) where M is the weighted matching polynomial of a path with weights a_1=q_1/(1+q_1), a_i=q_i/[(1+q_(i-1))(1+q_i)] for i>=2, q_i=2^(p_i−1)>=2, and P_k=H(IC)=Z_k(2). It proves all roots strictly negative. This gives the exact *distribution* of number of cycles (not of the cycle identities) in the OCF-weighted collection ensemble.

Give collection Γ probability 2^|Γ|/H. Then for N=|Γ| the PGF is E[t^N]=M(t−1). The symmetric weighted path adjacency has nonzero eigenvalues ±λ_j, λ_j>0, so M(x)=Π_j(1+λ_j² x). Since all Z roots are negative, the roots of M are <−1, hence p_j=λ_j² in (0,1). Thus
    N has exactly the law Σ_j Bernoulli(p_j) independent.
This does NOT mean the actual cycles in a collection are independent: their conflicts are still the closed endpoint intervals in the source. The independent Bernoulli *count* representation is an algebraic consequence of the root factorization.

Exact mean and variance:
    μ=Σ_i a_i,
    σ²=Σ_i a_i − Σ_i a_i² − 2Σ_i a_i a_(i+1).
Indeed Σ p_j=tr(A²)/2=Σ a_i and Σ p_j²=tr(A⁴)/2=Σ a_i²+2Σ consecutive products by enumerating length-four closed walks on a path. Therefore in homogeneous blocks q_i=q fixed, let a=q/(1+q)^2; μ=ka+O(1), σ²=k(a−3a²)+O(1), a−3a²>0 since 0<a<=2/9.

For arbitrary varying q_i, diverging mean is equivalent to diverging variance. Upper bound σ²<=μ immediate. For i>=2, a_i<=1/3. For i>=2, a_i+a_(i+1) <= [q_i/3+1]/(1+q_i)<=5/9. Hence each interior i>=3 has a_(i−1)+a_i+a_(i+1)<=8/9, including last with absent weight zero. Rewrite variance as Σ a_i(1−a_(i−1)−a_i−a_(i+1)); first two terms have bounded absolute magnitude. Thus σ² >= (1/9)Σ_(i>=3)a_i−O(1). This gives the equivalence uniformly along all increasing path lengths with arbitrary q_i>=2.

Whenever μ diverges, the standardized count tends to standard normal: each centered Bernoulli summand has magnitude<=1, and total variance diverges. Expanding its characteristic function at argument t/σ, sum of cubic errors is O(|t|³/σ) since third absolute central moment <= variance; sum of the quadratic terms gives −t²/2 in log characteristic function. This elementary proof applies to varying parameters. If mean stays bounded, it asserts no Gaussian limit. S191 uniform random tournament normal growth is a distinct ensemble.

Cross-links: S162 marked MRB independent sign series, S145 common-source matching junctions, and S189 shared-wedge Gaussian clock show when a physical conflict graph still permits a tractable count transform. One arc reversal can invalidate the inherited real-root theorem, so the Bernoulli law is not an all-tournament claim.
