# S66: Fixed-core multi-far limit and the first critical seven-comb closure

Source [Klein S66](https://github.com/eliottcassidy2000/math/commit/e2a6750d4bec0c5a619120e936a5dd074db1d1b5), logical archive index 2733. The literal Fourier identity and single-comb rate are valid for a fixed interval set, as in [S65 transfer](https://github.com/eliottcassidy2000/each-problem/commit/7c0cca2d87074cab1a918ee3e5f0e96a65c9d14c). The multi-far residual cannot assume product phases; even two coprime speeds with a fixed difference can remain strongly correlated. Here the first critical r=7 at h=1/14 is CLOSED for each fixed positive-measure base, with all tail speeds tending to infinity. This does not make the base or its positive-measure margin uniform over varying candidates.

## 1. Complete subsequential torus model

Let E⊂[0,1] be any fixed finite union of intervals of positive length, k≥2, and v^(N)∈Z_{>0}^k with min v_i→∞. Extract a subsequence on which every integer character n·v^(N) either is eventually one fixed integer c(n) or diverges in absolute value. This follows by enumerating the countable integer vectors and diagonal extraction. Define Λ to consist of the fixed characters. It is a saturated sublattice of Z^k, c is an additive map Λ→Z, and no standard coordinate vector lies there. Saturation: if m n·v is eventually constant with m≠0, then n·v is also eventually constant. A primitive lattice basis extends to an integer basis; hence some b∈Z^k extends c(n)=n·b. Let H⊂T^k be the connected annihilator subtorus of Λ. Every coordinate of Haar H is uniform.

For t uniform on [0,1], the joint weak limit of (t,v^(N)t mod 1) has conditional second coordinate distributed as bt+H with Haar probability. Indeed against f(t)e^{2πi n·x}, if n∈Λ the integral is eventually ∫f(t)e^{2πi c(n)t}dt; if not, the Riemann–Lebesgue limit is zero. These precisely match the characters of Haar on bt+H. Continuous functions follow by trigonometric approximation in the torus variable. Restricting t to E and testing all tail safe coordinates is valid because the first marginal is Lebesgue and every individual torus coordinate is conditionally Haar; endpoints of E and all danger boundaries have measure zero. Thus the limiting safe mass is the integral over E of the conditional safe mass on the translated subtorus. This is a complete description of SUBSEQUENTIAL laws; not a claim that all phases become independent.

For two tails with a v_1−b v_2=c fixed, a,b positive coprime, the joint danger probability at t is exactly
```
4h² + 2 Σ_{j≥1} sin(2π a j h) sin(2π b j h)/(π² ab j²) cos(2π j c t).
```
Expand the two interval indicators and integrate along the fast Haar circle, retaining only the character multiples (a,−b). Absolute convergence follows from 1/j². If no nonzero bounded character survives, the two hazards are independent in the limit. In particular gcd(v_1,v_2)=1 does NOT imply independence: (v,v+1) with E=[0,h], 0<h<1/4, has limiting intersection fraction 3h/2 on E (arc overlap 2h−t), not 4h².

## 2. Critical covering theorem

For every fixed E as above and k≥2, radius h=1/(2k), there exist W(E,k)<∞ and δ(E,k)>0 such that for all integers v_1,...,v_k≥W,
```
mass {t∈E: ||v_i t||>h for EVERY i} ≥ δ(E,k).
```
The existence of a threshold and uniform positive margin is proved by contradiction using the complete subsequential model. If the assertion fails, choose a sequence of min speeds tending to infinity with surviving mass tending to zero. Pass to the above limit. For each fixed t the sum of individual k danger probabilities is exactly k·2h=1. If any pair overlaps with positive measure, the union probability is strictly less than 1, and the conditional safe mass is positive.

If dim H≥2, some two coordinate characters are linearly independent on H (the restrictions span its dual real vector space). Then their joint map to T² is surjective, Haar maps to Haar, and their intersection probability is 1/k².

If dim H=1, parameterize H by a primitive integer vector a=(a_1,...,a_k), every a_i nonzero. Changing signs of individual coordinates preserves danger and allows a_i>0. On the fast circle u, each dangerous set is a finite union of open intervals with endpoints of the form
u=(m±h−b_i t)/a_i modulo 1.
If their total union has measure one and pairwise overlaps all vanish, these finitely many arcs tile the circle up to endpoints. At least two DIFFERENT coordinate sets must share an endpoint: a single coordinate's own arcs are separated by positive gaps, so an outer endpoint must touch another coordinate's arc. Endpoint equality forces
(a_j b_i−a_i b_j)t = rational
because h=1/(2k) is rational. For irrational t the determinant must vanish. But then the two phases have a common zero at the real fast parameter u=−b_i t/a_i; their open danger neighborhoods overlap with positive measure. Contradiction. Thus conditional safe mass is positive at every irrational t. Its integral over a positive-measure E is positive, contrary to the chosen vanishing sequence.

This closes the fixed base exactly at the critical union-bound equality. At k=7, h=1/14, no arbitrarily high seven-comb bank can cover a single fixed E of positive measure. It is strictly stronger than the k≤6 crude union bound. No explicit W is claimed; if E varies with the speeds, in particular shrinks, the argument no longer gives uniform δ. For k≥8, h=1/14 the sum of individual danger probabilities exceeds 1 so the last proof is not applicable.

## 3. Quantitative two-comb near-resonance

If a v_1−b v_2=c is fixed, write v_1=bK+l, v_2=aK+m with fixed integers l,m satisfying al−bm=c and K→∞. Divide the physical circle into cells of length 1/K. The fast phase Kt mod 1 is uniform over each whole cell; freeze slow phases l t,m t at the left endpoint. Their deviations are at most (|l|+|m|)/K, and a shifted interval indicator differs only on a boundary band of measure at most twice the shift (a union bound for two coordinates). The at most 2J partial cells cost O(J/K), where J is the number of E intervals. Comparing the frozen integrals to the slow-phase formula yields absolute O((J+|l|+|m|)/K) error (with a universal constant), regardless of commensurability of a,b. This gives a physical signed-phase rate rather than an independence estimate.

Three distinct archive lenses: [sharp connected two-comb cover length](https://github.com/eliottcassidy2000/math/commit/3f58d3cff4224c6ef96ba2fd19ab79b53e294ca1) preserves touching endpoints; [guarded XOR near-resonance crossover](https://github.com/eliottcassidy2000/math/commit/ab8d81cffa6e92c921fce03fb84dc7200d4b96ab) distinguishes a vanishing mode's critical scale from its stable side; [Hardy exact radical coincidences versus near resonances](https://github.com/eliottcassidy2000/math/commit/c50da9e18510d3a5d706dda6946a4e4bd91ba0f2) separates genuinely constant phase combinations from large moving ones. The [peer folded endpoint energy](https://github.com/eliottcassidy2000/each-problem/commit/56cf34ecb5e188025e7a6c5c2ef70fa993c309f4) certifies a named added phase; here the entire high-speed orbit has a connected conditional torus limit, and a putative exact critical tiling contradicts physical coincidence at a shared zero. This is a fixed-core closure, not unrestricted Lonely Runner, covering-min, Hardy, or a statement about variable near-extremal cores.
