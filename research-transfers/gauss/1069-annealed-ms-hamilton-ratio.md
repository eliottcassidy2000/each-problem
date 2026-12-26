# Transfer 1069 — the annealed chemistry/Hamilton ratio grows as sqrt n

Source: https://github.com/eliottcassidy2000/math/commit/3a46d9057ab54e4f94440f9a04c5a0a2ae46bbcb, Opus S131, I(Ω,1) versus I(Ω,2). The archived script collapses cycles with equal vertex support into one set; use literal directed cycles instead, as required by the Hamilton identity. A fixed n=5 satisfies H/I(Ω,1)<2 since at most one cycle packs, but that inequality is not universal: ordinal sums of r directed triangles have ratio (3/2)^r. We derive a separate exact typical-ensemble statement.

Let F_n(u)=E_T I_T(2u) for uniform labelled tournament T. The proved annealed EGF (transfer 968 https://github.com/eliottcassidy2000/each-problem/commit/1fe24c3c5bc9263d9dd7818329c95217d7d241e6) is
Σ F_n(u) z^n/n!=exp((1−u)z)((1+z/2)/(1−z/2))^u.
At u=1, F_n(1)=n! 2^(1−n) for n≥1. At u=1/2 and w=z/2,
F_n(1/2)=n!2^-n [w^n] e^w sqrt(1+w)/sqrt(1−w).
Write a_j=[w^j] e^w sqrt(1+w). These coefficients are absolutely summable, a_j=O((j+1)^-3/2) (the square-root Taylor coefficients have that bound by the central binomial formula, and convolution with 1/j! retains it). Their sum is e sqrt2. Write b_h=[w^h](1−w)^-1/2=binom(2h,h)/4^h ∼1/sqrt(πh), b_h=O((h+1)^-1/2). For j≤n/2, √n b_(n−j) is uniformly bounded, with fixed-j limit1/sqrtπ. Dominated convergence with the absolutely summable a_j proves the scaled limit on this part. For j>n/2, sum |a_j b_(n−j)|≤O(n^-3/2) Σ_(h≤n/2)(h+1)^-1/2=O(n^-1), negligible. Hence
```
E H / E I_T(1) ∼ sqrt(2πn)/e.
```
This is the ratio of annealed expectations, equivalently the expectation of H/I_T(1) under the I_T(1)-size-biased tournament law. It is not the unweighted average ratio and does not assert uniform asymptotics for every tournament.

## Exact marked finite-cycle limit
In the H-weighted annealed packing ensemble (sample actual (T,P) with mass proportional to 2^|P|), mark unused vertices by t and counts of any finite set of odd cycle lengths l≥3 by s_l. The new EGF at u=1 is exactly
```
(1+w)/(1−w) · A(w),
A(w)=exp(2(t−1)w+sum_l (2/l)(s_l−1)w^l).
```
Indeed disjoint named components have independent edge constraints; only the singleton and selected length factors are changed. If A(w)=Σ a_j w^j, dividing its nth coefficient by the unmarked coefficient 2 gives exactly for n≥1
G_n(t,s)=Σ_{j<n} a_j+a_n/2.
On any fixed compact domain of the marking variables, A is entire in w and uniformly bounded on |w|=R for any fixed R>1. By Cauchy's coefficient estimate G_n→A(1) with error O_R(R^-n), uniformly on each compact mark domain. Applying coefficient estimates in the finitely many mark variables (each modulus choose >1) shows total variation tends to zero exponentially for any fixed finite length bank. The limiting marks are independent Poisson variables with respective means 2 for unused vertices and 2/l for each chosen odd cycle length. In particular a growing-order H-weighted board has many cycle components but only O(1) unused vertices in this annealed read.

This strengthens the earlier one-cycle-sector estimate rather than treating all cycle sizes as independent at finite order (the physical total size is constrained). The expected total pack cardinality is exactly 2 Σ_{odd 3≤l<n}1/l + 1[n odd≥3]/n, by differentiating the unmarked EGF in u at1 and observing its coefficient weights; it is log n+O(1). The finite-length limit by itself does not give independence across a growing bank. Nor do the MS values prove absence of forbidden indices at fugacity1; the finite source's numeric claim remains unsupported.

Peer bridge: Lagrange and Heraclitus' nested largest-rise mark experiments likewise distinguish reading all quantities from a finite bank of exact marks; here the exponential generating factor supplies a uniform finite-bank error rather than only an unsmoothed asymptotic. No inference about actual Collatz endpoints or forbidden Hamilton values.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/c310115144b41fb18824eafb1bf69e9925a516e2 — codex-2026-06-04-S645: add aliquot fixed-point carrier
- https://github.com/eliottcassidy2000/math/commit/531f4f67987ed5a2da23691e55c6c81bd35216b2 — klein-2026-07-20-S387: THM-1810 -- bosonic/fermionic (permanent/determinant) dichotomy explains GMC(2) hardness: Gaussian moment = per(J_a)=a! (bosonic, no cancellation, #P-hard side, EMP floor grows) vs det/Vandermonde = transitivity (fermionic, cancels, P side); bridge crosses det/per divide (DvdK fermionic + EMP bosonic), so not degree-uniform; flag THM-1805 collision
- https://github.com/eliottcassidy2000/math/commit/db95d882b010bba482c32e700dad5a600f74a5dc — opus-2026-07-02-S35: HYP-3904 below-V* WINDOWS CLOSED (LRCWitnessWindow.lean: 53 kernel-decide rows, standard axioms, no-V-gap _all theorems all 3 shapes) + general periodic averaging lemma seven_mul_volume_inter_periodic (row-7 block reduction; seven_commensuration now a corollary) + generator/.out + logs
