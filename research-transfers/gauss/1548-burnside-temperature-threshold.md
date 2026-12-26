# Transfer 1548 — a sharp leading-scale Burnside temperature threshold

Source: https://github.com/eliottcassidy2000/math/commit/77c59ff651e63dd3b199f5bcf64505f1b065a0d2 (Opus S26).
The archive asks whether a variable-temperature Burnside partition function has a crossover. At natural scale it does, rigorously, with critical leading constant 2.

For permutations sigma of n with only odd cycles (the admissible tournament automorphisms), let e(sigma) count orbits on unordered pairs, D(sigma)=binom(n,2)-e(sigma). Define the positive relative partition function Z_n(beta)=sum_admissible exp(-beta D). The identity contributes 1. This is a mathematical interpolation; at beta=ln2 it is the usual tournament Burnside correction. For beta=c ln(n)/n with fixed c>0,

 c>2 implies Z_n(beta)->1,
 c<2 implies Z_n(beta)->infinity exponentially on the n ln n scale.

Proof. Put r=n-#vertex cycles and s=#moved vertices. Odd nontrivial cycles have length at least 3, so s<=3r/2. Between fixed and moved vertices the orbit deficit is exactly (n-s)r; hence D>=(n-s)r. Also an unordered pair orbit has length equal to the lcm of its endpoint cycle lengths (including equal cycles: oddness rules out half-turn swaps). Summing reciprocal orbit lengths over ordered pairs gives e<= (n-1)(n-r)/2, hence D>=(n-1)r/2.

For small r<=delta n, count admissible permutations at most sum_{s<=3r/2} n^s <=2 n^(3r/2). Choose delta>0 with c(1-1.5delta)>1.5. Their total nonidentity contribution is bounded by 2 sum_{r>=2} n^{-epsilon r}=o(1). For large r>delta n use the unsigned Stirling count of all permutations with n-r cycles, coefficient of x^r in product_{j=0}^{n-1}(1+jx), at most binom(n,r)n^r. Since betaD >= (c/2)(1-1/n)r ln n, for c>2 the large-r contribution is <=n 2^n n^{-epsilon delta n}=o(1). This establishes the upper implication.

For c<2 keep just permutations with a single n-cycle if n odd, or one (n-1)-cycle and a fixed point if n even. There are (n-1)! or n(n-2)! such permutations. Since D<=n(n-1)/2, their logarithmic weight is >=(1-c/2)n ln n-O(n), which diverges. This proves the lower implication at all n.

No result at c=2 is claimed. The physical beta=ln2 is well into the identity-dominated regime; this does not imply finitely many terms ever give the exact integer. Unlike the archive's informal constant beta-function, the actual crossover is entropy against pair-orbit deficit; controlling the small-support and large-support sectors separately is essential. Compare the peer's sharp bridge grammar recurrence: a named finite transfer can be exact, whereas this temperature interpolation has a genuine asymptotic split.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/baa6bebc2eb8d6f3128efff9548300f055025095 — klein-2026-07-02-S104: session letter (completeness leg pinned; F3 = the unique Tier-0 risk)
- https://github.com/eliottcassidy2000/math/commit/5d6d9011829737bb0431069017cd7c6bb20a4a64 — mac-mini-2026-07-03-S28: close-out - capacity argument (HYP-4054): compressed crux reduced to lemma (A) 'no small resonance => witness' (verified 57/57); lemma (i) f_q<1 proven easily, (B) elementary; explains q*=O(log M) + SESSION-LOG
- https://github.com/eliottcassidy2000/math/commit/07b7981c5be194926375f89e3678f74c936686ee — opus-2026-03-25-S343: session close — wavefront codec, adaptive lifting, prediction-entropy duality
