# Gap-d tournament realization and the exact first extra expanding modes

Source: [mac-mini June 14 S1, OPEN-Q-098](https://github.com/eliottcassidy2000/math/commit/369f18ab81c70a03660130593c6c432d2a08562e), which asks for a tournament realization of the Pascal-slope-d recurrence and calls it a Pisot tower. The SCC mechanism gives a literal realization for every d≥3, while the full recurrence has an exact spectral transition at d=6.

## Gap blocks

Let B_d be the d-vertex transitive order with the single arc from its last site to its first reversed from the transitive orientation (d≥3). It is strongly connected by its Hamilton cycle. By the one-reversal formula its Hamilton count is 1+2^(d−2). Select disjoint intervals of length d from the n-site order and put one B_d on each selected interval; all other vertices are singleton blocks and all arcs between blocks point in increasing order.

The SCCs are precisely the chosen blocks and singleton sites. Their total order is canonical under isomorphism, so these choices give distinct unlabeled tournament classes, and every composition into 1 and d gives one such class. The number with k nontrivial components is binom(n−(d−1)k,k). Thus
  a_d(n)=Σ_k binom(n−(d−1)k,k),
  a_d(n)=a_d(n−1)+a_d(n−d),
  Σ_(n≥0) a_d(n) z^n=1/(1−z−z^d).

The marked bivariate generating function is 1/(1−z−y z^d). Hamilton multiplicativity along the ordered SCC decomposition gives H=(1+2^(d−2))^k. The source's indexing n−1 instead of n amounts to taking a spine of n−1 sites. This is a genuine gap-d family; it does not realize the same mechanism with a two-site strong block (which cannot exist).

## Exact plastic correction at d=5

Factor
  1−z−z^5=(1−z+z²)(1−z²−z³).
The second denominator is the 2/3-composition (Padovan-type) recurrence; the first has 6-periodic coefficients c_n=(1,1,0,−1,−1,0) repeated. With b_n=[z^n]1/(1−z²−z³), negative indices zero,
  7 a_5(n)=2c_n+c_(n−1)+5b_n+4b_(n−1)+b_(n−2).
This follows from the partial fractions ((2+z)/7)/(1−z+z²)+((5+4z+z²)/7)/(1−z²−z³). Thus the plastic-number relation is an exact count relation with a bounded periodic correction, not merely an equality of leading roots.

## Expanding-mode transition beyond d=5

The characteristic polynomial x^d−x^(d−1)−1 has exactly 1+2 floor(d/6) roots strictly outside the unit circle for d≥2, and exactly two unit roots if d≡5 mod6, otherwise none.

Proof: deform to x^(d−1)(x−1)=λ with 0<λ≤1. At λ→0+ there is exactly one outside root (the simple real root >1), all others near zero. On the upper unit semicircle x=e^(iθ), 0<θ<π, modulus forces λ=2sin(θ/2) and phase (d−1/2)θ+π/2=2πj, giving θ=(4j−1)π/(2d−1). The crossing occurs at λ<1 iff j<(d+1)/6, i.e. j≤floor(d/6). Equality is possible iff d≡5 mod6, at θ=π/3. conjugation gives the lower-half roots. No other real boundary crossing occurs for 0<λ≤1. Each such crossing is strictly outward, because
  λ x'/x=(x−1)/(d x−(d−1)),
whose real part on |x|=1 is (2d−1)(1−cos θ)/|d x−(d−1)|²>0. The derivative denominator is nonzero on the unit circle, so each listed crossing is simple. This proves the count, including endpoint unit roots.

Consequently from d=6 onward the full recurrence has extra expanding characteristic modes: the dominant-root-only plus decaying/ bounded error picture fails. This does not assert that every dominant root is non-Pisot without an irreducibility analysis; the denominator has no cancellation in the full generating function, so the extra modes of the counts themselves are unconditional.

This links the user's degree and tree transitions to actual strongly connected components and the reciprocal generating polynomial's boundary crossings. It is not an all-tournament enumeration or a proof of a general Hamilton extremal problem.
