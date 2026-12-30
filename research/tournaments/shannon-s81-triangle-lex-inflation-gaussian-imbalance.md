# S81: exact lexicographic triangle inflation and its Gaussian imbalance penalty

Sources: [S81 full code/output](https://github.com/eliottcassidy2000/math/commit/6d5be1031edde3137af31c3a6c6a142c6b5e0376), [lex product and close](https://github.com/eliottcassidy2000/math/commit/2b50eaca19ddb36afd2e4b6ec8e313125bd619e2). S81 discovered the 3×2 counterexample to treating modules as unbroken. The general positive weighted run-word machinery is already developed in [Perron run large deviations](https://github.com/eliottcassidy2000/math/commit/6bfc2eec030429b81f5575ef438b17dfc91eca8f). Here we derive a closed elementary specialization with an explicit constant and a local unequal-size law.

For any T and |U|≥2, H(T lex U)≥H(T) H(U)^|T|. Equality iff T is transitive: if transitive, one cannot re-enter; if T has a directed triangle, first substitute one root on that triangle. The [S80 matching theorem](https://github.com/eliottcassidy2000/each-problem/commit/52cf172b0884b74aa800e17c72ee71be9be7ff55) makes that inequality strict, and substituting each remaining vertex only increases over its own multiplicative lower bound. For |U|=1 equality is tautological.

Now take the directed triangle with modules of transitive sizes b1,b2,b3. Let p_b(r)=r!S(b,r), zero for r>b. The quotient run word must travel around 0→1→2→0, so its count vector is (r,r,r) or that vector plus one on a consecutive cyclic segment of length one or two. It follows that

H= Σ_{r≥1} Σ_{s=0}^2 Σ_{d=0}^2 ∏_{i=0}^2 p_{b_i}(r+1_{i∈{s,...,s+d−1} mod3}).

At equal b, H_b=3Σ_r(p_b(r)^3+p_b(r)^2p_b(r+1)+p_b(r)p_b(r+1)^2). Exact H_b at b1..8: 3,45,2721,421425,132518793,73948095585,66842623654761,91570855089348225. Independent direct Hamilton DP checks all 64 triples of module sizes 1..4 pass. Arbitrary actual modules replace p by their ordered path-cover counts, so transitive modules minimize this statistic at fixed sizes.

## Explicit large-b constant

Write ρ=log 2 natural logarithm, μ=2ρ, σ²=2ρ(1−ρ). Let X have positive integer distribution P(X=j)=ρ^j/j!, j≥1 (sums to one because e^ρ−1=1). Then q_b(r)=ρ^b p_b(r)/b!=P(X_1+...+X_r=b). Mean and variance as above. In the central window r=b/μ+u√b,

q_b(r) ~ (2πσ²b/μ)^(-1/2) exp(−μ³u²/(2σ²)),

uniform for u on compact sets (lattice local central limit theorem, span one). The same holds shifting r by one. To justify summing, for r near b/μ use exponential tilting to mean b/r and the uniform Fourier local bound O(r^-1/2): the tilted distributions vary over a compact parameter set, their characteristic functions have modulus ≤exp(−cθ²) near zero and uniformly <1 away from zero. The original probability is ≤C b^-1/2 exp(−c(r−b/μ)^2/b). If r/b is outside a fixed central neighborhood, ordinary Chernoff using either sign tilt gives exp(−cb), uniformly even for bounded r, since b−rμ has linear magnitude. Thus dominated Riemann sums apply. Integrating the product of three local estimates gives

Σ_r q_b(r)^3 ~ 1/(2π√3 σ² b).

Each of the nine run-word endpoint terms has the same leading constant. Hence

H_b ~ [3√3/(4πρ(1−ρ))] (b!)³ ρ^(-3b)/b.

The coefficient is 1.9440903250667... . The scaled numerical values b H_b ρ^(3b)/(b!)³ at b=100,200,500,1000 are 1.9208540,1.9323983,1.9393956,1.9417400 (normalized Stirling recurrence q_b(r)=(ρr/b)(q_(b−1)(r)+q_(b−1)(r−1))). Relative to uniform tournament mean (3b)!/2^(3b−1), Stirling gives H_b/EH ~ 3/[4ρ(1−ρ)]·(2/(3ρ))^(3b), exponentially SMALL. The exact factor 1/b is the price of forcing three independent lengths to share one run count.

More generally b_i=b+δ_i√b+o(√b), fixed δ_i. Normalize H by ∏b_i! ρ^(−Σb_i). The same central calculation with δ_i−μu in place of −μu gives the equal-size constant divided by b, times

exp(− μ/(2σ²) Σ_i(δ_i−mean(δ))²).

Common size shift is invisible at this precision; the two transverse imbalances have a Gaussian penalty. This is not a global extremal or full Chan–Pak realization theorem. It literally quantifies the shared clock in the prior Perron model.

Other S81 corrections: the extreme labeled Hamilton-ascent indicators cannot simultaneously be one (opposite directions of every labeled adjacent arc). Their sum is Bernoulli(2^{2−n}) for n≥2. The distinct all-permutation forward-edge polynomial is palindromic; the Hamilton-label-ascent polynomial generally is not. The old limiting 1/3 variance is false by the [all-order Walsh fluctuation theorem](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38). Complete graph T(2,0)=n!, hence K4 gives24, not14. Tensor product of two nontrivial tournaments is not a tournament (same-fiber pairs lack edges).

Archive lenses: [ordered-Bell frozen-reserve](https://github.com/eliottcassidy2000/math/commit/a20c7fc48721ca4d9c009b79f3751ab8c9c8b4f5), [Perron run-type Stirling penalty](https://github.com/eliottcassidy2000/math/commit/6bfc2eec030429b81f5575ef438b17dfc91eca8f), [Gilbreath crease-bank Gaussian bridge](https://github.com/eliottcassidy2000/math/commit/b57e99f29ab5e8dcb322162a0153d5ba14b3db37). Common theme: an independent completion count is not the same as a count conditioned on named common clocks.
