# Critical spectral weighting of interval-tournament poles

This answers the intermediate-weight question in the [finite interval determinant transfer](https://github.com/eliottcassidy2000/each-problem/commit/83acd01f5c6effd7f1bcc396d87d39e1596de52e). For odd n let l=1,3,…,n−2, q_l=[4 sin²(πl/(2n))]⁻¹ and a_l=log(q_l)/log n. Weight these real parts by q_l^α and normalize. For fixed α<1/2 the law tends to δ₀; for fixed α>1/2 it tends to δ₂. Exactly at α=1/2 it tends to uniform on [0,2]. In the entire critical window α=1/2+λ/log n with fixed real λ, the limiting density is
```
exp(λs) / ∫₀² exp(λu) du,   0≤s≤2.
```
If f is Lipschitz on a fixed compact interval containing the a_l, then, uniformly for λ in a fixed compact interval,
```
Σ q_l^α f(a_l) = n log n/(4π) ∫₀² f(s)exp(λs) ds + O(n).
```
For fixed f with bounded Lipschitz norm the implicit constant is uniform. This gives a quantitative O(1/log n) bound in bounded-Lipschitz distance, and weak convergence for every bounded continuous test.

## Proof
Uniformly for 1≤l<n, using the bounded smooth sine ratio on [0,π/2],
```
q_l=[n/(πl)]² (1+O((l/n)²)),
a_l=2−2log(l)/log(n)+O(1/log n).
```
In the critical window q_l^α is
```
[n/(πl)] exp(2λ[1−log(l)/log(n)])
     · (1+O(1/log n+(l/n)²)).
```
The total error after testing with f is O(n): the first error is summable against the odd harmonic sum, the second against Σ l/n². The missing final unit interval also costs only O(n) in this bound. For any fixed Lipschitz g, compare each odd harmonic summand with half the integral over its length-two cell to obtain
```
Σ_(l odd<n) g(log l/log n)/l
   = (1/2) ∫₁ⁿ g(log x/log n) dx/x + O(1)
   = (log n)/2 ∫₀¹ g(u)du+O(1).
```
For instance beside the first cell, the error on each cell is O(l^−2) by Lipschitz continuity and comparison of the reciprocal factors. Put g(u)=f(2−2u) e^(2λ(1−u)); changing variable s=2−2u gives the stated factor 1/(4π). For fixed α<1/2, the total weight is Ω(n) on macroscopic l, while the weight at l≤n^(1−ε) is O(n^(1−ε(1−2α))) by comparison with l^(−2α). Thus a concentrates at 0. For α>1/2, normalize by n^(2α); the weights are bounded by a constant times l^(−2α), with a finite positive limit at each l. Dominated convergence on odd l gives concentration at 2 and, in the discrete l coordinate, limiting weights proportional to l^(−2α).

Archive lenses: [Cayley rapidity](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872) suggests the logarithmic coordinate; [first-termination energy ledger](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e) distinguishes counted and energy-weighted objects; [hierarchical clocks](https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee) suggests a scale coordinate before plugging into a limiting estimate. These are deterministic finite determinant poles, not zeros of an arithmetic L-function and not a Hamilton extremality result.
