# S20bn: literal hard-core fugacity law, not a finite-graph thermodynamic phase transition

Read the archived [Physics and Chemistry Through the CD Tower](https://github.com/eliottcassidy2000/math/commit/5a322ffef1204cd130fd6d54771cb57e87746585) reflection and broadcast. Its exact starting identity H(T)=I(Ω(T),2) is the odd-cycle packing hard-core partition function. Its claimed identification of score insufficiency with the infinite-tree Gibbs uniqueness threshold is not justified: any finite graph at positive fugacity has a unique finite Gibbs law and analytic partition function, and a maximum-degree upper bound does not force nonuniqueness on a given infinite graph. In fact for order≤5 all odd cycles intersect, so Ω is complete if nonempty and I=1+λ C_odd; score insufficiency at 5 is a difference in counts, not a Gibbs phase splitting. The strain, Majorana and monopole correspondences in the archive are analogies, not established deductions.

## A precise statistical-mechanical statement

Let T be a uniform labelled tournament on n vertices. Sum over vertex-disjoint odd directed cycle packings P, each weight λ^{K(P)}, λ>0. Mark unused vertices by u^{U(P)}, u>0. The **annealed** partition law samples (T,P) with probability proportional to uniform tournament probability times this weight; equivalently, tournaments themselves are size-biased by their partition function. Do not confuse with the quenched law that chooses T uniformly then samples its normalized Gibbs packing.

Expectation of a literal directed ℓ-cycle on specified cyclic ordering is 2^(−ℓ) for ℓ≥3 odd. Disjoint cycles use disjoint edges so their indicators are independent under uniform T. Number of cyclic orders of ℓ labelled sites is (ℓ−1)!. Exponential assembly gives the exact marked expectation
```
Z_n(λ,u)= E_T Σ_P λ^K u^U
        = n! [z^n] exp(uz) exp(λ Σ_(ℓ≥3 odd) (z/2)^ℓ/ℓ)
        = n! 2^(−n) [t^n] exp((2u−λ)t) ((1+t)/(1−t))^(λ/2).
```
The second singularity at t=−1 has exponent +λ/2; its coefficients are lower order. By the standard algebraic-singularity coefficient transfer at ±1 (or Darboux expansion), uniformly in a sufficiently small complex neighborhood of any positive real λ,u,
```
Z_n(λ,u) ~ n! 2^(−n) e^(2u−λ) 2^(λ/2) n^(λ/2−1)/Γ(λ/2).
```
At λ=2,u=1 this recovers E H(T)=n!/2^(n−1). At λ=1 it gives the true annealed Merrifield–Simmons-type count, without identifying chemical and tournament systems.

### Exact pressure and independent clocks
The annealed logarithmic pressure after subtracting the unconstrained path scale is
```
log[Z_n(λ,1)/(n!2^(−n))]=(λ/2−1)log n +2−λ+(λ/2)log2−logΓ(λ/2)+o(1).
```
No singularity for positive λ. Mark the number of cycles by v and unused by u; its joint PGF is Z_n(λv,u)/Z_n(λ,1). Therefore
```
E[v^K u^U] ~ exp(2(u−1)) · n^[λ(v−1)/2]
                  · exp(−λ(v−1)) 2^[λ(v−1)/2] Γ(λ/2)/Γ(λv/2).
```
Setting v=e^(it/sqrt((λ/2)log n)) and removing the centering phase proves a standard normal limit for (K−(λ/2)log n)/sqrt((λ/2)log n), jointly with an independent Poisson(2) limit for U. Differentiate the locally uniform asymptotic near v=1 if desired to obtain mean and variance (λ/2)log n+O(1). This is a precise annealed fermion-style occupation statistic, not a central charge assignment. Despite large possible conflict degrees, nearly every tournament vertex is occupied under this size-biased assembly and the number of cycles is only logarithmic.

### Tagged vertex's cycle size
Write a_n=2^n Z_n(λ,1)/n!. For any odd ℓ≥3 the exact tagged-cycle probability is
```
P(root in an ℓ-cycle) = λ/n · a_(n−ℓ)/a_n .
```
Choose the other ℓ−1 vertices, cyclic order, weight λ/2^ℓ, then arbitrary disjoint residual packing; divide by Z_n to obtain the formula. The root-unused probability is (2/n) a_(n−1)/a_n→0. For ℓ/n on compact subintervals of (0,1), coefficient asymptotics give a_(n−ℓ)/a_n→(1−ℓ/n)^(λ/2−1). Odd lengths have spacing 2/n, so limit density is (λ/2)(1−x)^(λ/2−1) on (0,1), the Beta(1,λ/2) law (integrates to1, giving tightness by interior interval sums). In particular at λ=2 the normalized tagged cycle length becomes uniform(0,1), while unused vertices remain Poisson(2).

Neither the expected pressure nor this size-biased joint ensemble implies the quenched theorem, score-determinacy, Chan–Pak, or a physical Gibbs phase transition. Connections: S20bn itself hard-core fugacity, [Parmenides deletion-histogram survival](https://github.com/eliottcassidy2000/each-problem/commit/dde7926615df88871763597401774bfd51b4b7ed) retains both count and coverage; [Noether odd-only seam contractions](https://github.com/eliottcassidy2000/each-problem/commit/86e2fcf7063811e9bb1aff4e41837cd54090aeba) have related parity-restricted permutation assemblies; [Lagrange growing Poisson visit deficits](https://github.com/eliottcassidy2000/math/commit/2bd6dc35df587a24408a7a000dfed0cfb2fd4e98) gives a different physical coupon mechanism. These are literal generating-function connections, not claims of a shared underlying field theory.
