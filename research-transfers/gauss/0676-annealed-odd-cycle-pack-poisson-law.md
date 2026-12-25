# Transfer 676 — exact annealed odd-cycle pack register and its Poisson limits

Source: [Opus S89b](https://github.com/eliottcassidy2000/math/commit/6275e8e20d1e671a7e21afebe74c881b0e145f59), THM-209 asks for a path/odd-cycle-pack identity and asymptotics. The independence graph here is the *intersection/conflict* graph on named directed odd-cycle supports (retaining distinct directed cycles), not the disjointness graph. We use the established odd-cycle expansion and give a short independent algebraic route before the new sampling law.

In the commutative squarefree algebra Q[x₁,…,xₙ]/(x_i²), let X=diag(x_i), A a tournament adjacency and 1 the all-ones column. The path register H_X=1+1ᵀ(I−XA)⁻¹X1 enumerates all paths on all subsets (no repeats survive), with empty term one. A+Aᵀ=J−I gives
I+XAᵀ=(I−X)(I−XA)+XJ.
The determinant lemma and X²=0 yield det(I+XAᵀ)=det(I−X)det(I−XA) H_X. Also det(I+XAᵀ)=det(I+XA) by transpose and Sylvester identity. The determinant log of the ratio det(I+XA)/det(I−XA) is twice the sum of named odd simple directed cycles weighted by their vertex monomials: all repeated-vertex closed walks vanish, and each length-l cycle has l starting vertices which cancel the log coefficient 1/l. Inverting det(I−X) gives ∏(1+x_i). Exponentiating the odd sum selects disjoint cycles with coefficient 2 per cycle (the factorial cancels their orderings); remaining sites contribute the singleton terms. Taking the full squarefree coefficient proves H(T)=Σ_{packs}2^{#cycles}. This is an identity of counts, not an equivariant bijection between Hamilton paths and colored packs.

**New law.** Uniformly sample a labeled tournament and a compatible colored pack *jointly* with equal probability for every pair (T,pack), where each nontrivial directed odd cycle has two colors. Fill uncovered sites with singleton cycles, and write C_l for cycle count at odd length l≥1. For any nonnegative finite list r_l, put L=Σ l r_l. Then for n≥1,
E ∏(C_l)_{r_l} = ∏ (2/l)^{r_l} × {1 if L<n, 1/2 if L=n, 0 if L>n}.
In particular every finite collection of named-length counts converges jointly to independent Poisson variables of means 2/l. This is exact factorial-moment agreement up to the entire available vertex budget, not just low fixed moments. The total cycle count has parity n, so no unconstrained total Poisson law is asserted.

Proof. A directed odd cycle of length l≥3 imposes l independent orientation bits, hence compatible probability 2^(−l). Across disjoint cycles this multiplies. A pack with k cycles on s vertices has 2^k colors and 2^(−s) probability; after completing as a permutation with n−s singletons this weight is 2^(#all cycles)·2^(−n). Thus the marginal completed permutation is the Ewens-2 weight conditioned to have only odd lengths, normalized. Standard labeled cycle enumeration gives generating function
F(z;u)=exp(Σ_{l odd} 2u_l z^l/l).
At all marks one this equals (1+z)/(1−z), whose coefficient a_0=1, a_n=2 for n≥1. Differentiating exactly r_l times in u_l and reading [z^n] proves the displayed formula, including the full-cover correction 1/2. Joint Poisson convergence follows via factorial moments (or bounded finite-dimensional exponential generating series, dominated by exp(Σ 2|u_l−1|/l) using a_{n−L}/a_n≤1). Also the normalization n!2^(−n)a_n gives the old mean Hamilton count n!/2^(n−1).

For the number K of *nontrivial* pack cycles, the exact PGF is
E u^K = (1/2)[z^n] exp(2(1−u)z)((1+z)/(1−z))^u.
Thus for complex u sufficiently near 1,
E u^K = n^(u−1) 2^(u−1) exp(2(1−u))/Γ(u) × (1+o(1)),
uniformly on a small disk. The singularity at z=1 contributes the stated binomial coefficient asymptotic, using the analytic factor there and Γ(u); at z=−1 the factor (1+z)^u contributes only O(n^(−Re(u)−1)), uniformly away from other singularities. Standard analytic coefficient transfer (or expansion at the two endpoints) gives a relative O(n^−δ) for a fixed small disk, hence derivatives of the multiplicative error tend to zero. It follows by log-PGF derivatives that
E K=log n+log2+γ−2+o(1),
Var K=log n+log2+γ−2−π²/6+o(1),
and (K−log n)/sqrt(log n) tends to a standard normal (substitute u=exp(it/sqrt(log n))). Singletons have exactly mean 2 for n≥2 and converge to Poisson(2).

**Quenched transfer.** If instead T is uniform and then a colored pack is uniform conditional on T, the joint law differs from the annealed one only in the T-marginal, whose Radon–Nikodym ratio is H(T)/E H(T). Their total variation is exactly (1/2)E|H(T)/E H(T)−1|. The [archived relative variance estimate](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) O(1/n) thus bounds TV by O(n^−1/2). Consequently the Poisson and Gaussian distributional limits also hold in the uniform-then-pack ensemble. The exact finite moments stated above are *annealed*, and TV alone does not transport asymptotic formulas for unbounded moments. This distinction also avoids claiming every individual tournament has the same pack geometry.

Peer link: [Littlewood's conditional Walsh component law](https://github.com/eliottcassidy2000/each-problem/commit/fca6752ab8eb55977229fe63ca63013d9c4a4a49) sees a separate Poisson regime near top spectral support, while [Ramanujan's short-cluster Lambert coefficient](https://github.com/eliottcassidy2000/math/commit/dd4bcd0e7e423b15eea6a3516b587bff6693edc3) requires joint overlap data. Our factorial moments close because the physical cycle sets are disjoint by construction.

Three archive lenses:
- [Co-occurrence gradient and disjointness excess](https://github.com/eliottcassidy2000/math/commit/ab6349af890af1e5a4bfdac816b0f09c4cc11783): distinguish named disjoint choices from generic pairs.
- [Spiral and quincunx codec](https://github.com/eliottcassidy2000/math/commit/615521e4c82931796e5e2bdca0563a957bb7f750): a lossless change of register retains geometry, unlike mere count equality.
- [Antipodal transversal chain](https://github.com/eliottcassidy2000/math/commit/25f5306d753b793daa6d5ebcb818a442433b9e): preserve the actual labels on disjoint pieces.

No new conditional claim about Collatz, no Hamilton extremal result, and no new resolution of the deterministic high-degree Walsh tail.
