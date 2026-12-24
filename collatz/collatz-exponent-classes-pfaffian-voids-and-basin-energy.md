# Collatz exponent classes: Pfaffian voids and clipped basin energy

2026-12-24. Deductions from the pinned public Plasma comparison theorems. The single-class width law applies through the limiting late observation. The multi-interval law and basin-energy variance are proved only strictly below the physical input-bit horizon. Neither proves ordinary Collatz convergence or identifies the late joint partition.

## Anchored width at all observation scales

Use the shortcut Collatz map T and let J_s count odd departures. Draw x uniformly from the integers in [2^b,2^(b+1)). For integer exponent h, observe the adjusted state

    M_s(h) = (T^s floor(3^h x), h + J_s(floor(3^h x))).

The exponent coordinate is h/√b. At infinity, equality means the two adjusted states agree at a common finite date. Write a = lim s/b > 0, A = min(a,1/γ), γ = 1 − log₂(3)/2, and F_A(t) = erfc(t/√A). We allow a = ∞.

The [pinned short-interval analysis](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p02_two_starts/short_intervals.tex#L1360-L1610) gives the two-exponent law, strict adjusted-count order on finite grids before cutoff, vanishing late-merger probability for a fixed pair, and representation of all classes on a compact exponent range by a fixed grid in the fine-grid limit.

Let L₋, L₊ be the scaled distances to the first different class on either side of zero. For fixed u,v>0, their joint survival tends to F_A(u+v). Indeed, apply the source's grid lemma to the asymmetric strip [−u,v], shifting its smallest exponent to zero. On a fixed grid, equal endpoints force all intermediate states to agree by strict order before cutoff. The source's pairwise late comparison carries every equality on this finite grid to later times. The probability the grid misses any class vanishes in the successive limits b→∞ and mesh→0. The strip may also be refined to include the marked origin, without losing coverage.

Differentiating gives limiting joint density

    4(u+v) exp(−(u+v)²/A) / (√π A^(3/2)).

The width L₋+L₊ has law √(A/2) times chi with three degrees of freedom. The split fraction L₋/(L₋+L₊) is uniform on [0,1] and independent of width. For the boundary-sampled Rayleigh gap and the expected clipped powers, see [Ramanujan's two-point derivation](https://github.com/eliottcassidy2000/math/blob/dff524038862a0331101da46eb4ec6f51e24ac75/research/ramanujan-collatz-exponent-partition-rayleigh-boundary-gap-and-power-sums.md).

## Multi-interval empty probabilities for 0 < a < 1

For fixed x₁<⋯<x₂ₘ in the scaled exponent coordinate, the limiting probability that none of the intervals [x₂ᵢ₋₁,x₂ᵢ] contains a class change is the Pfaffian of the antisymmetric matrix whose upper entries are F_a(xⱼ−xᵢ).

Physical finite-grid transfer: shift all finitely many exponents by a common H=O(√b) to nonnegative j. Conditional on x mod 3^H, write 3^(−H)x=v+ζ. The integer quotient v is uniform over 2^(b−O(√b)) consecutive integers, so its low s bits are asymptotically fair since a<1. Each rounded start is 3^j v+floor(3^j ζ). Remove the floor correction by the pair lemma at equal adjusted counts, normalized intercept at most one, with o(1) failure for each endpoint. A finite union replaces all endpoints at once. The [coalescing rows proposition](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p02_two_starts/several_tracks.tex#L532-L815), with identical rows, then gives the finite coalescing Brownian family. Its common baseline power can be absorbed into the uniform input. In exponent units a particle has variance rate 1/4. Exact equality indicators converge jointly: distinct limiting Brownian positions require different original states, while the two-point survival probabilities converge to exactly those of the Brownian pair. This identifies each indicator in any joint subsequential limit. Apply the asymmetric grid argument separately on the finitely many named intervals to replace endpoint agreement by no class change.

Brownian calculation: this is the coalescing empty-interval formula of [Tribe and Zaboronski](https://arxiv.org/abs/1009.4565), with the variance normalization above. One can also verify it by the backward heat equation. Each matching product in the Pfaffian uses disjoint endpoint pairs and solves the independent equation in the ordered chamber, with spatial generator one eighth of the sum of second derivatives. At collision of two adjacent endpoints the Pfaffian deletes those endpoints, because their rows agree off their mutual entry 1. This is precisely the required boundary rule: collision of the endpoints of one interval completes that requirement, and collision across two marked intervals joins the surviving endpoint requirements. The zero-time values for distinct endpoints are zero. Optional stopping at first collision and induction in m identify the solution.

For four endpoints the void probability is F₁₂F₃₄ − F₁₃F₂₄ + F₁₄F₂₃, where Fᵢⱼ=F_a(xⱼ−xᵢ). For two short disjoint test intervals at separation d>0, the coefficient of the product of their lengths in the probability that both see a boundary is

    F_a′(0)² + F_a(d) F_a″(d) − F_a′(d)².

This is 4d/(√π a^(3/2)) + O_a(d²) near zero.

## Exact basin-energy variance and endpoint correction

Let ℓ_i be lengths of exponent classes clipped to [0,L] and let S_L=Σ ℓ_i² in this limiting interval partition. The two-point law gives E S_L = 2∫₀ᴸ (L−t)F_a(t)dt. For the variance use S_L=2∫_{0<x<y<L} 1[x~y] dxdy. Sort the four endpoints in its second moment. The three pair covariances are

    disjoint 12|34:   −F₁₃F₂₄ + F₁₄F₂₃,
    crossing 13|24:    F₁₄ − F₁₃F₂₄,
    nested   14|23:    F₁₄ − F₁₄F₂₃.

For overlapping intervals, joint coalescence is coalescence on their union. The sum of the three lines is 2(F₁₄−F₁₃F₂₄). Each pairing occurs in two orders. Integrate the first endpoint to obtain the exact variance

    16 ∫_{u,v,w≥0} (L−u−v−w)₊
         [F_a(u+v+w) − F_a(u+v)F_a(v+w)] du dv dw.

Scale to a=1. The two unweighted integrals in brackets are 1/(6√π) and (√2−1)/(3√π). The first is the integral of t² erfc(t)/2. The second is the integral of G(v)², where G(v)=exp(−v²)/√π−v erfc(v); expand the square and integrate the cross terms by parts. [Hardy's endpoint evaluation](https://github.com/eliottcassidy2000/each-problem/commit/57da30fd526595374452fa118883a25986e1aeb1) gives 3/32 and 1/(4π) for the same two integrals weighted by the span u+v+w. The integrands are dominated by Gaussian tails in total span. Consequently

    Var(S_L) = [8(3−2√2)/(3√π)] a^(3/2) L
               + (4/π−3/2) a²
               + O(a² exp(−L²/(4a))).

These are statistics of the limiting interval partition; no uniform microscopic finite-shell estimate is asserted. The next test is a simultaneous physical continuation of finitely many marked endpoints beyond a=1. Pairwise late stability and the pairwise void law do not alone determine the required four-point correction.

Archive comparisons: [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), [marked interval support](https://github.com/eliottcassidy2000/each-problem/commit/de28ba290849bbd69159f235876d6d1f87ca78eb), and [named onset of disjoint pairs](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81).
