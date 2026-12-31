# Transfer 579: S106j grand Walsh energy formula, and the true mesoscopic crossover

Source https://github.com/eliottcassidy2000/math/commit/8ae158d51f41161d382aeb1f28b9d21e4832f00f (actual two-file diff read). The script extrapolated E_(2k)/E_0=2(n−2k)^k/(n)_(2k) from n≤7 and a Monte Carlo n=8 check. Earlier transfers refuted it; this note gives a new exact crossover of the corrected numerator, separating literal named support from scalar total energy.

Normalize H by its uniform mean n!/2^(n−1). Expand the product of 1+skew-sign along all ordered Hamilton paths. A nonzero degree 2k Walsh coefficient has edge support a disjoint union of c paths, each of even positive edge length, total 2k. Indeed any support inside a Hamilton path is a linear forest, and reversing an odd-length marked component cancels its sign. For an all-even support, block contraction counts 2^c (n−2k)! compatible orders with equal sign, giving coefficient ±2^c/(n)_(2k). Count forests by ordered positive compositions of k into c parts, choose ordered vertex sequences of the indicated sizes, divide by c!2^c. Squaring and summing gives
E_(2k)/E_0 = a_{k,g}/(n)_(2k),  g=n−2k,
a_{k,g} = sum_{c=1}^{min(k,g)} 2^c binom(k−1,c−1) binom(g,c)
        = [z^k] ((1+z)/(1−z))^g.
Here k≥1, g≥1; the degree-zero coefficient is 1. The original formula at n=8,k=3 predicted 16 while actual numerator is 12; no Monte Carlo verification repairs this.

**First crossover: the literal forest defect at k~sqrt(g).**
Draw a support from its share of squared Walsh energy in degree 2k. Let J=k−c, the excess number of half-edges over one wedge per component. If k→∞ and k²/g→λ∈[0,∞), the ratio of weights at J=j to J=0 is exactly
r_j=2^(−j) binom(k−1,j) (k)_(j)/[(g−k+1)(g−k+2)...(g−k+j)].
For fixed j this tends to (λ/2)^j/j!. Uniformly r_j≤[k²/(2(g−k+1))]^j/j!, so dominated summation gives J→Poisson(λ/2). Conditional on c, every ordered composition of k into c positive parts has equal weight; when J=j bounded, the extras form a uniformly chosen weak composition of j into c boxes. Probability all extras lie in distinct boxes is binom(c,j)/binom(c+j−1,j)→1. Hence with high probability at the crossover every component is a two-edge wedge or a four-edge path, with number of four-edge paths converging to Poisson(λ/2). This is a physical support law for the random Walsh-energy-weighted forest, not a claim about the Fourier signs on a deterministic board.

**Second crossover: the scalar birthday cancellation persists until k~g^(2/3).**
At sqrt(g) scale the all-wedge coefficient 2^k binom(g,k) has birthday factor exp(−λ/2), canceled by the extra forest factor exp(λ/2). More generally use
((1+z)/(1−z))^g = exp(2g z) * exp(2g sum_{r≥3, r odd} z^r/r).
For k³/g²→κ∈[0,∞), k→∞, let b=(2g)^k/k!. Dividing its coefficient a_{k,g} by b gives a nonnegative sum over m_r≥0, s=sum r m_r≤k, terms
(k)_(s) * product_{r odd≥3} [1/(m_r! r^{m_r} (2g)^{(r−1)m_r})].
Upper bound replace (k)_(s)≤k^s, then extend to all m_r, giving exp(sum_{r odd≥3} k^r/[r(2g)^{r−1}]). The r=3 term tends κ/12; the remaining terms are O(k^5/g^4)=o(1) by a geometric series, since k/g→0. Lower bound retain only r=3 and m_3≤L for each fixed L; terms limit to (κ/12)^m/m!, so taking L→∞ proves
a_{k,g}/[(2g)^k/k!] → exp(κ/12).
In particular uniformly along sequences k=o(g^(2/3)) the ratio tends to one (bounded k follows directly), though actual forest shape starts changing much earlier at sqrt(g). This is a sharp first scalar correction scale, not the archived incorrect power law or a deterministic high-degree remainder estimate. For κ>0 the limiting factor differs from 1.

The distinction is relevant to the cospectral Walsh work: preserving a leading scalar energy does not preserve the actual named component geometry. It is also an exact statistical 2→4 block transition, with the 3 in the exponential logarithm arising from the even-path generating law and not imposed numerologically. Three archive links: two-ended ballot clocks e303faf91e8170b088ac8f66f585106c0f4a830d; degree-sensitive tails 0c76311af1051674bd37327f0042f53b247db033; pair-normalized Pascal caps 7867ec3aa498c1a68967acccda4676c941193122. Earlier uniform Walsh correction 9f0a68ce37f30c084df1978ad75c44dbb35dec38 and peer all-order birthday audit 3ef761469ef8ad14cc2135c20147f585615d7671 are the exact low-level baselines.
