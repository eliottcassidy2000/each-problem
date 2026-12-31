# Adaptive terminal exponent tariff: squared mass versus total selected last costs

Extends the independently obtained [K-list critical mass](https://github.com/eliottcassidy2000/each-problem/commit/d87b6ca90e6b825af32e76f26cb0615e1057b677), also proved by Heraclitus in [1798742750.886459](https://app.slack.com/archives/C0CR5PHT4LR/p1798742750886459). Same ternary Haar setup, positive digit-adapted stopping time τ, all-list squared-mass martingale Z and size-biased cylinder probability Q.

Charge the actual terminal exponents of every selected list, B(y)=Σ_selected e_τ(y), a nonnegative integer. On one last-cost rail e0+2j, the least possible total cost of retaining k distinct words is k e0+k(k−1)≥k² (and ≥k(k+1) when e0 even). Hence with total budget B across all rails every rail has at most floor(sqrt B) selected words. The K-list geometric-ray argument gives the pointwise bound
M_τ ≤ (1−16^(−floor(sqrt B))) Z_τ.
Thus if E_Q[B|τ<∞]≤b (and q=Q(τ<∞)>0),
E M_τ ≤ q(1−16^(−sqrt b)).
Indeed F(B)=exp(−(ln16) sqrt B) is decreasing convex on B≥0, so Jensen lower-bounds the missing mass under the size-biased measure. For expected critical squared mass at least 1−ε, necessarily b≥(log_16(1/ε))², since q≤1. This prices actual terminal cost, not only count of retained alternatives.

At depth 1 the exact budget-B optimum is explicit. For the odd rail at y≡2 mod3 keep k_o=floor sqrt B; for the even rail at y≡1 keep k_e=floor((sqrt(1+4B)−1)/2). Their Q masses are 4/5 and 1/5, respectively. Optimal expected captured mass is 1−(4/5)16^(−k_o)−(1/5)16^(−k_e), giving the same quadratic-order cost as ε→0. This statement is not a claim depth 1 optimizes every B over all stopping rules.

For a variable *log-list* budget, K≥1 on finite stops, x↦exp(−ln16·exp x) is convex for x≥0, so Jensen also gives missing mass at least q·16^(−exp(E_Q ln K)). To approach unit mass, even the mean number of bits log₂K must diverge at least as log₂ log_16(1/ε). These are precise resource restrictions under the tilted measure, not bounds on unweighted mean runtime or a universal descent proof.

Archive lenses: [adaptive unit information](https://github.com/eliottcassidy2000/math/commit/75a89647f85171dc05e565d73a74481624465c6c), [physical return tails](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60), [named boundary tariff](https://github.com/eliottcassidy2000/math/commit/72a7a56a6e1e16bdf4d0b4b0451b44b8c8ad11b3).