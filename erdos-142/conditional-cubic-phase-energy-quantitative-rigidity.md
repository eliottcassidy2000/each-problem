# Erdős #142: quantitative conditional cubic phase rigidity

The [square-phase theorem](https://github.com/eliottcassidy2000/each-problem/commit/2fdd3b6c2b24ceb3b02c5bca23c1f8c7c8347331) assumes the **still unproved ordinary square mean** for a fixed dossier pair (d,B). It gives
```
f(n)=(log n)^α C(log log n)+o(1)
```
with α>0 and positive continuous C of period a=log 2. Its limiting normalized ordinary cubic mean as a function of phase is Z(t)=R(t)[R(t+b)−R(t)], R(t)=3^α C(t+b)/C(t), b=log 3. The new result quantifies the flatness of C from a nonzero octave deficit. It does not bound the defect for actual r₃.

## The exact energy and inversion estimate

Use normalized Haar integration on the circle of period a. The magnitude of the negative octave mean has the exact form
```
D = −∫ Z = (1/2)∫[R(t+b)−R(t)]² .
```
Indeed the integral of each R² is invariant under translation. In the actual ordinary means under the hypothesis, D is the limiting negative average of M₃(N)/f(N) over one complete log-log octave, using dN/(aN log N) and an integer rounding of N. This is a limit on the projected phase; it is not the signed ordinary cubic mean itself.

Write P=log C, θ=b/a and δ_K=min_{1≤j≤2K}||jθ||, where ||·|| is distance to the nearest integer. The inherited progression product gives the monotone subadditive G(s)=s^α C(log s), so 0≤G(s+h)−G(s)≤G(h). In log phase on one period, multiplying by the smooth exponential and taking logs (C is bounded below) makes P Hölder of exponent α, with a finite seminorm L. In particular, subadditivity and growth give α≤1 (the standard Behrend estimate actually gives α≤1/2). Then for K≥2,
```
osc P ≪_α L K^(−α) + (min R)^(−1) √D · δ_K^(−2).
```
To prove it, Δ_b²P=log R(t+b)−log R(t), hence its L² norm is at most √(2D)/min R. Its k-th multiplier in P is (e^(2πikθ)−1)². Smooth P by the normalized square of a Fejér kernel, scaled to have frequency support |k|≤K. The kernel is nonnegative, has integral 1, and its moment of order α is O_α(K^−α): the pointwise bounds O(K) centrally and O(K^−3 |t|^−4) outside |t|≈1/K prove it. Thus smoothing costs O_α(L K^−α) uniformly. For the remaining frequencies, Cauchy–Schwarz bounds the absolute sum using
```
Σ_{0<|k|≤K} ||kθ||^(−4) ≪ δ_K^(−4).
```
The circle points kθ, |k|≤K, are δ_K-separated, including from zero, because all pair differences have |k−k'|≤2K. The j-th closest nonzero point to zero is therefore at distance ≫jδ_K, yielding the displayed bound by summing j^−4. This avoids an extra √K loss from applying just the smallest divisor separately to every frequency.

The elementary integer gap |​3^j−2^m|≥1 with m nearest to jθ gives ||jθ||≳3^−j, since |j log 3−m log 2|≤(log 2)/2. Thus δ_K≳3^−2K, and choosing K a sufficiently small constant times log(1/D) gives osc P=O((log(1/D))^−α) for D sufficiently small at fixed inherited bounds. The finite-cutoff form is stronger whenever the actual return-spacing bank gives a better lower bound.

## Why a uniform fast rate is not automatic

Let k go through denominators of rational approximations with ||kθ||≤1/k, which exist infinitely often by elementary Dirichlet approximation. Fix 0<α<1 and a small uniform ε>0. Use P_k(t)=εk^−2 cos(2πkt/a). For small ε the scalar G_k(s)=s^α exp(P_k(log s)) is increasing and concave with G_k(0)=0: G_k' has sign α+P_k' and G_k'' has sign α(α−1)+(2α−1)P_k'+P_k''+(P_k')², with the derivative corrections uniformly O(ε). These phases thus respect the inherited monotone subadditive shape, with uniformly bounded seminorm and minimum. They have osc P_k=2εk^−2 but D_k=O(ε² k^−4 ||kθ||^4)=O(ε² k^−8), by applying Δ_b² to the one Fourier mode and the bounded reverse exponential comparison for R. A bound osc P ≪ D^γ uniform over this smooth scalar class is false for every γ>1/4. These are scalar obstructions, not actual AP extremizers.

The missing task remains a bound on actual D, or direct control of the two signed means. In particular this rigidity estimate cannot make conditional progress unconditional.

## Source lenses

- [Guarded XOR crossover](https://github.com/eliottcassidy2000/math/commit/ab8d81cffa6e92c921fce03fb84dc7200d4b96ab) distinguishes exact cancellation from a small but nonzero resonant direction.
- [Hardy radical near-resonances](https://github.com/eliottcassidy2000/math/commit/c50da9e18510d3a5d706dda6946a4e4bd91ba0f2) motivate separating frequencies by actual gap rather than dividing all of them by the worst possible one.
- [Dissociated runner phase bank](https://github.com/eliottcassidy2000/math/commit/e4bea5f70d310a050c16a8a4b4829bf60f376f27) keeps the near-return configuration separate from aggregate phase occupation.
- [The log-phase inversion atlas](https://github.com/eliottcassidy2000/abstract-structures/commit/7bcffe8a40b6b03c652a4bc0d87e3d28bc89fdc7) points to the same distinction between a phase average and quantitative invertibility of its transition.
