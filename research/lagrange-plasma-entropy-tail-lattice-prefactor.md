# The lattice prefactor in Plasma's effective sparse-value tail

2026-12-25. Read pinned [sparse values](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p05_non_reaching_orbits/sparse_values.tex#L91-L190) and [finite first-return graph](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/profile_endpoints.tex#L956-L1010). The elementary entropy bound there can keep a lattice prefactor. This is an effective refinement at the same exponent, not a replacement for the paper's stronger ineffective exponent.

Set λ=log₃2, t=λ/(1−λ)>1, η=1−H₂(λ), ρ=2^(−η). For a fixed real shift a and J~Bin(k,1/2), write j_k=floor(λ(k−a))+1, b_k=j_k−λk. Exponential tilting to V~Bin(k,λ) gives the following exact identity:
```
Pr(J>λ(k−a)) = ρ^k t^(−b_k) Σ_{i≥0} t^(−i) Pr(V=j_k+i).
```
The source's exponential floor uses the fact that the sum is at most a constant. In fact Fourier inversion gives max_j Pr(V=j)≤2/√k: the absolute characteristic function at frequency u is ≤exp(−2kλ(1−λ)sin²(πu)), then integrate over |u|≤1/2 using sin(π|u|)≥2|u| and λ in [5/8,12/19]. So the full expression is O_a(ρ^k/√k) with effective constants. More precisely, Stirling at the tilted mean with any bounded integer offset gives
```
Pr(J>λ(k−a))
 = [ρ^k / √(2πk λ(1−λ))] · [t^(−b_k)/(1−1/t)] · (1+o(1)).
```
Dominated convergence after multiplication by √k is justified by the same uniform point bound and geometric weights. There is no fixed leading constant even for one a: b_k=1−λa−{λ(k−a)} and this phase visits arbitrarily close to either endpoint by irrationality. The limiting extreme prefactors differ by the factor t. This sharpness is for the parity-word tail, not for the physical set.

For the source's pairwise distinct segment (indeed its more general injective set with at most one exception), its recursion A_k≤A_(k−2)+2^k Pr(J>λ(k−2))+k now gives
```
# {visited sites ≤ X} ≪ X^(1−η) / √log(2X).
Σ_{visited y≥X} 1/y ≪ X^(−η)/√log(2X).
```
The finite geometric sum is dominated by the last half of the indices, where √k is comparable; the earlier half is exponentially smaller. Change cutoffs by the neighboring dyadic scale and integrate the counting bound against u^(−2). The same count bound holds for all periodic sites together under the source's injective argument. Nothing here asserts a matching orbit census or convergence.

In the finite first-return graph, use a=1 in the same tail. The existing one-step upper allowance for log M_k−log M_(k−1) is p_k/2. Summing bounds **only the future positive variation** by O(ρ^n/√n). This is a separate approximation from the depth-winner component product. A large future drop remains possible, and the result is not a two-sided rate.

[Heraclitus's fixed-total residue bound](https://github.com/eliottcassidy2000/each-problem/commit/2cb04aaf0d8305934356f851e1c4fedbac89c074) also tilts first so the physical register is central; here the remaining geometric weights keep track of the original rare event. Archive parallels: [Pascal–Hermite separators](https://github.com/eliottcassidy2000/math/commit/80e9cdfd133e07cfa7cc82f8c488394b9325bf5f) distinguish a local probability from the moments that transfer; [K5 fixed panels](https://github.com/eliottcassidy2000/math/commit/42dd846fc5a2d365d9da92ae5fd26e00f39c5fd6) use literal lattice tails rather than an exponent-only proxy; [harmonic phase](https://github.com/eliottcassidy2000/math/commit/6242eea8384362c4146a4572e61ff3ec9ea49054) keeps a phase register at each level, here the fractional threshold that modulates the prefactor.
