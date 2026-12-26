# S107b — The logarithmic variance also tends to zero

Source [S107b](https://github.com/eliottcassidy2000/math/commit/c85035fd0bf149aa719f29738871494d7ba2d302) observes that the degree-two fraction of variance tends to one, correctly separating typical behavior from extreme boards. Its finite log-variance values, however, do not establish growth or non-Gaussian asymptotic fluctuations.

Let X=H/μ, μ=n!/2^(n−1), Z=X−1. The even-forest energy formula and [factorial tail](https://github.com/eliottcassidy2000/each-problem/commit/401abcd52ef6acc8c8b8a0c9883deca83fbbfaa8) give for every fixed w>0, Σ_(r≥1)w^r E_r=O_w(1/n), where E_r is normalized degree-2r energy. Apply the classical Bonami–Beckner hypercontractivity inequality on the independent edge-sign cube: for fixed p≥2, ||Z||_p² ≤ Σ_(r≥1)(p−1)^(2r) E_r=O_p(1/n). (Apply noise with parameter 1/sqrt(p−1) to the finite polynomial whose degree-k coefficients have been multiplied by (p−1)^(k/2).) Thus ||Z||_p=O_p(n^(-1/2)) for *every fixed p*, in the uniform ensemble.

The rare lower tail now causes no problem for the logarithm. Since 1≤H≤n!, we have |log X|=O(n log n) deterministically. On G={|Z|≤1/2}, Taylor gives |log X−Z|≤C Z² and |log X−Z+Z²/2|≤C|Z|³. On G^c, Markov with p=12 gives probability O(n^-6); also E[|Z|^a 1_(G^c)]≤2^(12−a)E|Z|^12=O(n^-6) for 0≤a≤12. Consequently
`||log X−Z||₂=O(n^(-1)),   E[log X]=−E[Z²]/2+O(n^(-3/2))`.
In the first bound the bad event contributes O(n^-4 log² n) to squared error; the second follows by integrating the cubic good-event remainder and the bounded bad-event terms.

Using the exact leading variance E Z²=2/n+O(n^-2) proves
`Var(log H)=2/n+O(n^(-3/2)),  E log H=log μ−1/n+O(n^(-3/2))`.
Here log means natural logarithm. In particular the archive's apparent increasing log variance at small orders eventually reverses; there is no persistent logarithmic variance. Combining the already established [uniform Hamilton CLT](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) with the L² difference proves sqrt(n/2)(log H−log μ) converges in law to N(0,1). The distributional limit is compatible with a finite deterministic maximum: no independent-sample extreme-value assumption is justified over the correlated tournament cube. This proof works without any asymptotic extremal theorem or asserted exact maximum/mean limit.

Fixed moments and random-board log concentration do not control the conditional regular or rare extreme families. They illustrate the same separation between typical and physically selected populations that matters for Collatz coalescence, though the underlying probability spaces differ.
