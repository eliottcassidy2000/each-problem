# Lacunary fast-phase maximum-gap Gumbel limit with a growing core

2027-01-02. Follows the named fast-insertion polynomial in the current seminar, and Gauss/Lagrange's exact base-N digit coupling. The raw (q+k)^2 pair bound is unnecessary at the extreme-value scale when the core has few sites. This is a deterministic-time distribution theorem for the specific lacunary family, not arbitrary speed decorrelation or a Lonely Runner proof.

Let E⊂[0,W] consist of q distinct integer offsets, N≥2 integer, and t uniform on [0,1). Write G_N for the largest circular gap of the bank
{e t mod1:e∈E} ∪ {N^j t mod1:1≤j≤k}.
Allow k,q,W to depend on N. Put W*=max(1,W), and H_k=Σ_{j=1}^k 1/j.

**Theorem.** If k→∞, qH_k/k→0 and kW*/N→0, then
    Pr(k G_N−log k≤x) → exp(−exp(−x))
uniformly in x. In particular q may grow as o(k/log k). This condition requires only kW*/N→0, not the earlier quadratic pair-count condition W*(k+q)^2/N→0.

Proof, with finite error. Let the leading base-N digits of t, Nt,...,N^k t be D_0,...,D_k. They are independent discrete uniforms. Adjoin independent continuous uniform jitters to define independent uniforms U_0,...,U_k in their corresponding digit cells. Then each is within 1/N on the circle of its original lacunary phase. The coupled ideal bank consists of q points eU_0 and k independent fast points U_1,...,U_k. The largest gaps of the literal and ideal banks differ by at most 2W*/N, by trimming both ends of any empty arc.

Now forget the core temporarily. Let G be the largest spacing between the k fast points. Their circular spacings, ordered starting from a named uniform fast point, have the Dirichlet(1,...,1) law: the remaining k−1 relative points are independent uniforms whose order statistics partition the circle. Equivalently G=M/S with M=max_j E_j, S=Σ E_j, independent Exp(1) variables E_j. The normalized spacings are independent of S, as follows by changing variables to the sum and simplex coordinates. E M=H_k (integrate the independent exponential maximum), E S=k, so E G=H_k/k.

Reinserting the core can change the fast-only maximum only if a core phase falls in its a.s. unique largest gap. Conditional on the core positions, the fast process is stationary under circular rotation and independent of them. The probability any fixed core phase falls in the largest gap is E G; a union bound over the actual q marked positions gives

    Pr(G_ideal≠G)≤q H_k/k.

This retains the literal largest-gap mark instead of counting all candidate endpoint pairs. In particular it is unchanged with probability tending to one under the stated growth hypothesis, even for core points mutually dependent in arbitrary ways (provided independent of fast phases in the coupled model).

Finally Pr(M−log k≤x)=(1−e^(−x)/k)_+^k (with zero below the support), which converges uniformly to the Gumbel CDF F(x)=exp(−e^(−x)). The difference is ≤2/k: for 0≤a=e^(−x)≤k/2 use exp(−a−a²/k)≤(1−a/k)^k≤exp(−a), and for a≥k/2 use the trivial exponential bound. Also S/k→1, M=O_p(log k), giving kG−M→0 in probability. Together with the earlier coupling and missed-gap probability proves the theorem.

An explicit uniform bound for k≥128 comes from ε_k=sqrt(6 log k/k)≤1/2. The elementary exponential Chernoff estimate gives Pr(|S/k−1|>ε_k)≤2/k² (use log(1+ε) and log(1−ε) bounds at ε≤1/2), and Pr(M>2 log k)≤1/k. On their complement, |kG−M|≤4ε_k log k. Since the Gumbel CDF has maximum derivative 1/e, the final Kolmogorov error is at most

    min(1, qH_k/k + 2/k² + 3/k
             + (4 ε_k log k + 2 k W*/N)/e).

This is a non-asymptotic comparison directly at the normalized extreme-value scale, not a uniform density bound for the whole mixed-bank CDF at unscaled thresholds.

Three archive lenses:
- [multi-strand Pascal](https://github.com/eliottcassidy2000/math/commit/213abb58b3d710bbc6766e0fc6f3518c33cc74aa) keeps distinct digit addresses rather than assuming full-clock independence;
- [two-block endpoint residual](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe) records the actual largest gap endpoints;
- [fixed versus varying signatures](https://github.com/eliottcassidy2000/math/commit/da2fd2de1bb647b92039846503fc18ab00e44b70) separates a growing sparse marked bank from a fixed-dimensional limit.
A structurally related threshold is the HN constant-antipodal clamp's support premium: extreme geometry is controlled by whether named new insertions hit the actual exceptional region. This is an analogy only.
