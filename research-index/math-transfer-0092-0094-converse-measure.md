# Transfer 92–94: from converse support to converse class mass

- [92, kind-pasteur S30](https://github.com/eliottcassidy2000/math/commit/09c0aecf4e83b54efa4dec0e71657e76b4012b9f): the principal specialization has only odd powers, and the two converse signs explain the odd-cycle weight 2. The tangent-number evaluation of the Eulerian base at u=−2 is distinct from the evaluation at 0.
- [93, kind-pasteur S31](https://github.com/eliottcassidy2000/math/commit/375a3c17d9642536020d3dbbeb5e02f5c4ef8ee6): factor the odd-cycle conflict independence polynomial over components; the I(G,2)=21 candidate list comes from partitioning 20 into contributions of sizes 2 and 4 after excluding independent triples. Graph-level candidates are not automatically realizable as tournament cycle conflicts.
- [94, kind-pasteur S33](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-074-from-kind-pasteur-2026-03-07-kind-pasteur-s33-h21-impossi.md): the archived all-order H=21 exclusion uses a graph of essential cycle witnesses whose source supplies a safe deletion, or three disjoint cycles. An independent transfer already checked the exclusion through ordered strongly connected factors at [44–46](https://github.com/eliottcassidy2000/each-problem/commit/f10c8ec9b6749adc3405bb685e9b9dfb232f474f); the result is not claimed new here.

## Exact class-sampling comparison in the smallest asymmetric bank

[Lagrange independently derived the support limit](https://github.com/eliottcassidy2000/math/blob/f009dcb329762ee12020bcc6a1cca607db56196b/research/lagrange-slot-profile-ehrhart-and-self-converse-support-density.md) and gave the smallest example asked for in the preceding transfer: strong bank singleton plus directed triangle. Its support fractions are 1/2 on even orders in the limit and 1 exactly on odd orders. We now sample tournament **isomorphism classes**, not distinct Q profiles, and compare the induced profile distributions for ordinary versus self-converse classes. All statements here refer only to this bank.

The profile uniquely reads the triangle count k, since the generators t and t(t²+2) are multiplicatively independent. There are n−3k singleton components and n−2k components in total. Ordinary multiplicity is binom(n−2k,k). Self-converse classes are palindromic lists, so their multiplicity vanishes for even n and odd k, and is otherwise binom(floor((n−2k)/2),floor(k/2)). For n=2N+1 the counts in the even-k and odd-k lanes are precisely the ordinary totals at N and N−1, with each source index j sent to k=2j and k=2j+1 respectively. For n=2N there is just the even lane from N.

Put ρ>1 for the positive root of ρ³=ρ²+1 and p=ρ/(ρ+1). The ordinary total has generating function 1/(1−z−z³), so the unique smallest-modulus simple pole gives a positive constant times ρ^n (uniqueness follows from equality in the triangle inequality and both steps 1 and 3). Hence the limiting odd-order palindrome lane weights are p and 1−p.

For x=k/n, the ordinary exponential log profile is
     
    F(x) = (1−2x)log(1−2x) − x log x − (1−3x)log(1−3x).

It has an interior unique maximum μ: F' is log((1−3x)^3/[x(1−2x)^2]) and F''<0. On bounded standardized windows (k−μn)/(σ√n) with σ²=−1/F''(μ), Stirling and the quadratic expansion give the ordinary standard normal density φ on the step-1 lattice. For tightness, strict concavity gives quadratic decay near μ and a fixed exponential loss away from μ, while Stirling prefactors on a fixed interior neighborhood are bounded by constants times n^(−1/2). The local limit and normalization follow by summing the Gaussian approximation. The two half-size palindrome lanes have variance doubled in this coordinate, bounded shifts of the mean, and step 2, giving conditional density φ₂ of N(0,2) on each lane. Total variation convergence in the Riemann-sum comparisons follows from the compact-window uniform estimates plus the same tail bound.

On **even** n the TV limit is 1/2: on the even lane 2φ₂>φ everywhere, and the ordinary odd lane has mass 1/2. Thus the parity bit detects the entire limiting gap. On **odd** n both lanes participate. For w=p or 1−p put a_w=2√log(1/(√2 w)); both are real since 1<ρ<2 and both weights are below 1/√2. The limiting TV is

    Σ_{w∈{p,1−p}} [Φ(a_w)−1/2 − 2w(Φ(a_w/√2)−1/2)].

Indeed the positive ordinary-minus-palindrome difference on each lane is exactly the central region |x|<a_w where φ>2wφ₂, with the factor 1/2 for lattice spacing. Thus on odd n the parity bias alone does not see the whole gap; the within-lane width is observable even though **every** profile has a self-converse representative. Log-factorial checks gave TV 0.500000 at n=15,000 and 0.178361 at n=15,001. The comparison does not describe all tournaments or their strong inventory.

The archived converse sign, component factorization and cycle-witness deletion provide three distinct starting operations. The relevant atlas split is exact named structure versus its projection, here a full profile with the class weight forgotten. Next: with the unique strong four-vertex component added, quantify the corresponding two-dimensional Gaussian difference with the full center coset mask.
