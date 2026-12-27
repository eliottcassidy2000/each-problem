# Named Walsh energy entropy at a macroscopic degree

Source: [S110](https://github.com/eliottcassidy2000/math/commit/9ba573368883ed3cbca342977c096e9de58451d3). Its forest-count observation supplies more than the corrected second moment. Normalize H by EH. At degree 2k a nonzero support is exactly a labelled linear forest with even component edge lengths. If it has c nontrivial components, its coefficient magnitude is 2^c/(n)_(2k). Let s=n−2k, and A_w(s,k)=Σ_{c≥1}w^c binom(s,c)binom(k−1,c−1). The number of supports of that type is (n)_(2k)·2^(−c)·binom(s,c)binom(k−1,c−1) (orient each path and order the components, then quotient). Hence for any real p≥0 the sum of p-th powers over nonzero coefficients equals (n)_(2k)^(1−p) A_(2^(p−1))(s,k).

In particular let μ put mass proportional to coefficient square on the named support set at this level. For q>0,q≠1 its exact Rényi entropy is
H_q(μ)=log (n)_(2k)+[log A_(2^(2q−1))−q log A_2]/(1−q).
At q=1 it is log (n)_(2k)+log A_2−2log2·E_μ c. At q=0 it is log (n)_(2k)+log A_(1/2), the log support size. These are energies conditional on this degree, not the spectral entropy of an adjacency operator.

For k/n→α∈(0,1/2), put γ=1−2α and h(x)=−x log x−(1−x)log(1−x). Stirling's bounds on binomials and a sum of O(n) positive terms give
n⁻¹ log A_w→f_w(α)=max_{0≤β≤min(α,γ)}[γ h(β/γ)+α h(β/α)+β log w].
The unique maximizer is interior, solving w(γ−β)(α−β)=β². Strict concavity gives exponential concentration of c/n about this β. Inserting in the exact entropy expression gives every fixed-order Rényi correction on the n scale after removing the common log falling-factorial term. In particular log (n)_(2k)=2k log n + n[−2α−γ logγ]+o(n).

The energy distribution loses a **linear number of nats** relative to uniform over its own nonzero support: the limit of (log #support−H_1)/n is f_(1/2)−f_2+2log2·β_2>0. This is the strict convexity gap for f_(exp θ) as function of θ (its derivative β strictly increases). In other words the common leading 2k log n hides a macroscopic concentration in component count. This quantitatively refines the archive's scalar Fourier-energy interpretation.