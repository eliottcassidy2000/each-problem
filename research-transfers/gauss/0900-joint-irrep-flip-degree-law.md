# Transfer 900 — simultaneous representation and flip-degree law

Source https://github.com/eliottcassidy2000/math/commit/744dc7c1e7a07f570438d459ccf95008bb400604 . S90dt proposes assigning partitions to quotient eigenvalues using transposition characters. That is not the action of single-arc flips: permutations of sites and independent flips commute, and the quotient retains only the trivial S_n isotypic component. At n=5 counts coincide but do not give a bijection.

## Theorem
Let W_k be the degree-k signed edge Walsh space on n labelled sites, M=binom(n,2); write m_lambda(k) for multiplicity of the real irreducible S_n representation V_lambda of dimension d_lambda. Then:
1. m_lambda(M-k)=m_{lambda'}(k), where lambda' is the transposed partition.
2. Uniformly over all lambda, the normalized degree distribution m_lambda(k)/sum_k m_lambda(k) differs in TV from Bin(M,1/2) by O(n²2^{-(n-2)/2}) as n grows.
3. The joint distribution of (lambda,k) of a random linear coordinate from the full cube, weighted by d_lambda m_lambda(k)/2^M, differs in TV from independent Plancherel lambda (d_lambda²/n!) and binomial k by the same bound.

Proof. Degree M product S=prod_{i<j} A_ij transforms by sign of the vertex permutation (the inversion parity). Multiplication by S is an equivariant identification W_{M-k}=W_k tensor sign; sign twists transpose partitions. This proves 1, in particular the negative end of the unlabelled spectrum is the positive end of the alternating isotypic spectrum, not generally of the same quotient.

By signed orbit trace and character orthogonality,
n! sum_k m_lambda(k) z^k = sum_sigma chi_lambda(sigma) prod_{edge orbits C}(1+epsilon_C z^|C|).
The identity is d_lambda(1+z)^M. The character bound |chi_lambda|<=d_lambda follows by making the finite group action unitary. For a nonidentity permutation moving s sites there are at least s(n-s)+binom(s,2)-s/2 nonfixed edge coordinates; orbit deficit is at least half that, >=s(n-2)/4. Consequently the l1 coefficients of the nonidentity sum are <=d_lambda 2^M sum_{s>=2}(n 2^{-(n-2)/4})^s. The relative error from the identity contribution is uniformly O(n²2^{-(n-2)/2}). Normalization gives 2, including positivity of total multiplicities for all sufficiently large n. For 3 multiply the unnormalized bound for each lambda by d_lambda/(n!2^M) and sum: sum d_lambda²=n!, so the same TV bound holds. No assumption of degree-by-degree exact regularity; near the ends equality can fail completely. This extends the previous invariant-only transfer 898 to every representation and the complement reflection, separating actual arc clocks from the transposition walk.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/1fdb3f2f12ebc23b5455314576b2c1fb6a8da6d0 — mac-mini-2026-07-16-S124: close-out -- THM-924 finite-Vmax glue assembled (trichotomy; resonant = exact q-periodic dilate case; ET page named) + final
- https://github.com/eliottcassidy2000/math/commit/d9d164bccfa8f1c10935c1d1fe9b99d0c4f57f0b — opus-2026-03-23-S227: forbidden H integration — blue jumps farther + 7 discoveries
- https://github.com/eliottcassidy2000/math/commit/7fc2217dfcb5061613828b00701f63039d3ef879 — opus-2026-03-21-S141: pseudo-doubling — squaring IS doubling in log-space, 2=|∂[0,1]|, √ is half-step, irrationality = incommensurability of two world
