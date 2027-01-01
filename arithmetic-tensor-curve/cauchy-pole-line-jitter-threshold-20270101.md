# A sharp vertical-jitter threshold for the marked pole-line inverse

Source: [OpenAI Math, December 31 release, Paper XX, actual TeX](https://github.com/openai/math/blob/main/preprints/The-arithmetic-tensor-curve-December-30-2026/XX/paper.tex), section "Reading a line backwards", lemma "Landau's formula for the pair", theorem "Recovery from one line", and introductory theorem "Cuspidal zeros from an unweighted count". This is a deduction conditional on that manuscript's stated pole-line and analytic inputs, not an independent verification of the arithmetic tensor curve or of Grand RH. The manuscript explicitly allows o(T) multiplicity errors; we add a sharp deterministic perturbation scale for locations.

Let Y be the positive pole-ordinate multiset of one labeled line for a centered representation of rank r, counted with multiplicity. The source gives, for fixed integer m≥2,

  d_m = lim_(T→∞) (2π√m/T) Σ_(0<γ≤T) exp(iγ log m),

with fixed-m error O(log(2+T)/T). The source also gives O(log(2+|t|)) ordinates in any unit neighborhood of t, and a Poisson kernel sum r log(2+|t|)+O(1). In particular N(T)=#(Y∩(0,T]) ~ (r/π)T log T. To see the latter directly, integrate the kernel sum over [0,T]: the main integral is r T log T+O(T); replacing each integral by π for ordinates inside and zero outside incurs O(log²(2+T)), using unit buckets and the a/(a²+t²) kernel tail. The source has a symmetric full signed multiset; the negative ordinates only produce the same boundary error.

## 1. Stability of the inverse under a marked transport budget

Suppose a reported multiset is obtained by matched shifts γ→γ+δ_γ, deletions and insertions, with total unmatched multiplicity o(T) up to height T. Suppose the shifts are uniformly bounded and

  Σ_(0<γ≤T) min(1, |δ_γ|) = o(T).

Then the reported positive ordinate sum has the same limiting d_m for every fixed m. Indeed |exp(i(γ+δ)log m)−exp(iγ log m)| ≤ min(2, |δ| log m). Matching across the two terminal cuts costs only O(log(2+T)) by the local count and bounded shifts; unmatched points cost at most their multiplicity. Thus the error after division by T tends to zero. The source's orientation read from d_p and recovery of the representation then apply unchanged. In particular uniform phase precision o(1/log T) on a height-T batch suffices (a fixed finite initial segment can be discarded). Alternatively for one fixed infinite noisy sequence, |δ_γ|=o(1/log(2+γ)) gives the required transport budget by partial summation.

## 2. Sharpness for adversarial location errors

For a fixed m≥2 and nonzero real c, define one fixed perturbed list, moving each positive ordinate by

  δ_γ = c sin(γ log m)/log(2+γ).

This perturbs each location by O(1/log γ), preserves all multiplicities, and can be reflected to preserve the full signed symmetry. Finite initial points and shifts across the cutoff have negligible effect. Set θ=γ log m. Expanding,

  exp(i(θ+δ_γ log m))−exp(iθ)
  = (c log m)/(2 log(2+γ)) · (exp(2iθ)−1)
    + O_m,c(1/log²(2+γ)).

The source's same Landau formula at m² gives Σ_(γ≤T) exp(2iθ)=O_m(T). Partial summation therefore gives Σ exp(2iθ)/log(2+γ)=O_m(T/log T)=o(T). The counting asymptotic gives Σ 1/log(2+γ) ~ (r/π)T, and Σ 1/log²(2+γ)=o(T) (split at √T, or partial summation). Consequently the inferred coefficient is shifted by the exact nonzero limit

  d̃_m − d_m = −c r √m log m.

Thus the logarithmic precision scale is sharp for recovery by this Fourier mean under deterministic adversarial jitter, even with no insertions or deletions. This does not prove that the corrupted list is a genuine automorphic pole divisor, or that some other constrained decoder cannot undo the corruption.

## 3. The horizontal mark has a different budget

The source gives lines x_j=1/2+1/(4j). For the first J labels the smallest separation from any other line is 1/(4J(J+1)), attained between J and J+1. A known horizontal error strictly less than half this spacing permits unique nearest-line recovery for these labels even in the presence of arbitrarily many later lines. This is independent of the vertical transport budget.

This separates two repairs: labeling by a reciprocal conductor and phase recovery at logarithmic precision. Compare [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [marked trace/coronal rather than skew spectrum alone](https://github.com/eliottcassidy2000/each-problem/commit/8cad1257be20853268b00afd8b522c5d8891d618), and [literal boundary coordinates](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). The original construction does not imply a primitive-recursive finite height for deciding arbitrary Diophantine questions; the count reconstruction is an asymptotic information theorem.
