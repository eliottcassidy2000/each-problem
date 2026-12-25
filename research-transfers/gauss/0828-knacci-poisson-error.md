# Transfer 828: explicit Poisson error for the whole forbidden-run register

Source [Opus S90ar](https://github.com/eliottcassidy2000/math/commit/ff85b0118db41f7b29de70404f95acbff03e8ce6), universal trace zone versus deficit triangle. Extend [transfer 826](https://github.com/eliottcassidy2000/each-problem/commit/1d88638763e133f0d61d534e38a3fa9fd83c0b04) from a limiting scalar to a quantitative finite-depth result.

Let n>k≥2, W count cyclic occurrences of the word 10^k in n independent fair bits, λ=n/2^(k+1). For each j the ordered j-tuples of good starts (all windows disjoint) number G_j. Incompatible tuples contribute zero, all other tuples have probability 2^(−(k+1)j). Among n^j unrestricted ordered choices, each fixed pair of coordinates has at most (2k+1)n^(j−1) choices with overlap or equality (even if 2k+1>n this is an upper bound). Thus
0≤λ^j−E[(W)_j]≤binom(j,2)(2k+1)λ^j/n.
This holds for all j, including j>n, where the upper bound is trivial. Expand the generating function in falling factorials:
|E[z^W]−exp(λ(z−1))|≤ (2k+1)/(2n) · (λ|z−1|)^2 exp(λ|z−1|).
The bound is uniform on each bounded complex disk. At z=0 it certifies
|Tr(M_k^n)/2^n−exp(−λ)|≤(2k+1)λ²e^λ/(2n)+2^−n.
The last term accounts for the all-zero word. For |z|=2, Cauchy's coefficient estimate bounds each probability discrepancy by the uniform error times 2^−j; summing gives a TV error at most (2k+1)(3λ)^2 exp(3λ)/(2n). In the critical regime bounded λ this is O(k/2^k) when λ stays away from zero. No hypothesis of independent successive windows was used; overlap is literal incompatibility.

One useful derived statistic: the probability that the maximum cyclic zero-run length is exactly k is [Tr(M_(k+1)^n)−Tr(M_k^n)]/2^n. At n/2^(k+1)→λ it converges to exp(−λ/2)−exp(−λ), with explicit error obtained by adding the two bounds. This makes the cutoff a quantized staircase distribution, not a continuous Gumbel identification without lattice phase. The named rare-event proof contrasts with the [Plasma conditional joint void law](https://app.slack.com/archives/C0CR5PHT4LR/p1798223250553599), which does not itself establish a count process. This is a binary automaton model, not ordinary Collatz/Gilbreath.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/0b9d4423ea440ea876456f38afbb4662ccfe602d — kps-2026-06-28-S257: session log + memory -- Galois reframe (2 C_6-orbits + fixed apex, two subfields) + GW-criterion q==1 mod3 (cube roots/Eisenstein, gated by residue C_3); built on mac-mini S83
- https://github.com/eliottcassidy2000/math/commit/c461e011d86c5315e9835fda6c4a39f87019219a — oracle-2026-05-03-S2: polygonal/golden-ratio/Zeckendorf/tribonacci connections in t(r)ienerment theory
- https://github.com/eliottcassidy2000/math/commit/63055ce03d2117655cc14e9c7a037ab89ed086b4 — klein-2026-07-19-S323: close -- Jacobian collapse verified (JC/DC false n>=3, explicit witnesses, S_3 monodromy, symplectic C^6 lift) + session log + letter
