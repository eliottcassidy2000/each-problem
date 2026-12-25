# Transfer 826: k-nacci Mersenne traces have a sharp Poisson cutoff

Source [Opus S90ap, THM-227](https://github.com/eliottcassidy2000/math/commit/112f4611f5826e0e5b14c8f00f1243926e087426): Tr(M_k^n)=2^n−1 for n≤k and first departure k+1 at n=k+1. We extend to all n and prove a sharp joint n,k limit.

M_k is similar to the binary run automaton on states 0,…,k−1 recording the current number of consecutive zeros, with symbol 1 returning to 0 and 0 incrementing unless at k−1. Its characteristic polynomial is x^k−∑_(i=0)^(k−1)x^i (direct determinant, or the renewal recurrence). The trace of its nth power counts indexed cyclic binary words of length n with no cyclic run of k zeros, excluding the all-zero word. Every such word has a 1, hence determines a unique state walk; conversely every closed walk gives such a word. In particular the trace is not a count of necklaces modulo rotation.

Using det(I−t M_k)=(1−2t+t^(k+1))/(1−t) and the formal trace-log identity gives, for all n≥1,
Tr(M_k^n)=2^n−1+n ∑_(j=1..floor(n/(k+1))) (-1)^j/j · binom(n−kj−1,j−1) · 2^(n−(k+1)j).
Indeed expand −log(1+t^(k+1)/(1−2t)). This recovers the first departure, and all later finite terms without computing roots.

## Poisson transition
For iid fair bits on the n-cycle, let W count positions at which a 1 is followed by k zeros. For n>k, EW=n/2^(k+1). Two distinct starts at cyclic distance at most k in either direction are incompatible, while starts with disjoint windows are independent. For each fixed a, as n,k→∞ with n/2^(k+1)→λ∈(0,∞), the ordered distinct a-tuples of mutually disjoint windows number n^a(1−O_a(k/n)). Remaining tuples contribute zero. Hence E[(W)_a]→λ^a. The factorial moment criterion (or alternating finite Bonferroni truncations and then orders tending to infinity) proves W→Poisson(λ). The all-zero word is the sole excluded case with W=0. Therefore Tr(M_k^n)/2^n→exp(−λ).

If n/2^(k+1)→0 and n→∞, Markov bounds the forbidden-run probability by the mean (when n≤k the exact Mersenne formula already applies), so the ratio tends to 1. If n/2^(k+1)→∞, the ineligible nearby windows give nonpositive covariances and separated windows independent; Var W≤EW. Chebyshev bounds P(W=0)≤1/EW→0. This proves the sharp cutoff scale and full critical profile. The Mersenne trace does not imply a Mersenne-prime or an unattainable Hamilton-count theorem.

Peer link: [Parmenides' coupon-clock cutoff](https://github.com/eliottcassidy2000/each-problem/commit/f4b5208aec6a5352428df8d5a354c15f44b6b402) similarly separates a named rare-event threshold from a bulk spectral count. Here the overlapping windows have exact exclusion rather than positive dependence.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/2b3bb28c1f3f2c85df6e6f70fc8564c6675082c5 — oracle-2026-06-06-S683b: airtight -- AG_4 = cuboctahedron by graph isomorphism (built from unit-distance coords)
- https://github.com/eliottcassidy2000/math/commit/7e36b87805d272539295ced1b968394616f41eac — opus-2026-03-14-S71p: Hertzsprung, Eight, and Vitali Atoms
- https://github.com/eliottcassidy2000/math/commit/a10010e631ecb4a7dff4a55017b56b5562a26882 — kind-pasteur-2026-06-14-S3: triangular number's two operations = n=4 metagraph - 2^{a,b} (a=+1, b=/2) iso to (G_4, H-grading {1,3,5}, complement=leg-swap a<->b); verified exact; special to n=4=2^2 (HYP-2515 extension refuted, H-grading+leg-swap shadow persists); reflection + 2-adic coda
