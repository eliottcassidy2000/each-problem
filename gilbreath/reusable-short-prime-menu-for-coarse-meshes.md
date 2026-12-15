# A short reusable prime menu for adversarially selected coarse meshes

The [divisor-product bound for pooled windows](https://github.com/eliottcassidy2000/math/blob/e948d5b852de9847ecb431650d33b5e6e903cbfe/research/gilbreath_common_moduli_for_many_growing_depth_meshes_20261215.md) finds a good prime from an entire band after targets are known. The same divisor bound gives a *short precomputed list*: it can be fixed before any window is named. Later choose a single common prime from this list, for any selected collection within the budget. This differs from [one preassigned prime on almost every start](https://github.com/eliottcassidy2000/math/blob/30a35433fb2e93ae1ecb6e5342d300476f7ee755/research/weil_gilbreath_growing_depth_modular_sweep_and_affine_stencil_margin.md): the collection here may be adversarial, and we choose the menu entry, not the menu, after seeing it.

## Finite selection criterion

Take a prime band [Q,2Q] with P primes, and integers 0≤M<B. A target a with M<|a|≤B rules out a prime q when dist(a,qZ)≤M. Signs do not matter. For one positive a, all such primes divide the nonzero product over |u|≤M of (a−u). Thus each a rules out at most b=min(P,floor((2M+1) log(B+M)/log Q)) members.

If 1≤s≤R≤P and
```
 (B−M) binom(R,s) (b/P)^s < 1,
```
there is an R-prime menu on which every allowed a rules out at most s−1 entries. Pick R distinct primes uniformly without replacement. For fixed a and any particular s positions, the probability all s are bad is at most (b/P)^s, since sampling without replacement only decreases that product. Union bound over s positions and all allowed positive a. For any collection of at most N targets, at least R−(s−1)N menu entries simultaneously pass. In particular R=(s−1)N+1 suffices under the displayed test. Taking R a constant factor larger yields a fixed positive clean fraction.

The selection can be made deterministic, before the data arrive. Minimize the conditional expectation of Σ_a binom(number of bad menu entries for a,s) at each next choice. Given a chosen prefix, this expectation is exactly a sum of factorial-moment polynomials in hypergeometric counts, computable by listing a and the candidate primes; when completed it is an integer <1. Equivalently, with i entries chosen and c bad ones for a, replace binom(c+j,s) by its expectation for j sampled bad entries among the remaining R−i. This gives a finite algorithm without any distribution assumption on the later target packets.

**Order sharpness.** In the unrestricted target model, if M<Q and 2Q≤B, no menu with ≤N primes can work for all N-target packets: take the packet to consist of those primes. This is a lower bound for arbitrary target sets, *not* a claim that actual consecutive-prime windows realize the failing packets.

**Finite check with several possible wraps.** With Q=101, B=5000, M=1 the eleven primes 193,197,173,191,157,149,163,167,199,137,151 cover every five-target packet. For a=2,…,5000, the counts of targets ruling out respectively zero, one and two entries are 4075,885,39, and none rules out three. To replay, for each a tally entries q with min(a mod q, q−(a mod q))≤1.

## Consequence for named real-prime windows

Let L=log X, Q=L^α, M≈L^β with 0<β<α, and B≤2L^γ for fixed γ>0. Allow N≤L^κ targets, κ<α−β. By the prime number theorem the bad fraction per target is O(L^(β−α) log L). Choose a fixed integer s≥2 with s(α−β−κ)>γ. The selection criterion then holds for R=(s−1)N+1, or for any fixed constant multiple of R, for sufficiently large X. The menu stays of size O(N), without depending on the eventual windows.

For the [growing-depth separated cohort](https://github.com/eliottcassidy2000/math/blob/ea5d3b9c7d86b37cb1d3c2b12fa1cb766d5f3408/research/gilbreath_true_prime_coarse_mesh_growing_depth_uniform_sieve.md), use the margin-enlarged version from the pooled-window proof. Each window supplies L^o(1) labeled heights and within-channel nonzero distance differences, bounded in magnitude by 2L² and separated from zero. Take the union of the height and difference targets for any collection of at most L^λ eligible windows, with fixed λ<α−β. Choose λ<κ<α−β to absorb the per-window count; for the actual chosen window budget the menu size is linear in its worst-case target count. At least one menu prime protects the entire union; the same noise allowance is retained by using the enlarged margin. The count uses an ambient universe of integer amplitudes, not a claim that primes realize arbitrary input height sets. No prime fixed across all scales, law of fold signs, or transfer to the wall at 2 follows.

## Archive dictionary

The [dyadic prime-packet reserve](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/dyadic-prime-packet-bulk-and-short-cluster-reserve.md) keeps an explicit set of candidates available for later repairs. Here it is preselected to bound incidences, not to balance reciprocal mass. The [centered wheel translation](https://github.com/eliottcassidy2000/translations/blob/main/gilbreath/centered-spike-to-weighted-wheel-fibers.md) counts surviving starts for given moduli; the present menu transposes the incidence table and keeps any bounded union of target rows from covering its columns.
