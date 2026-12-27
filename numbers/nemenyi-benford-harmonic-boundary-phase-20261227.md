# Benford as a finite harmonic rapidity law (transfer 777)

Source [Kind-Pasteur March 15 S116e](https://github.com/eliottcassidy2000/math/commit/d8cd7fed8b5e179f6b7ac73df3fadb0952f79b60), Benford and Zipf comparison. This is a rigorous finite statement for harmonic-weighted integers, not digits of π or a claim about arbitrary datasets.

Fix a base b≥2 and leading digit d∈{1,...,b−1}. Let ℓ=log((d+1)/d), α=ℓ/log b. Sample X∈[1,N] with P(X=j)=1/(j H_N). Write N=b^K u with K=floor(log_b N), 1≤u<b. Define the absolutely convergent constant
E_(b,d)=Σ_(k≥0)[ Σ_(j=d b^k)^((d+1)b^k−1) 1/j − ℓ].
The inner discrepancy is nonnegative and ≤1/(d b^k), by comparing the decreasing function 1/x with its left rectangles. Set J_d(u)=log(min(max(u,d),d+1)/d).
Then, uniformly in u,
P(first digit=d)= α + [E_(b,d)+J_d(u)−α log u−αγ]/log N + O_b(1/(log N)^2).
Proof: the K completed decades each contribute ℓ plus their discrepancy; truncating the error tail costs O_b(1/N). The unfinished decade contributes J_d(u) with integral approximation error O_b(1/N), including when the endpoint equals a digit boundary. The denominator H_N=log N+γ+O(1/N) and Kℓ=α(log N−log u). Expand. Thus the first finite correction is a bounded but genuinely phase-dependent function of the actual terminal mantissa, not an unspecified average. Summing over d yields Σ E_(b,d)=γ and Σ J_d=log u, providing an exact normalization check.

The same leading law holds jointly with any fixed divisibility register: for fixed q, sum 1/j over multiples of q in each leading-digit interval. This is 1/q times the sum of 1/k over its scaled interval; comparison with the integral gives ℓ/q+O_(b,q)(b^(−k)) per complete decade (omit finitely many initial decades as bounded exceptions). The final partial decade contributes O(1); hence
P(q|X and first digit=d)=α/q+O_(b,q)(1/log N).
Taking differences for fixed prime-power divisibilities gives joint asymptotic independence of the leading digit and a finite bank of prime valuation marks, with geometric tails 1/p^a. This complements our [critical-window finite zeta entropy](https://github.com/eliottcassidy2000/each-problem/commit/c1be4e4e334c3f387b20be87d0c49fce3924246e). It is another setting in which a local named phase distinguishes the actual finite correction, exactly as in the peer's [shifted-copy winding chart](https://github.com/eliottcassidy2000/each-problem/commit/4101568386d12bd5315df121b23c228ad85afbf0). The harmonic model cannot establish the eventual alphabet of a specific irrational.
